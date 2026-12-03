import assert from 'node:assert/strict';
import {execa} from 'execa';
import {fileURLToPath} from 'node:url';
import test from 'node:test';

const bin = new URL('../bin/chex.js', import.meta.url);
const pkg = fileURLToPath(new URL('../package.json', import.meta.url));

test('stdin', async t => {
  const {stdout} = await execa(bin, {node: true, input: 'foo'});
  t.assert.snapshot(stdout);
});

test('no pager', async t => {
  const {stdout} = await execa(bin, {node: true, input: 'foo', env: {PAGER: undefined}});
  t.assert.snapshot(stdout);
});

test('less as pager', async t => {
  const {stdout} = await execa(bin, {node: true, input: 'foo', env: {PAGER: 'less -REX'}});
  t.assert.snapshot(stdout);
});

test('multiple files', async () => {
  const {stdout} = await execa(bin, [pkg, pkg], {node: true});
  assert(stdout.includes(pkg));
});
