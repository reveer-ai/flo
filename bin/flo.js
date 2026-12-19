#!/usr/bin/env node
import {
  cpSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  statSync,
  symlinkSync,
  unlinkSync,
} from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, relative, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';

const { version } = JSON.parse(
  readFileSync(new URL('../package.json', import.meta.url), 'utf8'),
);

const usage = `flo: the entire workflow for developing agentic software.

Usage: flo <command>
       flo [option]

Commands:
  init       Install flo's skills into the current project
  update     Update flo to the latest version

Options:
  --help     Show this help
  --version  Print flo's version
`;

// Copies every skill the package ships into .agents/skills/, and links each
// one from .claude/skills/ when that directory exists. Returns the exit code.
function init() {
  const source = fileURLToPath(new URL('../skills/', import.meta.url));
  const names = readdirSync(source, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  let code = 0;

  mkdirSync(join('.agents', 'skills'), { recursive: true });
  for (const name of names) {
    const dest = join('.agents', 'skills', name);
    rmSync(dest, { recursive: true, force: true });
    cpSync(join(source, name), dest, { recursive: true });
    process.stdout.write(`Copied .agents/skills/${name}\n`);
  }

  if (!isDirectory(join('.claude', 'skills'))) return code;

  for (const name of names) {
    const link = join('.claude', 'skills', name);
    const shown = `.claude/skills/${name}`;
    const target = `../../.agents/skills/${name}`;
    const existing = lstatOrNull(link);
    // .claude/skills and .agents/skills are one folder through a symlink, so
    // the copy is already visible here.
    if (existing && !existing.isSymbolicLink() && sameFolder(link, join('.agents', 'skills', name))) {
      continue;
    }
    if (existing && !existing.isSymbolicLink()) {
      process.stderr.write(
        `Left ${shown} as it is: it isn't a symlink, so flo won't replace it. Remove it and rerun flo init to link the skill.\n`,
      );
      code = 1;
      continue;
    }
    try {
      if (existing) unlinkSync(link);
      symlinkSync(target, link);
      process.stdout.write(`Linked ${shown} -> ${target}\n`);
    } catch (error) {
      process.stderr.write(`Couldn't link ${shown}: ${error.message}\n`);
      code = 1;
    }
  }
  return code;
}

// Brings every copy of flo it finds to the latest version on npm: the global
// flo command, the project's flo-ai dependency and the project's skills, in
// that order. Returns the exit code.
function update() {
  const global = isGlobalInstall();
  const dependency = projectDependency();
  const skills = hasSkills();
  if (!global && !dependency && !skills) {
    process.stderr.write(
      "Nothing to update: flo isn't installed globally, package.json doesn't list flo-ai, and .agents/skills/ holds no flo skills. To install the skills, run flo init.\n",
    );
    return 1;
  }

  const latest = npm(['view', 'flo-ai@latest', 'version'], { capture: true });
  const target = latest.ok ? latest.stdout.trim() : '';
  if (!/^\d+\.\d+\.\d+\S*$/.test(target)) {
    process.stderr.write("flo update failed: npm couldn't say which version of flo-ai is latest. Nothing was changed.\n");
    return 1;
  }

  const done = [];
  const step = (name, args) => {
    process.stdout.write(`Updating ${name} to ${target}\n`);
    if (npm(args).ok) {
      done.push(name);
      return true;
    }
    const already = done.length ? done.join(' and ') : 'nothing';
    process.stderr.write(`flo update failed while updating ${name}. Already updated: ${already}.\n`);
    return false;
  };

  if (global && !step('the global flo command', ['install', '-g', `flo-ai@${target}`])) return 1;

  if (dependency) {
    const style = rangeStyle(dependency.spec);
    if (style === null) {
      process.stdout.write(
        `Left the project's flo-ai dependency as it is ("${dependency.spec}"): flo only updates a version, or a ^ or ~ range. Update it by hand if you need to.\n`,
      );
    } else {
      const save = style === '' ? ['--save-exact'] : ['--no-save-exact', `--save-prefix=${style}`];
      if (!step("the project's flo-ai dependency", ['install', `flo-ai@${target}`, ...save])) return 1;
    }
  }

  if (skills && !step("the project's flo skills", ['exec', '--yes', `--package=flo-ai@${target}`, '--', 'flo', 'init'])) {
    return 1;
  }

  process.stdout.write(`flo is on ${target}.\n`);
  return 0;
}

// Runs npm from PATH, passing flo's environment through. Its output goes
// straight to the user unless capture is set.
function npm(args, { capture = false } = {}) {
  const windows = process.platform === 'win32';
  // On Windows npm is npm.cmd, which needs a shell, and the shell needs the
  // arguments quoted (^ is cmd's escape character).
  const result = spawnSync('npm', windows ? args.map((arg) => `"${arg}"`) : args, {
    stdio: capture ? ['inherit', 'pipe', 'inherit'] : 'inherit',
    encoding: 'utf8',
    shell: windows,
  });
  return { ok: !result.error && result.status === 0, stdout: result.stdout ?? '' };
}

// Whether the running flo is the package npm installed globally.
function isGlobalInstall() {
  const root = npm(['root', '-g'], { capture: true });
  if (!root.ok || !root.stdout.trim()) return false;
  try {
    const pkg = realpathSync(join(root.stdout.trim(), 'flo-ai'));
    const self = realpathSync(fileURLToPath(import.meta.url));
    const rel = relative(pkg, self);
    return rel !== '' && !rel.startsWith('..') && !isAbsolute(rel);
  } catch {
    return false;
  }
}

// The flo-ai spec in the current directory's package.json, or null.
function projectDependency() {
  let pkg;
  try {
    pkg = JSON.parse(readFileSync('package.json', 'utf8'));
  } catch {
    return null;
  }
  for (const section of ['dependencies', 'devDependencies', 'optionalDependencies']) {
    const spec = pkg?.[section]?.['flo-ai'];
    if (typeof spec === 'string') return { section, spec };
  }
  return null;
}

// The prefix of a plain version ('', '^' or '~'), or null for any other spec.
function rangeStyle(spec) {
  const match = /^([\^~]?)\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/.exec(spec);
  return match ? match[1] : null;
}

function hasSkills() {
  try {
    return readdirSync(join('.agents', 'skills'), { withFileTypes: true }).some(
      (entry) => entry.name.startsWith('flo-') && isDirectory(join('.agents', 'skills', entry.name)),
    );
  } catch {
    return false;
  }
}

function isDirectory(path) {
  try {
    return statSync(path).isDirectory();
  } catch {
    return false;
  }
}

// Compares the folders themselves, not their paths, so different spellings of
// one folder (such as case on a case-insensitive filesystem) still match.
function sameFolder(a, b) {
  const [x, y] = [statSync(a), statSync(b)];
  return x.dev === y.dev && x.ino === y.ino;
}

function lstatOrNull(path) {
  try {
    return lstatSync(path);
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

const args = process.argv.slice(2);

if (args.length === 0 || (args.length === 1 && args[0] === '--help')) {
  process.stdout.write(usage);
} else if (args.length === 1 && args[0] === '--version') {
  process.stdout.write(`${version}\n`);
} else if (args.length === 1 && args[0] === 'init') {
  try {
    process.exitCode = init();
  } catch (error) {
    process.stderr.write(`flo init failed: ${error.message}\n`);
    process.exitCode = 1;
  }
} else if (args.length === 1 && args[0] === 'update') {
  try {
    process.exitCode = update();
  } catch (error) {
    process.stderr.write(`flo update failed: ${error.message}\n`);
    process.exitCode = 1;
  }
} else {
  process.stderr.write(`Unknown argument: ${args.join(' ')}\n\n${usage}`);
  process.exitCode = 1;
}
