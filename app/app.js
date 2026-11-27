/* DompetKeluarga — semua data di localStorage, semua angka dihitung live.
   Tanpa dependensi, tanpa request network. */
'use strict';

var STORAGE_KEY = 'dompetkeluarga-v1';

var INCOME_CATS = ['Gaji', 'Usaha Sampingan', 'Bonus', 'Lainnya'];
var EXPENSE_CATS = ['Belanja Harian', 'Makan di Luar', 'Transportasi', 'Tagihan & Listrik', 'Pendidikan', 'Kesehatan', 'Hiburan', 'Cicilan', 'Lainnya'];
var CAT_COLORS = {
  'Belanja Harian': '#0f766e', 'Makan di Luar': '#d97706', 'Transportasi': '#2563eb',
  'Tagihan & Listrik': '#7c3aed', 'Pendidikan': '#0891b2', 'Kesehatan': '#dc2626',
  'Hiburan': '#db2777', 'Cicilan': '#65a30d', 'Lainnya': '#64748b'
};
var MONTH_NAMES = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

/* ---------- data contoh (realistis, bisa diubah/dihapus) ---------- */
function sampleData() {
  var tx = [];
  function add(date, type, category, desc, amount) {
    tx.push({ id: 'contoh-' + tx.length, date: date, type: type, category: category, desc: desc, amount: amount });
  }
  // September 2026
  add('2026-09-01', 'income', 'Gaji', 'Gaji Ayah — September', 9500000);
  add('2026-09-01', 'income', 'Gaji', 'Gaji Ibu — September', 3200000);
  add('2026-09-03', 'expense', 'Belanja Harian', 'Belanja mingguan di pasar', 410000);
  add('2026-09-05', 'expense', 'Tagihan & Listrik', 'Listrik PLN', 372000);
  add('2026-09-05', 'expense', 'Tagihan & Listrik', 'Internet rumah', 275000);
  add('2026-09-08', 'expense', 'Transportasi', 'Bensin motor', 55000);
  add('2026-09-10', 'expense', 'Pendidikan', 'SPP anak', 750000);
  add('2026-09-12', 'expense', 'Belanja Harian', 'Belanja bulanan supermarket', 860000);
  add('2026-09-15', 'expense', 'Makan di Luar', 'Makan keluarga di luar', 165000);
  add('2026-09-18', 'expense', 'Kesehatan', 'Periksa ke dokter anak', 210000);
  add('2026-09-22', 'expense', 'Belanja Harian', 'Belanja mingguan', 365000);
  add('2026-09-25', 'expense', 'Tagihan & Listrik', 'Air PDAM', 92000);
  add('2026-09-26', 'expense', 'Cicilan', 'Cicilan motor', 850000);
  add('2026-09-28', 'expense', 'Hiburan', 'Nonton bioskop', 120000);
  // Oktober 2026
  add('2026-10-01', 'income', 'Gaji', 'Gaji Ayah — Oktober', 9500000);
  add('2026-10-01', 'income', 'Gaji', 'Gaji Ibu — Oktober', 3200000);
  add('2026-10-04', 'expense', 'Belanja Harian', 'Belanja mingguan di pasar', 430000);
  add('2026-10-05', 'expense', 'Tagihan & Listrik', 'Listrik PLN', 398000);
  add('2026-10-05', 'expense', 'Tagihan & Listrik', 'Internet rumah', 275000);
  add('2026-10-07', 'expense', 'Transportasi', 'Bensin motor', 60000);
  add('2026-10-09', 'expense', 'Pendidikan', 'SPP anak', 750000);
  add('2026-10-11', 'expense', 'Belanja Harian', 'Belanja bulanan supermarket', 905000);
  add('2026-10-13', 'income', 'Usaha Sampingan', 'Jualan kue online', 480000);
  add('2026-10-16', 'expense', 'Makan di Luar', 'Makan keluarga di luar', 195000);
  add('2026-10-19', 'expense', 'Kesehatan', 'Vitamin dan obat', 135000);
  add('2026-10-21', 'expense', 'Transportasi', 'Ojek online', 52000);
  add('2026-10-23', 'expense', 'Belanja Harian', 'Belanja mingguan', 390000);
  add('2026-10-25', 'expense', 'Tagihan & Listrik', 'Air PDAM', 98000);
  add('2026-10-26', 'expense', 'Cicilan', 'Cicilan motor', 850000);
  add('2026-10-30', 'expense', 'Hiburan', 'Langganan streaming', 79000);
  // November 2026
  add('2026-11-01', 'income', 'Gaji', 'Gaji Ayah — November', 9500000);
  add('2026-11-01', 'income', 'Gaji', 'Gaji Ibu — November', 3200000);
  add('2026-11-03', 'expense', 'Belanja Harian', 'Belanja mingguan di pasar', 425000);
  add('2026-11-05', 'expense', 'Tagihan & Listrik', 'Listrik PLN', 385000);
  add('2026-11-05', 'expense', 'Tagihan & Listrik', 'Internet rumah', 275000);
  add('2026-11-07', 'expense', 'Transportasi', 'Bensin motor', 60000);
  add('2026-11-08', 'expense', 'Makan di Luar', 'Makan keluarga di luar', 180000);
  add('2026-11-10', 'expense', 'Pendidikan', 'SPP anak', 750000);
  add('2026-11-12', 'expense', 'Belanja Harian', 'Belanja bulanan supermarket', 890000);
  add('2026-11-14', 'expense', 'Transportasi', 'Ojek online', 45000);
  add('2026-11-15', 'income', 'Usaha Sampingan', 'Jualan kue online', 650000);
  add('2026-11-18', 'expense', 'Kesehatan', 'Vitamin dan obat', 120000);
  add('2026-11-20', 'expense', 'Hiburan', 'Nonton bioskop', 150000);
  add('2026-11-22', 'expense', 'Belanja Harian', 'Belanja mingguan', 380000);
  add('2026-11-25', 'expense', 'Tagihan & Listrik', 'Air PDAM', 95000);
  add('2026-11-26', 'expense', 'Cicilan', 'Cicilan motor', 850000);
  return {
    transactions: tx,
    budgets: {
      'Belanja Harian': 2000000, 'Makan di Luar': 500000, 'Transportasi': 400000,
      'Tagihan & Listrik': 900000, 'Pendidikan': 1000000, 'Kesehatan': 300000,
      'Hiburan': 300000, 'Cicilan': 850000
    },
    goals: [
      { id: 'tujuan-1', name: 'Dana Darurat', target: 15000000, saved: 6250000 },
      { id: 'tujuan-2', name: 'Liburan Keluarga', target: 5000000, saved: 2100000 },
      { id: 'tujuan-3', name: 'Laptop untuk Anak', target: 8000000, saved: 1500000 }
    ]
  };
}

