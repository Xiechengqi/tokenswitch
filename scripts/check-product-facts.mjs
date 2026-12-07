#!/usr/bin/env node
/**
 * Guard high-risk marketing facts that have drifted before.
 * This is not a translation checker; it only verifies closed-balance and
 * online-Client-market facts in all three locales.
 */
import { readFileSync } from 'node:fs';

const text = readFileSync(new URL('../src/lib/i18n.ts', import.meta.url), 'utf8');
const failures = [];

const required = [
  ['English closed-balance FAQ', 'There is no external withdrawal'],
  ['Chinese closed-balance FAQ', '不支持外部提现'],
  ['Japanese closed-balance FAQ', '外部への出金はできません'],
  ['English provider coverage FAQ', 'Which providers are supported?'],
  ['Chinese provider coverage FAQ', '支持哪些 Provider？'],
  ['Japanese provider coverage FAQ', '対応プロバイダーは？'],
  ['Client Market online-client wording', 'lease your online Client on Client Market'],
];

for (const [label, needle] of required) {
  if (!text.includes(needle)) failures.push(`missing ${label}: ${needle}`);
}

const forbidden = [
  'provision key',
  'withdraw earnings externally',
  'USDT withdrawal',
  'USDT（TRON）提现',
  'Router installs the client on the host',
];

for (const needle of forbidden) {
  if (text.includes(needle)) failures.push(`forbidden stale fact present: ${needle}`);
}

if (failures.length) {
  console.error(`product facts check: ${failures.length} problem(s)`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}
console.log('product facts check: PASS');
