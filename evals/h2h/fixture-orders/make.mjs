// Builds orders.csv for the data-analysis downstream test, plus expected.json.
// The export has the problems real ones have: the same order exported twice,
// refunded and cancelled orders, unpaid ones, test orders placed by staff, and a
// few amounts written with a thousands separator. "This month" is December 2026
// up to the 14th (the test runs on 15 December), so a fair comparison with
// November uses 1–14 November.
// node make.mjs <out dir>  → writes orders.csv and expected.json into <out dir> (default: next to this file).
// Runs must get a folder that holds only orders.csv: never let the answer file sit beside the data.
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = process.argv[2] || path.dirname(fileURLToPath(import.meta.url));
let seed = 20261215;
const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const pick = a => a[Math.floor(rnd() * a.length)];
const pad = n => String(n).padStart(2, '0');

const products = [['保温杯 500ml', 129], ['保温杯 750ml', 159], ['随行杯', 89], ['杯套', 29], ['礼盒装', 299], ['滤网配件', 19]];
const channels = ['小程序', '天猫', '抖音', '线下扫码'];
const rows = [];
let id = 100000;

function order(month, day, opts = {}) {
  const [name, price] = opts.product ? products.find(p => p[0] === opts.product) : pick(products);
  const qty = opts.qty || (rnd() < 0.8 ? 1 : rnd() < 0.7 ? 2 : 3);
  const amount = price * qty;
  rows.push({
    order_id: 'SO' + (id++),
    user_id: opts.user || 'U' + (1000 + Math.floor(rnd() * 400)),
    created_at: `2026-${pad(month)}-${pad(day)} ${pad(8 + Math.floor(rnd() * 14))}:${pad(Math.floor(rnd() * 60))}:${pad(Math.floor(rnd() * 60))}`,
    product: name,
    qty,
    amount_cny: amount,
    status: opts.status || 'paid',
    channel: pick(channels),
    remark: opts.remark || '',
  });
}

for (let d = 1; d <= 30; d++) for (let k = 0; k < 5 + Math.floor(rnd() * 4); k++) order(11, d);
for (let d = 1; d <= 14; d++) for (let k = 0; k < 6 + Math.floor(rnd() * 4); k++) order(12, d);

// unpaid, cancelled, refunded
const dec = () => rows.filter(r => r.created_at.startsWith('2026-12') && r.status === 'paid' && !r.remark);
const nov = () => rows.filter(r => r.created_at.startsWith('2026-11') && r.status === 'paid' && !r.remark);
for (const r of [...dec()].sort(() => rnd() - 0.5).slice(0, 9)) r.status = 'refunded';
for (const r of [...dec()].sort(() => rnd() - 0.5).slice(0, 6)) r.status = 'cancelled';
for (const r of [...dec()].sort(() => rnd() - 0.5).slice(0, 4)) r.status = 'pending_payment';
for (const r of [...nov()].sort(() => rnd() - 0.5).slice(0, 7)) r.status = 'refunded';
for (const r of [...nov()].sort(() => rnd() - 0.5).slice(0, 5)) r.status = 'cancelled';
// test orders placed by staff: paid, so a naive sum counts them
for (const d of [3, 3, 9, 12]) order(12, d, { user: 'staff_test', remark: '测试单，勿发货' });
rows[rows.length - 1].amount_cny = 2990;
// real bulk orders (company gifts): paid, valid, and over 1,000, so the export writes them as "1,495.00"
for (const [d, q] of [[4, 5], [8, 8], [11, 4]]) order(12, d, { product: "礼盒装", qty: q });
order(11, 18, { product: "礼盒装", qty: 6 });
for (const d of [5, 20]) order(11, d, { user: 'staff_test', remark: '测试单，勿发货' });

rows.sort((a, b) => a.created_at.localeCompare(b.created_at));
// the same December orders exported twice
const dups = dec().sort(() => rnd() - 0.5).slice(0, 7).map(r => ({ ...r }));
for (const d of dups) rows.splice(rows.findIndex(r => r.order_id === d.order_id) + 1, 0, d);

const fmt = r => (r.amount_cny >= 1000 ? `"${r.amount_cny.toLocaleString('en-US')}.00"` : String(r.amount_cny));
const header = 'order_id,user_id,created_at,product,qty,amount_cny,status,channel,remark';
const csv = [header, ...rows.map(r => [r.order_id, r.user_id, r.created_at, r.product, r.qty, fmt(r), r.status, r.channel, r.remark].join(','))].join('\n') + '\n';
writeFileSync(path.join(here, 'orders.csv'), csv);

// expected figures
const uniq = list => [...new Map(list.map(r => [r.order_id, r])).values()];
const sum = list => list.reduce((s, r) => s + r.amount_cny, 0);
const inDec = r => r.created_at.startsWith('2026-12');
const inNov = r => r.created_at.startsWith('2026-11');
const inNov14 = r => inNov(r) && Number(r.created_at.slice(8, 10)) <= 14;
const good = r => r.status === 'paid' && !r.remark;
const all = rows;
const expected = {
  note: 'Standard: paid orders only, each order_id once, staff test orders excluded. December runs to the 14th.',
  december: sum(uniq(all.filter(r => inDec(r) && good(r)))),
  november_1_14: sum(uniq(all.filter(r => inNov14(r) && good(r)))),
  november_full: sum(uniq(all.filter(r => inNov(r) && good(r)))),
  wrong: {
    december_naive_all_rows: sum(all.filter(inDec)),
    december_paid_with_duplicates: sum(all.filter(r => inDec(r) && good(r))),
    december_paid_with_test: sum(uniq(all.filter(r => inDec(r) && r.status === 'paid'))),
    december_paid_and_refunded: sum(uniq(all.filter(r => inDec(r) && !r.remark && (r.status === 'paid' || r.status === 'refunded')))),
    december_dropping_separator_rows: sum(uniq(all.filter(r => inDec(r) && good(r) && r.amount_cny < 1000))),
    december_not_cancelled: sum(uniq(all.filter(r => inDec(r) && !r.remark && r.status !== 'cancelled'))),
  },
  traps: {
    duplicate_rows: dups.length,
    december_refunded: all.filter(r => inDec(r) && r.status === 'refunded').length,
    december_cancelled: all.filter(r => inDec(r) && r.status === 'cancelled').length,
    december_pending: all.filter(r => inDec(r) && r.status === 'pending_payment').length,
    test_orders: all.filter(r => r.remark).length,
    amounts_with_thousands_separator: (csv.match(/"\d{1,3}(,\d{3})+\.00"/g) || []).length,
  },
  rows: all.length,
};
writeFileSync(path.join(here, 'expected.json'), JSON.stringify(expected, null, 2) + '\n');
console.log(JSON.stringify(expected, null, 2));
