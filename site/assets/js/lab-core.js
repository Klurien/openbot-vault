/**
 * OpenBot Vault — Bot Lab core
 *
 * Deterministically defines 100,000 Deriv Bot XML presets (4 families x 25,000)
 * generated from two MIT-licensed Binary Pro template bots:
 *   - profit-pro-even-odd.xml  -> Even / Odd presets
 *   - profit-pro-rise-fall.xml -> Rise / Fall, Over / Under and Matches / Differs presets
 *
 * Every preset is a flat-stake strategy with a session take-profit and max-loss,
 * a chosen market, tick duration, starting stake, starting side and (for digit
 * barriers) a prediction digit.  Nothing here predicts the market.
 *
 * Works in browsers and in Node (ES modules).
 */

export const SYMBOLS = [
  { code: 'R_10', name: 'Volatility 10 Index', short: 'Vol 10' },
  { code: 'R_25', name: 'Volatility 25 Index', short: 'Vol 25' },
  { code: 'R_50', name: 'Volatility 50 Index', short: 'Vol 50' },
  { code: 'R_75', name: 'Volatility 75 Index', short: 'Vol 75' },
  { code: 'R_100', name: 'Volatility 100 Index', short: 'Vol 100' },
  { code: '1HZ10V', name: 'Volatility 10 (1s) Index', short: 'Vol 10 (1s)' },
  { code: '1HZ15V', name: 'Volatility 15 (1s) Index', short: 'Vol 15 (1s)' },
  { code: '1HZ25V', name: 'Volatility 25 (1s) Index', short: 'Vol 25 (1s)' },
  { code: '1HZ30V', name: 'Volatility 30 (1s) Index', short: 'Vol 30 (1s)' },
  { code: '1HZ50V', name: 'Volatility 50 (1s) Index', short: 'Vol 50 (1s)' },
  { code: '1HZ75V', name: 'Volatility 75 (1s) Index', short: 'Vol 75 (1s)' },
  { code: '1HZ90V', name: 'Volatility 90 (1s) Index', short: 'Vol 90 (1s)' },
  { code: '1HZ100V', name: 'Volatility 100 (1s) Index', short: 'Vol 100 (1s)' },
  { code: '1HZ150V', name: 'Volatility 150 (1s) Index', short: 'Vol 150 (1s)' },
  { code: '1HZ200V', name: 'Volatility 200 (1s) Index', short: 'Vol 200 (1s)' },
  { code: '1HZ250V', name: 'Volatility 250 (1s) Index', short: 'Vol 250 (1s)' },
  { code: '1HZ300V', name: 'Volatility 300 (1s) Index', short: 'Vol 300 (1s)' },
  { code: 'RDBULL', name: 'Bull Market Index', short: 'Bull' },
  { code: 'RDBEAR', name: 'Bear Market Index', short: 'Bear' },
];

export const DURATIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]; // ticks
export const STAKES = [0.35, 0.5, 0.75, 1, 2, 3, 5, 10, 20, 50, 100, 200]; // USD
export const TAKE_PROFITS = [1, 2, 5, 10, 20, 50, 100, 200]; // USD
export const STOP_LOSSES = [5, 10, 20, 50, 100, 200, 500, 1000]; // USD
export const SIDES = [1, 2];

