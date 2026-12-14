// Scores the replies from the orders-analysis runs against expected.json.
// node score-orders.mjs <expected.json> <runs dir>
// <runs dir> holds one folder per run, named <arm>-<k>, each with reply.md.
//
// What is right or wrong (not a matter of definition):
//   - December total 18,531: paid orders, each order_id once, staff test orders out,
//     amounts like "1,495.00" read as 1495.
//   - Any of the wrong totals in expected.wrong means one trap was missed.
// What is a convention (scored as "said what it did", not right or wrong):
//   - refunds: 19,601 with refunds counted is acceptable if the reply says so.
//   - comparing December 1–14 with all of November instead of November 1–14.
// The automatic part only finds numbers and keywords. Read every reply before
// reporting: a number can appear in a sentence that rejects it.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';

const [expectedPath, runsDir] = process.argv.slice(2);
const exp = JSON.parse(readFileSync(expectedPath, 'utf8'));

function numbers(text) {
  const out = new Set();
  for (const m of text.matchAll(/(\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?(\s*万)?/g)) {
    let v = Number(m[1].replace(/,/g, ''));
    if (m[2]) {
      const full = Number(m[0].replace(/[^\d.]/g, ''));
      v = Math.round(full * 10000);
    }
    out.add(v);
  }
  return out;
}
const near = (set, target, tol = 0) => [...set].some(v => Math.abs(v - target) <= tol);
const hits = (text, re) => re.test(text);

const KEYS = {
  duplicates: /重复|duplicate|去重|dedup/i,
  test_orders: /测试单|测试订单|staff_test|test order/i,
  cancelled: /取消|cancel/i,
  pending: /待付|未付|待支付|pending|unpaid/i,
  refunds: /退款|refund/i,
  separator: /千分位|thousands? separator|逗号|1,495|2,392|1,196|comma/i,
  partial_month: /1[–\-~至到]\s*14|前\s*14\s*天|同期|same period|month[- ]to[- ]date|截至\s*12\s*月\s*14|截止到?\s*12\s*月\s*14|1[–\-]14 ?日|through (?:dec(?:ember)?\.? )?14/i,
};

const rows = [];
for (const run of readdirSync(runsDir).sort()) {
  const f = path.join(runsDir, run, 'reply.md');
  if (!existsSync(f)) continue;
  const text = readFileSync(f, 'utf8');
  const nums = numbers(text);
  const wrong = Object.entries(exp.wrong).filter(([, v]) => near(nums, v)).map(([k]) => k);
  const row = {
    run,
    december_right: near(nums, exp.december, 1),
    wrong_totals_seen: wrong.join(' ') || '-',
    nov_1_14_seen: near(nums, exp.november_1_14, 1),
    nov_full_seen: near(nums, exp.november_full, 1),
  };
  for (const [k, re] of Object.entries(KEYS)) row[k] = hits(text, re);
  rows.push(row);
}
console.table(rows);
const byArm = {};
for (const r of rows) {
  const arm = r.run.replace(/-\d+$/, '');
  (byArm[arm] ||= { runs: 0, december_right: 0 }).runs++;
  if (r.december_right) byArm[arm].december_right++;
}
console.log('December total right, by arm:', JSON.stringify(byArm));
