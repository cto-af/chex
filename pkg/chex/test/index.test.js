import assert from 'node:assert/strict';
import {hexDump} from '../lib/index.js';
import {test} from 'node:test';

test('defaults', t => {
  t.assert.snapshot(hexDump(''));
  t.assert.snapshot(hexDump('0123456789abcdef')); // One full line
  t.assert.snapshot(hexDump('0123456789abcdef0')); // Wrap to next line
  t.assert.snapshot(hexDump([0x61, 0x62, 0x63])); // Plain array
  t.assert.snapshot(hexDump(new Uint8Array([0x61, 0x62, 0x63])));
  t.assert.snapshot(hexDump(new Uint16Array([0x61, 0x62, 0x63])));

  assert.throws(() => hexDump());
  assert.throws(() => hexDump(null));
  assert.throws(() => hexDump({}));
});

test('encoding', t => {
  t.assert.snapshot(hexDump('\u{1F4A9}', {
    encoding: 'utf8',
  }));
  t.assert.snapshot(hexDump('012345678', {
    encoding: 'utf16',
  }));
  t.assert.snapshot(hexDump('012345678', {
    encoding: 'utf16be',
  }));
  assert.throws(() => hexDump('', {encoding: 'unknown'}));
});

test('dots', t => {
  t.assert.snapshot(hexDump('\x00', {dots: false})); // Fewer dots
  t.assert.snapshot(hexDump('\x00', {dots: true})); // More dots
});

test('colors', t => {
  t.assert.snapshot(hexDump('0\n1', {colors: true}));
});

test('decode', t => {
  const te = new TextEncoder();
  const poo = te.encode('\u{1F4A9}');
  t.assert.snapshot(hexDump(poo, {decode: true}));

  // Get continuation msg
  const oo = new Uint8Array([0x9F, 0x92, 0xA9, 0x61]);
  t.assert.snapshot(hexDump(oo, {decode: true}));
});