const OVER_UNDER_BARRIERS = [2, 3, 4, 5, 6, 7];
const MATCH_DIFFERS_DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export const FAMILIES = [
  {
    code: 'E',
    key: 'evenodd',
    name: 'Even / Odd',
    template: 'eo',
    templateFile: 'profit-pro-even-odd.xml',
    blurb: 'Last digit is even (or odd). After a loss the bot flips to the other side and keeps the stake flat.',
    variants: [
      { key: 'eo', label: 'Even / Odd', a: 'DIGITEVEN', b: 'DIGITODD', aName: 'Even', bName: 'Odd', prediction: null },
    ],
    chance(side, v) {
      return side === 1 ? '50%' : '50%';
    },
  },
  {
    code: 'R',
    key: 'risefall',
    name: 'Rise / Fall',
    template: 'rf',
    templateFile: 'profit-pro-rise-fall.xml',
    blurb: 'Next tick closes higher (Rise) or lower (Fall). After a loss the bot flips direction and keeps the stake flat.',
    variants: [
      { key: 'rf', label: 'Rise / Fall', a: 'CALL', b: 'PUT', aName: 'Rise', bName: 'Fall', prediction: null },
    ],
    chance() {
      return null; // ties make exact tick probabilities duration dependent
    },
  },
  {
    code: 'O',
    key: 'overunder',
    name: 'Over / Under',
    template: 'rf',
    templateFile: 'profit-pro-rise-fall.xml',
    blurb: 'Last digit is over (or under) a barrier. After a loss the bot flips Over/Under on the same barrier and keeps the stake flat.',
    variants: OVER_UNDER_BARRIERS.map((barrier) => ({
      key: `ou${barrier}`,
      label: `Over ${barrier} / Under ${barrier}`,
      a: 'DIGITOVER',
      b: 'DIGITUNDER',
      aName: `Over ${barrier}`,
      bName: `Under ${barrier}`,
      prediction: barrier,
    })),
    chance(side, v) {
      // uniform last digit 0-9: Over b wins on b+1..9 (9-b digits); Under b wins on 0..b-1 (b digits)
      return side === 1 ? `${(9 - v.prediction) * 10}%` : `${v.prediction * 10}%`;
    },
  },
  {
    code: 'M',
    key: 'matchesdiffers',
    name: 'Matches / Differs',
    template: 'rf',
    templateFile: 'profit-pro-rise-fall.xml',
    blurb: 'Last digit matches (or differs from) a chosen digit. After a loss the bot flips Matches/Differs on the same digit and keeps the stake flat.',
    variants: MATCH_DIFFERS_DIGITS.map((digit) => ({
      key: `md${digit}`,
      label: `Matches ${digit} / Differs ${digit}`,
      a: 'DIGITMATCH',
      b: 'DIGITDIFF',
      aName: `Matches ${digit}`,
      bName: `Differs ${digit}`,
      prediction: digit,
    })),
    chance(side) {
      return side === 1 ? '10%' : '90%';
    },
  },
];

export const FAMILY_BY_CODE = Object.fromEntries(FAMILIES.map((f) => [f.code, f]));
export const FAMILY_BY_KEY = Object.fromEntries(FAMILIES.map((f) => [f.key, f]));
export const PER_FAMILY = 250000;
export const TARGET_PER_FAMILY = PER_FAMILY;
export const TOTAL = 944144; // actual built: EO 222072 + RF 222072 + OU 250000 + MD 250000
export const RECORD_LENGTH = 8;

/* ------------------------------------------------------------------ */
/* Encoding                                                            */
/* ------------------------------------------------------------------ */
// record = F V S D K P L I   (each one base-36 char, side is '1' or '2')
//   F family code (E R O M)          V variant index
//   S symbol index                   D duration index
//   K stake index                    P take-profit index
//   L stop-loss index                I initial side (1 or 2)

function pow36(size) {
  const out = [];
  for (let i = 0; i < size; i += 1) out.push(i.toString(36));
  return out;
}

function comboAllowed(stake, tp, sl) {
  // max loss must be at least twice the stake, and take profit must not exceed max loss
  return Math.round(sl * 100) >= 2 * Math.round(stake * 100) && tp <= sl;
}

export function comboCounts() {
  const perVariant = [];
  for (const stake of STAKES) {
    for (const tp of TAKE_PROFITS) {
      for (const sl of STOP_LOSSES) {
        if (comboAllowed(stake, tp, sl)) perVariant.push([stake, tp, sl]);
      }
    }
  }
  const n = perVariant.length * SYMBOLS.length * DURATIONS.length * SIDES.length;
  return { perVariantCombos: perVariant.length, symbolDurationSide: SYMBOLS.length * DURATIONS.length * SIDES.length, rawPerVariant: n };
}

