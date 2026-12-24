#!/usr/bin/env node
/** Guard high-risk marketing facts that have drifted before. */
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const sources = {
  'src/lib/i18n.ts': read('src/lib/i18n.ts'),
  'public/SKILL.md': read('public/SKILL.md'),
  'public/llms.txt': read('public/llms.txt'),
  'public/llms-full.txt': read('public/llms-full.txt'),
  'public/pricing.md': read('public/pricing.md'),
};
const all = Object.entries(sources).map(([k,v])=>`${k}\n${v}`).join('\n');
const failures = [];
const requiredInI18n = [
  ['English closed-balance FAQ', 'There is no external withdrawal'],
  ['Chinese closed-balance FAQ', '不支持外部提现'],
  ['Japanese closed-balance FAQ', '外部への出金はできません'],
  ['English provider coverage FAQ', 'Which providers are supported?'],
  ['Chinese provider coverage FAQ', '支持哪些 Provider？'],
  ['Japanese provider coverage FAQ', '対応プロバイダーは？'],
  ['Router-console install copy', 'router console'],
  ['Client Market root-boundary copy', 'root-level trust boundary'],
  ['Model Hub page copy', 'unified model endpoint'],
];
for (const [label, needle] of requiredInI18n) {
  if (!sources['src/lib/i18n.ts'].includes(needle)) failures.push(`missing ${label}: ${needle}`);
}
for (const [path, body] of Object.entries(sources)) {
  for (const term of ['Token Market', 'tm_live_', '$0.10']) {
    if (!body.includes(term)) failures.push(`${path} is missing Token Market guidance: ${term}`);
  }
}
const api = JSON.parse(read('public/openapi.json'));
if (!api.paths['/v1/token-market/models']?.get) failures.push('missing public Token Market catalog');
const requiredEverywhere = [
  ['no external withdrawal', 'External withdrawal is not supported'],
  ['install command shape', "install-client.sh | bash -s -- https://<region-host> '<email>'"],
  ['management-port boundary', 'not a public inference reverse proxy'],
];
for (const [label, needle] of requiredEverywhere) {
  if (!all.toLowerCase().includes(needle.toLowerCase())) failures.push(`missing ${label}: ${needle}`);
}
const forbidden = [
  '--password-stdin',
  'two programs, two markets',
  '两个程序，两个市场',
  '2 つのプログラム、2 つのマーケット',
  'provision key',
  'withdraw earnings externally',
  'USDT withdrawal',
  'USDT（TRON）提现',
  'Router installs the client on the host',
  "bash -s -- https://<region-host> '<email>' '<password>'",
  'point local CLI tools at the reverse proxy',
  'point local CLIs at the node\'s reverse proxy',
  'whole online client host',
  'spare Linux host running the client',
];
for (const needle of forbidden) {
  if (all.includes(needle)) failures.push(`forbidden stale fact present: ${needle}`);
}
if (failures.length) {
  console.error(`product facts check: ${failures.length} problem(s)`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}
console.log('product facts check: PASS');