/* ---------- state ---------- */
var state = load();
function load() {
  try {
    var raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions) && parsed.budgets && Array.isArray(parsed.goals)) return parsed;
    }
  } catch (e) { /* data rusak -> pakai contoh */ }
  var fresh = sampleData();
  save(fresh);
  return fresh;
}
function save(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data || state));
}
function persist() { save(state); }

/* ---------- util ---------- */
function $(id) { return document.getElementById(id); }
function fmt(n) { return 'Rp' + Number(n || 0).toLocaleString('id-ID'); }
function fmtShort(n) {
  if (n >= 1000000) return 'Rp' + (n / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
  if (n >= 1000) return 'Rp' + Math.round(n / 1000) + ' rb';
  return fmt(n);
}
function monthOf(dateStr) { return dateStr.slice(0, 7); }
function monthLabel(ym) {
  var parts = ym.split('-');
  return MONTH_NAMES[Number(parts[1]) - 1] + ' ' + parts[0];
}
function uid() {
  return 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function currentMonth() { return $('monthSelect').value || '2026-11'; }
function monthTx(ym) { return state.transactions.filter(function (t) { return monthOf(t.date) === ym; }); }
function sumBy(list, type) {
  return list.reduce(function (acc, t) { return acc + (t.type === type ? t.amount : 0); }, 0);
}
function showMsg(el, text, ok) {
  el.textContent = text;
  el.hidden = false;
  el.classList.toggle('ok', !!ok);
}

/* ---------- routing ---------- */
var PAGES = ['dashboard', 'transaksi', 'anggaran', 'tujuan', 'laporan'];
function route() {
  var hash = (location.hash || '#/dashboard').replace('#/', '');
  if (PAGES.indexOf(hash) === -1) hash = 'dashboard';
  PAGES.forEach(function (p) { $('page-' + p).hidden = p !== hash; });
  document.querySelectorAll('[data-nav]').forEach(function (a) {
    a.classList.toggle('active', a.getAttribute('data-nav') === hash);
  });
  render(hash);
}
window.addEventListener('hashchange', route);

/* ---------- render utama ---------- */
function render(page) {
  document.querySelectorAll('[data-month-label]').forEach(function (el) { el.textContent = '— ' + monthLabel(currentMonth()); });
  if (page === 'dashboard') renderDashboard();
  if (page === 'transaksi') renderTransactions();
  if (page === 'anggaran') renderBudgets();
  if (page === 'tujuan') renderGoals();
  if (page === 'laporan') renderReport();
}

function renderDashboard() {
  var ym = currentMonth();
  var list = monthTx(ym);
  var income = sumBy(list, 'income');
  var expense = sumBy(list, 'expense');
  var balance = income - expense;
  $('sumIncome').textContent = fmt(income);
  $('sumIncomeCount').textContent = list.filter(function (t) { return t.type === 'income'; }).length + ' pemasukan';
  $('sumExpense').textContent = fmt(expense);
  $('sumExpenseCount').textContent = list.filter(function (t) { return t.type === 'expense'; }).length + ' pengeluaran';
  $('sumBalance').textContent = fmt(balance);
  $('sumBalance').parentElement.classList.toggle('negative', balance < 0);
  $('sumBalanceNote').textContent = income > 0
    ? 'Tersisa ' + Math.max(0, Math.round(balance / income * 100)) + '% dari pemasukan'
    : 'Belum ada pemasukan bulan ini';

  var totalBudget = Object.keys(state.budgets).reduce(function (a, k) { return a + state.budgets[k]; }, 0);
  var pct = totalBudget > 0 ? Math.round(expense / totalBudget * 100) : 0;
  $('sumBudgetUsed').textContent = pct + '%';
  $('sumBudgetNote').textContent = 'dari total anggaran ' + fmtShort(totalBudget);

  // Donut per kategori pengeluaran
  var byCat = {};
  list.forEach(function (t) {
    if (t.type === 'expense') byCat[t.category] = (byCat[t.category] || 0) + t.amount;
  });
  var cats = Object.keys(byCat).sort(function (a, b) { return byCat[b] - byCat[a]; });
  var svg = $('donut');
  var legend = $('donutLegend');
  svg.innerHTML = '';
  legend.innerHTML = '';
  $('donutEmpty').hidden = cats.length > 0;
  if (cats.length > 0) {
    var NS = 'http://www.w3.org/2000/svg';
    var total = expense;
    var offset = 25; // mulai dari atas
    cats.forEach(function (c) {
      var frac = byCat[c] / total;
      var circle = document.createElementNS(NS, 'circle');
      circle.setAttribute('cx', '100'); circle.setAttribute('cy', '100'); circle.setAttribute('r', '80');
      circle.setAttribute('fill', 'none');
      circle.setAttribute('stroke', CAT_COLORS[c] || '#64748b');
      circle.setAttribute('stroke-width', '32');
      circle.setAttribute('stroke-dasharray', (frac * 100) + ' ' + (100 - frac * 100));
      circle.setAttribute('stroke-dashoffset', String(offset));
      circle.setAttribute('pathLength', '100');
      svg.appendChild(circle);
      offset -= frac * 100;
      var li = document.createElement('li');
      li.innerHTML = '<span class="swatch" style="background:' + (CAT_COLORS[c] || '#64748b') + '"></span>' +
        esc(c) + ' <span class="legend-val">' + fmt(byCat[c]) + ' (' + Math.round(frac * 100) + '%)</span>';
      legend.appendChild(li);
    });
    var center = document.createElementNS(NS, 'text');
    center.setAttribute('x', '100'); center.setAttribute('y', '96');
    center.setAttribute('text-anchor', 'middle'); center.setAttribute('font-size', '15');
    center.setAttribute('font-weight', '700'); center.setAttribute('fill', '#22302b');
    center.textContent = fmtShort(total);
    svg.appendChild(center);
    var centerSub = document.createElementNS(NS, 'text');
    centerSub.setAttribute('x', '100'); centerSub.setAttribute('y', '116');
    centerSub.setAttribute('text-anchor', 'middle'); centerSub.setAttribute('font-size', '11');
    centerSub.setAttribute('fill', '#6b7a72');
    centerSub.textContent = 'total keluar';
    svg.appendChild(centerSub);
  }

  // Tren 6 bulan
  var months = lastMonths(ym, 6);
  var chart = $('trendChart');
  chart.innerHTML = '';
  var maxVal = 1;
  months.forEach(function (m) {
    var l = monthTx(m);
    maxVal = Math.max(maxVal, sumBy(l, 'income'), sumBy(l, 'expense'));
  });
  months.forEach(function (m) {
    var l = monthTx(m);
    var inc = sumBy(l, 'income'), exp = sumBy(l, 'expense');
    var div = document.createElement('div');
    div.className = 'trend-month';
    div.innerHTML =
      '<div class="trend-bars">' +
      '<div class="trend-bar in" style="height:' + Math.max(2, inc / maxVal * 140) + 'px" title="Pemasukan ' + fmt(inc) + '"></div>' +
      '<div class="trend-bar out" style="height:' + Math.max(2, exp / maxVal * 140) + 'px" title="Pengeluaran ' + fmt(exp) + '"></div>' +
      '</div><span>' + MONTH_NAMES[Number(m.split('-')[1]) - 1].slice(0, 3) + ' ' + m.split('-')[0].slice(2) + '</span>';
    chart.appendChild(div);
  });
  $('trendLegend').innerHTML =
    '<li><span class="swatch" style="background:#1f7a4d"></span>Pemasukan</li>' +
    '<li><span class="swatch" style="background:#b3372e"></span>Pengeluaran</li>';

  // Transaksi terakhir
  var recent = state.transactions.slice().sort(function (a, b) { return b.date.localeCompare(a.date); }).slice(0, 5);
  var tbody = document.querySelector('#recentTable tbody');
  tbody.innerHTML = '';
  $('recentEmpty').hidden = recent.length > 0;
  recent.forEach(function (t) {
    var tr = document.createElement('tr');
    tr.innerHTML = '<td>' + esc(t.date) + '</td><td>' + esc(t.desc) + '</td><td><span class="tag">' + esc(t.category) + '</span></td>' +
      '<td class="num ' + (t.type === 'income' ? 'pos' : 'neg') + '">' + (t.type === 'income' ? '+' : '−') + fmt(t.amount) + '</td>';
    tbody.appendChild(tr);
  });
}

function lastMonths(ym, n) {
  var parts = ym.split('-');
  var y = Number(parts[0]), m = Number(parts[1]);
  var out = [];
  for (var i = n - 1; i >= 0; i--) {
    var d = new Date(y, m - 1 - i, 1);
    out.push(d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'));
  }
  return out;
}

/* ---------- transaksi ---------- */
function fillCategorySelects() {
  var txCat = $('txCategory');
  var type = $('txType').value;
  var cats = type === 'income' ? INCOME_CATS : EXPENSE_CATS;
  txCat.innerHTML = cats.map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('');
  var fc = $('filterCategory');
  var current = fc.value;
  fc.innerHTML = '<option value="">Semua kategori</option>' +
    INCOME_CATS.concat(EXPENSE_CATS).map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('');
  if (current) fc.value = current;
  var bc = $('budgetCategory');
  bc.innerHTML = EXPENSE_CATS.map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('');
}

function renderTransactions() {
  fillCategorySelects();
  var q = $('filterSearch').value.trim().toLowerCase();
  var ft = $('filterType').value;
  var fc = $('filterCategory').value;
  var list = state.transactions.slice().sort(function (a, b) { return b.date.localeCompare(a.date); });
  var filtered = list.filter(function (t) {
    if (ft && t.type !== ft) return false;
    if (fc && t.category !== fc) return false;
    if (q && t.desc.toLowerCase().indexOf(q) === -1 && t.category.toLowerCase().indexOf(q) === -1) return false;
    return true;
  });
  var tbody = document.querySelector('#txTable tbody');
  tbody.innerHTML = '';
  $('txEmpty').hidden = filtered.length > 0;
  $('txCount').textContent = 'Menampilkan ' + filtered.length + ' dari ' + list.length + ' transaksi.';
  filtered.forEach(function (t) {
    var tr = document.createElement('tr');
    tr.innerHTML = '<td>' + esc(t.date) + '</td><td>' + esc(t.desc) + '</td>' +
      '<td><span class="tag">' + esc(t.category) + '</span></td>' +
      '<td><span class="tag ' + t.type + '">' + (t.type === 'income' ? 'Pemasukan' : 'Pengeluaran') + '</span></td>' +
      '<td class="num ' + (t.type === 'income' ? 'pos' : 'neg') + '">' + (t.type === 'income' ? '+' : '−') + fmt(t.amount) + '</td>' +
      '<td><button type="button" class="btn small" data-edit="' + t.id + '">Ubah</button> ' +
      '<button type="button" class="btn small danger" data-del="' + t.id + '">Hapus</button></td>';
    tbody.appendChild(tr);
  });
  tbody.querySelectorAll('[data-edit]').forEach(function (btn) {
    btn.addEventListener('click', function () { startEdit(btn.getAttribute('data-edit')); });
  });
  tbody.querySelectorAll('[data-del]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-del');
      var t = state.transactions.find(function (x) { return x.id === id; });
      if (t && confirm('Hapus transaksi "' + t.desc + '" (' + fmt(t.amount) + ')?')) {
        state.transactions = state.transactions.filter(function (x) { return x.id !== id; });
        persist();
        renderTransactions();
      }
    });
  });
}

