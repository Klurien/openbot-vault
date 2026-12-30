#!/usr/bin/env node
/**
 * Build site/data/lab-index.json from the deterministic Bot Lab algorithm.
 * Run: node scripts/build_lab_index.mjs
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildIndex, FAMILIES, SYMBOLS, DURATIONS, STAKES, TAKE_PROFITS, STOP_LOSSES, comboCounts, TOTAL,
} from '../site/assets/js/lab-core.js';

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(here, '../site/data/lab-index.json');
const started = Date.now();
const index = buildIndex();
if (index.total < 1) throw new Error(`No records built`);
console.log('TOTAL target', TOTAL, 'actual', index.total);
const ids = new Set();
for (const rec of index.records.split('\n')) {
  if (rec.length !== index.size) throw new Error(`Bad record length: ${rec}`);
  if (ids.has(rec)) throw new Error(`Duplicate record: ${rec}`);
  ids.add(rec);
}
const payload = {
  generated: '2026-12-30',
  algorithm: 'fnv1a32(canonical key) ascending, first 25000 per family',
  total: index.total,
  perFamily: TOTAL / FAMILIES.length,
  size: index.size,
  report: index.report,
  space: comboCounts(),
  records: index.records,
};
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(payload));
console.log('wrote', out, 'in', Date.now() - started, 'ms');
console.log('report', JSON.stringify(index.report));
console.log('space', JSON.stringify(payload.space));
console.log('bytes', JSON.stringify(payload).length, 'symbols', SYMBOLS.length, 'durations', DURATIONS.length, 'stakes', STAKES.length, 'tp', TAKE_PROFITS.length, 'sl', STOP_LOSSES.length);
