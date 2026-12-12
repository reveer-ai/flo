import { test } from 'node:test';
import assert from 'node:assert/strict';
import { release } from '../scripts/release.js';

const HEAD = 'abc123';

// What `npm view flo-ai versions dist-tags --json` printed on 2026-12-12: npm 11
// gave an object, npm 12 wraps it in an array.
const NPM_11 = `{
  "versions": [
    "0.0.0-stage",
    "0.0.1",
    "0.1.0",
    "0.2.0",
    "0.2.1",
    "0.3.0"
  ],
  "dist-tags": {
    "latest": "0.3.0"
  }
}
`;
const NPM_12 = `[
  {
    "versions": [
      "0.0.0-stage",
      "0.0.1",
      "0.1.0",
      "0.2.0",
      "0.2.1",
      "0.3.0"
    ],
    "dist-tags": {
      "latest": "0.3.0"
    }
  }
]
`;

// How each npm version shapes its answer, given what the registry holds.
const SHAPES = {
  'npm 11': (answer) => JSON.stringify(answer, null, 2),
  'npm 12': (answer) => JSON.stringify([answer], null, 2),
};

// A fake npm registry, git remote and GitHub, answering the commands
// scripts/release.js runs. It records every call, and changes its state the
// way the real thing would.
function world({ versions = [], latest, tags = {}, releases = [], publishFails = false, npm = 'npm 11', view } = {}) {
  const state = { versions: [...versions], latest, tags: { ...tags }, releases: [...releases] };
  const calls = [];
  const ok = (stdout = '') => ({ status: 0, stdout, stderr: '' });
  const err = (stderr) => ({ status: 1, stdout: '', stderr });

  function exec(cmd, args) {
    calls.push([cmd, ...args].join(' '));
    const [sub, ...rest] = args;
    if (cmd === 'npm' && sub === 'view') {
      if (view !== undefined) return ok(view);
      if (state.versions.length === 0) return { status: 1, stdout: '{"error":{"code":"E404"}}', stderr: 'npm error code E404' };
      return ok(SHAPES[npm]({ versions: state.versions, 'dist-tags': { latest: state.latest } }));
    }
    if (cmd === 'npm' && sub === 'publish') {
      if (publishFails) return err('npm error code ENEEDAUTH');
      state.published = true;
      return ok();
    }
    if (cmd === 'git' && sub === 'ls-remote') {
      const ref = rest.at(-1);
      const name = ref.replace('refs/tags/', '');
      return ok(state.tags[name] ? `${state.tags[name]}\t${ref}\n` : '');
    }
    if (cmd === 'git' && sub === 'rev-parse') return ok(`${HEAD}\n`);
    if (cmd === 'git' && sub === 'tag') {
      state.localTag = { name: rest[0], commit: rest[1] };
      return ok();
    }
    if (cmd === 'git' && sub === 'push') {
      const name = rest[1].replace('refs/tags/', '');
      assert.equal(state.localTag?.name, name, 'pushes the tag it just created');
      state.tags[name] = state.localTag.commit;
      return ok();
    }
    if (cmd === 'gh' && sub === 'release' && rest[0] === 'view') {
      return state.releases.includes(rest[1]) ? ok('{}') : err('release not found');
    }
    if (cmd === 'gh' && sub === 'release' && rest[0] === 'create') {
      state.releases.push(rest[1]);
      state.releaseArgs = rest;
      return ok();
    }
    throw new Error(`unexpected command: ${cmd} ${args.join(' ')}`);
  }

  const logs = [];
  return { state, calls, exec, logs, log: (line) => logs.push(line) };
}

const has = (w, prefix) => w.calls.some((call) => call.startsWith(prefix));

for (const npm of Object.keys(SHAPES)) {
  test(`${npm}: a bumped version is published with provenance as latest, tagged and released`, () => {
    const w = world({ npm, versions: ['0.1.0'], latest: '0.1.0' });
    release({ name: 'flo-ai', version: '0.2.0', exec: w.exec, log: w.log });

    const publish = w.calls.find((call) => call.startsWith('npm publish'));
    assert.ok(publish, 'publishes');
    assert.match(publish, /--provenance/);
    assert.doesNotMatch(publish, /--tag/, 'no dist-tag, so it becomes latest');
    assert.equal(w.state.tags['v0.2.0'], HEAD, 'tag points at the pushed commit');
    assert.deepEqual(w.state.releaseArgs, ['create', 'v0.2.0', '--title', 'v0.2.0', '--generate-notes', '--verify-tag']);
  });

  test(`${npm}: the first version of a package that does not exist yet is published`, () => {
    const w = world({ npm });
    release({ name: 'flo-ai', version: '0.1.0', exec: w.exec, log: w.log });
    assert.ok(w.state.published);
    assert.equal(w.state.tags['v0.1.0'], HEAD);
    assert.ok(w.state.releases.includes('v0.1.0'));
  });

  test(`${npm}: a version already on npm, tagged and released, does nothing`, () => {
    const w = world({ npm, versions: ['0.1.0'], latest: '0.1.0', tags: { 'v0.1.0': 'old' }, releases: ['v0.1.0'] });
    release({ name: 'flo-ai', version: '0.1.0', exec: w.exec, log: w.log });

    assert.ok(!has(w, 'npm publish'));
    assert.ok(!has(w, 'git tag') && !has(w, 'git push'));
    assert.ok(!has(w, 'gh release create'));
    assert.equal(w.state.tags['v0.1.0'], 'old', 'an existing tag is never moved');
    assert.ok(w.logs.some((line) => /already on npm/.test(line)), 'says the version is already on npm');
  });

  test(`${npm}: a version lower than latest fails before anything is published or tagged`, () => {
    const w = world({ npm, versions: ['0.1.0', '0.2.0'], latest: '0.2.0' });
    assert.throws(
      () => release({ name: 'flo-ai', version: '0.1.5', exec: w.exec, log: w.log }),
      /lower than npm's latest \(0\.2\.0\)/,
    );
    assert.ok(!has(w, 'npm publish') && !has(w, 'git tag') && !has(w, 'gh release create'));
  });

  test(`${npm}: a version is compared numerically, not as text`, () => {
    const w = world({ npm, versions: ['0.9.0'], latest: '0.9.0' });
    release({ name: 'flo-ai', version: '0.10.0', exec: w.exec, log: w.log });
    assert.ok(w.state.published);
  });

  test(`${npm}: published but not tagged: a rerun tags and releases without publishing again`, () => {
    const w = world({ npm, versions: ['0.1.0', '0.2.0'], latest: '0.2.0' });
    release({ name: 'flo-ai', version: '0.2.0', exec: w.exec, log: w.log });

    assert.ok(!has(w, 'npm publish'));
    assert.equal(w.state.tags['v0.2.0'], HEAD);
    assert.ok(w.state.releases.includes('v0.2.0'));
  });

  test(`${npm}: tagged but not released: a rerun only creates the release`, () => {
    const w = world({ npm, versions: ['0.2.0'], latest: '0.2.0', tags: { 'v0.2.0': HEAD } });
    release({ name: 'flo-ai', version: '0.2.0', exec: w.exec, log: w.log });

    assert.ok(!has(w, 'npm publish') && !has(w, 'git tag') && !has(w, 'git push'));
    assert.ok(w.state.releases.includes('v0.2.0'));
  });
}