function startEdit(id) {
  var t = state.transactions.find(function (x) { return x.id === id; });
  if (!t) return;
  $('txId').value = t.id;
  $('txType').value = t.type;
  fillCategorySelects();
  $('txCategory').value = t.category;
  $('txDate').value = t.date;
  $('txDesc').value = t.desc;
  $('txAmount').value = t.amount;
  $('txFormTitle').textContent = 'Ubah Transaksi';
  $('txSubmit').textContent = 'Simpan Perubahan';
  $('txCancel').hidden = false;
  $('txForm').scrollIntoView({ behavior: 'smooth' });
}

function resetTxForm() {
  $('txForm').reset();
  $('txId').value = '';
  $('txDate').value = '2026-11-27';
  fillCategorySelects();
  $('txFormTitle').textContent = 'Tambah Transaksi';
  $('txSubmit').textContent = 'Simpan Transaksi';
  $('txCancel').hidden = true;
  $('txError').hidden = true;
}

/* ---------- anggaran ---------- */
function renderBudgets() {
  fillCategorySelects();
  var ym = currentMonth();
  var list = monthTx(ym);
  var wrap = $('budgetList');
  wrap.innerHTML = '';
  var cats = Object.keys(state.budgets).sort();
  $('budgetEmpty').hidden = cats.length > 0;
  cats.forEach(function (cat) {
    var limit = state.budgets[cat];
    var spent = list.filter(function (t) { return t.type === 'expense' && t.category === cat; })
      .reduce(function (a, t) { return a + t.amount; }, 0);
    var pct = limit > 0 ? spent / limit * 100 : (spent > 0 ? 100 : 0);
    var cls = pct > 100 ? 'over' : (pct >= 80 ? 'warn' : '');
    var note = pct > 100
      ? 'Melebihi anggaran sebesar ' + fmt(spent - limit) + '.'
      : (pct >= 100 ? 'Tepat mencapai batas anggaran.'
      : (pct >= 80 ? 'Hampir mencapai batas — tersisa ' + fmt(limit - spent) + '.' : 'Masih dalam batas — tersisa ' + fmt(limit - spent) + '.'));
    var div = document.createElement('div');
    div.className = 'budget-item ' + cls;
    div.innerHTML =
      '<div class="budget-head"><strong>' + esc(cat) + '</strong>' +
      '<span class="budget-nums"><b>' + fmt(spent) + '</b> dari ' + fmt(limit) + ' (' + Math.round(pct) + '%)</span></div>' +
      '<div class="progress"><span class="' + cls + '" style="width:' + Math.min(100, pct) + '%"></span></div>' +
      '<p class="budget-note ' + (cls || 'ok') + '">' + note + '</p>' +
      '<div class="form-actions"><button type="button" class="btn small danger" data-bdel="' + esc(cat) + '">Hapus Anggaran</button></div>';
    wrap.appendChild(div);
  });
  wrap.querySelectorAll('[data-bdel]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-bdel');
      if (confirm('Hapus anggaran kategori "' + cat + '"?')) {
        delete state.budgets[cat];
        persist();
        renderBudgets();
      }
    });
  });
}

