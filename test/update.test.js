import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const checkout = fileURLToPath(new URL('..', import.meta.url));
const bin = join(checkout, 'bin', 'flo.js');
const fakeNpm = join(checkout, 'test', 'fixtures', 'npm');
const shippedSkill = readFileSync(join(checkout, 'skills', 'flo-review', 'SKILL.md'), 'utf8');
const skillFile = join('.agents', 'skills', 'flo-review', 'SKILL.md');

function temp(t, prefix) {
  const dir = mkdtempSync(join(tmpdir(), prefix));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

// A project directory, with an empty npm global root beside it.
function setup(t, { pkg, skills = false } = {}) {
  const base = temp(t, 'flo-update-');
  const dir = join(base, 'project');
  const root = join(base, 'global');
  mkdirSync(dir);
  mkdirSync(root);
  if (pkg) writeFileSync(join(dir, 'package.json'), `${JSON.stringify(pkg, null, 2)}\n`);
  if (skills) {
    mkdirSync(join(dir, '.agents', 'skills', 'flo-review'), { recursive: true });
    writeFileSync(join(dir, skillFile), 'an older copy\n');
  }
  return { base, dir, root, log: join(base, 'npm.log') };
}

// Runs flo update (or other args) with the stand-in npm first on PATH.
function flo({ dir, root, log }, { args = ['update'], latest = '0.4.0', fail = '', binPath = bin } = {}) {
  const result = spawnSync(process.execPath, [binPath, ...args], {
    cwd: dir,
    encoding: 'utf8',
    env: {
      ...process.env,
      PATH: `${fakeNpm}${delimiter}${process.env.PATH}`,
      FAKE_NPM_LOG: log,
      FAKE_NPM_LATEST: latest,
      FAKE_NPM_ROOT: root,
      FAKE_NPM_FAIL: fail,
    },
  });
  const calls = existsSync(log)
    ? readFileSync(log, 'utf8').trim().split('\n').map((line) => JSON.parse(line))
    : [];
  return { code: result.status, stdout: result.stdout, stderr: result.stderr, calls };
}

const views = (calls) => calls.filter((call) => call[0] === 'view');
const installs = (calls) => calls.filter((call) => call[0] === 'install' || call[0] === 'exec');
const pkgOf = (dir) => JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));

// Copies the package into the stand-in global root, as npm install -g would.
function installGlobally(env) {
  const pkg = join(env.root, 'flo-ai');
  for (const part of ['bin', 'skills', 'package.json']) cpSync(join(checkout, part), join(pkg, part), { recursive: true });
  return join(pkg, 'bin', 'flo.js');
}

test('one version is installed throughout, asked for once', (t) => {
  const env = setup(t, { pkg: { devDependencies: { 'flo-ai': '^0.3.0' } }, skills: true });
  const { code, calls } = flo(env, { binPath: installGlobally(env) });
  assert.equal(code, 0);
  assert.deepEqual(views(calls), [['view', 'flo-ai@latest', 'version']]);
  assert.deepEqual(installs(calls), [
    ['install', '-g', 'flo-ai@0.4.0'],
    ['install', 'flo-ai@0.4.0', '--no-save-exact', '--save-prefix=^'],
    ['exec', '--yes', '--package=flo-ai@0.4.0', '--', 'flo', 'init'],
  ]);
});

test('run as a global install, flo update installs the new version globally', (t) => {
  const env = setup(t);
  const { code, stdout, calls } = flo(env, { binPath: installGlobally(env) });
  assert.equal(code, 0);
  assert.deepEqual(installs(calls), [['install', '-g', 'flo-ai@0.4.0']]);
  assert.match(stdout, /^Updating the global flo command to 0\.4\.0$/m);
  assert.ok(stdout.endsWith('flo is on 0.4.0.\n'));
});

test('run through npx, nothing is installed globally', (t) => {
  const env = setup(t, { skills: true });
  const { code, calls } = flo(env);
  assert.equal(code, 0);
  assert.ok(!calls.some((call) => call.includes('-g') && call[0] === 'install'));
});

for (const [given, expected, flags] of [
  ['^0.3.0', '^0.4.0', ['--no-save-exact', '--save-prefix=^']],
  ['~0.3.0', '~0.4.0', ['--no-save-exact', '--save-prefix=~']],
  ['0.3.0', '0.4.0', ['--save-exact']],
]) {
  test(`a dependency of ${given} becomes ${expected}, in the same section`, (t) => {
    const env = setup(t, { pkg: { devDependencies: { 'flo-ai': given } } });
    const { code, calls } = flo(env);
    assert.equal(code, 0);
    assert.deepEqual(installs(calls), [['install', 'flo-ai@0.4.0', ...flags]]);
    assert.deepEqual(pkgOf(env.dir), { devDependencies: { 'flo-ai': expected } });
  });
}

test('without a dependency, no package.json or lockfile is created or changed', (t) => {
  const env = setup(t, { pkg: { dependencies: { other: '1.0.0' } }, skills: true });
  const before = readFileSync(join(env.dir, 'package.json'), 'utf8');
  const { code, calls } = flo(env);
  assert.equal(code, 0);
  assert.ok(!calls.some((call) => call[0] === 'install'));
  assert.equal(readFileSync(join(env.dir, 'package.json'), 'utf8'), before);
  assert.ok(!existsSync(join(env.dir, 'package-lock.json')));

  const bare = setup(t, { skills: true });
  assert.equal(flo(bare).code, 0);
  assert.ok(!existsSync(join(bare.dir, 'package.json')));
  assert.ok(!existsSync(join(bare.dir, 'package-lock.json')));
});

