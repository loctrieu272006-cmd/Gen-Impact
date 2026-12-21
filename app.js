{
const $ = id => document.getElementById(id);
const fmt = (n, d = 1) => (+n || 0).toLocaleString('vi-VN', { maximumFractionDigits: d });
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const pad = n => String(n).padStart(2, '0');
const iso = t => `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`;
const today = () => iso(new Date());
const vnd = s => s ? s.split('-').reverse().join('/') : '';
const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); return iso(new Date(y, m - 1, d + n)); };

/* ================= ROUTER ================= */
const GROUP = { 'kien-thuc': 'tai-nguyen', 'safeguarding': 'tai-nguyen', 'huong-dan': 'tai-nguyen', 'tinh-carbon': 'cong-cu', 'ho-so-rung': 'cong-cu' };
const PAGES = [...document.querySelectorAll('.page')].map(p => p.id.slice(2));
const TITLES = { 'trang-chu': 'LôXanh', 've-chung-toi': 'Về chúng tôi', 'tai-nguyen': 'Tài nguyên', 'kien-thuc': 'Kiến thức nền tảng', 'safeguarding': 'Safeguarding', 'huong-dan': 'Hướng dẫn sử dụng', 'cong-cu': 'Công cụ', 'tinh-carbon': 'Tính dấu chân các-bon', 'ho-so-rung': 'Hồ sơ rừng trồng', 'doi-tac': 'Đối tác và tài trợ', 'lien-he': 'Liên hệ', 'tai-khoan': 'Tài khoản' };
function route() {
  let r = location.hash.slice(1);
  if (!PAGES.includes(r)) r = 'trang-chu';
  const g = GROUP[r] || r;
  document.querySelectorAll('.page').forEach(p => p.hidden = p.id !== 'p-' + r);
  document.querySelectorAll('.menu a.top').forEach(a => a.classList.toggle('on', a.dataset.g === g));
  for (const s of ['tai-nguyen', 'cong-cu']) $('sub-' + s).hidden = g !== s;
  document.querySelectorAll('.subnav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + r));
  document.title = r === 'trang-chu' ? 'LôXanh · Mỗi lô rừng, một lý lịch xanh' : TITLES[r] + ' · LôXanh';
  $('menu').classList.remove('open'); $('burger').setAttribute('aria-expanded', 'false');
  window.scrollTo(0, 0);
  if (r === 'ho-so-rung') FOREST.show();
}
addEventListener('hashchange', route);
$('burger').addEventListener('click', () => { const o = $('menu').classList.toggle('open'); $('burger').setAttribute('aria-expanded', o); });

/* ================= HERO ART ================= */
function plant(gid, rows) {
  const g = $(gid); if (!g) return;
  let h = '';
  rows.forEach(([y0, y1, n, s]) => {
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * (1440 / n) + ((i * 37) % 23) - 11, y = y0 + ((i * 53) % (y1 - y0 + 1));
      h += `<use href="#tree" x="${x.toFixed(0)}" y="${y}" width="${(20 * s).toFixed(0)}" height="${(44 * s).toFixed(0)}"/>`;
    }
  });
  g.innerHTML = h;
}
plant('forest', [[262, 300, 40, .55], [332, 372, 34, .75]]);
plant('forest2', [[430, 470, 26, 1.05], [540, 570, 18, 1.35]]);
plant('vforest', [[400, 440, 22, 1.4], [560, 600, 16, 1.9]]);

/* ================= VIDEO ================= */
const VIDEO_URL = ''; // Dán đường dẫn nhúng YouTube, ví dụ https://www.youtube.com/embed/XXXX
$('play').addEventListener('click', () => {
  if (!VIDEO_URL) { $('vmsg').textContent = 'Video đang được hoàn thiện.'; return; }
  const f = document.createElement('iframe');
  f.src = VIDEO_URL + (VIDEO_URL.includes('?') ? '&' : '?') + 'autoplay=1';
  f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true; f.title = 'Video giới thiệu LôXanh';
  $('video').append(f);
});

/* ================= ABOUT: TIMELINE ================= */
const TL = [['Sản phẩm', [[0, 1, 'Hoàn thiện website'], [1, 3, 'Lưu dữ liệu, chạy khi mất sóng'], [3, 6, 'Xuất hồ sơ, nhật ký ra Excel'], [6, 9, 'Bộ trường cho cây hồi; bản tiếng Anh']]],
['Thí điểm', [[0, 3, 'Thử nghiệm 30 hộ Phong Hải'], [3, 6, 'Theo dõi ghi chép từ xa'], [6, 9, 'Mùa hè xanh: 150 hộ'], [9, 11, 'Đánh giá, đo ô đối chứng']]],
['Tài chính', [[0, 1, 'Ký ghi nhớ ba bên', 1], [1, 3, 'Nộp quỹ trường, cuộc thi', 1], [3, 6, 'Gặp Hội Quế Hồi, doanh nghiệp', 1], [9, 12, 'Chốt người trả phí 2028', 1]]]];
$('tl').innerHTML = TL.map(r => `<div class="tr"><b>${r[0]}</b><div class="lane">${r[1].map(s => `<div class="seg${s[3] ? ' c' : ''}" style="left:${100 * s[0] / 12}%;width:${100 * (s[1] - s[0]) / 12}%">${s[2]}</div>`).join('')}</div></div>`).join('');
$('gates').innerHTML = [['01/2027', 'HTX ký văn bản đồng hành'], ['03/2027', 'Ít nhất 20/30 hộ tự ghi'], ['06/2027', 'Một thư quan tâm từ doanh nghiệp'], ['09/2027', 'Khoảng 300 lô'], ['12/2027', 'Có người trả phí cho 2028']].map(g => `<div><b>Mốc ${g[0]}</b>${g[1]}</div>`).join('');
const bar = (rows, max, u) => rows.map(r => `<div class="b"><span>${r[0]}</span><div class="t"><i style="width:${100 * r[1] / max}%"></i></div><b>${fmt(r[1], 2)}${u}</b></div>`).join('');
$('budget').innerHTML = bar([['Đi lại thực địa', 8], ['Ăn ở thực địa', 6], ['Tuyên truyền viên', 4.8], ['Ô đối chứng', 4.25], ['Tập huấn', 4], ['Dự phòng 10%', 3.41], ['Máy chủ, tên miền', 3], ['Quà cảm ơn 30 hộ', 3], ['Khảo sát, tem QR', 1.05]], 8, ' tr');

/* ================= KNOWLEDGE TOC ================= */
$('ktoc').addEventListener('click', e => { const b = e.target.closest('[data-to]'); if (b) $(b.dataset.to).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });

/* ================= SHARED DATA ================= */
const FERT = [['NPK 13-5-7 +8S +TE', 13, 14300], ['NPK 16-16-8', 16, 15500], ['NPK 19-19-19', 19, 16000], ['Ure 46%', 46, 12000], ['Phân hữu cơ vi sinh', 3, 6000], ['Phân chuồng đã ủ', 1.5, 2000]];
const nPct = t => (FERT.find(x => x[0] === t) || [0, 0])[1];
const nOf = r => r.n !== undefined && r.n !== '' && r.n !== null ? +r.n : nPct(r.type);
const n2o = (n, ef) => n * ef * 44 / 28 * 273;

/* ================= CARBON CALCULATOR ================= */
let apps = [['NPK 16-16-8', 240, 15500], ['NPK 13-5-7 +8S +TE', 240, 14300]];
function drawApps() {
  $('apps').innerHTML = apps.map((a, i) => `<div class="app">
    <div><label for="a-t${i}">Loại phân</label><select id="a-t${i}" data-i="${i}" data-f="0">${FERT.map(f => `<option ${f[0] === a[0] ? 'selected' : ''}>${f[0]}</option>`).join('')}</select></div>
    <div><label for="a-k${i}">Lượng (kg)</label><input id="a-k${i}" data-i="${i}" data-f="1" type="number" min="0" value="${a[1]}" inputmode="decimal"></div>
    <div><label for="a-p${i}">Giá (đ/kg)</label><input id="a-p${i}" data-i="${i}" data-f="2" type="number" min="0" value="${a[2]}" inputmode="numeric"></div>
    <button type="button" class="x" data-del="${i}" aria-label="Xóa lần bón ${i + 1}">×</button></div>`).join('');
  calc();
}
function calc() {
  const ha = +$('cb-ha').value || 1, y = +$('cb-y').value || 0, ef = +document.querySelector('[name=ef]:checked').value;
  const N = apps.reduce((s, a) => s + (+a[1] || 0) * nPct(a[0]) / 100, 0), C = apps.reduce((s, a) => s + (+a[1] || 0) * (+a[2] || 0), 0);
  const E = n2o(N, ef);
  $('o-e').textContent = `${fmt(E / ha, 0)} kg CO₂e/ha`;
  $('o-n').textContent = `${fmt(N / ha)} kg N/ha`;
  $('o-c').textContent = `${fmt(C / ha / 1e6, 2)} tr đ/ha`;
  $('o-i').textContent = y ? `${fmt(E / y, 3)} kg CO₂e/kg vỏ` : 'Nhập sản lượng vỏ';
  const me = y ? E / y : 0, rows = [['Lô của bạn (N₂O)', me, 1], ['Bình quân phân vô cơ', .308], ['Xuân Hòa', .336], ['Nghĩa Đô', .306], ['Phong Hải', .281]], max = Math.max(.4, me);
  $('cmp').innerHTML = rows.map(r => `<div class="b${r[2] ? ' me' : ''}"><span>${r[0]}</span><div class="t"><i style="width:${100 * r[1] / max}%"></i></div><b>${fmt(r[1], 3)}</b></div>`).join('') + '<p class="formula" style="margin-top:4px">kg CO₂e trên 1 kg vỏ quế khô</p>';
}
$('apps').addEventListener('input', e => { const t = e.target; if (t.dataset.i) { apps[+t.dataset.i][+t.dataset.f] = t.dataset.f === '0' ? t.value : +t.value; if (t.dataset.f === '0') { apps[+t.dataset.i][2] = (FERT.find(f => f[0] === t.value) || [])[2] || 0; drawApps(); } else calc(); } });
$('apps').addEventListener('click', e => { const b = e.target.closest('[data-del]'); if (b) { apps.splice(+b.dataset.del, 1); drawApps(); } });
$('addapp').addEventListener('click', () => { apps.push(['NPK 16-16-8', 100, 15500]); drawApps(); });
for (const id of ['cb-ha', 'cb-y', 'ef1', 'ef2']) $(id).addEventListener('input', calc);
drawApps();