/* ---------- tujuan ---------- */
function renderGoals() {
  var wrap = $('goalList');
  wrap.innerHTML = '';
  $('goalEmpty').hidden = state.goals.length > 0;
  state.goals.forEach(function (g) {
    var pct = g.target > 0 ? Math.min(100, g.saved / g.target * 100) : 0;
    var done = g.saved >= g.target;
    var div = document.createElement('div');
    div.className = 'goal-card' + (done ? ' done' : '');
    div.innerHTML =
      '<h3>' + esc(g.name) + '</h3>' +
      '<p class="budget-nums"><b>' + fmt(g.saved) + '</b> dari ' + fmt(g.target) + ' (' + Math.round(pct) + '%)</p>' +
      '<div class="progress"><span style="width:' + pct + '%"></span></div>' +
      '<p class="budget-note ' + (done ? 'ok' : '') + '">' + (done ? 'Tercapai! Selamat.' : 'Kurang ' + fmt(g.target - g.saved) + ' lagi.') + '</p>' +
      '<div class="goal-add">' +
      '<input type="number" min="1" step="1000" placeholder="Jumlah (Rp)" aria-label="Tambah dana ke ' + esc(g.name) + '" data-add="' + g.id + '">' +
      '<button type="button" class="btn small primary" data-addbtn="' + g.id + '">+ Tambah</button>' +
      '<button type="button" class="btn small danger" data-gdel="' + g.id + '">Hapus</button>' +
      '</div>';
    wrap.appendChild(div);
  });
  wrap.querySelectorAll('[data-addbtn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-addbtn');
      var input = wrap.querySelector('[data-add="' + id + '"]');
      var amount = Number(input.value);
      if (!amount || amount <= 0) { alert('Masukkan jumlah dana yang valid.'); return; }
      var g = state.goals.find(function (x) { return x.id === id; });
      g.saved += amount;
      persist();
      renderGoals();
    });
  });
  wrap.querySelectorAll('[data-gdel]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-gdel');
      var g = state.goals.find(function (x) { return x.id === id; });
      if (g && confirm('Hapus tujuan "' + g.name + '"?')) {
        state.goals = state.goals.filter(function (x) { return x.id !== id; });
        persist();
        renderGoals();
      }
    });
  });
}