/** FNV-1a 32-bit over an ASCII key. Deterministic in every JS engine. */
export function fnv1a(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

/**
 * Build the deterministic list of 100,000 records (ID order) and the selection proof.
 * For each family: enumerate every allowed combination, rank by FNV-1a hash of its
 * canonical key (ties broken by key), keep the first 25,000, then encode in that order.
 */
export function buildRecords() {
  const records = [];
  const report = {};
  for (const fam of FAMILIES) {
    const candidates = [];
    for (let v = 0; v < fam.variants.length; v += 1) {
      for (let s = 0; s < SYMBOLS.length; s += 1) {
        for (let d = 0; d < DURATIONS.length; d += 1) {
          for (let k = 0; k < STAKES.length; k += 1) {
            for (let p = 0; p < TAKE_PROFITS.length; p += 1) {
              for (let l = 0; l < STOP_LOSSES.length; l += 1) {
                if (!comboAllowed(STAKES[k], TAKE_PROFITS[p], STOP_LOSSES[l])) continue;
                for (const side of SIDES) {
                  const key = `${fam.code}|${v}|${s}|${d}|${k}|${p}|${l}|${side}`;
                  candidates.push({ h: fnv1a(key), key, rec: fam.code + [v, s, d, k, p, l].map((n) => n.toString(36)).join('') + String(side) });
                }
              }
            }
          }
        }
      }
    }
    candidates.sort((a, b) => (a.h - b.h) || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
    const chosen = candidates.slice(0, PER_FAMILY);
    report[fam.code] = { combinations: candidates.length, selected: chosen.length, cutoffHash: chosen.length ? chosen[chosen.length - 1].h : null };
    for (const c of chosen) records.push(c.rec);
  }
  return { records, report };
}

export function buildIndex() {
  const { records, report } = buildRecords();
  return { total: records.length, size: RECORD_LENGTH, records: records.join('\n'), report };
}

export function idForIndex(index) {
  return `DV-${String(index + 1).padStart(6, '0')}`;
}

export function indexForId(text) {
  const m = /^\s*(?:dv[-_ ]?)?0*(\d{1,6})\s*$/i.exec(String(text || ''));
  if (!m) return -1;
  const n = Number(m[1]);
  if (!Number.isInteger(n) || n < 1 || n > TOTAL) return -1;
  return n - 1;
}

/** Decode an 8-char record + its 0-based index into a preset object. */
export function decodeRecord(rec, index) {
  if (typeof rec !== 'string' || rec.length !== RECORD_LENGTH) throw new Error(`Bad record: ${rec}`);
  const fam = FAMILY_BY_CODE[rec[0]];
  if (!fam) throw new Error(`Bad family in record: ${rec}`);
  const [v, s, d, k, p, l] = [1, 2, 3, 4, 5, 6].map((i) => parseInt(rec[i], 36));
  const side = Number(rec[7]);
  const variant = fam.variants[v];
  const symbol = SYMBOLS[s];
  const duration = DURATIONS[d];
  const stake = STAKES[k];
  const takeProfit = TAKE_PROFITS[p];
  const stopLoss = STOP_LOSSES[l];
  if (!variant || !symbol || !(side === 1 || side === 2)) throw new Error(`Bad record fields: ${rec}`);
  return {
    index,
    id: idForIndex(index),
    record: rec,
    family: fam,
    familyIdx: FAMILIES.indexOf(fam),
    variantIdx: v,
    variant,
    symbolIdx: s,
    symbol,
    durationIdx: d,
    duration,
    stakeIdx: k,
    stake,
    tpIdx: p,
    takeProfit,
    slIdx: l,
    stopLoss,
    side,
    sideName: side === 1 ? variant.aName : variant.bName,
    contract: side === 1 ? variant.a : variant.b,
    prediction: variant.prediction,
    winChance: fam.chance(side, variant),
    title: `${fam.name} · ${variant.label} starting ${side === 1 ? variant.aName : variant.bName}`,
  };
}

export function parseRecords(recordsString) {
  const records = recordsString.split('\n');
  if (records.length !== TOTAL) throw new Error(`Index has ${records.length} records, expected ${TOTAL}`);
  return records;
}

/* ------------------------------------------------------------------ */
/* Filtering                                                           */
/* ------------------------------------------------------------------ */
/**
 * filters: { family: 'E'|'R'|'O'|'M'|'', variantIdx: number|null, symbolIdx, durationIdx, stakeIdx, tpIdx, slIdx, side, q }
 * Returns matching 0-based indices (sorted by ID).
 */
export function filterIndices(records, filters = {}) {
  const f = filters;
  if (f.q !== undefined && f.q !== null && String(f.q).trim() !== '') {
    const idx = indexForId(f.q);
    if (idx < 0) return [];
    const rec = records[idx];
    return matches(rec, f, true) ? [idx] : [];
  }
  const out = [];
  for (let i = 0; i < records.length; i += 1) {
    if (matches(records[i], f, false)) out.push(i);
  }
  return out;
}

function matches(rec, f, skipFamily) {
  if (f.family && rec[0] !== f.family) return false;
  if (f.variantIdx !== undefined && f.variantIdx !== null && f.variantIdx !== '' && parseInt(rec[1], 36) !== Number(f.variantIdx)) return false;
  if (f.symbolIdx !== undefined && f.symbolIdx !== null && f.symbolIdx !== '' && parseInt(rec[2], 36) !== Number(f.symbolIdx)) return false;
  if (f.durationIdx !== undefined && f.durationIdx !== null && f.durationIdx !== '' && parseInt(rec[3], 36) !== Number(f.durationIdx)) return false;
  if (f.stakeIdx !== undefined && f.stakeIdx !== null && f.stakeIdx !== '' && parseInt(rec[4], 36) !== Number(f.stakeIdx)) return false;
  if (f.tpIdx !== undefined && f.tpIdx !== null && f.tpIdx !== '' && parseInt(rec[5], 36) !== Number(f.tpIdx)) return false;
  if (f.slIdx !== undefined && f.slIdx !== null && f.slIdx !== '' && parseInt(rec[6], 36) !== Number(f.slIdx)) return false;
  if (f.side && Number(rec[7]) !== Number(f.side)) return false;
  return true;
}

/* ------------------------------------------------------------------ */
/* XML generation                                                      */
/* ------------------------------------------------------------------ */
export const TEMPLATE_URLS = {
  eo: new URL('../../lab/templates/even-odd.xml', import.meta.url),
  rf: new URL('../../lab/templates/rise-fall.xml', import.meta.url),
};

function replaceOnce(xml, search, replacement, label) {
  const parts = xml.split(search);
  if (parts.length !== 2) throw new Error(`Template patch "${label}" expected exactly 1 match, found ${parts.length - 1}`);
  return parts[0] + replacement + parts[1];
}

function patchNumber(xml, id, value, label) {
  const re = new RegExp(`(<(?:block|shadow) type="math_number(?:_positive)?" id="${id}">\\s*<field name="NUM">)([^<]*)(</field>)`);
  const all = xml.match(new RegExp(re.source, 'g'));
  if (!all || all.length !== 1) throw new Error(`Template patch "${label || id}" expected exactly 1 numeric block, found ${all ? all.length : 0}`);
  return xml.replace(re, (_m, a, _old, b) => `${a}${String(value)}${b}`);
}

function fmtMoney(n) {
  return Number.isInteger(n) ? String(n) : String(n);
}

/**
 * Generate the complete Deriv Bot XML for a decoded preset.
 * templates: { eo: string, rf: string }
 */
export function xmlForPreset(preset, templates) {
  const fam = preset.family;
  const isEo = fam.code === 'E';
  const prefix = isEo ? 'ppeo' : 'pprf';
  let xml = isEo ? templates.eo : templates.rf;
  if (!xml) throw new Error(`Missing template for ${fam.code}`);

  const stake = fmtMoney(preset.stake);
  const tp = fmtMoney(preset.takeProfit);
  const sl = fmtMoney(preset.stopLoss);

  // market and contract mechanics
  xml = replaceOnce(xml, '<field name="SYMBOL_LIST">R_100</field>', `<field name="SYMBOL_LIST">${preset.symbol.code}</field>`, 'symbol');
  // timing, stake, limits and starting side. The Lab templates are already flat-stake:
  // the recovery branch was removed when the templates were prepared (scripts/build_lab_templates.py).
  xml = patchNumber(xml, `${prefix}DurationNum`, preset.duration, 'duration');
  xml = patchNumber(xml, `${prefix}AmountShadow`, stake, 'stake shadow');
  xml = patchNumber(xml, `${prefix}NumBase`, stake, 'base stake');
  xml = patchNumber(xml, `${prefix}NumTakeProfit`, tp, 'take profit');
  xml = patchNumber(xml, `${prefix}NumMaxLoss`, sl, 'max loss');
  xml = patchNumber(xml, `${prefix}NegShadow`, sl, 'max loss shadow');
  xml = patchNumber(xml, `${prefix}NumSide1`, preset.side, 'initial side');

  if (!isEo) {
    if (fam.code === 'R') {
      // template already is Rise / Fall: CALL on side 1, PUT on side 2
    } else {
      // Convert the Rise/Fall template into an Over/Under or Matches/Differs digit bot
      xml = replaceOnce(xml, '<field name="TRADETYPECAT_LIST">callput</field>', '<field name="TRADETYPECAT_LIST">digits</field>', 'trade category');
      xml = replaceOnce(xml, '<field name="TRADETYPE_LIST">callput</field>', `<field name="TRADETYPE_LIST">${fam.key}</field>`, 'trade type');
      xml = replaceOnce(
        xml,
        'has_prediction="false"',
        'has_prediction="true"',
        'prediction mutation',
      );
      const anchor = `          <block type="variables_get" id="pprfGetStake">
            <field name="VAR" id="pprfStake" variabletype="">Stake</field>
          </block>
        </value>
      </block>
    </statement>`;
      const withPrediction = `          <block type="variables_get" id="pprfGetStake">
            <field name="VAR" id="pprfStake" variabletype="">Stake</field>
          </block>
        </value>
        <value name="PREDICTION">
          <shadow type="math_number_positive" id="pprfPrediction">
            <field name="NUM">${preset.prediction}</field>
          </shadow>
        </value>
      </block>
    </statement>`;
      xml = replaceOnce(xml, anchor, withPrediction, 'prediction input');
      xml = replaceOnce(xml, '<field name="PURCHASE_LIST">CALL</field>', `<field name="PURCHASE_LIST">${preset.variant.a}</field>`, 'side 1 purchase');
      xml = replaceOnce(xml, '<field name="PURCHASE_LIST">PUT</field>', `<field name="PURCHASE_LIST">${preset.variant.b}</field>`, 'side 2 purchase');
    }
  }

  // provenance header (XML comment, ignored by Blockly)
  const note = `OpenBot Vault Lab preset ${preset.id} | ${fam.name}: ${preset.variant.label} | start side ${preset.side} (${preset.sideName}) | ${preset.symbol.name} (${preset.symbol.code}) | ${preset.duration} tick(s) | flat stake ${stake} USD | take profit ${tp} USD | max loss ${sl} USD | generated from Binary Pro template ${fam.templateFile} (MIT) | no profit is promised`;
  xml = xml.replace(/<xml\b[^>]*>/, (m) => `${m}\n  <!-- ${note} -->`);

  return xml;
}

export function downloadName(preset) {
  return `openbot-vault-${preset.id}-${preset.family.key}-${preset.symbol.code}-${preset.duration}t.xml`;
}