/* ================= DOWNLOADS ================= */
let dlp = null; const dlns = () => dlp || (dlp = window.claude?.use ? window.claude.use('downloads') : Promise.resolve(null));
async function saveFile(name, data, msg, mime) {
  try {
    const d = await dlns();
    if (d) { await d.save({ filename: name, data }); msg.textContent = 'Đã tải ' + name + '.'; return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: mime || 'application/octet-stream' })); a.download = name; document.body.append(a); a.click(); a.remove();
    msg.textContent = 'Đã tải ' + name + '.';
  } catch (e) { msg.textContent = e?.code === 'declined' ? 'Đã hủy tải.' : 'Chưa tải được tệp.'; }
}
async function getTpl(msg) {
  try {
    let u, r = await fetch('Mau_nhat_ky_lo_LoXanh.xlsx').catch(() => null);
    if (r?.ok && /sheet|octet|zip/.test(r.headers.get('content-type') || '')) u = new Uint8Array(await r.arrayBuffer());
    else {
      r = await fetch('mau_xlsx_base64.txt'); if (!r.ok) throw 0;
      const b = atob((await r.text()).trim()); u = new Uint8Array(b.length);
      for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    }
    saveFile('Mau_nhat_ky_lo_LoXanh.xlsx', u, msg, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  } catch (e) { msg.textContent = 'Chưa lấy được mẫu Excel.'; }
}
$('tpl').addEventListener('click', () => getTpl($('tplmsg')));

/* ================= CONTACT ================= */
// Dán địa chỉ Web App của Google Apps Script (kết thúc bằng /exec) để góp ý ghi thẳng vào Google Doc của nhóm.
const CONTACT_ENDPOINT = '';
$('cf').addEventListener('submit', async e => {
  e.preventDefault();
  const rate = document.querySelector('[name=rate]:checked')?.value;
  const d = { name: $('c-name').value.trim(), organization: $('c-org').value.trim(), role: $('c-role').value, topic: $('c-topic').value, rating: rate || '', contact: $('c-contact').value.trim(), message: $('c-msg').value.trim(), website: $('c-web').value };
  if (!d.message) return;
  const btn = $('csend'), st = $('cstatus');
  if (!CONTACT_ENDPOINT) { // chưa nối Doc: giữ cách cũ, soạn sẵn nội dung để sao chép
    $('ctext').textContent = `Gửi nhóm LôXanh · ${d.topic}\n\nTên: ${d.name}\nĐơn vị: ${d.organization}\nVai trò: ${d.role}${rate ? `\nĐánh giá độ dễ dùng: ${rate}/5` : ''}${d.contact ? `\nLiên hệ: ${d.contact}` : ''}\n\n${d.message}`;
    $('cout').classList.add('show'); return;
  }
  btn.disabled = true; st.textContent = 'Đang gửi…';
  try {
    await fetch(CONTACT_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d) });
    st.textContent = 'Cảm ơn bạn, góp ý đã được ghi nhận.'; e.target.reset();
  } catch (err) { st.textContent = 'Chưa gửi được. Vui lòng thử lại sau.'; }
  btn.disabled = false;
});
$('ccopy').addEventListener('click', async () => { try { await navigator.clipboard.writeText($('ctext').textContent); $('ccopied').textContent = 'Đã sao chép. Dán vào email hoặc Zalo gửi nhóm.'; } catch (e) { $('ccopied').textContent = 'Hãy bôi đen nội dung để sao chép.'; } });