/* ---------- laporan ---------- */
var reportSelected = null;
function renderReport() {
  var months = {};
  state.transactions.forEach(function (t) {
    var m = monthOf(t.date);
    months[m] = months[m] || { income: 0, expense: 0 };
    months[m][t.type === 'income' ? 'income' : 'expense'] += t.amount;
  });
  var keys = Object.keys(months).sort().reverse();
  var tbody = document.querySelector('#reportTable tbody');
  tbody.innerHTML = '';
  $('reportEmpty').hidden = keys.length > 0;
  if (!reportSelected || !months[reportSelected]) reportSelected = keys[0] || null;
  keys.forEach(function (m) {
    var inc = months[m].income, exp = months[m].expense, bal = inc - exp;
    var saveRate = inc > 0 ? Math.round(bal / inc * 100) : 0;
    var tr = document.createElement('tr');
    tr.className = 'clickable' + (m === reportSelected ? ' selected' : '');
    tr.innerHTML = '<td><strong>' + monthLabel(m) + '</strong></td>' +
      '<td class="num pos">' + fmt(inc) + '</td><td class="num neg">' + fmt(exp) + '</td>' +
      '<td class="num">' + fmt(bal) + '</td><td class="num">' + saveRate + '%</td>' +
      '<td class="num">' + (m === reportSelected ? '▸ dilihat' : 'lihat rincian') + '</td>';
    tr.addEventListener('click', function () { reportSelected = m; renderReport(); });
    tbody.appendChild(tr);
  });
  renderReportDetail(reportSelected, months[reportSelected]);
}