for (const version of ['0.2.0-beta.1', '1.0', 'v1.0.0', '1.0.0+build']) {
  test(`a version that isn't plain major.minor.patch fails: ${version}`, () => {
    const w = world({ versions: ['0.1.0'], latest: '0.1.0' });
    assert.throws(() => release({ name: 'flo-ai', version, exec: w.exec, log: w.log }), /isn't plain major\.minor\.patch/);
    assert.deepEqual(w.calls, [], 'runs nothing');
  });
}

test('a failed publish fails the run with no tag or release', () => {
  const w = world({ versions: ['0.0.1'], latest: '0.0.1', publishFails: true });
  assert.throws(() => release({ name: 'flo-ai', version: '0.1.0', exec: w.exec, log: w.log }), /ENEEDAUTH/);
  assert.ok(!has(w, 'git tag') && !has(w, 'git push') && !has(w, 'gh release create'));
  assert.deepEqual(w.state.tags, {});
});

test('a registry error other than not-found fails the run before publishing', () => {
  const calls = [];
  const exec = (cmd, args) => {
    calls.push(`${cmd} ${args.join(' ')}`);
    return { status: 1, stdout: '', stderr: 'npm error code ETIMEDOUT' };
  };
  assert.throws(() => release({ name: 'flo-ai', version: '0.1.0', exec, log: () => {} }), /ETIMEDOUT/);
  assert.equal(calls.length, 1);
});

test('nothing is committed back to main', () => {
  const w = world({ versions: ['0.1.0'], latest: '0.1.0' });
  release({ name: 'flo-ai', version: '0.2.0', exec: w.exec, log: w.log });
  assert.ok(!has(w, 'git commit'));
  const pushes = w.calls.filter((call) => call.startsWith('git push'));
  assert.deepEqual(pushes, ['git push origin refs/tags/v0.2.0'], 'pushes only the tag');
});

for (const [npm, view] of [['npm 11', NPM_11], ['npm 12', NPM_12]]) {
  test(`${npm}'s real answer: a version npm has is not published again`, () => {
    const w = world({ view, tags: { 'v0.3.0': 'old' }, releases: ['v0.3.0'] });
    release({ name: 'flo-ai', version: '0.3.0', exec: w.exec, log: w.log });
    assert.ok(!has(w, 'npm publish'));
    assert.ok(w.logs.some((line) => /already on npm/.test(line)));
  });

  test(`${npm}'s real answer: a version lower than latest is refused`, () => {
    const w = world({ view });
    assert.throws(() => release({ name: 'flo-ai', version: '0.2.5', exec: w.exec, log: w.log }), /lower than npm's latest \(0\.3\.0\)/);
    assert.ok(!has(w, 'npm publish'));
  });
}

test('a single published version, which npm prints as a string, is read as a list', () => {
  const w = world({ view: JSON.stringify([{ versions: '0.1.0', 'dist-tags': { latest: '0.1.0' } }]) });
  release({ name: 'flo-ai', version: '0.1.0', exec: w.exec, log: w.log });
  assert.ok(!has(w, 'npm publish'));
});

for (const [what, view] of [
  ['an empty array', '[]'],
  ['an array of two packages', JSON.stringify([{ versions: ['0.1.0'], 'dist-tags': { latest: '0.1.0' } }, { versions: ['0.1.0'], 'dist-tags': { latest: '0.1.0' } }])],
  ['an object with no versions', JSON.stringify({ 'dist-tags': { latest: '0.1.0' } })],
  ['an object with no latest', JSON.stringify({ versions: ['0.1.0'] })],
  ['a bare string', '"0.1.0"'],
  ['null', 'null'],
  ['text that is not JSON', 'npm notice something changed'],
]) {
  test(`an answer the release can't read fails before anything is published: ${what}`, () => {
    const w = world({ view });
    assert.throws(
      () => release({ name: 'flo-ai', version: '0.2.0', exec: w.exec, log: w.log }),
      (error) => /couldn't read npm's answer/.test(error.message) && error.message.includes(view),
    );
    assert.ok(!has(w, 'npm publish') && !has(w, 'git tag') && !has(w, 'gh release create'));
  });
}
