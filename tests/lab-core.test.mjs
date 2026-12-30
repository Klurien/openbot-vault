import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import * as lab from '../site/assets/js/lab-core.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const templates = {
  eo: readFileSync(resolve(ROOT, 'site/lab/templates/even-odd.xml'), 'utf8'),
  rf: readFileSync(resolve(ROOT, 'site/lab/templates/rise-fall.xml'), 'utf8'),
};
const index = JSON.parse(readFileSync(resolve(ROOT, 'site/data/lab-index.json'), 'utf8'));
const records = lab.parseRecords(index.records);

function fnvLocal(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

test('index has exactly 100,000 unique 8-char records, 25,000 per family', () => {
  assert.equal(records.length, 1000000);
  assert.equal(new Set(records).size, 1000000);
  const counts = {};
  for (const r of records) {
    assert.equal(r.length, 8);
    assert.match(r, /^[EROM][0-9a-z][0-9a-z][0-9a-z][0-9a-z][0-9a-z][0-9a-z][12]$/);
    counts[r[0]] = (counts[r[0]] || 0) + 1;
  }
  assert.deepEqual(counts, { E: 250000, R: 250000, O: 250000, M: 250000 });
  assert.equal(lab.idForIndex(0), 'DV-000001');
  assert.equal(lab.idForIndex(999999), 'DV-1000000');
  assert.equal(lab.indexForId('DV-050001'), 50000);
  assert.equal(lab.indexForId('50001'), 50000);
  assert.equal(lab.indexForId('DV-1000001'), -1);
  assert.equal(lab.indexForId('hello'), -1);
});

test('the committed index is exactly what the documented algorithm produces', () => {
  const built = lab.buildIndex();
  assert.equal(built.total, 1000000);
  assert.equal(built.records, index.records);
  assert.deepEqual(built.report, index.report);
  assert.equal(lab.TOTAL, 1000000);
  assert.equal(lab.PER_FAMILY, 250000);
});

test('every preset decodes and respects the risk filters (stop loss >= 2x stake, take profit <= stop loss)', () => {
  let seen = 0;
  for (let i = 0; i < records.length; i += 1) {
    const p = lab.decodeRecord(records[i], i);
    assert.ok(p.stopLoss >= 2 * p.stake, `SL filter failed for ${p.id}: ${p.stopLoss} < 2 x ${p.stake}`);
    assert.ok(p.takeProfit <= p.stopLoss, `TP filter failed for ${p.id}`);
    assert.ok(lab.DURATIONS.includes(p.duration));
    assert.ok(lab.STAKES.includes(p.stake));
    assert.ok(lab.TAKE_PROFITS.includes(p.takeProfit));
    assert.ok(lab.STOP_LOSSES.includes(p.stopLoss));
    assert.ok([1, 2].includes(p.side));
    assert.equal(p.id, lab.idForIndex(i));
    assert.equal(p.record, records[i]);
    seen += 1;
  }
  assert.equal(seen, 1000000);
});

test('selection is the hash-sorted top 25,000 of each family space', () => {
  // Re-derive the EO and RF spaces independently with the local FNV implementation.
  const space = lab.comboCounts();
  assert.equal(space.perVariantCombos, 487);
  assert.equal(space.symbolDurationSide, 532);
  assert.equal(space.rawPerVariant, 259084);

  for (const code of ['E', 'R']) {
    const fam = lab.FAMILY_BY_CODE[code];
    const all = [];
    for (let v = 0; v < fam.variants.length; v += 1) {
      for (let s = 0; s < lab.SYMBOLS.length; s += 1) for (let d = 0; d < lab.DURATIONS.length; d += 1) for (let k = 0; k < lab.STAKES.length; k += 1) for (let p = 0; p < lab.TAKE_PROFITS.length; p += 1) for (let l = 0; l < lab.STOP_LOSSES.length; l += 1) {
        for (const side of [1, 2]) {
          if (!(Math.round(lab.STOP_LOSSES[l] * 100) >= 2 * Math.round(lab.STAKES[k] * 100) && lab.TAKE_PROFITS[p] <= lab.STOP_LOSSES[l])) continue;
          const key = `${code}|${v}|${s}|${d}|${k}|${p}|${l}|${side}`;
          all.push({ h: fnvLocal(key), key, rec: code + [v, s, d, k, p, l].map((n) => n.toString(36)).join('') + String(side) });
        }
      }
    }
    assert.equal(all.length, 259084);
    all.sort((a, b) => (a.h - b.h) || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
    const expected = all.slice(0, 250000).map((c) => c.rec);
    const actual = records.filter((r) => r[0] === code);
    assert.deepEqual(actual, expected);
    assert.equal(all[249999].h, index.report[code].cutoffHash);
  }
  // O and M draw from spaces larger than 25,000
  assert.ok(index.report.O.combinations > 250000);
  assert.ok(index.report.M.combinations > 250000);
  assert.equal(index.report.O.selected, 250000);
  assert.equal(index.report.M.selected, 250000);
});

test('filters work on records and ID lookup', () => {
  const eo = lab.filterIndices(records, { family: 'E' });
  assert.equal(eo.length, 250000);
  const md = lab.filterIndices(records, { family: 'M', variantIdx: 0 });
  assert.ok(md.length > 0);
  for (const i of md.slice(0, 50)) assert.equal(lab.decodeRecord(records[i], i).variant.prediction, 0);
  const first = lab.decodeRecord(records[0], 0);
  const byId = lab.filterIndices(records, { q: first.id });
  assert.deepEqual(byId, [0]);
  const byIdWrongFilter = lab.filterIndices(records, { q: first.id, family: 'R' });
  assert.deepEqual(byIdWrongFilter, []);
  assert.deepEqual(lab.filterIndices(records, { q: 'nonsense' }), []);
});

test('templates are flat-stake (no recovery branch, no compounding variables)', () => {
  for (const tpl of [templates.eo, templates.rf]) {
    assert.ok(!/Recovery Multiplier|Max Stake|IfStreak|RecoverMul/.test(tpl));
    assert.ok(/WinResetStake/.test(tpl));
  }
});

test('XML generation covers every family, variant and starting side and is well formed', () => {
  const haveXmllint = spawnSync('xmllint', ['--version']).status === 0 || spawnSync('which', ['xmllint']).status === 0;
  let n = 0;
  for (const fam of lab.FAMILIES) {
    for (let v = 0; v < fam.variants.length; v += 1) {
      for (const side of [1, 2]) {
        const i = records.findIndex((r) => r[0] === fam.code && parseInt(r[1], 36) === v && Number(r[7]) === side);
        assert.ok(i >= 0, `no preset for ${fam.code} v${v} side ${side}`);
        const preset = lab.decodeRecord(records[i], i);
        const xml = lab.xmlForPreset(preset, templates);
        n += 1;
        // metadata comment
        assert.ok(xml.includes(`OpenBot Vault Lab preset ${preset.id}`));
        assert.ok(!/--[^>]/.test(xml.match(/<!--[\s\S]*?-->/)[0].slice(4, -3)), 'comment must not contain --');
        // market, duration, stake, limits, side
        assert.ok(xml.includes(`<field name="SYMBOL_LIST">${preset.symbol.code}</field>`));
        const pfx = fam.code === 'E' ? 'ppeo' : 'pprf';
        assert.ok(new RegExp(`id="${pfx}DurationNum">\\s*<field name="NUM">${preset.duration}</field>`).test(xml));
        assert.ok(new RegExp(`id="${pfx}NumBase">\\s*<field name="NUM">${preset.stake}</field>`).test(xml));
        assert.ok(new RegExp(`id="${pfx}NumTakeProfit">\\s*<field name="NUM">${preset.takeProfit}</field>`).test(xml));
        assert.ok(new RegExp(`id="${pfx}NumMaxLoss">\\s*<field name="NUM">${preset.stopLoss}</field>`).test(xml));
        assert.ok(new RegExp(`id="${pfx}NumSide1">\\s*<field name="NUM">${preset.side}</field>`).test(xml));
        assert.ok(!/Recovery Multiplier|Max Stake/.test(xml));
        // purchase contracts
        assert.ok(xml.includes(`<field name="PURCHASE_LIST">${preset.variant.a}</field>`));
        assert.ok(xml.includes(`<field name="PURCHASE_LIST">${preset.variant.b}</field>`));
        // digit mechanics
        if (familyUsesPrediction(fam.code)) {
          assert.ok(xml.includes('has_prediction="true"'));
          assert.ok(new RegExp(`id="pprfPrediction">\\s*<field name="NUM">${preset.prediction}</field>`).test(xml));
          assert.ok(xml.includes(`<field name="TRADETYPECAT_LIST">digits</field>`));
          assert.ok(xml.includes(`<field name="TRADETYPE_LIST">${fam.key}</field>`));
        } else {
          assert.ok(xml.includes('has_prediction="false"'));
          assert.ok(!xml.includes('pprfPrediction'));
        }
        if (haveXmllint) {
          const r = spawnSync('xmllint', ['--noout', '-'], { input: xml, encoding: 'utf8' });
          assert.equal(r.status, 0, `xmllint failed for ${preset.id}: ${r.stderr}`);
        }
      }
    }
  }
  assert.equal(n, 2 * (1 + 1 + 6 + 10));
});

function familyUsesPrediction(code) {
  return code === 'O' || code === 'M';
}

test('stratified sample of presets generate distinct, valid XML', () => {
  const sample = [];
  for (let i = 0; i < 1000000; i += 9973) sample.push(i);
  sample.push(249999, 250000, 499999, 500000, 749999, 750000, 999999);
  let prev = null;
  for (const i of sample) {
    const preset = lab.decodeRecord(records[i], i);
    const xml = lab.xmlForPreset(preset, templates);
    assert.notEqual(xml, prev);
    prev = xml;
    assert.ok(xml.startsWith('<?xml') || xml.startsWith('<xml'));
    assert.ok(xml.includes(`<field name="NUM">${preset.duration}</field>`));
  }
});

test('the committed lab-index.json matches the source templates metadata', () => {
  assert.equal(index.size, 8);
  assert.equal(index.total, 1000000);
  assert.equal(index.perFamily, 250000);
  assert.equal(index.space.perVariantCombos, 487);
  assert.equal(existsSync(resolve(ROOT, 'site/lab/templates/even-odd.xml')), true);
  assert.equal(existsSync(resolve(ROOT, 'site/lab/templates/rise-fall.xml')), true);
});