function renderReportDetail(ym, totals) {
  var title = $('reportDetailTitle');
  var tbody = document.querySelector('#reportDetailTable tbody');
  tbody.innerHTML = '';
  if (!ym) {
    title.textContent = 'Rincian Kategori';
    $('reportDetailEmpty').hidden = false;
    return;
  }
  title.textContent = 'Rincian Kategori — ' + monthLabel(ym);
  $('reportDetailEmpty').hidden = true;
  var byCat = {};
  monthTx(ym).forEach(function (t) {
    var key = t.type + '|' + t.category;
    byCat[key] = (byCat[key] || 0) + t.amount;
  });
  var rows = Object.keys(byCat).map(function (k) {
    var parts = k.split('|');
    return { type: parts[0], category: parts[1], total: byCat[k] };
  }).sort(function (a, b) { return b.total - a.total; });
  var income = totals ? totals.income : 0;
  rows.forEach(function (r) {
    var tr = document.createElement('tr');
    tr.innerHTML = '<td>' + esc(r.category) + '</td>' +
      '<td><span class="tag ' + r.type + '">' + (r.type === 'income' ? 'Pemasukan' : 'Pengeluaran') + '</span></td>' +
      '<td class="num ' + (r.type === 'income' ? 'pos' : 'neg') + '">' + fmt(r.total) + '</td>' +
      '<td class="num">' + (income > 0 ? Math.round(r.total / income * 100) + '%' : '—') + '</td>';
    tbody.appendChild(tr);
  });
}