for (const spec of ['latest', '*', '>=0.3.0', 'file:../flo', '^0.3']) {
  test(`a dependency of "${spec}" is left alone, and the skills still update`, (t) => {
    const env = setup(t, { pkg: { dependencies: { 'flo-ai': spec } }, skills: true });
    const before = readFileSync(join(env.dir, 'package.json'), 'utf8');
    const { code, stdout, calls } = flo(env);
    assert.equal(code, 0);
    assert.equal(readFileSync(join(env.dir, 'package.json'), 'utf8'), before);
    assert.ok(!calls.some((call) => call[0] === 'install'));
    assert.match(stdout, /Left the project's flo-ai dependency as it is/);
    assert.match(stdout, /by hand/);
    assert.equal(readFileSync(join(env.dir, skillFile), 'utf8'), shippedSkill);
  });
}

test("the skills are updated with the new version's init", (t) => {
  const env = setup(t, { skills: true });
  const { code, stdout, calls } = flo(env);
  assert.equal(code, 0);
  assert.deepEqual(installs(calls), [['exec', '--yes', '--package=flo-ai@0.4.0', '--', 'flo', 'init']]);
  assert.equal(readFileSync(join(env.dir, skillFile), 'utf8'), shippedSkill);
  assert.match(stdout, /^Copied \.agents\/skills\/flo-review$/m, "init's own lines follow");
});

test('without flo skills, the dependency is updated and no skills are installed', (t) => {
  const env = setup(t, { pkg: { dependencies: { 'flo-ai': '^0.3.0' } } });
  mkdirSync(join(env.dir, '.agents', 'skills', 'other'), { recursive: true });
  const { code, calls } = flo(env);
  assert.equal(code, 0);
  assert.equal(pkgOf(env.dir).dependencies['flo-ai'], '^0.4.0');
  assert.ok(!calls.some((call) => call[0] === 'exec'));
  assert.deepEqual(readdirSync(join(env.dir, '.agents', 'skills')), ['other']);
});

test('with nothing to update, flo update points to flo init and asks npm nothing', (t) => {
  const env = setup(t);
  const { code, stdout, stderr, calls } = flo(env);
  assert.equal(code, 1);
  assert.equal(stdout, '');
  assert.match(stderr, /flo init/);
  assert.deepEqual(views(calls), []);
  assert.deepEqual(installs(calls), []);
  assert.deepEqual(readdirSync(env.dir), []);
});

test("when npm can't say which version is latest, nothing changes", (t) => {
  const env = setup(t, { pkg: { dependencies: { 'flo-ai': '^0.3.0' } }, skills: true });
  const before = readFileSync(join(env.dir, 'package.json'), 'utf8');
  const { code, calls } = flo(env, { fail: 'view' });
  assert.equal(code, 1);
  assert.deepEqual(installs(calls), []);
  assert.equal(readFileSync(join(env.dir, 'package.json'), 'utf8'), before);
  assert.equal(readFileSync(join(env.dir, skillFile), 'utf8'), 'an older copy\n');
});

test('when the dependency fails to install, flo update stops before the skills', (t) => {
  const env = setup(t, { pkg: { dependencies: { 'flo-ai': '^0.3.0' } }, skills: true });
  const { code, stdout, stderr, calls } = flo(env, { fail: 'install' });
  assert.equal(code, 1);
  assert.match(stderr, /failed while updating the project's flo-ai dependency/);
  assert.match(stderr, /Already updated: nothing\./);
  assert.ok(!calls.some((call) => call[0] === 'exec'));
  assert.equal(readFileSync(join(env.dir, skillFile), 'utf8'), 'an older copy\n');
  assert.doesNotMatch(stdout, /flo is on/);
});

test('when a later step fails, stderr says what was already updated', (t) => {
  const env = setup(t, { pkg: { dependencies: { 'flo-ai': '^0.3.0' } }, skills: true });
  const { code, stderr } = flo(env, { fail: 'exec', binPath: installGlobally(env) });
  assert.equal(code, 1);
  assert.match(stderr, /failed while updating the project's flo skills/);
  assert.match(stderr, /Already updated: the global flo command and the project's flo-ai dependency\./);
});

test('a successful update reports each step and ends with the version', (t) => {
  const env = setup(t, { pkg: { dependencies: { 'flo-ai': '^0.3.0' } }, skills: true });
  const { code, stdout } = flo(env);
  assert.equal(code, 0);
  assert.match(stdout, /^Updating the project's flo-ai dependency to 0\.4\.0$/m);
  assert.match(stdout, /^Updating the project's flo skills to 0\.4\.0$/m);
  assert.ok(stdout.endsWith('flo is on 0.4.0.\n'));
});

test('flo update takes no arguments and writes nothing', (t) => {
  const env = setup(t, { pkg: { dependencies: { 'flo-ai': '^0.3.0' } }, skills: true });
  const before = readFileSync(join(env.dir, 'package.json'), 'utf8');
  const { code, stderr, calls } = flo(env, { args: ['update', 'extra'] });
  assert.equal(code, 1);
  assert.ok(stderr.startsWith('Unknown argument: update extra\n'));
  assert.deepEqual(calls, []);
  assert.equal(readFileSync(join(env.dir, 'package.json'), 'utf8'), before);
  assert.equal(readFileSync(join(env.dir, skillFile), 'utf8'), 'an older copy\n');
});