/* ================= FOREST DOSSIER ================= */
const FOREST = (() => {
  const CROPS = {
    'Quế': { prod: ['Vỏ khô', 'Vỏ tươi', 'Lá, cành cất tinh dầu', 'Gỗ'], note: 'Mã số vùng trồng; hữu cơ, UEBT. Vỏ quế không thuộc EUDR, gỗ quế bán vào EU thì có.' },
    'Hồi': { prod: ['Hoa hồi khô', 'Hoa hồi tươi', 'Lá cất tinh dầu'], note: 'Mã số vùng trồng; hữu cơ.' },
    'Chè': { prod: ['Búp tươi', 'Chè khô'], note: 'VietGAP, hữu cơ. Thời gian cách ly là bắt buộc mỗi lần phun.' },
    'Cà phê': { prod: ['Quả tươi', 'Nhân xô'], note: 'EUDR: cần tọa độ và ranh lô, không mất rừng sau 31/12/2020.', must: 1 },
    'Keo': { prod: ['Gỗ tròn', 'Gỗ dăm'], note: 'EUDR (gỗ) và FSC nhóm hộ: ranh lô, giấy tờ đất là bắt buộc.', must: 1 },
    'Thảo quả': { prod: ['Quả khô'], note: 'Mã số vùng trồng; trồng dưới tán rừng.' },
    'Cây ăn quả': { prod: ['Quả tươi'], note: 'Mã số vùng trồng khi xuất khẩu; kiểm dịch, dư lượng.' },
    'Khác': { prod: ['Sản phẩm chính'], note: 'Ghi tên loài ở phần ghi chú.' }
  };
  const KINDS = {
    fert: { t: 'Phân bón', f: [['type', 'Loại phân', 'sel', FERT.map(x => x[0])], ['brand', 'Tên thương phẩm', 'text'], ['qty', 'Lượng (kg)', 'num'], ['price', 'Giá (đ/kg)', 'num'], ['shop', 'Nơi mua', 'text'], ['inv', 'Số hóa đơn', 'text']] },
    bvtv: { t: 'Thuốc BVTV', f: [['brand', 'Tên thương phẩm', 'text'], ['ai', 'Hoạt chất', 'text'], ['qty', 'Lượng', 'num'], ['unit', 'Đơn vị', 'sel', ['lít', 'ml', 'kg', 'g']], ['target', 'Trừ sâu bệnh gì', 'text'], ['phi', 'Cách ly (ngày)', 'num'], ['ppe', 'Có đồ bảo hộ', 'sel', ['Có', 'Không']], ['shop', 'Nơi mua', 'text'], ['inv', 'Số hóa đơn', 'text']] },
    seed: { t: 'Giống, cây con', f: [['brand', 'Tên giống', 'text'], ['qty', 'Số cây', 'num'], ['shop', 'Cơ sở cung cấp', 'text'], ['cert', 'Giấy chứng nhận giống', 'sel', ['Có', 'Không', 'Không rõ']]] },
    work: { t: 'Công việc', f: [['work', 'Công việc', 'sel', ['Làm cỏ', 'Tỉa cành, tỉa thưa', 'Trồng dặm', 'Tưới nước', 'Phòng cháy rừng', 'Bóc vỏ, thu hoạch', 'Chặt hạ', 'Khác']], ['days', 'Số ngày công', 'num'], ['labor', 'Lao động', 'sel', ['Gia đình', 'Thuê ngoài', 'Đổi công']], ['child', 'Có người dưới 15 tuổi làm', 'sel', ['Không', 'Có']], ['inc', 'Có sự cố an toàn', 'sel', ['Không', 'Có']]] },
    other: { t: 'Vật tư khác', f: [['grp', 'Nhóm', 'sel', ['Vôi, chế phẩm cải tạo đất', 'Nước tưới', 'Nhiên liệu, điện', 'Khác']], ['brand', 'Tên vật tư', 'text'], ['qty', 'Lượng', 'num'], ['unit', 'Đơn vị', 'sel', ['kg', 'lít', 'm3', 'kWh', 'bao 50 kg']], ['price', 'Đơn giá (đ/đơn vị)', 'num'], ['shop', 'Nơi mua', 'text'], ['inv', 'Số hóa đơn', 'text']] },
    harv: { t: 'Thu hoạch, bán', f: [['prod', 'Sản phẩm', 'prod'], ['qty', 'Khối lượng (kg)', 'num'], ['buyer', 'Người mua', 'text'], ['price', 'Giá (đ/kg)', 'num']] }
  };
  const LV = ['Hộ tự khai', 'Có chứng từ', 'Đối chiếu tại lô', 'HTX xác minh'];
  const LANDN = ['Cây, rừng', 'Cây trồng', 'Cỏ', 'Cây bụi', 'Đất trống', 'Xây dựng', 'Nước', 'Ngập nước'], LANDC = ['#397e50', '#a9c865', '#d5df84', '#ac9259', '#ccaa80', '#a89995', '#68a6c3', '#75b5a1'];
  const R = (lot, k, date, o) => ({ lot, k, date, lv: 'Có chứng từ', ...o });
  const SEED = [
    R('PSP004', 'fert', '2024-03-10', { type: 'NPK 16-16-8', qty: 300, price: 14800 }), R('PSP004', 'fert', '2024-09-05', { type: 'NPK 16-16-8', qty: 300, price: 14800 }),
    R('PSP004', 'fert', '2025-03-12', { type: 'NPK 16-16-8', qty: 280, price: 15000 }), R('PSP004', 'fert', '2025-09-08', { type: 'NPK 13-5-7 +8S +TE', qty: 260, price: 14300, lv: 'Hộ tự khai' }),
    R('PSP004', 'fert', '2026-03-15', { type: 'NPK 13-5-7 +8S +TE', qty: 240, price: 14000, lv: 'Hộ tự khai' }), R('PSP004', 'fert', '2026-04-02', { type: 'Phân hữu cơ vi sinh', qty: 500, price: 6000 }),
    R('PSP004', 'fert', '2026-09-12', { type: 'NPK 16-16-8', brand: 'NPK Lâm Thao', qty: 240, price: 15500, shop: 'Đại lý vật tư xã', inv: 'HD-000123' }),
    R('PSP004', 'bvtv', '2026-06-02', { brand: 'Thuốc sinh học', ai: 'Theo nhãn', qty: 1, unit: 'lít', target: 'Sâu đục ngọn', phi: 7, ppe: 'Có' }),
    R('PSP004', 'work', '2026-01-20', { work: 'Làm cỏ', days: 2, labor: 'Gia đình', child: 'Không', inc: 'Không', lv: 'Hộ tự khai' }),
    R('PSP004', 'harv', '2026-05-20', { prod: 'Vỏ khô', qty: 350, buyer: 'Doanh nghiệp thu mua', price: 38000 }),
    R('PSP001', 'fert', '2025-03-20', { type: 'NPK 16-16-8', qty: 200, price: 15000, lv: 'Hộ tự khai' }), R('PSP001', 'fert', '2026-03-18', { type: 'NPK 16-16-8', qty: 220, price: 15500, lv: 'Hộ tự khai' }),
    R('PSP007', 'fert', '2026-03-20', { type: 'Phân hữu cơ vi sinh', qty: 500, price: 6000 })
  ];
  let P = [], S, sel = 'PSP004', view = 'log', kind = 'fert', draft = null, inited = false;
  const KEY = 'loxanh-hoso-v1';
  try { S = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { }
  if (!S || !S.recs) S = { recs: SEED, lots: [], consent: { PSP004: true } };
  S.info = S.info || {}; S.imports = S.imports || [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
  const all = () => [...P, ...S.lots];
  const lot = id => all().find(p => p.id === id);
  const recs = id => S.recs.filter(r => r.lot === id).sort((a, b) => b.date.localeCompare(a.date));
  const cost = r => (+r.qty || 0) * (+r.price || 0);
  const okDate = id => recs(id).filter(r => r.k === 'bvtv' && +r.phi > 0).map(r => addDays(r.date, +r.phi)).sort().pop() || '';
  const batch = r => `${r.lot}-${r.date.replace(/-/g, '')}`;
  function stats(p) {
    const rs = recs(p.id), ha = p.area || 1, yr = String(new Date().getFullYear());
    const yrs = {}; rs.filter(r => r.k === 'fert').forEach(r => { const y = r.date.slice(0, 4); yrs[y] = (yrs[y] || 0) + r.qty * nOf(r) / 100 / ha; });
    const inorg = rs.filter(r => r.k === 'fert' && nOf(r) > 5 && r.date.slice(0, 4) === yr).reduce((a, r) => a + r.qty * nOf(r) / 100, 0) / ha;
    return { rs, yrs, nha: inorg, c: rs.filter(r => r.k !== 'harv' && r.date.slice(0, 4) === yr).reduce((a, r) => a + cost(r), 0), sold: rs.filter(r => r.k === 'harv').reduce((a, r) => a + (+r.qty || 0), 0), bv: rs.filter(r => r.k === 'bvtv').length };
  }
  const trendOf = (vals) => { if (vals.length < 2) return ['flat', 'Chưa đủ số liệu']; const a = vals[0], b = vals[vals.length - 1], ch = a ? (b - a) / a : 0; return Math.abs(ch) < .05 ? ['flat', 'Ổn định'] : ch > 0 ? ['up', 'Tăng'] : ['down', 'Giảm']; };
  function docScore(p) {
    const rs = recs(p.id), f = [p.geometry?.length || p.center, p.planted, p.land || p.cadastre, p.parcel || p.cadastre, S.consent[p.id]].filter(Boolean).length / 5;
    const ver = rs.length ? rs.filter(r => r.lv !== 'Hộ tự khai').length / rs.length : 0;
    const years = new Set(rs.map(r => r.date.slice(0, 4))).size;
    return Math.round(40 * f + 30 * ver + 30 * Math.min(1, years / 2));
  }

  /* ---------- map ---------- */
  const sat = $('sat'), tiles = sat.querySelector('.tiles'), ov = $('ov'), tileNodes = new Map(), NS = 'http://www.w3.org/2000/svg';
  const proj = ([lat, lon]) => [(lon + 180) / 360, (1 - Math.asinh(Math.tan(Math.max(-85, Math.min(85, lat)) * Math.PI / 180)) / Math.PI) / 2];
  const unproj = ([x, y]) => [Math.atan(Math.sinh(Math.PI * (1 - 2 * y))) * 180 / Math.PI, x * 360 - 180];
  let center = [0, 0], zoom = 17, ready = false, drag = null, frame = 0, bounds;
  const world = () => 256 * 2 ** zoom;
  function color(p) {
    const th = $('theme').value;
    if (th === 'risk') return p.risk === 'Trung bình' ? '#e4ac60' : p.risk === 'Cao' ? '#c9572c' : p.risk === 'Thấp' ? '#70ad85' : '#b5b9ad';
    if (th === 'n') { const v = stats(p).nha; return v ? `hsl(${110 - Math.min(1, v / 120) * 85},55%,48%)` : '#b5b9ad'; }
    const v = th === 'canopy' ? p.canopy : p.score; if (v == null) return '#b5b9ad';
    return `hsl(${38 + 75 * v / 100},52%,${76 - 37 * v / 100}%)`;
  }
  function legend() {
    const th = $('theme').value;
    $('legend').innerHTML = th === 'risk' ? '<em><s style="background:#70ad85"></s>Thấp</em><em><s style="background:#e4ac60"></s>Trung bình</em><em><s style="background:#b5b9ad"></s>Chưa có số liệu</em>'
      : th === 'n' ? '<em><s style="background:hsl(110,55%,48%)"></s>Thấp</em><em><s style="background:hsl(25,55%,48%)"></s>120 kg N/ha trở lên</em><em><s style="background:#b5b9ad"></s>Chưa ghi năm nay</em>'
        : `<i></i>${th === 'canopy' ? 'Tỷ lệ ngày có tán 0–100%' : 'Chỉ số bền vững 0–100'}<em><s style="background:#b5b9ad"></s>Chờ xử lý ảnh vệ tinh</em>`;
  }
  function fit() {
    const w = sat.clientWidth, h = sat.clientHeight; if (!w || !h) return;
    const pts = all().flatMap(p => (p.geometry || []).flat().map(proj));
    if (!pts.length) return;
    bounds = [Math.min(...pts.map(p => p[0])), Math.min(...pts.map(p => p[1])), Math.max(...pts.map(p => p[0])), Math.max(...pts.map(p => p[1]))];
    center = [(bounds[0] + bounds[2]) / 2, (bounds[1] + bounds[3]) / 2];
    zoom = Math.max(3, Math.min(19, Math.log2(Math.min((w - 48) / (256 * (bounds[2] - bounds[0])), (h - 48) / (256 * (bounds[3] - bounds[1]))))));
    ready = true; draw();
  }
  const scr = (pt, w, h) => [(pt[0] - center[0]) * world() + w / 2, (pt[1] - center[1]) * world() + h / 2];
  function draw() {
    const w = sat.clientWidth, h = sat.clientHeight; if (!w || !h || !ready) return;
    const span = world(), left = center[0] * span - w / 2, top = center[1] * span - h / 2, tz = Math.floor(zoom), ts = 256 * 2 ** (zoom - tz), need = new Set();
    for (let x = Math.floor(left / ts); x <= Math.floor((left + w) / ts); x++) for (let y = Math.floor(top / ts); y <= Math.floor((top + h) / ts); y++) {
      if (x < 0 || y < 0 || x >= 2 ** tz || y >= 2 ** tz) continue;
      const key = tz + '/' + x + '/' + y; need.add(key);
      let img = tileNodes.get(key);
      if (!img) { img = document.createElement('img'); img.alt = ''; img.draggable = false; img.onerror = () => img.style.visibility = 'hidden'; tileNodes.set(key, img); tiles.append(img); img.src = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/' + tz + '/' + y + '/' + x; }
      img.style.left = (x * ts - left) + 'px'; img.style.top = (y * ts - top) + 'px'; img.style.width = img.style.height = ts + 'px';
    }
    for (const [k, img] of tileNodes) if (!need.has(k)) { img.remove(); tileNodes.delete(k); }
    ov.setAttribute('viewBox', `0 0 ${w} ${h}`);
    let s = '';
    const list = [...all()].filter(p => p.geometry?.length).sort((a, b) => (a.id === sel) - (b.id === sel));
    for (const p of list) {
      const d = p.geometry.map(r => r.map((pt, i) => { const [x, y] = scr(proj(pt), w, h); return (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1); }).join(' ') + ' Z').join(' ');
      const c = p.center || p.geometry[0][0], [lx, ly] = scr(proj(c), w, h);
      s += `<path d="${d}" fill="${color(p)}" fill-rule="evenodd" data-id="${esc(p.id)}" tabindex="0" role="button" aria-label="Chọn lô ${esc(p.id)}" class="${p.id === sel ? 'sel' : ''}${p.user ? ' user' : ''}"/><text x="${lx}" y="${ly}" text-anchor="middle">${esc(p.user ? p.id : p.id.slice(-3))}</text>`;
    }
    if (draft?.pts.length) {
      const pp = draft.pts.map(pt => scr(proj(pt), w, h));
      s += `<polyline points="${pp.map(p => p.join(',')).join(' ')}${pp.length > 2 ? ' ' + pp[0].join(',') : ''}" fill="${pp.length > 2 ? '#f0a06655' : 'none'}" stroke="#f0a066" stroke-width="3"/>` + pp.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#f0a066" stroke="#fff" stroke-width="2"/>`).join('');
    }
    ov.innerHTML = s;
    const mpp = 40075016.686 * Math.cos(Math.atan(Math.sinh(Math.PI * (1 - 2 * center[1])))) / span, tgt = 70 * mpp, pw = 10 ** Math.floor(Math.log10(tgt)), dist = [5, 2, 1].map(n => n * pw).find(n => n <= tgt) || pw / 2;
    $('scale').innerHTML = `<span style="width:${dist / mpp}px"></span>${dist >= 1000 ? dist / 1000 + ' km' : dist + ' m'}`;
  }
  const sched = () => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; draw(); }); };
  function zoomBy(dz, x, y) { const w = sat.clientWidth, h = sat.clientHeight; x = x ?? w / 2; y = y ?? h / 2; const o = world(), a = [center[0] + (x - w / 2) / o, center[1] + (y - h / 2) / o]; zoom = Math.max(3, Math.min(19, zoom + dz)); center = [a[0] - (x - w / 2) / world(), a[1] - (y - h / 2) / world()]; draw(); }
  sat.addEventListener('pointerdown', e => { if (e.button !== 0 || drag) return; drag = { x: e.clientX, y: e.clientY, c: [...center], id: e.target.closest('[data-id]')?.dataset.id, pid: e.pointerId, moved: false }; sat.setPointerCapture(e.pointerId); });
  sat.addEventListener('pointermove', e => { if (!drag || drag.pid !== e.pointerId) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.hypot(dx, dy) > 5) drag.moved = true; if (!drag.moved) return; center = [drag.c[0] - dx / world(), drag.c[1] - dy / world()]; sched(); });
  sat.addEventListener('pointerup', e => {
    if (!drag || drag.pid !== e.pointerId) return; const d = drag; drag = null; if (d.moved) return;
    if (draft) { const r = sat.getBoundingClientRect(), w = sat.clientWidth, h = sat.clientHeight; const wx = center[0] + (e.clientX - r.left - w / 2) / world(), wy = center[1] + (e.clientY - r.top - h / 2) / world(); const ll = unproj([wx, wy]); draft.pts.push([+ll[0].toFixed(6), +ll[1].toFixed(6)]); draw(); renderDossier(); return; }
    if (d.id) pick(d.id);
  });
  sat.addEventListener('pointercancel', () => drag = null);
  sat.addEventListener('keydown', e => { const id = e.target.closest('[data-id]')?.dataset.id; if (id && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(id); } });
  sat.addEventListener('wheel', e => { e.preventDefault(); const r = sat.getBoundingClientRect(); zoomBy(e.deltaY < 0 ? .5 : -.5, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  $('zin').addEventListener('click', () => zoomBy(1)); $('zout').addEventListener('click', () => zoomBy(-1)); $('zfit').addEventListener('click', fit);
  $('theme').addEventListener('change', () => { legend(); draw(); });
  new ResizeObserver(() => { if (!ready) fit(); else draw(); }).observe(sat);

  const haOf = pts => { if (pts.length < 3) return 0; const la0 = pts.reduce((a, p) => a + p[0], 0) / pts.length * Math.PI / 180; const xy = pts.map(p => [p[1] * 111320 * Math.cos(la0), p[0] * 110574]); let a = 0; for (let i = 0; i < xy.length; i++) { const p = xy[i], q = xy[(i + 1) % xy.length]; a += p[0] * q[1] - q[0] * p[1]; } return Math.abs(a) / 2 / 1e4; };

  /* ---------- lot bar + dossier ---------- */
  function pick(id) { draft = null; sel = id; sat.classList.remove('draw'); renderAll(); }
  function renderBar() {
    $('lotbar').innerHTML = all().map(p => `<button type="button" class="chip" data-lot="${esc(p.id)}" aria-pressed="${p.id === sel && !draft}">${esc(p.id)}</button>`).join('') + `<button type="button" class="chip new" id="newlot" aria-pressed="${!!draft}">+ Khai báo lô mới</button>`;
  }
  $('lotbar').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'newlot') { draft = { id: '', crop: 'Quế', planted: '', land: 'Sổ đỏ', parcel: '', pts: [] }; sat.classList.add('draw'); renderAll(); sat.scrollIntoView({ block: 'center' }); return; }
    pick(b.dataset.lot);
  });
  function focusImg(p) {
    if (!p.preview) return `<div class="focus" style="display:grid;place-items:center;color:#cfdcd2;font-size:14px">Chờ kỳ xử lý ảnh vệ tinh</div>`;
    const ring = p.geometry.map(r => r.map(proj)), pts = ring.flat(), x0 = Math.min(...pts.map(v => v[0])), x1 = Math.max(...pts.map(v => v[0])), y0 = Math.min(...pts.map(v => v[1])), y1 = Math.max(...pts.map(v => v[1]));
    const W = 480, H = 270, z = Math.min(19, Math.log2(Math.min((W - 52) / (256 * (x1 - x0)), (H - 44) / (256 * (y1 - y0))))), span = 256 * 2 ** z, tz = Math.min(19, Math.ceil(z)), ts = span / 2 ** tz, L = (x0 + x1) / 2 * span - W / 2, T = (y0 + y1) / 2 * span - H / 2;
    let im = '';
    for (let x = Math.floor(L / ts); x <= Math.floor((L + W) / ts); x++) for (let y = Math.floor(T / ts); y <= Math.floor((T + H) / ts); y++) im += `<img alt="" src="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${tz}/${y}/${x}" style="left:${(x * ts - L) / W * 100}%;top:${(y * ts - T) / H * 100}%;width:${ts / W * 100 + .05}%;height:${ts / H * 100 + .05}%">`;
    const d = ring.map(r => r.map((v, i) => (i ? 'L' : 'M') + (v[0] * span - L).toFixed(1) + ',' + (v[1] * span - T).toFixed(1)).join(' ') + ' Z').join(' ');
    return `<figure><div class="focus" id="focus"><img class="fb" alt="Ảnh Sentinel-2 năm 2025 của ${esc(p.id)}" src="${p.preview}"><div class="ft">${im}</div><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" id="fsvg"><path d="${d}" fill="#ffe455" fill-opacity=".12" stroke="#ffe455" stroke-width="3" stroke-linejoin="round"/></svg></div><figcaption id="fcap">Ảnh vệ tinh Esri</figcaption></figure>`;
  }
  function wireFocus() {
    const f = $('focus'); if (!f) return; const ims = [...f.querySelectorAll('.ft img')]; let bad = 0, good = 0;
    const done = () => { if (bad === ims.length) { f.querySelector('.ft').remove(); $('fsvg').remove(); $('fcap').textContent = 'Ảnh Sentinel-2 năm 2025 (10 m)'; } else if (good) f.querySelector('.fb').style.display = 'none'; };
    ims.forEach(i => { i.onerror = () => { bad++; done(); }; i.onload = () => { good++; done(); }; });
  }
  function renderDossier() {
    if (draft) {
      const c = CROPS[draft.crop];
      $('dossier').innerHTML = `<span class="tag">Khai báo lô mới</span><h3>Chạm các góc lô trên bản đồ</h3>
      <p class="lead" style="font-size:15px;margin-top:6px">${draft.pts.length} điểm${draft.pts.length > 2 ? ` · diện tích theo ranh ${fmt(haOf(draft.pts), 2)} ha` : ''}</p>
      <div class="dl"><button type="button" class="sbtn" id="undo">Bỏ điểm cuối</button><button type="button" class="sbtn" id="clr">Xóa hết</button></div>
      <form id="lotf"><div class="row2">
      <div><label for="l-id">Tên lô</label><input id="l-id" value="${esc(draft.id)}"></div>
      <div><label for="l-crop">Loài cây</label><select id="l-crop">${Object.keys(CROPS).map(k => `<option ${k === draft.crop ? 'selected' : ''}>${k}</option>`).join('')}</select></div>
      <div><label for="l-year">Năm trồng</label><input id="l-year" type="number" min="1950" max="2030" value="${esc(draft.planted)}"></div>
      <div><label for="l-land">Giấy tờ đất</label><select id="l-land">${['Sổ đỏ', 'Hợp đồng giao khoán', 'Đất thuê, mượn', 'Chưa có giấy tờ'].map(x => `<option ${x === draft.land ? 'selected' : ''}>${x}</option>`).join('')}</select></div></div>
      <label for="l-parcel">Mã định danh thửa đất (nếu có)</label><input id="l-parcel" value="${esc(draft.parcel)}">
      <div class="hint">${esc(c.note)}</div>
      <button class="btn" style="width:100%;margin-top:14px">Lưu lô</button><p class="msg" id="lmsg" aria-live="polite"></p></form>`;
      const grab = () => { draft.id = $('l-id').value; draft.crop = $('l-crop').value; draft.planted = $('l-year').value; draft.land = $('l-land').value; draft.parcel = $('l-parcel').value; };
      $('l-crop').addEventListener('change', () => { grab(); renderDossier(); });
      $('undo').addEventListener('click', () => { grab(); draft.pts.pop(); draw(); renderDossier(); });
      $('clr').addEventListener('click', () => { grab(); draft.pts = []; draw(); renderDossier(); });
      $('lotf').addEventListener('submit', e => {
        e.preventDefault(); grab(); const id = draft.id.trim();
        if (!id) return $('lmsg').textContent = 'Cần đặt tên lô.';
        if (lot(id)) return $('lmsg').textContent = 'Tên lô đã có.';
        if (draft.pts.length < 3) return $('lmsg').textContent = 'Cần ít nhất 3 góc lô.';
        const c0 = draft.pts.reduce((a, p) => [a[0] + p[0] / draft.pts.length, a[1] + p[1] / draft.pts.length], [0, 0]);
        S.lots.push({ id, user: 1, crop: draft.crop, planted: +draft.planted || '', land: draft.land, parcel: draft.parcel, geometry: [draft.pts], center: c0, area: +haOf(draft.pts).toFixed(2), location: 'Khai báo bởi hộ' });
        save(); sel = id; draft = null; sat.classList.remove('draw'); view = 'log'; renderAll();
      });
      return;
    }
    const p = lot(sel); if (!p) return;
    const rows = [['Vị trí', p.location], p.cadastre ? ['Tờ / số thửa', 'Đã có, không công khai'] : ['Mã định danh thửa', p.parcel || 'Chưa có'], p.subzone ? ['Tiểu khu / khoảnh / lô', `${p.subzone} / ${p.compartment} / ${p.lot}`] : ['Giấy tờ đất', p.land],
    ['Diện tích theo ranh', fmt(p.area, 2) + ' ha'], ['Năm trồng', p.planted || 'Chưa khai'], ['Loài cây', p.crop], ['Xu hướng NDVI', p.trend || 'Chờ dữ liệu'], ['Tỷ lệ ngày có tán 2025', p.canopy != null ? p.canopy + '%' : 'Chờ dữ liệu'], ['Mất lớp phủ sau 2020', p.loss != null ? fmt(p.loss) + '%' : 'Chờ dữ liệu'], ['Nguy cơ mất rừng', p.risk || 'Chờ dữ liệu']];
    $('dossier').innerHTML = `<span class="tag">Hồ sơ thửa</span><h3>${esc(p.id)}</h3><div class="scorebox"><small>Chỉ số bền vững tạm thời</small><b>${p.score != null ? p.score + ' / 100' : 'Chờ ảnh vệ tinh'}</b></div>${focusImg(p)}<dl class="kv">${rows.map(r => `<dt>${r[0]}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl><div class="dl"><button type="button" class="btn alt" id="openws" style="color:inherit">Mở nhật ký lô này</button></div>`;
    wireFocus();
    $('openws').addEventListener('click', () => { view = 'jr'; renderWs(); $('ws').scrollIntoView({ block: 'start' }); });
  }

  /* ---------- workspace ---------- */
  function field(f, p) { const id = 'r-' + f[0]; if (f[2] === 'sel' || f[2] === 'prod') { const o = f[2] === 'prod' ? (CROPS[p.crop] || CROPS['Khác']).prod : f[3]; return `<div><label for="${id}">${f[1]}</label><select id="${id}">${o.map(x => `<option>${esc(x)}</option>`).join('')}</select></div>`; } return `<div><label for="${id}">${f[1]}</label><input id="${id}" ${f[2] === 'num' ? 'type="number" min="0" step="any" inputmode="decimal"' : ''}></div>`; }
  const desc = r => ({ fert: `${r.type}${r.brand ? ' · ' + r.brand : ''} · ${fmt(r.qty)} kg`, bvtv: `${r.brand} · ${fmt(r.qty)} ${r.unit}${r.target ? ' · ' + r.target : ''}${r.phi ? ' · cách ly ' + r.phi + ' ngày' : ''}`, seed: `${r.brand} · ${fmt(r.qty)} cây`, work: `${r.work} · ${fmt(r.days)} ngày công · ${r.labor}`, harv: `${r.prod} · ${fmt(r.qty)} kg${r.buyer ? ' · ' + r.buyer : ''} · mã lô hàng ${batch(r)}`, other: `${r.grp}${r.brand ? ' · ' + r.brand : ''} · ${fmt(r.qty)} ${r.unit || ''}` })[r.k] + (r.imp ? ' · từ file' : '');
  function renderWs() {
    if (draft) { $('ws').hidden = true; return; } $('ws').hidden = false;
    const p = lot(sel), s = stats(p), off = !navigator.onLine, pend = S.recs.filter(r => r.pending).length, yr = new Date().getFullYear();
    let h = `<div class="wshead"><div><h3>Lô ${esc(p.id)}<span class="crop">${esc(p.crop)}</span></h3><span class="netpill${off ? ' off' : ''}" style="margin-top:8px"><i></i>${off ? `Mất sóng · ${pend} bản ghi chờ đồng bộ` : pend ? `${pend} bản ghi chờ đồng bộ` : 'Đã đồng bộ'}</span></div>
    <div class="wsk"><div><small>Chi phí vật tư ${yr}</small><b>${fmt(s.c / 1e6)} tr đ</b></div><div><small>Đạm vô cơ ${yr}</small><b>${fmt(s.nha)} kg N/ha</b></div><div><small>Đã bán</small><b>${fmt(s.sold, 0)} kg</b></div></div></div>
    <div class="sub" role="tablist">${[['log', 'Ghi nhật ký'], ['jr', `Nhật ký các đợt ghi (${s.rs.length})`], ['decl', 'Hồ sơ kê khai'], ['trend', 'Xu hướng và chỉ số']].map(v => `<button type="button" role="tab" data-v="${v[0]}" aria-selected="${view === v[0]}">${v[1]}</button>`).join('')}</div>`;
    if (view === 'log') { const K = KINDS[kind]; h += `<div class="kinds">${Object.entries(KINDS).map(([k, v]) => `<button type="button" data-k="${k}" aria-pressed="${k === kind}">${v.t}</button>`).join('')}</div><form id="logf"><div class="grid3"><div><label for="r-date">Ngày</label><input id="r-date" type="date" value="${today()}"></div>${K.f.map(f => field(f, p)).join('')}<div><label for="r-lv">Chứng từ</label><select id="r-lv"><option>Hộ tự khai</option><option>Có chứng từ</option></select></div></div><div class="hint" id="live"></div>${(CROPS[p.crop] || {}).must && !p.geometry?.length ? `<div class="hint warn">${esc(p.crop)} bán vào EU cần ranh lô.</div>` : ''}<button class="btn" style="margin-top:14px;width:100%">Lưu bản ghi cho lô ${esc(p.id)}</button></form>`; }
    if (view === 'jr') { const rs = s.rs; h += rs.length ? `<div class="scroll"><table class="jt"><thead><tr><th>Ngày</th><th>Loại</th><th>Nội dung</th><th>Chứng từ</th><th></th></tr></thead><tbody>${rs.map(r => `<tr><td>${vnd(r.date)}</td><td><span class="k${r.k === 'bvtv' ? ' bv' : ''}">${KINDS[r.k].t}</span></td><td>${esc(desc(r))}${r.pending ? ' <span class="pend">Chờ đồng bộ</span>' : ''}</td><td>${esc(r.lv)}</td><td><button type="button" class="sbtn" data-del="${S.recs.indexOf(r)}" aria-label="Xóa bản ghi ngày ${vnd(r.date)}">Xóa</button></td></tr>`).join('')}</tbody></table></div>` : '<p class="lead">Lô chưa có bản ghi.</p>'; h += `<div class="dl"><button type="button" class="btn" data-csv="1">Tải nhật ký lô (Excel)</button></div><p class="msg" id="dlmsg" aria-live="polite"></p>`; }
    if (view === 'decl') { const od = okDate(p.id), rs = s.rs, ver = rs.length ? Math.round(100 * rs.filter(r => r.lv !== 'Hộ tự khai').length / rs.length) : 0, ok = !!S.consent[p.id];
      const f = [['Mã lô', p.id], ['Chủ thể', p.user ? 'Hộ khai báo' : 'Hộ trồng rừng, ' + p.location], ['Loài cây', p.crop], ['Diện tích', fmt(p.area, 2) + ' ha'], ['Năm trồng', p.planted || 'Chưa khai'], ['Vị trí, ranh lô', p.geometry?.length ? `Đã đánh dấu, tâm ${fmt(p.center[0], 5)}, ${fmt(p.center[1], 5)}` : p.center ? `Tâm lô ${fmt(p.center[0], 5)}, ${fmt(p.center[1], 5)}, chưa đánh dấu ranh` : 'Chưa đánh dấu'], ['Thửa đất', p.cadastre ? 'Đã có tờ, thửa (lưu ở HTX)' : (p.parcel || 'Chưa có, tự kê khai')], ['Mã số vùng trồng', p.vung || 'Chưa cấp'], ['Chứng nhận', p.cert || 'Chưa có'], ['Số đợt ghi', `${rs.length} (vật tư ${rs.filter(r => ['fert', 'bvtv', 'seed'].includes(r.k)).length}, công việc ${rs.filter(r => r.k === 'work').length}, thu hoạch ${rs.filter(r => r.k === 'harv').length})`], ['Lần dùng thuốc BVTV', s.bv], ['Được thu hoạch từ', od ? vnd(od) : 'Không có cách ly'], ['Bản ghi có chứng từ', ver + '%']];
      h += `<div class="decl"><div class="doc"><h3>Hồ sơ kê khai lô ${esc(p.id)}</h3><p class="msg" style="margin-top:4px">${ok ? 'Đã đồng ý chia sẻ · HTX xem được' : 'Chưa đồng ý chia sẻ · HTX không xem được'}</p><dl class="kv">${f.map(x => `<dt>${x[0]}</dt><dd>${esc(x[1])}</dd>`).join('')}</dl><button type="button" class="linkcard" data-v="jr"><span><b>Nhật ký vật tư các đợt ghi →</b><small>${rs.length} bản ghi, xem từng đợt hoặc tải ra Excel</small></span></button></div>
      <div><label style="display:flex;gap:10px;align-items:center;font-weight:500" for="consent"><input id="consent" type="checkbox" ${ok ? 'checked' : ''} style="width:22px;min-height:22px"> Hộ đã ký phiếu đồng ý chia sẻ hồ sơ với HTX</label><div class="hint">Trường kê khai mã số vùng trồng theo Nghị quyết 36/2026: chủ thể, vị trí, diện tích, mã định danh thửa.</div><div class="hint">${esc((CROPS[p.crop] || CROPS['Khác']).note)}</div><div class="dl"><button type="button" class="btn" data-csv="1">Tải hồ sơ và nhật ký (Excel)</button><button type="button" class="btn alt" id="tpl2" style="color:inherit">Tải mẫu Excel trống</button></div><p class="msg" id="dlmsg" aria-live="polite"></p></div></div>${impBox(p)}`; }
    if (view === 'trend') {
      const ef = .01, ys = Object.keys(s.yrs).sort(), ev = ys.map(y => n2o(s.yrs[y], ef)), em = Math.max(1, ...ev), [ec, el] = trendOf(ev);
      const nd = p.ndvi || [], [nc, nl] = p.trend ? [{ 'Tăng': 'up', 'Giảm': 'down' }[p.trend] || 'flat', p.trend] : ['flat', 'Chờ dữ liệu'];
      const land = (p.land || []).slice(-1)[0], ds = docScore(p);
      h += `<div class="trend">
      <div class="panel"><h3 style="font-size:17px">Phát thải N₂O từ phân bón<span class="tbadge ${ec === 'up' ? 'down' : ec === 'down' ? 'up' : 'flat'}">${el}</span></h3><p class="msg">kg CO₂e/ha mỗi năm, tính từ nhật ký (EF₁ 0,01)</p>${ys.length ? ys.map((y, i) => `<div class="yb n"><span>${y}</span><div class="t"><i style="width:${100 * ev[i] / em}%"></i></div><b>${fmt(ev[i], 0)}</b></div>`).join('') : '<p class="lead" style="font-size:15px">Chưa có lần bón nào được ghi.</p>'}</div>
      <div class="panel"><h3 style="font-size:17px">Độ xanh của tán (NDVI)<span class="tbadge ${nc}">${nl}</span></h3><p class="msg">NDVI trung bình năm, Sentinel-2${p.slope != null ? ` · độ dốc ${fmt(p.slope, 3)}/năm` : ''}</p>${nd.length ? nd.map(r => `<div class="yb"><span>${r.year}</span><div class="t"><i style="width:${100 * r.value}%"></i></div><b>${fmt(r.value, 2)}</b></div>`).join('') : '<p class="lead" style="font-size:15px">Chờ kỳ xử lý ảnh vệ tinh.</p>'}</div>
      <div class="panel"><h3 style="font-size:17px">Chỉ số của lô</h3><dl class="kv"><dt>Chỉ số bền vững (vệ tinh)</dt><dd>${p.score != null ? p.score + '/100' : 'Chờ dữ liệu'}</dd><dt>Chỉ số hồ sơ (nhật ký)</dt><dd>${ds}/100</dd><dt>Ngày có tán / đất trống 2025</dt><dd>${p.canopyDays != null ? p.canopyDays + ' / ' + p.bareDays : 'Chờ dữ liệu'}</dd><dt>Biến động NDVI (CV)</dt><dd>${p.cv != null ? fmt(p.cv, 3) : 'Chờ dữ liệu'}</dd><dt>Mất lớp phủ sau 2020</dt><dd>${p.loss != null ? fmt(p.loss) + '%' : 'Chờ dữ liệu'}</dd><dt>Đạm vô cơ ${yr}</dt><dd>${fmt(s.nha)} kg N/ha</dd></dl><p class="msg" style="margin-top:10px">Chỉ số hồ sơ: 40% thông tin lô đầy đủ, 30% bản ghi có chứng từ, 30% ghi đều qua các năm.</p></div>
      <div class="panel"><h3 style="font-size:17px">Sử dụng đất ${land ? land.year : ''}</h3><p class="msg">Dynamic World</p>${land ? `<div class="landbar">${land.values.map((v, i) => v ? `<span style="width:${v}%;background:${LANDC[i]}"></span>` : '').join('')}</div><div class="landlist">${land.values.map((v, i) => v ? `<span><i style="background:${LANDC[i]}"></i>${LANDN[i]} ${v}%</span>` : '').join('')}</div>` : '<p class="lead" style="font-size:15px">Chờ kỳ xử lý ảnh vệ tinh.</p>'}</div></div>`;
    }
    $('ws').innerHTML = h;
    if (view === 'log') bindLog(p);
  }
  function bindLog(p) {
    const live = () => {
      const g = i => $('r-' + i)?.value; let t = '';
      if (kind === 'fert') { const n = (+g('qty') || 0) * nPct(g('type')) / 100; t = `Lần bón này: ${fmt(n)} kg N, tức ${fmt(n / (p.area || 1))} kg N/ha, N₂O ước tính ${fmt(n2o(n / (p.area || 1), .01), 0)} kg CO₂e/ha.`; }
      if (kind === 'bvtv') { const d = +g('phi'); t = d > 0 ? `Được thu hoạch lô này từ ${vnd(addDays(g('date') || today(), d))}.` : 'Ghi số ngày cách ly trên nhãn thuốc.'; }
      if (kind === 'harv') { const od = okDate(p.id), d = g('date') || today(); t = `Mã lô hàng ${p.id}-${d.replace(/-/g, '')}. ` + (od && od > d ? `Chưa hết thời gian cách ly, đến ${vnd(od)}.` : 'Đã qua thời gian cách ly.'); }
      if (kind === 'seed') t = 'Nguồn giống rõ ràng là yêu cầu của chứng nhận hữu cơ và FSC.';
      if (kind === 'work') t = 'Thông tin lao động và an toàn được các tiêu chuẩn bền vững hỏi đến.';
      $('live').textContent = t;
    };
    $('logf').addEventListener('input', live); live();
    $('logf').addEventListener('submit', e => {
      e.preventDefault(); const r = { lot: p.id, k: kind, date: $('r-date').value || today(), lv: $('r-lv').value };
      KINDS[kind].f.forEach(f => { const v = $('r-' + f[0]).value; r[f[0]] = f[2] === 'num' ? (v === '' ? '' : +v) : v; });
      if (r.qty === '' && kind !== 'work') { $('live').textContent = 'Cần nhập lượng.'; return; }
      if (!navigator.onLine) r.pending = 1;
      S.recs.push(r); save(); view = 'jr'; renderAll();
    });
  }
  $('ws').addEventListener('click', e => {
    const v = e.target.closest('[data-v]'); if (v) { view = v.dataset.v; renderWs(); return; }
    const k = e.target.closest('[data-k]'); if (k) { kind = k.dataset.k; renderWs(); return; }
    const d = e.target.closest('[data-del]'); if (d) { S.recs.splice(+d.dataset.del, 1); save(); renderAll(); return; }
    if (e.target.closest('[data-csv]')) exportCsv();
    if (e.target.closest('#tpl2')) getTpl($('dlmsg'));
    const a = e.target.closest('[data-imp]'); if (a) impAction(a.dataset.imp, a);
  });
  $('ws').addEventListener('change', e => {
    if (e.target.id === 'consent') { S.consent[sel] = e.target.checked; save(); renderWs(); }
    if (e.target.id === 'impf' && e.target.files[0]) readFile(e.target.files[0]);
    if (e.target.id === 'impx' && imp) { imp.withEx = e.target.checked; renderWs(); }
    if (e.target.dataset.map && imp) { imp.map[e.target.dataset.map] = e.target.value; renderWs(); }
  });
  $('ws').addEventListener('dragover', e => { const b = e.target.closest('.impbox'); if (b) { e.preventDefault(); b.classList.add('over'); } });
  $('ws').addEventListener('dragleave', e => { e.target.closest('.impbox')?.classList.remove('over'); });
  $('ws').addEventListener('drop', e => { const b = e.target.closest('.impbox'); if (!b) return; e.preventDefault(); b.classList.remove('over'); const f = e.dataTransfer.files[0]; if (f) readFile(f); });
  addEventListener('online', () => { S.recs.forEach(r => delete r.pending); save(); if (inited) renderWs(); });
  addEventListener('offline', () => { if (inited) renderWs(); });
  function exportCsv() {
    const p = lot(sel), rs = recs(p.id), q = v => { let t = String(v ?? ''); if (typeof v !== 'number' && /^[=+\-@\t\r]/.test(t)) t = "'" + t; return '"' + t.replace(/"/g, '""') + '"'; };
    const head = ['Mã lô', 'Loài cây', 'Ngày', 'Loại ghi', 'Tên thương phẩm, giống, sản phẩm', 'Loại phân, hoạt chất', 'Hàm lượng N (%)', 'Lượng', 'Đơn vị', 'Thành tiền (đ)', 'Đối tượng, công việc', 'Cách ly (ngày)', 'Được thu hoạch từ', 'Mã lô hàng', 'Người mua', 'Nơi mua', 'Số hóa đơn', 'Chứng từ'];
    const rows = rs.map(r => [p.id, p.crop, vnd(r.date), KINDS[r.k].t, r.brand || r.prod || '', r.type || r.ai || r.grp || '', r.k === 'fert' ? nOf(r) : '', r.qty ?? r.days ?? '', { fert: 'kg', harv: 'kg', seed: 'cây', work: 'ngày công' }[r.k] || r.unit || '', r.k === 'harv' ? '' : cost(r) || '', r.target || r.work || '', r.phi || '', r.phi ? vnd(addDays(r.date, +r.phi)) : '', r.k === 'harv' ? batch(r) : '', r.buyer || '', r.shop || '', r.inv || '', r.lv]);
    const meta = [['Hồ sơ lô', p.id], ['Loài cây', p.crop], ['Diện tích (ha)', p.area], ['Vị trí', p.location], ['Năm trồng', p.planted || ''], ['Mã số vùng trồng', p.vung || ''], ['Chỉ số bền vững', p.score ?? ''], ['Đồng ý chia sẻ', S.consent[p.id] ? 'Có' : 'Không'], []];
    saveFile(`NhatKy_${p.id}.csv`, '\ufeff' + [...meta, head, ...rows].map(r => r.map(q).join(',')).join('\r\n'), $('dlmsg'), 'text/csv');
  }
  /* ---------- nhập nhật ký từ file Excel, CSV ---------- */
  let imp = null, wipeArm = false;
  const MAXB = 5 * 1024 * 1024, MAXU = 60 * 1024 * 1024, MAXROWS = 5000;
  const N = v => String(v ?? '').trim().toLowerCase().normalize('NFC').replace(/\s+/g, ' ');
  const str = v => v === undefined || v === null ? '' : String(v).trim();
  const UNIT = { 'kg': 1, 'lít': 1, 'g': .001, 'ml': .001, 'tấn': 1000, 'bao 50 kg': 50, 'bao 25 kg': 25 };
  const EXLOTS = ['PH-001', 'PH-002'];
  const PERSONAL = ['chủ hộ', 'số điện thoại', 'người thực hiện'];
  function num(v) {
    if (v === undefined || v === null || v === '') return null;
    if (typeof v === 'number') return v;
    let t = String(v).replace(/\s|đ/g, '');
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, '').replace(',', '.');
    else if (/^-?\d+,\d+$/.test(t)) t = t.replace(',', '.');
    else if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(t)) t = t.replace(/,/g, '');
    const n = +t; return t !== '' && isFinite(n) ? n : NaN;
  }
  function toDate(v) {
    let y, m, d;
    if (typeof v === 'number') { if (v < 25000 || v > 60000) return ''; const t = new Date(Math.round((v - 25569) * 864e5)); y = t.getUTCFullYear(); m = t.getUTCMonth() + 1; d = t.getUTCDate(); }
    else { const s = str(v); let k = s.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})/); if (k) [d, m, y] = [+k[1], +k[2], +k[3]]; else if ((k = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) [y, m, d] = [+k[1], +k[2], +k[3]]; else return ''; }
    const t = new Date(y, m - 1, d); if (t.getMonth() !== m - 1 || y < 1990 || y > new Date().getFullYear() + 1) return '';
    return iso(t);
  }
  const lvOf = v => { const s = N(v); if (s.includes('đối chiếu') || s.includes('htx')) return ['Có chứng từ', 1]; if (s.includes('chứng từ')) return ['Có chứng từ', 0]; return ['Hộ tự khai', 0]; };

  async function unzip(buf) {
    const dv = new DataView(buf), u8 = new Uint8Array(buf), td = new TextDecoder();
    let e = -1; for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 66000); i--) if (dv.getUint32(i, true) === 0x06054b50) { e = i; break; }
    if (e < 0) throw new Error('zip');
    const files = {}; let o = dv.getUint32(e + 16, true), total = 0;
    for (let k = 0, n = dv.getUint16(e + 10, true); k < n; k++) {
      if (dv.getUint32(o, true) !== 0x02014b50) throw new Error('zip');
      const nl = dv.getUint16(o + 28, true), name = td.decode(u8.subarray(o + 46, o + 46 + nl));
      files[name] = { m: dv.getUint16(o + 10, true), cs: dv.getUint32(o + 20, true), lo: dv.getUint32(o + 42, true) };
      total += dv.getUint32(o + 24, true); o += 46 + nl + dv.getUint16(o + 30, true) + dv.getUint16(o + 32, true);
    }
    if (total > MAXU) throw new Error('big');
    if (Object.keys(files).some(f => /vbaProject|\.bin$/i.test(f))) throw new Error('macro');
    return async name => {
      const f = files[name]; if (!f) return null;
      const st = f.lo + 30 + dv.getUint16(f.lo + 26, true) + dv.getUint16(f.lo + 28, true), raw = u8.subarray(st, st + f.cs);
      if (f.m === 0) return td.decode(raw);
      if (f.m !== 8) throw new Error('zip');
      return await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
    };
  }
  const X = s => new DOMParser().parseFromString(s || '<x/>', 'application/xml');
  const colIx = r => { let n = 0; for (const ch of r.replace(/[^A-Z]/g, '')) n = n * 26 + ch.charCodeAt(0) - 64; return n - 1; };
  async function readXlsx(buf) {
    const get = await unzip(buf);
    const wb = X(await get('xl/workbook.xml')), rels = X(await get('xl/_rels/workbook.xml.rels')), tg = {};
    for (const r of rels.getElementsByTagName('Relationship')) tg[r.getAttribute('Id')] = r.getAttribute('Target');
    const ss = [...X(await get('xl/sharedStrings.xml')).getElementsByTagName('si')].map(si => [...si.getElementsByTagName('t')].map(t => t.textContent).join(''));
    const st = X(await get('xl/styles.xml')), fills = [...st.getElementsByTagName('fill')].map(f => (f.getElementsByTagName('fgColor')[0]?.getAttribute('rgb') || '').toUpperCase().endsWith('FBEEE3'));
    const orange = new Set(); [...(st.getElementsByTagName('cellXfs')[0]?.getElementsByTagName('xf') || [])].forEach((x, i) => { if (fills[+x.getAttribute('fillId')]) orange.add(String(i)); });
    const out = [];
    for (const sh of wb.getElementsByTagName('sheet')) {
      let t = tg[sh.getAttribute('r:id')]; if (!t) continue; t = t.startsWith('/') ? t.slice(1) : 'xl/' + t.replace(/^\.\//, '');
      const rows = [], ex = []; let ri = 0;
      for (const row of X(await get(t)).getElementsByTagName('row')) {
        ri = +row.getAttribute('r') || ri + 1; const arr = []; let ci = -1, org = false;
        for (const c of row.getElementsByTagName('c')) {
          ci = c.getAttribute('r') ? colIx(c.getAttribute('r')) : ci + 1;
          const ty = c.getAttribute('t'), v = c.getElementsByTagName('v')[0]?.textContent;
          const val = ty === 's' ? ss[+v] : ty === 'inlineStr' ? [...c.getElementsByTagName('t')].map(x => x.textContent).join('') : ty === 'str' ? v : ty === 'b' ? (v === '1' ? 'Có' : 'Không') : ty === 'e' || v == null || v === '' ? undefined : +v;
          if (val === undefined || val === '') continue;
          arr[ci] = val; if (orange.has(c.getAttribute('s'))) org = true;
        }
        rows[ri] = arr; ex[ri] = org;
      }
      out.push({ name: sh.getAttribute('name'), rows, ex });
    }
    return out;
  }
  function readCsv(text) {
    text = text.replace(/^\ufeff/, '');
    const head = text.slice(0, 4000), d = (head.match(/;/g) || []).length > (head.match(/,/g) || []).length ? ';' : ',';
    const rows = [null]; let row = [], cur = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (q) { if (ch === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
      else if (ch === '"') q = true; else if (ch === d) { row.push(cur); cur = ''; }
      else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; }
      else cur += ch;
    }
    if (cur || row.length) { row.push(cur); rows.push(row); }
    return [{ name: 'CSV', rows: rows.map(r => r && r.map(x => { x = x.trim().replace(/^'(?=[=+\-@])/, ''); return x === '' ? undefined : x; })), ex: [] }];
  }

  /* bảng trong file -> bản ghi */
  function parseBook(sheets, fname) {
    const out = { file: fname, recs: [], info: {}, err: [], ex: [], down: 0, personal: new Set(), noN: 0, kinds: {}, hsRows: 0 };
    for (const sh of sheets) {
      let hr = -1, H = {};
      for (let i = 1; i < Math.min(sh.rows.length, 20); i++) { const r = sh.rows[i]; if (r && r.some(v => N(v) === 'mã lô')) { hr = i; break; } }
      if (hr < 0) continue;
      sh.rows[hr].forEach((v, i) => { if (v !== undefined) H[N(v)] = i; });
      const has = k => H[k] !== undefined;
      const type = has('nhóm vật tư') ? 'vt' : has('loại ghi') ? 'lx' : has('số ngày công') ? 'ct' : has('khối lượng') && has('sản phẩm') ? 'th' : has('mã định danh thửa đất') || has('chủ hộ') ? 'hs' : '';
      if (!type) continue;
      const tname = { vt: 'Nhật ký vật tư', lx: 'Nhật ký', ct: 'Nhật ký canh tác', th: 'Thu hoạch & bán', hs: 'Hồ sơ lô' }[type];
      for (let i = hr + 1; i < sh.rows.length && i < hr + 1 + MAXROWS; i++) {
        const row = sh.rows[i]; if (!row || !row.some(v => v !== undefined)) continue;
        const g = (...ks) => { for (const k of ks) { const j = H[k]; if (j !== undefined && row[j] !== undefined) return row[j]; } return undefined; };
        PERSONAL.forEach(k => { if (g(k) !== undefined) out.personal.add(k); });
        const lotc = str(g('mã lô'));
        if (type !== 'hs' && !lotc && g('ngày dùng', 'ngày thu hoạch', 'ngày') === undefined) continue;
        if (sh.ex[i] && EXLOTS.includes(lotc)) { out.ex.push({ sheet: tname, row: i, lotc, type, g: ks => g(...ks) }); continue; }
        handle(out, type, tname, i, lotc, (...ks) => g(...ks));
      }
    }
    return out;
  }
  function handle(out, type, tname, i, lotc, g) {
    const bad = m => out.err.push(`${tname}, dòng ${i}: ${m}`);
    if (type === 'hs') {
      if (!lotc) return; out.hsRows++;
      const lat = num(g('vĩ độ tâm lô')), lon = num(g('kinh độ tâm lô')), ok = lat > 8 && lat < 24 && lon > 102 && lon < 110;
      out.info[lotc] = { crop: str(g('loài cây')), planted: num(g('năm trồng')) || '', area: num(g('diện tích (ha)')) || '', center: ok ? [lat, lon] : null, parcel: str(g('mã định danh thửa đất')), land: str(g('giấy tờ đất')), vung: str(g('mã số vùng trồng')), cert: str(g('chứng nhận')), coop: str(g('htx, tổ hợp tác')), consent: N(g('đồng ý chia sẻ với htx')), location: [str(g('thôn')), str(g('xã')), str(g('tỉnh'))].filter(Boolean).join(', ') };
      if ((lat !== null || lon !== null) && !ok) bad('tọa độ tâm lô nằm ngoài Việt Nam, đã bỏ tọa độ');
      return;
    }
    const date = toDate(g('ngày dùng', 'ngày thu hoạch', 'ngày'));
    if (!date) return bad('ngày không đọc được');
    if (!lotc) return bad('thiếu mã lô');
    const [lv, dn] = lvOf(g('mức xác minh', 'chứng từ')), note = [str(g('mô tả')), str(g('ghi chú'))].filter(Boolean).join('. ');
    let r = { lot: lotc, date, lv, note };
    if (type === 'vt' || type === 'lx') {
      let k;
      const grp = str(g('nhóm vật tư')), comp = str(g('thành phần, hoạt chất', 'loại phân, hoạt chất')), brand = str(g('tên thương phẩm', 'tên thương phẩm, giống, sản phẩm'));
      const unit = str(g('đơn vị')) || 'kg', q0 = num(g('lượng')), np = num(g('hàm lượng n (%)'));
      let price = num(g('đơn giá (đ/đơn vị)'));
      if (type === 'lx') { const t = N(g('loại ghi')); k = Object.keys(KINDS).find(x => N(KINDS[x].t) === t); if (!k) return bad('loại ghi không rõ'); const tt = num(g('thành tiền (đ)')); if (price == null && tt && q0) price = tt / q0; }
      else { const s = N(grp); k = s.startsWith('phân') ? 'fert' : s.includes('bvtv') || s.includes('thuốc') ? 'bvtv' : s.includes('giống') ? 'seed' : 'other'; }
      if (k === 'work') { const d0 = num(g('lượng')); Object.assign(r, { k, work: str(g('đối tượng, công việc')) || 'Khác', days: isNaN(d0) ? '' : d0 ?? '', labor: '', child: '', inc: '' }); }
      else if (k === 'harv') { if (q0 === null || isNaN(q0)) return bad('thiếu khối lượng'); Object.assign(r, { k, prod: brand || 'Sản phẩm chính', qty: q0, buyer: str(g('người mua')), price: price ?? '', inv: str(g('số hóa đơn')) }); }
      else {
        if (q0 === null || isNaN(q0) || q0 < 0) return bad('thiếu lượng hoặc lượng không phải số');
        const shop = str(g('nơi mua')), inv = str(g('số hóa đơn, phiếu mua', 'số hóa đơn'));
        if (k === 'fert') {
          const f = UNIT[N(unit)]; if (!f) return bad(`đơn vị "${unit}" chưa quy đổi được ra kg`);
          const type0 = comp || grp || brand, dflt = N(grp) === 'phân hữu cơ vi sinh' ? 3 : N(grp) === 'phân hữu cơ' ? 1.5 : null;
          const n = np !== null && !isNaN(np) ? np : nPct(type0) || nPct(brand) || dflt;
          if (n === null) out.noN++;
          Object.assign(r, { k, type: type0, brand: brand !== type0 ? brand : '', n: n ?? '', qty: +(q0 * f).toFixed(3), price: price != null && !isNaN(price) ? price / f : '', shop, inv });
        }
        if (k === 'bvtv') Object.assign(r, { k, brand: brand || comp, ai: comp, qty: q0, unit, target: str(g('mục đích, đối tượng', 'đối tượng, công việc')), phi: num(g('thời gian cách ly (ngày)', 'cách ly (ngày)')) || '', ppe: str(g('có đồ bảo hộ khi phun')), price: price ?? '', shop, inv });
        if (k === 'seed') Object.assign(r, { k, brand: brand || comp, qty: q0, shop, cert: '', price: price ?? '' });
        if (k === 'other') Object.assign(r, { k, grp: grp || 'Khác', brand: brand || comp, qty: q0, unit, price: price ?? '', shop, inv });
      }
    }
    if (type === 'ct') {
      const work = str(g('công việc')); if (!work) return bad('thiếu tên công việc');
      const d0 = num(g('số ngày công'));
      Object.assign(r, { k: 'work', work, days: d0 === null || isNaN(d0) ? '' : d0, labor: str(g('loại lao động')), child: str(g('có người dưới 15 tuổi làm việc')) || 'Không', inc: str(g('có sự cố an toàn')) || 'Không' });
    }
    if (type === 'th') {
      const q0 = num(g('khối lượng')); if (q0 === null || isNaN(q0)) return bad('thiếu khối lượng');
      const inv = str(g('số phiếu bán'));
      Object.assign(r, { k: 'harv', prod: str(g('sản phẩm')) || 'Sản phẩm chính', qty: q0 * (N(g('đơn vị')) === 'tấn' ? 1000 : 1), buyer: str(g('người mua, cơ sở thu mua')), price: num(g('đơn giá (đ/kg)')) ?? '', inv, lv: inv && lv === 'Hộ tự khai' ? 'Có chứng từ' : lv });
    }
    if (dn) out.down++;
    out.kinds[r.k] = (out.kinds[r.k] || 0) + 1;
    out.recs.push(r);
  }
  const sig = r => [r.lot, r.k, r.date, r.qty ?? r.days ?? '', N(r.brand || r.type || r.work || r.prod || r.grp)].join('|');
  const codesOf = () => imp.withEx ? imp.mainCodes.concat(imp.exCodes) : imp.mainCodes;
  const infoOf = c => imp.info[c] || (imp.withEx ? imp.exInfo[c] : undefined);
  function plan() {
    const list = imp.recs.concat(imp.withEx ? imp.exRecs : []), have = new Set(S.recs.map(sig)), seen = new Set();
    let dup = 0; const go = [];
    for (const r0 of list) {
      const t = imp.map[r0.lot]; if (!t || t === 'skip') continue;
      const r = { ...r0, lot: t === 'new' ? r0.lot : t }, k = sig(r);
      if (have.has(k) || seen.has(k)) { dup++; continue; }
      seen.add(k); go.push(r);
    }
    return { go, dup };
  }
  async function readFile(f) {
    const name = f.name || 'file', ext = (name.split('.').pop() || '').toLowerCase();
    imp = { file: name, busy: 1 }; renderWs();
    const fail = m => { imp = { file: name, fail: m }; renderWs(); };
    if (!['xlsx', 'csv'].includes(ext)) return fail(ext === 'xls' ? 'File .xls đời cũ: mở bằng Excel rồi Lưu thành .xlsx.' : ext === 'xlsm' ? 'File có macro (.xlsm) không được nhận. Lưu lại thành .xlsx.' : 'Chỉ nhận file .xlsx hoặc .csv.');
    if (f.size > MAXB) return fail('File lớn hơn 5 MB. Tách theo năm rồi tải lên từng phần.');
    let sheets;
    try { sheets = ext === 'csv' ? readCsv(await f.text()) : await readXlsx(await f.arrayBuffer()); }
    catch (e) { return fail(e.message === 'macro' ? 'File có macro không được nhận. Lưu lại thành .xlsx.' : e.message === 'big' ? 'Nội dung file quá lớn.' : 'Không đọc được file. Hãy lưu lại bằng Excel dạng .xlsx rồi thử lại.'); }
    const o = parseBook(sheets, name);
    o.exRecs = []; o.exInfo = {}; const ex0 = { ...o, recs: o.exRecs, info: o.exInfo, err: [], kinds: {}, down: 0, noN: 0, hsRows: 0 };
    o.ex.forEach(x => handle(ex0, x.type, x.sheet, x.row, x.lotc, (...ks) => x.g(ks)));
    o.exN = o.exRecs.length + ex0.hsRows; o.withEx = false;
    if (!o.recs.length && !o.hsRows) return fail(o.exN ? 'File mới có các dòng ví dụ màu cam. Hãy ghi nhật ký của lô vào các dòng bên dưới rồi tải lên lại.' : 'Không tìm thấy bảng nhật ký nào. Hãy dùng mẫu Excel LôXanh, giữ nguyên dòng tiêu đề có cột "Mã lô".');
    const main = [...new Set(o.recs.map(r => r.lot).concat(Object.keys(o.info)))], exc = [...new Set(o.exRecs.map(r => r.lot).concat(Object.keys(o.exInfo)))].filter(c => !main.includes(c));
    o.map = {}; main.concat(exc).forEach(c => o.map[c] = lot(c) ? c : o.info[c] || o.exInfo[c] || main.length > 1 ? 'new' : sel);
    o.mainCodes = main; o.exCodes = exc; imp = o; renderWs();
  }
  function impBox(p) {
    let h = `<div class="impbox" id="impbox"><div class="imphead"><div><h3>Nhập nhật ký từ file Excel</h3><p>Ghi cả đợt trên máy tính theo mẫu LôXanh rồi tải lên một lần. Nhận file .xlsx hoặc .csv, tối đa 5 MB. Có thể kéo thả file vào đây.</p></div><label class="btn" for="impf">Chọn file</label><input type="file" id="impf" class="vh" accept=".xlsx,.csv"></div>
      <p class="lock"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5Zm-3 8V7a3 3 0 0 1 6 0v3H9Z"/></svg><span>File được đọc ngay trên máy này, không gửi lên máy chủ. Họ tên, số điện thoại, người thực hiện trong file không được lưu. <a href="#safeguarding">Cách LôXanh giữ dữ liệu</a></span></p>`;
    if (imp?.busy) h += `<p class="msg">Đang đọc ${esc(imp.file)}…</p>`;
    else if (imp?.fail) h += `<div class="hint warn">${esc(imp.file)}: ${esc(imp.fail)}</div><div class="dl"><button type="button" class="sbtn" data-imp="cancel">Đóng</button></div>`;
    else if (imp) {
      const { go, dup } = plan(), opts = c => [[c, lot(c) ? `Lô ${c}` : null], ['new', lot(c) ? null : `Tạo lô mới ${c}`], ...all().filter(x => x.id !== c).map(x => [x.id, `Lô ${x.id}`]), ['skip', 'Bỏ qua']].filter(x => x[1]);
      const cnt = c => imp.recs.concat(imp.withEx ? imp.exRecs : []).filter(r => r.lot === c).length;
      const kinds = Object.entries(imp.kinds).map(([k, n]) => `${n} ${KINDS[k].t.toLowerCase()}`).join(', ');
      h += `<div class="impprev"><h4>Kiểm tra trước khi lưu: ${esc(imp.file)}</h4><p class="msg">Đọc được ${imp.recs.length} dòng hợp lệ${kinds ? ` (${esc(kinds)})` : ''}${imp.hsRows ? `, ${imp.hsRows} lô trong trang Hồ sơ lô` : ''}.</p>
      <div class="scroll"><table class="jt"><thead><tr><th>Mã lô trong file</th><th>Số dòng</th><th>Ghi vào</th></tr></thead><tbody>${codesOf().map(c => `<tr><td>${esc(c)}${infoOf(c) ? ` <small class="pend">có hồ sơ lô</small>` : ''}</td><td>${cnt(c)}</td><td><select data-map="${esc(c)}" aria-label="Ghi dòng của ${esc(c)} vào">${opts(c).map(o => `<option value="${esc(o[0])}" ${imp.map[c] === o[0] ? 'selected' : ''}>${esc(o[1])}</option>`).join('')}</select></td></tr>`).join('')}</tbody></table></div>
      <ul class="implist">${imp.exN ? `<li><label><input type="checkbox" id="impx" ${imp.withEx ? 'checked' : ''}> Nhập cả ${imp.exN} dòng màu cam (dòng ví dụ của mẫu)</label></li>` : ''}${dup ? `<li>${dup} dòng đã có trên trang, sẽ bỏ qua để không ghi trùng.</li>` : ''}${imp.down ? `<li>${imp.down} dòng ghi "Đối chiếu tại lô" hoặc "HTX xác minh" được lưu là "Có chứng từ". Mức xác minh cao hơn do HTX xác nhận.</li>` : ''}${imp.noN ? `<li>${imp.noN} lần bón phân vô cơ chưa có hàm lượng N, chưa tính được phát thải.</li>` : ''}${imp.personal.size ? `<li>Không lưu cột: ${[...imp.personal].map(x => x[0].toUpperCase() + x.slice(1)).join(', ')}.</li>` : ''}</ul>
      ${imp.err.length ? `<div class="hint warn"><b>${imp.err.length} dòng chưa nhập được</b><ul>${imp.err.slice(0, 6).map(e => `<li>${esc(e)}</li>`).join('')}${imp.err.length > 6 ? `<li>và ${imp.err.length - 6} dòng khác</li>` : ''}</ul>Sửa trong file rồi tải lên lại, các dòng đã nhập sẽ không bị ghi trùng.</div>` : ''}
      <div class="dl"><button type="button" class="btn" data-imp="ok" ${go.length || imp.hsRows ? '' : 'disabled'}>${go.length ? `Lưu ${go.length} bản ghi` : 'Cập nhật hồ sơ lô'}</button><button type="button" class="sbtn" data-imp="cancel">Hủy</button></div></div>`;
    }
    const hist = S.imports.slice().reverse();
    if (hist.length) h += `<h4 style="margin-top:18px">Các lần nhập file</h4><div class="scroll"><table class="jt"><tbody>${hist.map(x => `<tr><td>${esc(x.file)}</td><td>${vnd(x.at)}</td><td>${S.recs.filter(r => r.imp === x.id).length} bản ghi</td><td><button type="button" class="sbtn" data-imp="undo:${esc(x.id)}">Gỡ lần nhập</button></td></tr>`).join('')}</tbody></table></div>`;
    h += `<div class="wipe"><button type="button" class="linkbtn" data-imp="wipe">${wipeArm ? 'Bấm lần nữa để xóa hết nhật ký và lô đã lưu trên máy này' : 'Xóa dữ liệu đã lưu trên máy này'}</button></div></div>`;
    return h;
  }
  function impAction(a, el) {
    if (a === 'cancel') { imp = null; renderWs(); return; }
    if (a.startsWith('undo:')) { const id = a.slice(5); S.recs = S.recs.filter(r => r.imp !== id); S.imports = S.imports.filter(x => x.id !== id); save(); renderAll(); return; }
    if (a === 'wipe') {
      if (!wipeArm) { wipeArm = true; renderWs(); setTimeout(() => { if (wipeArm) { wipeArm = false; if (view === 'decl') renderWs(); } }, 6000); return; }
      wipeArm = false;
      S = { recs: [], lots: [], consent: {}, info: {}, imports: [] }; save(); P.forEach(p => Object.assign(p, p._orig)); imp = null; sel = P[0]?.id || ''; view = 'decl'; renderAll(); return;
    }
    if (a === 'ok') {
      const { go } = plan(), id = Date.now().toString(36), off = !navigator.onLine;
      const codes = codesOf();
      for (const c of codes) {
        const t = imp.map[c], inf = infoOf(c); if (!t || t === 'skip') continue;
        if (t === 'new' && !lot(c)) S.lots.push({ id: c, user: 1, crop: CROPS[inf?.crop] ? inf.crop : 'Khác', planted: inf?.planted || '', land: inf?.land || '', parcel: inf?.parcel || '', vung: inf?.vung || '', cert: inf?.cert || '', geometry: [], center: inf?.center || undefined, area: inf?.area || '', location: inf?.location || 'Nhập từ file' });
        else if (inf) { const tid = t === 'new' ? c : t, p = lot(tid), upd = {}; ['planted', 'land', 'parcel', 'vung', 'cert'].forEach(k => { if (inf[k]) upd[k] = inf[k]; }); Object.assign(p, upd); if (!p.user) S.info[tid] = { ...(S.info[tid] || {}), ...upd }; }
        if (inf?.consent === 'có' || inf?.consent === 'không') S.consent[t === 'new' ? c : t] = inf.consent === 'có';
      }
      go.forEach(r => { r.imp = id; if (off) r.pending = 1; S.recs.push(r); });
      S.imports.push({ id, file: imp.file, at: today(), n: go.length });
      const fc = codes.find(c => imp.map[c] && imp.map[c] !== 'skip');
      if (fc) sel = imp.map[fc] === 'new' ? fc : imp.map[fc];
      imp = null; save(); view = 'jr'; renderAll();
    }
  }

  function renderAll() { renderBar(); renderDossier(); renderWs(); draw(); }
  async function show() {
    if (inited) { requestAnimationFrame(() => { if (!ready) fit(); else draw(); }); return; }
    inited = true; $('dossier').innerHTML = '<p class="lead">Đang tải dữ liệu lô…</p>';
    try { const r = await fetch('parcels.json'); P = await r.json(); P.forEach(p => { p._orig = { planted: p.planted, land: p.land, parcel: p.parcel, vung: p.vung, cert: p.cert }; Object.assign(p, S.info[p.id] || {}); }); } catch (e) { P = []; $('dossier').innerHTML = '<p class="lead">Không tải được dữ liệu bản đồ.</p>'; }
    legend(); fit(); renderAll();
  }
  return { show };
})();

route();
/* ================= LÊN ĐẦU TRANG ================= */
(() => { const b = $('totop'); if (!b) return; addEventListener('scroll', () => b.classList.toggle('show', scrollY > 600), { passive: true }); b.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' })); })();
}