/* ---------- ekspor / impor ---------- */
function exportData() {
  var blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'dompetkeluarga-' + currentMonth() + '.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  showMsg($('dataMsg'), 'Data berhasil diekspor.', true);
}

/* ---------- wiring ---------- */
document.addEventListener('DOMContentLoaded', function () {
  $('monthSelect').addEventListener('change', function () { render((location.hash || '#/dashboard').replace('#/', '') || 'dashboard'); });
  $('txType').addEventListener('change', fillCategorySelects);

  $('txForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var amount = Number($('txAmount').value);
    var desc = $('txDesc').value.trim();
    var date = $('txDate').value;
    if (!desc || !date || !amount || amount <= 0) {
      showMsg($('txError'), 'Lengkapi semua isian: keterangan, tanggal, dan jumlah lebih dari 0.');
      return;
    }
    var id = $('txId').value;
    if (id) {
      var t = state.transactions.find(function (x) { return x.id === id; });
      if (t) {
        t.type = $('txType').value; t.date = date; t.desc = desc;
        t.category = $('txCategory').value; t.amount = amount;
      }
    } else {
      state.transactions.push({ id: uid(), type: $('txType').value, date: date, desc: desc, category: $('txCategory').value, amount: amount });
    }
    persist();
    resetTxForm();
    renderTransactions();
    showMsg($('txError'), '', true);
    $('txError').hidden = true;
  });
  $('txCancel').addEventListener('click', resetTxForm);

  ['filterSearch', 'filterType', 'filterCategory'].forEach(function (id) {
    $(id).addEventListener('input', renderTransactions);
    $(id).addEventListener('change', renderTransactions);
  });
  $('filterReset').addEventListener('click', function () {
    $('filterSearch').value = '';
    $('filterType').value = '';
    $('filterCategory').value = '';
    renderTransactions();
  });

  $('budgetForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var limit = Number($('budgetLimit').value);
    if (!limit || limit < 0) {
      showMsg($('budgetError'), 'Masukkan batas bulanan yang valid (0 atau lebih).');
      return;
    }
    state.budgets[$('budgetCategory').value] = limit;
    $('budgetError').hidden = true;
    persist();
    renderBudgets();
  });

  $('goalForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('goalName').value.trim();
    var target = Number($('goalTarget').value);
    var saved = Number($('goalSaved').value) || 0;
    if (!name || !target || target <= 0 || saved < 0 || saved > target * 100) {
      showMsg($('goalError'), 'Isi nama tujuan dan target lebih dari 0.');
      return;
    }
    state.goals.push({ id: uid(), name: name, target: target, saved: saved });
    $('goalForm').reset();
    $('goalSaved').value = '0';
    $('goalError').hidden = true;
    persist();
    renderGoals();
  });

  $('btnExport').addEventListener('click', exportData);
  $('fileImport').addEventListener('change', function (e) {
    var file = e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(reader.result);
        if (!parsed || !Array.isArray(parsed.transactions) || !parsed.budgets || !Array.isArray(parsed.goals)) throw new Error('format');
        state = parsed;
        persist();
        showMsg($('dataMsg'), 'Impor berhasil: ' + parsed.transactions.length + ' transaksi dimuat.', true);
        renderTransactions();
      } catch (err) {
        showMsg($('dataMsg'), 'File tidak valid — impor dibatalkan. Pastikan file JSON hasil ekspor DompetKeluarga.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });
  $('btnSample').addEventListener('click', function () {
    if (confirm('Muat ulang data contoh? Data Anda saat ini akan diganti.')) {
      state = sampleData();
      persist();
      reportSelected = null;
      showMsg($('dataMsg'), 'Data contoh dimuat ulang.', true);
      renderTransactions();
    }
  });
  $('btnClear').addEventListener('click', function () {
    if (confirm('Hapus SEMUA data (transaksi, anggaran, tujuan)? Tindakan ini tidak bisa dibatalkan.')) {
      state = { transactions: [], budgets: {}, goals: [] };
      persist();
      reportSelected = null;
      showMsg($('dataMsg'), 'Semua data dihapus.', true);
      renderTransactions();
    }
  });

  resetTxForm();
  route();
});
