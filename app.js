/* Daftarcha — shaxsiy 3D qo‘lyozma daftar */
{
'use strict';

/* =============== Yordamchilar =============== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const pad = n => String(n).padStart(2, '0');
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseDay = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
const MONTHS_C = MONTHS.map(m => m[0].toUpperCase() + m.slice(1));
const WD = ['yakshanba', 'dushanba', 'seshanba', 'chorshanba', 'payshanba', 'juma', 'shanba'];
const fmtDate = ts => { const d = new Date(ts); return `${d.getDate()}-${MONTHS[d.getMonth()]}, ${d.getFullYear()}`; };
const fmtTime = ts => { const d = new Date(ts); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const fmtWhen = ts => ts ? `${fmtDate(ts)}, ${fmtTime(ts)}` : 'hech qachon';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const words = t => (t.match(/[^\s]+/g) || []).length;
const daysAgo = ts => Math.floor((Date.now() - ts) / 864e5);

const ICONS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  stats: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  tag: '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="m14 7 3 3"/>',
  brush: '<path d="M3 21c3 0 5-1 5-4a3 3 0 0 0-3-3c-2 0-3 2-2 7z"/><path d="M8 14 20 3l1 1-11 12"/>',
  eraser: '<path d="M7 21h13M4 15l9-9 6 6-7 7H8z"/><path d="m9 10 6 6"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
  marker: '<path d="m9 11-6 6v3h6l3-3"/><path d="m22 5-9 9-4-4 9-9z"/>',
  underline: '<path d="M6 4v6a6 6 0 0 0 12 0V4M4 21h16"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  left: '<path d="m15 5-7 7 7 7"/>',
  right: '<path d="m9 5 7 7-7 7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  more: '<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  download: '<path d="M12 4v11m-5-5 5 5 5-5M4 20h16"/>',
  upload: '<path d="M12 20V9m-5 5 5-5 5 5M4 4h16"/>',
  cloud: '<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z"/>',
  print: '<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/>',
  folder: '<path d="M3 6h6l2 2h10v11H3z"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V4H3v13h5"/>',
  close: '<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-5a3 3 0 0 0-3 3M20 4v14h-6"/>',
  type: '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
  paper: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3"/>',
  read: '<path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>',
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

const COVERS = [['charm', 'Jigarrang charm'], ['qora', 'Qora charm'], ['bordo', 'Bordo charm'], ['karton', 'Karton'], ['kok', 'Ko‘k mato'], ['yashil', 'Yashil mato']];
const PAPERS = [['lined', 'Chiziqli'], ['grid', 'Katak'], ['dot', 'Nuqtali'], ['blank', 'Toza']];
const FONTS = [['caveat', 'Caveat', 'Caveat'], ['marck', 'Marck Script', 'Marck Script'], ['kalam', 'Kalam', 'Kalam'], ['neucha', 'Neucha', 'Neucha'], ['pangolin', 'Pangolin', 'Pangolin']];
const PENS = [['fountain', 'Pero ruchka'], ['ballpoint', 'Sharikli ruchka'], ['pencil', 'Qalam'], ['marker', 'Flomaster']];
const INKS = ['#1f3a93', '#1b1b1f', '#2b6cb0', '#8b1e2d', '#1e6b4a', '#5b2a86', '#8a4b12'];
const MOODS = [['😊', 'Xursand'], ['😄', 'Juda xursand'], ['🥰', 'Mehrli'], ['😌', 'Xotirjam'], ['🤔', 'O‘ychan'], ['😐', 'Oddiy'], ['😴', 'Charchoq'], ['😔', 'Xafa'], ['😢', 'Yig‘lagim keladi'], ['😠', 'Jahldor'], ['🤒', 'Betob'], ['🥳', 'Bayram']];
const STICKERS = ['🌸', '🌿', '⭐', '❤️', '☕', '🌙', '☀️', '🍂', '🎈', '✨', '🦋', '🍀', '📌', '🎵', '🌈', '🐱', '🌷', '🍎', '📚', '✈️', '🏔️', '🎁', '💌', '🕯️'];

/* =============== Muhit =============== */
let IN_FRAME = false;
try { IN_FRAME = window.top !== window.self; } catch (e) { IN_FRAME = true; }
const HAS_CRYPTO = !!(window.crypto && crypto.subtle);

/* =============== IndexedDB =============== */
const DB = {
  db: null,
  open() {
    return new Promise(res => {
      try {
        const r = indexedDB.open('daftarcha', 1);
        r.onupgradeneeded = () => { const d = r.result; if (!d.objectStoreNames.contains('kv')) d.createObjectStore('kv'); if (!d.objectStoreNames.contains('snap')) d.createObjectStore('snap'); };
        r.onsuccess = () => { DB.db = r.result; res(true); };
        r.onerror = () => res(false);
        r.onblocked = () => res(false);
      } catch (e) { res(false); }
    });
  },
  tx(store, mode, fn) {
    return new Promise((res, rej) => {
      if (!DB.db) return rej(new Error('nodb'));
      try {
        const t = DB.db.transaction(store, mode); const s = t.objectStore(store); const r = fn(s);
        t.oncomplete = () => res(r && 'result' in r ? r.result : undefined);
        t.onerror = () => rej(t.error); t.onabort = () => rej(t.error);
      } catch (e) { rej(e); }
    });
  },
  get(store, k) { return DB.tx(store, 'readonly', s => s.get(k)).catch(() => undefined); },
  put(store, k, v) { return DB.tx(store, 'readwrite', s => s.put(v, k)); },
  del(store, k) { return DB.tx(store, 'readwrite', s => s.delete(k)).catch(() => {}); },
  keys(store) { return DB.tx(store, 'readonly', s => s.getAllKeys()).catch(() => []); },
};
const LS = {
  get(k) { try { return localStorage.getItem('daftarcha:' + k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem('daftarcha:' + k, v); return true; } catch (e) { return false; } },
  del(k) { try { localStorage.removeItem('daftarcha:' + k); } catch (e) {} },
};

/* =============== Shifrlash =============== */
const te = new TextEncoder(), td = new TextDecoder();
const b64 = buf => { const a = new Uint8Array(buf); let s = ''; for (let i = 0; i < a.length; i += 0x8000) s += String.fromCharCode.apply(null, a.subarray(i, i + 0x8000)); return btoa(s); };
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const Crypt = {
  rand(n) { return crypto.getRandomValues(new Uint8Array(n)); },
  async key(pass, salt) {
    const base = await crypto.subtle.importKey('raw', te.encode(pass), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 210000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  },
  async seal(key, str) { const iv = Crypt.rand(12); const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, te.encode(str)); return { iv: b64(iv), data: b64(ct) }; },
  async open(key, o) { const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(o.iv) }, key, unb64(o.data)); return td.decode(pt); },
  async sha(str) { const h = await crypto.subtle.digest('SHA-256', te.encode(str)); return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join(''); },
};

/* =============== Ovozlar (WebAudio, fayl kerak emas) =============== */
const Snd = {
  ctx: null, buf: null,
  init() {
    if (!this.ctx) {
      try {
        const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
        this.ctx = new C();
        const len = this.ctx.sampleRate * 1.5; this.buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const d = this.buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      } catch (e) { this.ctx = null; }
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  },
  get on() { return !!(S && S.settings.sound) && !!this.ctx; },
  noise(dur, f1, f2, q, gain, type = 'bandpass') {
    if (!this.on) return; const c = this.ctx, t = c.currentTime;
    const s = c.createBufferSource(); s.buffer = this.buf;
    const f = c.createBiquadFilter(); f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f1, t); f.frequency.exponentialRampToValueAtTime(f2, t + dur);
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + Math.min(0.012, dur / 3)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(c.destination); s.start(t, Math.random()); s.stop(t + dur + 0.03);
  },
  key(pen) {
    const r = 0.85 + Math.random() * 0.3;
    if (pen === 'pencil') this.noise(0.08 * r, 2600, 1700, 0.7, 0.16);
    else if (pen === 'marker') this.noise(0.07 * r, 1500, 1100, 0.8, 0.12);
    else if (pen === 'fountain') this.noise(0.06 * r, 4400 * r, 3200, 1.3, 0.07);
    else this.noise(0.05 * r, 3300 * r, 2500, 1, 0.09);
  },
  erase() { this.noise(0.13, 1300, 800, 0.6, 0.12); },
  flip() { this.noise(0.6, 420, 2800, 0.5, 0.22); setTimeout(() => this.noise(0.12, 900, 500, 0.8, 0.12, 'lowpass'), 560); },
  riffle() { for (let i = 0; i < 5; i++) setTimeout(() => this.noise(0.14, 900, 2400, 0.6, 0.12), i * 70); },
  thump() {
    if (!this.on) return; const c = this.ctx, t = c.currentTime;
    const o = c.createOscillator(); o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.25);
    const g = c.createGain(); g.gain.setValueAtTime(0.35, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.32); this.noise(0.18, 600, 200, 0.5, 0.15, 'lowpass');
  },
  ding() {
    if (!this.on) return; const c = this.ctx, t = c.currentTime;
    const o = c.createOscillator(); o.type = 'sine'; o.frequency.value = 880; const g = c.createGain(); g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.62);
  },
};

/* =============== Holat =============== */
const DEF_SETTINGS = { sound: true, theme: 'auto', autoLock: 5, remind: { on: false, time: '21:00' }, voiceLang: 'uz-UZ', lastExport: 0, lastDirBackup: 0, cloud: null, lastRemindDay: '', lastMemoryDay: '', noteHidden: false, lastBook: '' };
let S = null;        // asosiy ma’lumot
let META = { lock: null };
let KEY = null;      // parol kaliti (faqat xotirada)
const U = { view: 'shelf', book: '', i: 1, tool: 'write', open: false, busy: false, single: false, q: '', panel: '', focus: '', lastSave: 0, saveState: 'ok', persisted: null, dirNeedsGesture: false, lastAct: Date.now(), reading: false };

const newBook = (o = {}) => ({ id: uid(), title: 'Mening daftarim', cover: 'charm', paper: 'lined', font: 'caveat', pen: 'fountain', ink: '#1f3a93', created: Date.now(), updated: Date.now(), pages: [], ribbon: 1, deleted: 0, ...o });
const newPage = bookId => ({ id: uid(), bookId, created: Date.now(), updated: Date.now(), text: '', marks: [], drawing: null, drawW: 0, items: [], mood: '', tags: [], history: [], seal: null, secret: null, deleted: 0 });
const book = () => S && S.books.find(b => b.id === U.book);
const pg = id => S.pages[id];

function freshState() {
  const st = { v: 1, created: Date.now(), settings: { ...DEF_SETTINGS }, books: [], pages: {}, days: {} };
  const b = newBook(); st.books.push(b);
  const p = newPage(b.id);
  p.text = 'Salom, daftarcha!\n\nBu yerga klaviaturada yozing, so‘zlar qo‘lyozma bo‘lib chiqadi. Sahifani varaqlash uchun burchakni bosing yoki ← → tugmalarini ishlating.\n\nPastdagi asboblar: chizish, stiker, rasm, marker, ovozli yozish va «qayta yozish» animatsiyasi.\n\nYozuvlaringiz har safar avtomatik saqlanadi. «Zaxira» bo‘limidan nusxa olishni unutmang.';
  p.mood = '😊'; p.tags = ['boshlanish'];
  st.pages[p.id] = p; b.pages.push(p.id);
  const p2 = newPage(b.id); st.pages[p2.id] = p2; b.pages.push(p2.id);
  return st;
}
function normalize() {
  S.settings = { ...DEF_SETTINGS, ...(S.settings || {}) };
  S.settings.remind = { ...DEF_SETTINGS.remind, ...(S.settings.remind || {}) };
  S.books = S.books || []; S.pages = S.pages || {}; S.days = S.days || {};
  for (const b of S.books) { const d = newBook(); for (const k in d) if (b[k] === undefined) b[k] = d[k]; b.pages = b.pages.filter(id => S.pages[id] && !S.pages[id].deleted); }
  for (const id in S.pages) {
    const p = S.pages[id], d = newPage(p.bookId); for (const k in d) if (p[k] === undefined) p[k] = d[k];
    if (typeof p.text === 'string' && /[\u02BB\u02BC]/.test(p.text)) p.text = fixApos(p.text);
    if (p.secret && !p._key) { p._locked = true; p.text = ''; p.marks = []; p.history = []; }
    const b = S.books.find(x => x.id === p.bookId);
    if (b && !p.deleted && !b.pages.includes(id)) b.pages.push(id);
  }
  if (!S.books.length) { const b = newBook(); S.books.push(b); }
}
function purgeTrash() {
  const lim = Date.now() - 30 * 864e5;
  for (const id in S.pages) if (S.pages[id].deleted && S.pages[id].deleted < lim) delete S.pages[id];
  S.books = S.books.filter(b => !(b.deleted && b.deleted < lim));
}

/* =============== Saqlash =============== */
function replacer(k, v) {
  if (k && k[0] === '_') return undefined;
  if (this && this.secret && (k === 'text' || k === 'marks' || k === 'history')) return k === 'text' ? '' : [];
  return v;
}
async function sealSecrets() {
  for (const id in S.pages) {
    const p = S.pages[id];
    if (p.secret && p._key && p._sdirty) {
      const c = await Crypt.seal(p._key, JSON.stringify({ text: p.text, marks: p.marks, history: p.history }));
      p.secret = { salt: p.secret.salt, ...c }; p._sdirty = false;
    }
  }
}
async function wrap() {
  await sealSecrets();
  const json = JSON.stringify(S, replacer);
  const savedAt = Date.now();
  if (META.lock && KEY) return { v: 1, savedAt, enc: true, ...(await Crypt.seal(KEY, json)) };
  return { v: 1, savedAt, enc: false, data: json };
}
async function unwrap(w, key = KEY) {
  if (!w) return null;
  if (w.enc) { if (!key) throw new Error('locked'); return JSON.parse(await Crypt.open(key, w)); }
  return JSON.parse(w.data);
}
const Store = {
  async loadMeta() {
    let m = await DB.get('kv', 'meta');
    if (!m) { const s = LS.get('meta'); if (s) try { m = JSON.parse(s); } catch (e) {} }
    return m || { lock: null };
  },
  async saveMeta() { const s = JSON.stringify(META); LS.set('meta', s); try { await DB.put('kv', 'meta', META); } catch (e) {} },
  async loadState() {
    let a = await DB.get('kv', 'state'); let b = null;
    const s = LS.get('state'); if (s) try { b = JSON.parse(s); } catch (e) {}
    if (a && b) return (b.savedAt || 0) > (a.savedAt || 0) ? b : a;
    return a || b || null;
  },
  async saveState(w) {
    let ok = false;
    try { await DB.put('kv', 'state', w); ok = true; } catch (e) {}
    const okLS = LS.set('state', JSON.stringify(w));
    U.layers = { idb: ok, ls: okLS };
    if (!ok && !okLS) throw new Error('save failed');
  },
};
let saveT = 0, saving = false, again = false;
function dirty(fast) {
  clearTimeout(saveT); setStatus('busy');
  saveT = setTimeout(persist, fast ? 30 : 450);
  Cloud.schedule();
}
async function persist() {
  if (!S) return;
  if (saving) { again = true; return; }
  saving = true;
  try {
    const w = await wrap();
    await Store.saveState(w);
    await snapshot(w);
    U.lastSave = w.savedAt; setStatus('ok');
  } catch (e) { console.error(e); setStatus('err'); }
  saving = false;
  if (again) { again = false; persist(); }
}
async function snapshot(w) {
  if (!DB.db) return;
  const k = dayKey();
  if (U.snapDay === k) return;
  const has = await DB.get('snap', k);
  if (!has) await DB.put('snap', k, w).catch(() => {});
  U.snapDay = k;
  const keys = (await DB.keys('snap')).sort();
  while (keys.length > 21) await DB.del('snap', keys.shift());
}
function setStatus(st) {
  U.saveState = st; const el = $('#status'); if (!el) return;
  el.className = 'status' + (st === 'busy' ? ' busy' : st === 'err' ? ' err' : '');
  $('span', el).textContent = st === 'busy' ? 'Saqlanmoqda…' : st === 'err' ? 'Saqlab bo‘lmadi!' : 'Saqlandi ' + fmtTime(U.lastSave || Date.now());
}

/* =============== Toast, dialog, popover =============== */
function toast(msg, opt = {}) {
  const t = document.createElement('div'); t.className = 'toast';
  t.innerHTML = `<span style="flex:1">${esc(msg)}</span>${opt.btn ? `<button>${esc(opt.btn)}</button>` : ''}`;
  if (opt.btn) $('button', t).onclick = () => { t.remove(); opt.on && opt.on(); };
  $('#toasts').append(t);
  setTimeout(() => t.remove(), opt.ms || (opt.btn ? 9000 : 3200));
}
const Dlg = {
  open({ title, html = '', buttons = [{ t: 'Yopish', v: null }], init }) {
    return new Promise(res => {
      const d = document.createElement('div'); d.className = 'dlg';
      d.innerHTML = `<form class="box" novalidate><h3>${esc(title)}</h3><div class="dc">${html}</div><div class="acts">${buttons.map((b, i) => `<button type="${b.submit ? 'submit' : 'button'}" class="btn ${b.cls || ''}" data-i="${i}">${esc(b.t)}</button>`).join('')}</div></form>`;
      const f = $('form', d);
      const done = v => { d.remove(); document.removeEventListener('keydown', onk, true); res(v); };
      const onk = e => { if (e.key === 'Escape') { e.stopPropagation(); done(null); } };
      document.addEventListener('keydown', onk, true);
      f.addEventListener('submit', e => { e.preventDefault(); const b = buttons.find(x => x.submit); if (b) { const v = b.get ? b.get(f) : true; if (v !== undefined) done(v); } });
      $$('.acts button', d).forEach(btn => btn.addEventListener('click', e => {
        const b = buttons[+btn.dataset.i]; if (b.submit) return;
        e.preventDefault(); const v = b.get ? b.get(f) : b.v; if (v !== undefined) done(v);
      }));
      d.addEventListener('pointerdown', e => { if (e.target === d) done(null); });
      document.body.append(d);
      init && init(f, done);
      const first = $('input,select,textarea', f); if (first) setTimeout(() => first.focus(), 30);
    });
  },
  confirm(title, text, ok = 'Ha', cls = '') { return Dlg.open({ title, html: `<p>${esc(text)}</p>`, buttons: [{ t: 'Bekor qilish', cls: 'ghost', v: false }, { t: ok, cls, submit: true }] }); },
  ask(title, label, { type = 'text', value = '', ph = '', min = '' } = {}) {
    return Dlg.open({
      title, html: `<div class="field"><label>${esc(label)}</label><input class="in" name="v" type="${type}" value="${esc(value)}" placeholder="${esc(ph)}" ${min ? `min="${min}"` : ''} autocomplete="off"></div>`,
      buttons: [{ t: 'Bekor qilish', cls: 'ghost', v: null }, { t: 'OK', submit: true, get: f => f.v.value.trim() || undefined }],
    });
  },
  newPass(title, note) {
    return Dlg.open({
      title, html: `<p>${esc(note)}</p><div class="field"><label>Yangi parol (kamida 4 belgi)</label><input class="in" name="a" type="password" autocomplete="new-password"></div><div class="field"><label>Yana bir marta</label><input class="in" name="b" type="password" autocomplete="new-password"></div><p class="er" style="color:#b3202a"></p>`,
      buttons: [{ t: 'Bekor qilish', cls: 'ghost', v: null }, { t: 'Saqlash', submit: true, get: f => { const a = f.a.value, b = f.b.value; const er = $('.er', f); if (a.length < 4) { er.textContent = 'Parol juda qisqa.'; return undefined; } if (a !== b) { er.textContent = 'Parollar mos kelmadi.'; return undefined; } return a; } }],
    });
  },
};
let popEl = null;
function closePop() { if (popEl) { popEl.remove(); popEl = null; } }
function pop(anchor, html, wire) {
  closePop();
  const p = document.createElement('div'); p.className = 'pop'; p.innerHTML = html; document.body.append(p); popEl = p;
  const r = anchor.getBoundingClientRect(), pr = p.getBoundingClientRect();
  let x = r.left + r.width / 2 - pr.width / 2, y = r.top - pr.height - 10;
  if (y < 60) y = r.bottom + 10;
  x = clamp(x, 8, innerWidth - pr.width - 8); y = clamp(y, 60, innerHeight - pr.height - 8);
  p.style.left = x + 'px'; p.style.top = y + 'px';
  wire && wire(p);
  return p;
}
document.addEventListener('pointerdown', e => { if (popEl && !popEl.contains(e.target) && !e.target.closest('[data-pop]')) closePop(); }, true);

/* =============== Mavzu (kun/tun) =============== */
function applyTheme() {
  const t = S ? S.settings.theme : 'auto';
  let night;
  if (t === 'night') night = true; else if (t === 'day') night = false;
  else {
    const dt = document.documentElement.dataset.theme;
    if (dt === 'dark') night = true; else if (dt === 'light') night = false;
    else { const h = new Date().getHours(); night = h >= 20 || h < 7 || matchMedia('(prefers-color-scheme: dark)').matches && (h >= 18 || h < 8); }
  }
  document.body.classList.toggle('night', night);
  const b = $('[data-act="theme"]'); if (b) b.innerHTML = ic(night ? 'sun' : 'moon');
}
new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

/* =============== Yuqori panel =============== */
function renderTop() {
  const inBook = U.view === 'desk';
  const items = [
    ['search', 'Qidirish (Ctrl+F)', 'search'],
    ['cal', 'Kalendar', 'cal'],
    ['stats', 'Statistika', 'stats'],
    ['tags', 'Teglar', 'tag'],
    ['backup', 'Zaxira va saqlash', 'shield'],
    ['trash', 'Savat', 'trash'],
    ['settings', 'Sozlamalar', 'gear'],
  ];
  $('#topTools').innerHTML = items.map(([a, t, i]) => `<button class="ib" data-act="${a}" title="${t}" aria-label="${t}">${ic(i)}</button>`).join('')
    + `<button class="ib" data-act="theme" title="Kun / tun" aria-label="Kun yoki tun">${ic('moon')}</button>`
    + (META.lock ? `<button class="ib" data-act="lock" title="Hozir qulflash" aria-label="Qulflash">${ic('lock')}</button>` : '')
    + (inBook ? `<button class="ib" data-act="closeBook" title="Daftarni yopish" aria-label="Daftarni yopish">${ic('close')}</button>` : '');
  $('#bookTitle').textContent = inBook && book() ? book().title : '';
  applyTheme();
}
$('#topTools').addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act;
  if (a === 'theme') { const night = document.body.classList.contains('night'); S.settings.theme = night ? 'day' : 'night'; applyTheme(); dirty(); return; }
  if (a === 'lock') return lockNow();
  if (a === 'closeBook') return closeBook();
  panel(a);
});
$('#toShelf').onclick = () => { if (U.view === 'desk') closeBook(); else showShelf(); };

/* =============== Javon =============== */
function showShelf() {
  U.view = 'shelf'; U.open = false; U.book = '';
  $('#shelf').classList.remove('hidden'); $('#deskView').classList.add('hidden'); $('#dock').classList.add('off');
  renderShelf(); renderTop();
}
function renderShelf() {
  const books = S.books.filter(b => !b.deleted);
  $('#books').innerHTML = books.map(b => `<button class="sbook cv-${esc(b.cover)}" data-id="${esc(b.id)}"><span class="st">${esc(b.title)}</span><span class="sc">${b.pages.length} sahifa · ${esc(fmtDate(b.updated))}</span></button>`).join('')
    + `<button class="sbook add" id="addBook">+ Yangi daftar</button>`;
  renderMemory();
}
$('#books').addEventListener('click', e => {
  const b = e.target.closest('.sbook'); if (!b) return;
  if (b.id === 'addBook') return createBook();
  openBook(b.dataset.id);
});
function bookForm(b) {
  return `<div class="field"><label>Daftar nomi</label><input class="in" name="title" value="${esc(b.title)}" maxlength="40"></div>
  <div class="field"><label>Muqova</label><div class="opts" data-g="cover">${COVERS.map(([k, n]) => `<button type="button" data-v="${k}" class="${b.cover === k ? 'on' : ''}">${n}</button>`).join('')}</div></div>
  <div class="field"><label>Qog‘oz</label><div class="opts" data-g="paper">${PAPERS.map(([k, n]) => `<button type="button" data-v="${k}" class="${b.paper === k ? 'on' : ''}">${n}</button>`).join('')}</div></div>
  <div class="field"><label>Qo‘lyozma shrifti</label><div class="opts" data-g="font">${FONTS.map(([k, n, f]) => `<button type="button" data-v="${k}" class="${b.font === k ? 'on' : ''}" style="font-family:'${f}';font-size:18px">${n}</button>`).join('')}</div></div>`;
}
function wireOpts(root, obj, onChange) {
  $$('.opts', root).forEach(g => g.addEventListener('click', e => {
    const btn = e.target.closest('button[data-v]'); if (!btn) return;
    $$('button', g).forEach(x => x.classList.toggle('on', x === btn)); obj[g.dataset.g] = btn.dataset.v; onChange && onChange();
  }));
}
async function createBook() {
  const draft = newBook({ title: '' });
  const r = await Dlg.open({
    title: 'Yangi daftar', html: bookForm(draft), init: f => wireOpts(f, draft),
    buttons: [{ t: 'Bekor qilish', cls: 'ghost', v: null }, { t: 'Yaratish', submit: true, get: f => (draft.title = f.elements.title.value.trim() || 'Yangi daftar', true) }],
  });
  if (!r) return;
  S.books.push(draft);
  const p = newPage(draft.id); S.pages[p.id] = p; draft.pages.push(p.id);
  dirty(); openBook(draft.id);
}

/* =============== Daftarni ochish / yopish =============== */
function vlist() { const b = book(); return ['toc', ...b.pages]; }
function maxI() { const n = vlist().length; return U.single ? n : Math.floor(n / 2) * 2; }
function openBook(id, at) {
  U.book = id; const b = book(); if (!b) return showShelf();
  S.settings.lastBook = id;
  U.view = 'desk'; U.open = false;
  $('#shelf').classList.add('hidden'); $('#deskView').classList.remove('hidden');
  const bk = $('#book'); bk.classList.add('closed'); bk.classList.remove('open');
  U.i = clamp(at ?? b.ribbon ?? 1, 0, maxI());
  renderCover(); renderSpread(); renderTop(); renderDock();
  setTimeout(openCover, 650);
}
function renderCover() {
  const b = book();
  $('#cf').className = 'cf cv-' + b.cover; $('#backb').className = 'backb cv-' + b.cover;
  $('#cf').innerHTML = `<div class="label"><b>${esc(b.title)}</b><small>${esc(fmtDate(b.created))} dan beri</small></div><div class="band"></div><span class="corner t"></span><span class="corner b"></span>${META.lock ? `<span class="lk">${ic('lock')}</span>` : ''}<div class="hint">ochish uchun bosing</div>`;
}
$('#cover').addEventListener('click', () => { if (!U.open) openCover(); });
function openCover() {
  if (U.open || U.view !== 'desk') return;
  if (!navigator.userActivation || navigator.userActivation.hasBeenActive) { Snd.init(); Snd.thump(); }
  const bk = $('#book'); bk.classList.remove('closed'); bk.classList.add('open');
  setTimeout(() => { U.open = true; $('#dock').classList.remove('off'); }, 900);
}
async function closeBook() {
  if (U.view !== 'desk') return;
  const b = book(); if (b) { b.ribbon = U.i; } dirty(true);
  closePop(); panel('');
  $('#dock').classList.add('off');
  const bk = $('#book'); bk.classList.remove('open'); bk.classList.add('closed'); U.open = false;
  Snd.thump(); await sleep(1150);
  showShelf();
}

/* =============== Sahifalar va varaqlash =============== */
function renderSpread() {
  if (!book()) return;
  if (U.single) { renderLeaf($('#R'), U.i, true); $('#L').innerHTML = ''; }
  else { const k = U.i - (U.i % 2); renderLeaf($('#L'), k, true); renderLeaf($('#R'), k + 1, true); }
  updateDockPage();
}
function renderLeaf(el, vi, live) {
  el.innerHTML = ''; el.dataset.vi = vi;
  const V = vlist(); const b = book();
  let pageEl;
  if (vi === 0) pageEl = tocPage(b, live);
  else if (V[vi]) pageEl = pageView(pg(V[vi]), vi, live);
  else if (vi === V.length) pageEl = endPage(b, live);
  else pageEl = blankPage(b);
  el.append(pageEl);
  if (live) {
    const isRight = el.id === 'R';
    const canNext = (U.single ? U.i : U.i - U.i % 2) < maxI();
    const canPrev = (U.single ? U.i : U.i - U.i % 2) > 0;
    if ((isRight || U.single) && canNext) pageEl.insertAdjacentHTML('beforeend', `<button class="corner nx" title="Keyingi sahifa" aria-label="Keyingi sahifa"></button>`);
    if ((!isRight || U.single) && canPrev) pageEl.insertAdjacentHTML('beforeend', `<button class="corner pv" title="Oldingi sahifa" aria-label="Oldingi sahifa"></button>`);
    const nx = $('.corner.nx', pageEl), pv = $('.corner.pv', pageEl);
    if (nx) nx.onclick = () => flip(1); if (pv) pv.onclick = () => flip(-1);
  }
}
function pageShell(b, extra = '') {
  const el = document.createElement('div');
  el.className = `page paper-${b.paper} pen-${b.pen} font-${b.font} ${extra}`;
  el.style.setProperty('--ink', b.ink);
  return el;
}
function blankPage(b) { const el = pageShell(b); el.innerHTML = '<div class="body"><div class="scroll"><div class="content"></div></div></div>'; return el; }
function endPage(b, live) {
  const el = pageShell(b, 'endp');
  el.innerHTML = `<div><button class="addp">+ Yangi sahifa</button><p>daftar shu yerda tugaydi… hozircha</p></div>`;
  if (live) $('.addp', el).onclick = () => addPage();
  else $('.addp', el).tabIndex = -1;
  return el;
}
function pageTitle(p) {
  if (p.seal && !sealOpen(p)) return '✉ Muhrlangan xat';
  if (p.secret && p._locked) return '🔒 Maxfiy sahifa';
  const l = (p.text || '').split('\n').find(x => x.trim()); return l ? l.trim().slice(0, 60) : '(bo‘sh sahifa)';
}
function tocPage(b, live) {
  const el = pageShell(b, 'toc');
  const rows = b.pages.map((id, i) => { const p = pg(id); return `<li><button data-vi="${i + 1}" ${live ? '' : 'tabindex="-1"'}><span class="dots">${i + 1}.</span><span class="t">${esc(pageTitle(p))}</span><span class="d">${esc(p.mood || '')} ${esc(fmtDate(p.created))}</span></button></li>`; }).join('');
  el.innerHTML = `<div class="body"><div class="scroll"><div class="content txt"><h2>Mundarija</h2><ol>${rows}</ol></div></div></div>`;
  if (live) $('ol', el).addEventListener('click', e => { const bt = e.target.closest('button[data-vi]'); if (bt) goto(+bt.dataset.vi); });
  return el;
}
const sealOpen = p => !p.seal || Date.now() >= p.seal.openAt;
function pageView(p, vi, live) {
  const b = book(); const el = pageShell(b);
  el.dataset.id = p.id;
  el.style.setProperty('--age', Math.min(1, daysAgo(p.created) / 400).toFixed(3));
  const head = `<header class="ph"><span class="date">${esc(WD[new Date(p.created).getDay()])}, ${esc(fmtDate(p.created))}</span>${p.seal ? '<span class="badge">xat</span>' : ''}${p.secret ? '<span class="badge">maxfiy</span>' : ''}<button class="mood" data-pop title="Kayfiyat" ${live ? '' : 'tabindex="-1"'}>${esc(p.mood)}</button><span class="no">${vi}</span></header>`;
  if (p.seal && !sealOpen(p)) {
    const left = Math.ceil((p.seal.openAt - Date.now()) / 864e5);
    el.innerHTML = head + `<div class="body sealed"><div><div class="env"><div class="wax">✦</div></div>Kelajakdagi o‘zimga xat<br><b>${esc(fmtDate(p.seal.openAt))}</b> da ochiladi<br><small>Qoldi: ${left} kun · ${esc(fmtDate(p.seal.at))} da muhrlangan</small></div></div>${footer(p, live)}`;
    if (live) wireFooter(el, p);
    return el;
  }
  if (p.secret && p._locked) {
    el.innerHTML = head + `<div class="body secretv"><div>${ic('lock').replace('class="ic"', 'class="ic bigl"')}<div>Maxfiy sahifa</div>${live ? `<form><input type="password" placeholder="Sahifa paroli" aria-label="Sahifa paroli" autocomplete="off"><button>Ochish</button></form>` : ''}</div></div>${footer(p, false)}`;
    if (live) $('form', el).addEventListener('submit', async e => { e.preventDefault(); const inp = $('input', el); if (!(await unlockSecret(p, inp.value))) { $('form', el).classList.add('shake'); setTimeout(() => $('form', el) && $('form', el).classList.remove('shake'), 500); inp.select(); } });
    return el;
  }
  const justOpened = p.seal && !p.seal.opened && live;
  el.innerHTML = head + (p.seal ? `<div class="letterbar">✉ ${esc(fmtDate(p.seal.at))} da yozilgan, ${esc(fmtDate(p.seal.openAt))} da ochildi</div>` : '') + `<div class="body"><div class="scroll"><div class="content">
      <div class="ink txt" aria-hidden="true">${inkHTML(p.text, p.marks)}</div>
      ${live ? `<textarea class="inp txt" spellcheck="false" aria-label="Sahifa matni" placeholder="${p.text ? '' : 'Shu yerga yozing…'}"></textarea>` : ''}
      <canvas class="draw"></canvas><div class="items"></div>
      ${live ? nibSVG() : ''}
    </div></div>${justOpened ? '<div class="wax break" style="position:absolute;left:50%;top:40%;z-index:9">✦</div>' : ''}</div>${footer(p, live)}`;
  renderItems(el, p, live);
  requestAnimationFrame(() => setupCanvas(el, p, live));
  if (live) wirePage(el, p);
  if (justOpened) { p.seal.opened = Date.now(); dirty(); Snd.ding(); }
  return el;
}
function footer(p, live) {
  return `<footer class="pf"><div class="tags">${p.tags.map(t => `<button class="tag" data-tag="${esc(t)}" ${live ? '' : 'tabindex="-1"'}>#${esc(t)}</button>`).join('')}${live ? '<button class="tag add" data-addtag>+ teg</button>' : ''}</div>${live ? `<button class="pm" data-pop title="Sahifa menyusi" aria-label="Sahifa menyusi">${ic('more')}</button>` : ''}</footer>`;
}
function nibSVG() {
  return `<svg class="nib" viewBox="0 0 46 46" aria-hidden="true"><g transform="rotate(-35 23 23)"><path d="M21 6h8l3 18-7 12-7-12z" fill="#c9a24c" stroke="#7a5a1c" stroke-width="1"/><path d="M25 22v13" stroke="#5a3f10" stroke-width="1"/><circle cx="25" cy="21" r="1.6" fill="#5a3f10"/><rect x="19" y="-14" width="12" height="20" rx="3" fill="#1b2a4a"/></g></svg>`;
}

/* --- Matnni qo‘lyozma qilib chizish --- */
function inkHTML(text, marks, fr) {
  const n = text.length; const cls = new Array(n).fill('');
  for (const m of marks || []) { const c = m.t === 'hl' ? ' hl' : m.t === 'ul' ? ' ul' : ' st'; for (let i = Math.max(0, m.s); i < Math.min(n, m.e); i++) cls[i] += c; }
  if (U.q) { const q = U.q.toLowerCase(), lt = text.toLowerCase(); let i = lt.indexOf(q); while (q && i >= 0) { for (let j = i; j < i + q.length; j++) cls[j] += ' sq'; i = lt.indexOf(q, i + q.length); } }
  if (fr && fr.e - fr.s < 400) for (let i = fr.s; i < fr.e && i < n; i++) cls[i] += ' f';
  let out = '';
  for (let i = 0; i < n; i++) {
    let ch = text[i]; const code = ch.charCodeAt(0);
    if (code >= 0xD800 && code <= 0xDBFF && i + 1 < n) {
      out += `<span${cls[i] ? ` class="${cls[i].trim()}"` : ''}>${ch + text[i + 1]}</span><span></span>`; i++; continue;
    }
    if (ch === '&') ch = '&amp;'; else if (ch === '<') ch = '&lt;'; else if (ch === '>') ch = '&gt;';
    out += cls[i] ? `<span class="${cls[i].trim()}">${ch}</span>` : `<span>${ch}</span>`;
  }
  return out + '<span class="end">​</span>';
}
const fixApos = t => t.replace(/\u02BB|`/g, '\u2018').replace(/\u02BC/g, '\u2019');
function diff(a, b) {
  let s = 0; const m = Math.min(a.length, b.length);
  while (s < m && a[s] === b[s]) s++;
  let ea = a.length, eb = b.length;
  while (ea > s && eb > s && a[ea - 1] === b[eb - 1]) { ea--; eb--; }
  return { s, rem: ea - s, ins: eb - s };
}
function shiftMarks(p, d) {
  if (!p.marks.length || (!d.rem && !d.ins)) return;
  const f = i => i <= d.s ? i : i >= d.s + d.rem ? i - d.rem + d.ins : d.s + d.ins;
  p.marks = p.marks.map(m => ({ ...m, s: f(m.s), e: f(m.e) })).filter(m => m.e > m.s);
}
function wirePage(el, p) {
  const ta = $('.inp', el), ink = $('.ink', el), scroll = $('.scroll', el), nib = $('.nib', el);
  if (!ta) return;
  if (p.seal) { ta.readOnly = true; }
  if (U.reading) ta.readOnly = true;
  ta.value = p.text;
  let prev = p.text, nibT = 0;
  ta.addEventListener('focus', () => { U.focus = p.id; });
  ta.addEventListener('input', () => {
    if (/[\u02BB\u02BC`]/.test(ta.value)) { const ss = ta.selectionStart, se = ta.selectionEnd; ta.value = fixApos(ta.value); ta.setSelectionRange(ss, se); }
    const v = ta.value; const d = diff(prev, v);
    if (d.rem) eraseFx(ink, d.s, d.rem);
    // tarix: tahrir sessiyasi boshlanishida eski holatni yozib qo‘yamiz
    const last = p.history[p.history.length - 1];
    if (prev.trim() && (!last || Date.now() - last.t > 10 * 60e3) && (!last || last.text !== prev)) { p.history.push({ t: Date.now(), text: prev }); if (p.history.length > 40) p.history.shift(); }
    shiftMarks(p, d);
    prev = v; p.text = v; p.updated = Date.now(); book().updated = p.updated;
    if (p.secret) p._sdirty = true;
    if (d.ins > 0) { const k = dayKey(); S.days[k] = (S.days[k] || 0) + d.ins; }
    ink.innerHTML = inkHTML(v, p.marks, { s: d.s, e: d.s + d.ins });
    if (d.ins) Snd.key(book().pen); else if (d.rem) Snd.erase();
    // ruchka uchi
    const sp = ink.children[Math.max(0, d.s + d.ins - 1)] || ink.lastChild;
    if (nib && sp) { nib.style.transform = `translate(${ink.offsetLeft + sp.offsetLeft + sp.offsetWidth - 30}px,${ink.offsetTop + sp.offsetTop - 8}px)`; nib.classList.add('on'); clearTimeout(nibT); nibT = setTimeout(() => nib.classList.remove('on'), 900); }
    keepCaret(ta, ink, scroll);
    if (ta.placeholder) ta.placeholder = '';
    sizeCanvasSoon(el, p);
    dirty();
  });
  ta.addEventListener('keyup', e => { if (e.key.startsWith('Arrow')) keepCaret(ta, ink, scroll); });
  wireFooter(el, p);
}
function keepCaret(ta, ink, scroll) {
  const sp = ink.children[Math.min(ta.selectionEnd, ink.children.length - 1)]; if (!sp) return;
  const top = sp.offsetTop + ink.offsetTop, lh = sp.offsetHeight || 30;
  if (top + lh * 1.6 > scroll.scrollTop + scroll.clientHeight) scroll.scrollTop = top + lh * 2 - scroll.clientHeight;
  else if (top < scroll.scrollTop) scroll.scrollTop = Math.max(0, top - 8);
}
function eraseFx(ink, s, rem) {
  const sp = [...ink.children].slice(s, s + Math.min(rem, 40));
  for (const x of sp) {
    const r = x.getBoundingClientRect(); if (!r.width) continue;
    const c = document.createElement('span'); c.className = 'crumb'; c.textContent = x.textContent;
    const cs = getComputedStyle(x); c.style.cssText = `left:${r.left}px;top:${r.top}px;font:${cs.font};line-height:${r.height}px;color:${cs.color}`;
    document.body.append(c); setTimeout(() => c.remove(), 750);
  }
  if (sp[0]) {
    const r = sp[0].getBoundingClientRect();
    for (let i = 0; i < 4; i++) { const d = document.createElement('i'); d.className = 'dust'; d.style.cssText = `left:${r.left + Math.random() * 10}px;top:${r.bottom - 4}px;--dx:${(Math.random() * 30 - 15).toFixed(0)}px;--dy:${(10 + Math.random() * 20).toFixed(0)}px`; document.body.append(d); setTimeout(() => d.remove(), 650); }
  }
}
function wireFooter(el, p) {
  const f = $('.pf', el); if (!f) return;
  f.addEventListener('click', async e => {
    const t = e.target.closest('[data-tag]'); if (t) { panel('tags', t.dataset.tag); return; }
    if (e.target.closest('[data-addtag]')) {
      const v = await Dlg.ask('Teg qo‘shish', 'Teg nomi (masalan: oila, g‘oyalar, she’r)', { ph: 'g‘oyalar' });
      if (v) { const tag = v.replace(/^#/, '').toLowerCase().slice(0, 24); if (!p.tags.includes(tag)) p.tags.push(tag); p.updated = Date.now(); dirty(); rerenderPage(p.id); }
      return;
    }
    const pm = e.target.closest('.pm'); if (pm) pageMenu(pm, p);
  });
  const mb = $('.mood', el);
  if (mb) mb.addEventListener('click', () => pop(mb, `<h4>Bugungi kayfiyat</h4><div class="grid">${MOODS.map(([m, n]) => `<button data-m="${m}" title="${n}" class="${p.mood === m ? 'on' : ''}">${m}</button>`).join('')}</div>`, pp => {
    pp.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; p.mood = p.mood === b.dataset.m ? '' : b.dataset.m; mb.textContent = p.mood; p.updated = Date.now(); dirty(); closePop(); });
  }));
}
function rerenderPage(id) {
  for (const leaf of [$('#L'), $('#R')]) { const pe = $('.page', leaf); if (pe && pe.dataset.id === id) { const sc = $('.scroll', pe); const top = sc ? sc.scrollTop : 0; renderLeaf(leaf, +leaf.dataset.vi, true); const ns = $('.scroll', leaf); if (ns) ns.scrollTop = top; } }
}
function livePage() {
  const els = [$('#R .page[data-id]'), $('#L .page[data-id]')].filter(Boolean);
  return els.find(e => e.dataset.id === U.focus) || els[0];
}

/* --- Chizish qatlami --- */
const sizeTimers = new WeakMap();
function sizeCanvasSoon(el, p) { clearTimeout(sizeTimers.get(el)); sizeTimers.set(el, setTimeout(() => setupCanvas(el, p, true, true), 250)); }
function setupCanvas(el, p, live, resizeOnly) {
  const c = $('.draw', el), content = $('.content', el); if (!c || !content) return;
  const w = content.clientWidth, h = Math.max(content.scrollHeight, content.clientHeight);
  if (resizeOnly && c._w === w && c._h === h) return;
  if (c._drawing) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  c.width = w * dpr; c.height = h * dpr; c.style.width = w + 'px'; c.style.height = h + 'px'; c._w = w; c._h = h;
  const ctx = c.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (p.drawing) { const img = new Image(); img.onload = () => { const s = w / (p.drawW || w); ctx.drawImage(img, 0, 0, (p.drawW || w) * s, ((p.drawW || w) * s) * img.naturalHeight / img.naturalWidth); }; img.src = p.drawing; }
  if (!live || c._wired) return; c._wired = true;
  let last = null;
  c.addEventListener('pointerdown', e => {
    if (U.tool !== 'draw' && U.tool !== 'erase') return;
    e.preventDefault(); c.setPointerCapture(e.pointerId); c._drawing = true; last = pos(e);
    U.focus = p.id;
  });
  c.addEventListener('pointermove', e => {
    if (!c._drawing) return; const pt = pos(e);
    const ctx2 = c.getContext('2d');
    ctx2.globalCompositeOperation = U.tool === 'erase' ? 'destination-out' : 'source-over';
    ctx2.strokeStyle = book().pen === 'pencil' ? '#4a4744' : book().ink;
    const pr = e.pressure && e.pointerType === 'pen' ? e.pressure : 0.5;
    ctx2.lineWidth = U.tool === 'erase' ? 22 : (book().pen === 'marker' ? 5 : 1.4 + pr * 2.2);
    ctx2.lineCap = 'round'; ctx2.lineJoin = 'round';
    ctx2.beginPath(); ctx2.moveTo(last.x, last.y);
    const mx = (last.x + pt.x) / 2, my = (last.y + pt.y) / 2; ctx2.quadraticCurveTo(last.x, last.y, mx, my); ctx2.lineTo(pt.x, pt.y); ctx2.stroke();
    last = pt;
    if (Math.random() < 0.25) Snd.key(U.tool === 'erase' ? 'marker' : 'pencil');
  });
  const end = () => {
    if (!c._drawing) return; c._drawing = false;
    p.drawing = isBlank(c) ? null : c.toDataURL('image/png'); p.drawW = c._w; p.updated = Date.now(); dirty();
  };
  c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end);
  function pos(e) { const r = c.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
}
function isBlank(c) { try { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 16) if (d[i]) return false; return true; } catch (e) { return false; } }

/* --- Stikerlar va rasmlar --- */
function renderItems(el, p, live) {
  const box = $('.items', el); if (!box) return;
  box.innerHTML = p.items.map(it => `<div class="item ${it.type}" data-id="${esc(it.id)}" style="left:${it.x}%;top:${it.y}px;--w:${it.w}px;transform:rotate(${it.r}deg)">${it.type === 'photo' ? `<img src="${esc(it.v)}" alt="">` : esc(it.v)}${live ? '<button class="x" title="Olib tashlash">×</button><button class="rs" title="Kattalashtirish">↘</button>' : ''}</div>`).join('');
  if (!live) return;
  box.onpointerdown = e => {
    if (U.tool !== 'sticker') return;
    const itEl = e.target.closest('.item'); if (!itEl) return;
    const it = p.items.find(x => x.id === itEl.dataset.id); if (!it) return;
    e.preventDefault();
    if (e.target.closest('.x')) { p.items = p.items.filter(x => x !== it); itEl.remove(); p.updated = Date.now(); dirty(); return; }
    const resize = !!e.target.closest('.rs');
    const r = box.getBoundingClientRect(); const sx = e.clientX, sy = e.clientY, ox = it.x, oy = it.y, ow = it.w;
    itEl.setPointerCapture(e.pointerId);
    const mv = ev => {
      if (resize) { it.w = clamp(ow + (ev.clientX - sx), 24, r.width * 0.95); itEl.style.setProperty('--w', it.w + 'px'); }
      else { it.x = clamp(ox + (ev.clientX - sx) / r.width * 100, -5, 95); it.y = Math.max(-10, oy + (ev.clientY - sy)); itEl.style.left = it.x + '%'; itEl.style.top = it.y + 'px'; }
    };
    const up = () => { itEl.removeEventListener('pointermove', mv); itEl.removeEventListener('pointerup', up); p.updated = Date.now(); dirty(); };
    itEl.addEventListener('pointermove', mv); itEl.addEventListener('pointerup', up);
  };
}
function addItem(type, v, w) {
  const el = livePage(); if (!el) return toast('Avval yozuvli sahifani oching');
  const p = pg(el.dataset.id); if (p.seal || (p.secret && p._locked)) return toast('Bu sahifaga qo‘shib bo‘lmaydi');
  const sc = $('.scroll', el);
  p.items.push({ id: uid(), type, v, x: 30 + Math.random() * 25, y: sc.scrollTop + sc.clientHeight * (0.2 + Math.random() * 0.3), w, r: Math.round(Math.random() * 16 - 8) });
  p.updated = Date.now(); dirty(); setTool('sticker'); rerenderPage(p.id);
}
$('#filePhoto').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try { const url = await compressImage(f, 900, 0.82); addItem('photo', url, 190); } catch (err) { toast('Rasmni ochib bo‘lmadi'); }
});
function compressImage(file, max, q) {
  return new Promise((res, rej) => {
    const img = new Image(); const u = URL.createObjectURL(file);
    img.onload = () => { const s = Math.min(1, max / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); res(c.toDataURL('image/jpeg', q)); };
    img.onerror = rej; img.src = u;
  });
}

/* --- Varaqlash --- */
function staticFace(vi, cls) { const d = document.createElement('div'); d.className = 'face ' + cls; renderLeaf(d, vi, false); return d; }
function backFace() { const d = document.createElement('div'); d.className = 'face b'; d.append(blankPage(book())); return d; }
async function flip(dir) {
  if (U.busy || !U.open) return;
  const cur = U.single ? U.i : U.i - U.i % 2, st = U.single ? 1 : 2, nx = cur + dir * st;
  if (nx < 0 || nx > maxI()) return;
  U.busy = true; closePop(); Snd.flip();
  const sheet = document.createElement('div');
  if (U.single) {
    sheet.className = 'sheet ' + (dir > 0 ? 'sf' : 'sb');
    if (dir > 0) { sheet.append(staticFace(cur, 'a'), backFace()); renderLeaf($('#R'), nx, false); }
    else sheet.append(staticFace(nx, 'a'), backFace());
  } else if (dir > 0) {
    sheet.className = 'sheet fwd'; sheet.append(staticFace(cur + 1, 'a r'), staticFace(cur + 2, 'b'));
    renderLeaf($('#R'), cur + 3, false);
  } else {
    sheet.className = 'sheet bwd'; sheet.append(staticFace(cur, 'a'), staticFace(cur - 1, 'b r'));
    renderLeaf($('#L'), cur - 2, false);
  }
  $('#flips').append(sheet);
  await new Promise(r => { sheet.addEventListener('animationend', r, { once: true }); setTimeout(r, 1100); });
  U.i = nx; renderSpread(); sheet.remove(); U.busy = false;
  const b = book(); if (b) { b.ribbon = U.i; dirty(); }
}
async function goto(vi) {
  if (!U.open || U.busy) return;
  const to = U.single ? vi : vi - vi % 2, cur = U.single ? U.i : U.i - U.i % 2;
  if (to === cur) { U.i = vi; focusPageText(vi); return; }
  if (Math.abs(to - cur) <= (U.single ? 1 : 2)) { await flip(to > cur ? 1 : -1); U.i = vi; focusPageText(vi); return; }
  U.busy = true; closePop(); Snd.riffle();
  const fwd = to > cur;
  if (U.single) renderLeaf($('#R'), fwd ? to : to, false);
  else if (fwd) renderLeaf($('#R'), to + 1, false); else renderLeaf($('#L'), to, false);
  const sheets = [];
  for (let i = 0; i < 5; i++) {
    const sh = document.createElement('div');
    sh.className = 'sheet fast ' + (U.single ? (fwd ? 'sf' : 'sb') : fwd ? 'fwd' : 'bwd');
    sh.style.animationDelay = i * 70 + 'ms';
    const a = document.createElement('div'); a.className = 'face a'; a.append(blankPage(book()));
    sh.append(a, backFace()); $('#flips').append(sh); sheets.push(sh);
  }
  await sleep(5 * 70 + 520);
  U.i = vi; renderSpread(); sheets.forEach(s => s.remove()); U.busy = false;
  const b = book(); if (b) { b.ribbon = U.i; dirty(); }
  focusPageText(vi);
}
function focusPageText(vi) {
  const id = vlist()[vi]; if (!id) return; U.focus = id;
  if (U.q) { const el = $(`.page[data-id="${CSS.escape(id)}"]`); const m = el && $('.ink .sq', el); if (m) { const sc = $('.scroll', el); sc.scrollTop = Math.max(0, m.offsetTop - sc.clientHeight / 3); } }
}
function addPage(after) {
  const b = book(); const p = newPage(b.id); S.pages[p.id] = p;
  const at = after != null ? after : b.pages.length; b.pages.splice(at, 0, p.id); b.updated = Date.now(); dirty();
  const vi = at + 1;
  const cur = U.single ? U.i : U.i - U.i % 2, to = U.single ? vi : vi - vi % 2;
  if (to === cur) { U.i = vi; renderSpread(); } else goto(vi);
  setTimeout(() => { const ta = $(`.page[data-id="${CSS.escape(p.id)}"] .inp`); if (ta) ta.focus({ preventScroll: true }); }, 900);
}

/* =============== Pastki asboblar paneli =============== */
function renderDock() {
  const b = book(); if (!b) return;
  const t = (n, title, icon) => `<button class="ib ${U.tool === n ? 'on' : ''}" data-tool="${n}" title="${title}" aria-label="${title}">${ic(icon)}</button>`;
  const a = (n, title, icon, extra = '') => `<button class="ib" data-a="${n}" title="${title}" aria-label="${title}" ${extra}>${ic(icon)}</button>`;
  $('#dock').innerHTML =
    a('prev', 'Oldingi (←)', 'left') + `<span class="pg" id="pgInfo"></span>` + a('next', 'Keyingi (→)', 'right') + '<span class="sep"></span>'
    + t('write', 'Yozish', 'pen') + t('draw', 'Chizish', 'brush') + t('erase', 'O‘chirg‘ich (chizma)', 'eraser') + t('sticker', 'Stiker va rasmlarni surish', 'smile') + '<span class="sep"></span>'
    + a('addSticker', 'Stiker qo‘shish', 'star', 'data-pop') + a('photo', 'Rasm yopishtirish', 'image') + a('hl', 'Marker bilan belgilash', 'marker') + a('ul', 'Tagiga chizish', 'underline') + '<span class="sep"></span>'
    + a('voice', 'Ovozli yozish', 'mic') + a('replay', 'Qayta yozish animatsiyasi', 'play') + a('read', 'O‘qish rejimi', 'read') + '<span class="sep"></span>'
    + `<button class="ib" data-a="pen" data-pop title="Ruchka va siyoh" aria-label="Ruchka va siyoh"><span class="swatch" style="background:${esc(b.pen === 'pencil' ? '#4a4744' : b.ink)}"></span></button>`
    + a('font', 'Shrift', 'type', 'data-pop') + a('paper', 'Qog‘oz turi', 'paper', 'data-pop') + a('newPage', 'Yangi sahifa (Ctrl+Enter)', 'plus');
  updateDockPage();
  $('#dock').classList.toggle('off', !U.open);
  $('[data-a="read"]', $('#dock')).classList.toggle('on', U.reading);
}
function updateDockPage() {
  const el = $('#pgInfo'); if (!el || !book()) return;
  const n = book().pages.length;
  if (U.single) el.textContent = U.i === 0 ? 'Mundarija' : U.i > n ? 'Oxiri' : `${U.i} / ${n}`;
  else { const k = U.i - U.i % 2; el.textContent = k === 0 ? `Mundarija · 1 / ${n}` : `${Math.min(k, n)}–${Math.min(k + 1, n)} / ${n}`; }
}
function setTool(t) {
  U.tool = t; document.body.classList.remove('mode-write', 'mode-draw', 'mode-erase', 'mode-sticker'); document.body.classList.add('mode-' + t);
  $$('#dock [data-tool]').forEach(b => b.classList.toggle('on', b.dataset.tool === t));
}
$('#dock').addEventListener('click', e => {
  Snd.init();
  const tb = e.target.closest('[data-tool]'); if (tb) { setTool(tb.dataset.tool); if (tb.dataset.tool === 'draw') toast('Barmoq, sichqoncha yoki stilus bilan sahifaga chizing'); return; }
  const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a; const bk = book();
  if (a === 'prev') return flip(-1);
  if (a === 'next') return flip(1);
  if (a === 'newPage') return addPage();
  if (a === 'photo') return $('#filePhoto').click();
  if (a === 'hl' || a === 'ul') return markSel(a);
  if (a === 'voice') return Voice.toggle(b);
  if (a === 'replay') { const el = livePage(); return el ? replay(el) : toast('Sahifa tanlanmagan'); }
  if (a === 'read') { U.reading = !U.reading; b.classList.toggle('on', U.reading); $$('.inp').forEach(t => t.readOnly = U.reading || !!pg($('.page', t.closest('.leaf'))?.dataset.id || '')?.seal); toast(U.reading ? 'O‘qish rejimi: matn tasodifan o‘zgarmaydi' : 'Yozish rejimi'); return; }
  if (a === 'addSticker') return pop(b, `<h4>Stiker tanlang</h4><div class="grid">${STICKERS.map(s => `<button data-s="${s}">${s}</button>`).join('')}</div>`, p => p.addEventListener('click', ev => { const s = ev.target.closest('[data-s]'); if (s) { closePop(); addItem('emoji', s.dataset.s, 44); } }));
  if (a === 'pen') return pop(b, `<h4>Ruchka</h4><div class="opts">${PENS.map(([k, n]) => `<button data-pen="${k}" class="${bk.pen === k ? 'on' : ''}">${n}</button>`).join('')}</div><h4 style="margin-top:12px">Siyoh rangi</h4><div class="inks">${INKS.map(c => `<button data-ink="${c}" style="background:${c}" class="${bk.ink === c ? 'on' : ''}" aria-label="${c}"></button>`).join('')}</div>`, p => p.addEventListener('click', ev => {
    const pe = ev.target.closest('[data-pen]'), ik = ev.target.closest('[data-ink]');
    if (pe) bk.pen = pe.dataset.pen; if (ik) bk.ink = ik.dataset.ink; if (!pe && !ik) return;
    $$('[data-pen]', p).forEach(x => x.classList.toggle('on', x.dataset.pen === bk.pen)); $$('[data-ink]', p).forEach(x => x.classList.toggle('on', x.dataset.ink === bk.ink));
    bk.updated = Date.now(); dirty(); renderSpread(); const sw = $('#dock .swatch'); if (sw) sw.style.background = bk.pen === 'pencil' ? '#4a4744' : bk.ink;
  }));
  if (a === 'font') return pop(b, `<h4>Qo‘lyozma shrifti</h4><div class="opts">${FONTS.map(([k, n, f]) => `<button data-f="${k}" class="${bk.font === k ? 'on' : ''}" style="font-family:'${f}';font-size:19px">${n}</button>`).join('')}</div>`, p => p.addEventListener('click', ev => { const x = ev.target.closest('[data-f]'); if (!x) return; bk.font = x.dataset.f; $$('[data-f]', p).forEach(y => y.classList.toggle('on', y === x)); bk.updated = Date.now(); dirty(); renderSpread(); }));
  if (a === 'paper') return pop(b, `<h4>Qog‘oz turi</h4><div class="opts">${PAPERS.map(([k, n]) => `<button data-p="${k}" class="${bk.paper === k ? 'on' : ''}">${n}</button>`).join('')}</div>`, p => p.addEventListener('click', ev => { const x = ev.target.closest('[data-p]'); if (!x) return; bk.paper = x.dataset.p; $$('[data-p]', p).forEach(y => y.classList.toggle('on', y === x)); bk.updated = Date.now(); dirty(); renderSpread(); }));
});
function markSel(t) {
  const el = livePage(); const ta = el && $('.inp', el);
  if (!ta) return toast('Avval sahifadagi matnni belgilang');
  const p = pg(el.dataset.id); let s = ta.selectionStart, e = ta.selectionEnd;
  if (s === e) return toast('Matnni sichqoncha yoki barmoq bilan belgilang, keyin bosing');
  const over = p.marks.filter(m => m.t === t && m.s < e && m.e > s);
  if (over.length) p.marks = p.marks.filter(m => !over.includes(m));
  else p.marks.push({ s, e, t });
  if (p.secret) p._sdirty = true;
  p.updated = Date.now(); dirty();
  $('.ink', el).innerHTML = inkHTML(p.text, p.marks);
  Snd.key('marker');
}
async function replay(el) {
  const ink = $('.ink', el), nib = $('.nib', el); if (!ink) return;
  const n = ink.children.length; if (n < 2) return toast('Sahifa hali bo‘sh');
  const step = Math.max(8, Math.min(45, 9000 / n));
  [...ink.children].forEach((s, i) => s.style.animationDelay = (i * step) + 'ms');
  ink.classList.remove('replay'); void ink.offsetWidth; ink.classList.add('replay');
  const sc = $('.scroll', el); sc.scrollTop = 0;
  let i = 0; const kids = [...ink.children];
  if (nib) nib.classList.add('on');
  const tm = setInterval(() => {
    const s = kids[i]; if (!s || !ink.isConnected) { clearInterval(tm); nib && nib.classList.remove('on'); kids.forEach(k => k.style.animationDelay = ''); ink.classList.remove('replay'); return; }
    if (nib) nib.style.transform = `translate(${ink.offsetLeft + s.offsetLeft + s.offsetWidth - 30}px,${ink.offsetTop + s.offsetTop - 8}px)`;
    if (s.offsetTop + 60 > sc.scrollTop + sc.clientHeight) sc.scrollTop = s.offsetTop - sc.clientHeight / 2;
    if (i % 2 === 0 && s.textContent.trim()) Snd.key(book().pen);
    i++;
  }, step);
}

/* --- Sahifa menyusi --- */
function pageMenu(anchor, p) {
  const items = [
    ['hist', 'clock', 'Versiyalar tarixi'],
    ['replay', 'play', 'Qayta yozish animatsiyasi'],
    ['secret', 'key', p.secret ? 'Maxfiylikni olib tashlash' : 'Maxfiy qilish (alohida parol)'],
    ...(p.secret ? [['relock', 'lock', 'Hozir qulflash']] : []),
    ...(!p.seal ? [['seal', 'mail', 'Kelajakka xat qilib muhrlash']] : []),
    ['after', 'plus', 'Shundan keyin sahifa qo‘shish'],
    ['del', 'trash', 'Sahifani savatga tashlash'],
  ];
  pop(anchor, `<div class="menu">${items.map(([k, i, t]) => `<button data-k="${k}" class="${k === 'del' ? 'danger' : ''}">${ic(i)}${t}</button>`).join('')}</div>`, pp => pp.addEventListener('click', async e => {
    const b = e.target.closest('[data-k]'); if (!b) return; closePop(); const k = b.dataset.k;
    const b0 = book(); const idx = b0.pages.indexOf(p.id);
    if (k === 'hist') return panel('history', p.id);
    if (k === 'replay') { const el = $(`.page[data-id="${CSS.escape(p.id)}"]`); return el && replay(el); }
    if (k === 'after') return addPage(idx + 1);
    if (k === 'del') {
      if (!(await Dlg.confirm('Sahifani o‘chirish', 'Sahifa savatga tushadi va 30 kun ichida qayta tiklash mumkin.', 'Savatga tashlash', 'red'))) return;
      p.deleted = Date.now(); b0.pages.splice(idx, 1); b0.updated = Date.now(); U.i = clamp(U.i, 0, maxI()); dirty(); renderSpread(); toast('Sahifa savatga tashlandi', { btn: 'Qaytarish', on: () => { p.deleted = 0; b0.pages.splice(idx, 0, p.id); dirty(); renderSpread(); } });
      return;
    }
    if (k === 'seal') {
      const tm = new Date(); tm.setDate(tm.getDate() + 1);
      const v = await Dlg.ask('Kelajakdagi o‘zimga xat', 'Qaysi kuni ochilsin? Shu kungacha xatni o‘qib ham, o‘zgartirib ham bo‘lmaydi.', { type: 'date', min: dayKey(tm), value: dayKey(new Date(Date.now() + 365 * 864e5)) });
      if (!v) return; const at = parseDay(v).getTime(); if (!(at > Date.now())) return toast('Kelajakdagi sanani tanlang');
      p.seal = { openAt: at, at: Date.now(), opened: 0 }; p.updated = Date.now(); dirty(); rerenderPage(p.id); Snd.thump(); toast('Xat muhrlandi ✉'); return;
    }
    if (k === 'secret') return p.secret ? unsecret(p) : makeSecret(p);
    if (k === 'relock') { p._sdirty = true; await persist(); p.text = ''; p.marks = []; p.history = []; p._key = null; p._locked = true; rerenderPage(p.id); toast('Sahifa qulflandi'); }
  }));
}
async function makeSecret(p) {
  if (!HAS_CRYPTO) return toast('Bu brauzer shifrlashni qo‘llamaydi');
  const pass = await Dlg.newPass('Maxfiy sahifa', 'Bu sahifa matni alohida parol bilan shifrlanadi. Parolni unutsangiz, matnni hech kim tiklay olmaydi.');
  if (!pass) return;
  const salt = Crypt.rand(16); p._key = await Crypt.key(pass, salt); p.secret = { salt: b64(salt) }; p._sdirty = true; p._locked = false;
  p.updated = Date.now(); await persist(); rerenderPage(p.id); toast('Sahifa endi maxfiy 🔒');
}
async function unlockSecret(p, pass) {
  try {
    const key = await Crypt.key(pass, unb64(p.secret.salt)); const o = JSON.parse(await Crypt.open(key, p.secret));
    p.text = o.text || ''; p.marks = o.marks || []; p.history = o.history || []; p._key = key; p._locked = false; rerenderPage(p.id); return true;
  } catch (e) { return false; }
}
async function unsecret(p) {
  if (p._locked) return toast('Avval sahifani parol bilan oching');
  if (!(await Dlg.confirm('Maxfiylikni olib tashlash', 'Sahifa matni yana oddiy (umumiy parol bilan himoyalangan) holatda saqlanadi.'))) return;
  p.secret = null; p._key = null; p._sdirty = false; p.updated = Date.now(); dirty(); rerenderPage(p.id);
}

/* =============== Ovozli yozish =============== */
const Voice = {
  rec: null, on: false,
  toggle(btn) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return toast('Bu brauzer ovozli yozishni qo‘llamaydi (Chrome yoki Edge’da ishlaydi)');
    if (IN_FRAME) toast('Claude ichidagi ko‘rinishda mikrofon yopiq bo‘lishi mumkin. Saytning o‘zida ishlaydi.');
    if (this.on) { this.rec && this.rec.stop(); return; }
    const el = livePage(); const ta = el && $('.inp', el); if (!ta) return toast('Avval yoziladigan sahifani oching');
    const r = new SR(); this.rec = r; r.lang = S.settings.voiceLang || 'uz-UZ'; r.interimResults = true; r.continuous = true;
    const bub = document.createElement('div'); bub.className = 'voicebub'; bub.textContent = 'Gapiring…'; document.body.append(bub);
    r.onresult = e => {
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        if (res.isFinal) {
          const txt = res[0].transcript.trim(); if (!txt) continue;
          const s = ta.selectionStart, en = ta.selectionEnd; const before = ta.value.slice(0, s);
          const ins = (before && !/\s$/.test(before) ? ' ' : '') + txt;
          ta.setRangeText(ins, s, en, 'end'); ta.dispatchEvent(new Event('input'));
        } else interim += res[0].transcript;
      }
      bub.textContent = interim || 'Gapiring…';
    };
    r.onerror = e => toast(e.error === 'not-allowed' ? 'Mikrofonga ruxsat berilmadi' : 'Ovozni tanib bo‘lmadi: ' + e.error);
    r.onend = () => { this.on = false; btn.classList.remove('rec'); bub.remove(); };
    try { r.start(); this.on = true; btn.classList.add('rec'); } catch (e) { bub.remove(); toast('Mikrofonni ishga tushirib bo‘lmadi'); }
  },
};

/* =============== Yon panel (drawer) =============== */
const PANELS = {};
function panel(name, arg) {
  const dr = $('#drawer');
  if (!name || (U.panel === name && arg === undefined && dr.classList.contains('on'))) { dr.classList.remove('on'); dr.setAttribute('aria-hidden', 'true'); U.panel = ''; $$('#topTools .ib').forEach(b => b.classList.remove('on')); return; }
  U.panel = name; const P = PANELS[name]; if (!P) return;
  $('#drTitle').textContent = P.title; $('#drBody').innerHTML = '';
  P.render($('#drBody'), arg);
  dr.classList.add('on'); dr.setAttribute('aria-hidden', 'false');
  $$('#topTools .ib').forEach(b => b.classList.toggle('on', b.dataset.act === name));
}
$('#drClose').innerHTML = ic('x'); $('#drClose').onclick = () => panel('');
function allPages(bookOnly) {
  const out = [];
  for (const b of S.books) { if (b.deleted) continue; if (bookOnly && b.id !== U.book) continue; b.pages.forEach((id, i) => { const p = pg(id); if (p) out.push({ p, b, vi: i + 1 }); }); }
  return out;
}
function jumpTo(bId, vi) {
  if (innerWidth < 900) panel('');
  if (U.view === 'desk' && U.book === bId && U.open) goto(vi);
  else { openBook(bId, vi); setTimeout(() => focusPageText(vi), 1700); }
}
function resultBtn(o, extra = '') {
  return `<button class="res" data-b="${esc(o.b.id)}" data-vi="${o.vi}"><small>${esc(o.b.title)} · ${o.vi}-sahifa · ${esc(fmtDate(o.p.created))} ${esc(o.p.mood)}</small>${extra || `<span class="sn">${esc(pageTitle(o.p))}</span>`}</button>`;
}
function wireResults(root) { root.addEventListener('click', e => { const b = e.target.closest('.res[data-b]'); if (b) jumpTo(b.dataset.b, +b.dataset.vi); }); }

PANELS.search = {
  title: 'Qidirish',
  render(root) {
    root.innerHTML = `<div class="field"><input class="in" id="q" type="search" placeholder="So‘z yoki ibora…" value="${esc(U.q)}" autocomplete="off"></div><label class="row" style="font-size:14px"><input type="checkbox" id="qAll" checked> Barcha daftarlardan</label><div class="list" id="qRes"></div>`;
    const run = () => {
      const q = $('#q').value.trim(); U.q = q; const all = $('#qAll').checked;
      if (U.view === 'desk') renderSpread();
      if (q.length < 2) { $('#qRes').innerHTML = '<p>Kamida 2 ta harf yozing.</p>'; return; }
      const ql = q.toLowerCase();
      const hits = allPages(!all).filter(o => !(o.p.seal && !sealOpen(o.p)) && (o.p.text.toLowerCase().includes(ql) || o.p.tags.some(t => t.includes(ql))));
      $('#qRes').innerHTML = hits.length ? `<p>${hits.length} ta sahifa topildi</p>` + hits.map(o => {
        const i = o.p.text.toLowerCase().indexOf(ql); const s = Math.max(0, i - 40);
        const snip = i < 0 ? esc(pageTitle(o.p)) : (s ? '…' : '') + esc(o.p.text.slice(s, i)) + '<mark>' + esc(o.p.text.slice(i, i + q.length)) + '</mark>' + esc(o.p.text.slice(i + q.length, i + q.length + 60)) + '…';
        return resultBtn(o, `<span class="sn">${snip}</span>`);
      }).join('') : '<p>Hech narsa topilmadi.</p>';
    };
    $('#q').addEventListener('input', run); $('#qAll').addEventListener('change', run); wireResults($('#qRes'));
    run();
  },
};
PANELS.cal = {
  title: 'Kalendar',
  render(root, ym) {
    const now = new Date(); let y = now.getFullYear(), m = now.getMonth();
    if (ym) [y, m] = ym;
    const byDay = {}; for (const o of allPages(false)) { const k = dayKey(new Date(o.p.created)); (byDay[k] = byDay[k] || []).push(o); }
    const first = new Date(y, m, 1), startWd = (first.getDay() + 6) % 7, nd = new Date(y, m + 1, 0).getDate();
    let cells = ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'].map(d => `<span class="wd">${d}</span>`).join('') + '<span></span>'.repeat(startWd);
    for (let d = 1; d <= nd; d++) { const k = `${y}-${pad(m + 1)}-${pad(d)}`; const L = byDay[k]; cells += `<button data-k="${k}" class="${L ? 'has' : ''} ${k === dayKey() ? 'today' : ''}" ${L ? '' : 'disabled'}>${d}${L ? `<em>${esc(L.find(o => o.p.mood)?.p.mood || '•')}</em>` : ''}</button>`; }
    const days = Object.keys(S.days).filter(k => k.startsWith(`${y}-${pad(m + 1)}`) && S.days[k] > 0).length;
    root.innerHTML = `<div class="row" style="justify-content:space-between"><button class="btn ghost" id="cPrev">${ic('left')}</button><b style="font:700 28px Caveat">${MONTHS_C[m]} ${y}</b><button class="btn ghost" id="cNext">${ic('right')}</button></div><p>Bu oy ${days} kun yozdingiz.</p><div class="cal">${cells}</div><div class="list" id="cList"></div>`;
    $('#cPrev').onclick = () => PANELS.cal.render(root, m ? [y, m - 1] : [y - 1, 11]);
    $('#cNext').onclick = () => PANELS.cal.render(root, m < 11 ? [y, m + 1] : [y + 1, 0]);
    $('.cal', root).addEventListener('click', e => { const b = e.target.closest('button[data-k]'); if (!b) return; const L = byDay[b.dataset.k] || []; $('#cList').innerHTML = `<h3>${esc(fmtDate(parseDay(b.dataset.k)))}</h3>` + L.map(o => resultBtn(o)).join(''); });
    wireResults($('#cList'));
  },
};
function streaks() {
  const set = new Set(Object.keys(S.days).filter(k => S.days[k] > 0));
  let cur = 0; const d = new Date(); if (!set.has(dayKey(d))) d.setDate(d.getDate() - 1);
  while (set.has(dayKey(d))) { cur++; d.setDate(d.getDate() - 1); }
  let best = 0, run = 0, prev = null;
  for (const k of [...set].sort()) { const t = parseDay(k).getTime(); run = prev && Math.round((t - prev) / 864e5) === 1 ? run + 1 : 1; best = Math.max(best, run); prev = t; }
  return { cur, best, total: set.size };
}
PANELS.stats = {
  title: 'Statistika',
  render(root) {
    const all = allPages(false); const w = all.reduce((a, o) => a + words(o.p.text), 0); const st = streaks();
    const now = new Date(); const mk = `${now.getFullYear()}-${pad(now.getMonth() + 1)}`;
    const moods = {}; all.filter(o => dayKey(new Date(o.p.created)).startsWith(mk) && o.p.mood).forEach(o => moods[o.p.mood] = (moods[o.p.mood] || 0) + 1);
    const mx = Math.max(1, ...Object.values(moods));
    const heat = []; const d0 = new Date(); d0.setDate(d0.getDate() - 7 * 17 + 1 - ((d0.getDay() + 6) % 7) + 6);
    const start = new Date(); start.setDate(start.getDate() - (7 * 17 - 1) - ((start.getDay() + 6) % 7));
    for (let i = 0; i < 7 * 18; i++) { const d = new Date(start); d.setDate(start.getDate() + i); if (d > now) break; const v = S.days[dayKey(d)] || 0; const l = v === 0 ? '' : v < 100 ? 'l1' : v < 400 ? 'l2' : v < 1000 ? 'l3' : 'l4'; heat.push(`<i class="${l}" title="${esc(fmtDate(d))}: ${v} belgi"></i>`); }
    root.innerHTML = `<div class="kpis">
      <div class="kpi"><b>${st.cur}</b><span>kun ketma-ket yozyapsiz</span></div>
      <div class="kpi"><b>${st.best}</b><span>eng uzun ketma-ketlik</span></div>
      <div class="kpi"><b>${w.toLocaleString('uz')}</b><span>jami so‘z</span></div>
      <div class="kpi"><b>${all.length}</b><span>sahifa, ${S.books.filter(b => !b.deleted).length} ta daftar</span></div>
    </div>
    <h3>So‘nggi 4 oyda yozgan kunlaringiz</h3><div class="heat">${heat.join('')}</div>
    <h3>${MONTHS_C[now.getMonth()]} oyidagi kayfiyat</h3>
    ${Object.keys(moods).length ? `<div class="bars">${Object.entries(moods).sort((a, b) => b[1] - a[1]).map(([m, c]) => `<div class="br"><span style="font-size:20px">${m}</span><i style="width:${(c / mx * 100).toFixed(0)}%"></i><span>${c}</span></div>`).join('')}</div>` : '<p>Bu oy hali kayfiyat belgilanmagan. Sahifa tepasidagi ☺ belgisini bosing.</p>'}
    <h3>Jami ${st.total} kun yozgansiz</h3><p>Har kuni ozgina bo‘lsa ham yozsangiz, ketma-ketlik o‘sib boradi.</p>`;
  },
};
PANELS.tags = {
  title: 'Teglar',
  render(root, sel) {
    const cnt = {}; allPages(false).forEach(o => o.p.tags.forEach(t => cnt[t] = (cnt[t] || 0) + 1));
    const tags = Object.entries(cnt).sort((a, b) => b[1] - a[1]);
    root.innerHTML = tags.length ? `<div class="row">${tags.map(([t, c]) => `<button class="tag ${t === sel ? 'on' : ''}" data-t="${esc(t)}" style="font-size:15px;padding:6px 12px;${t === sel ? 'background:var(--accent);color:#fff' : ''}">#${esc(t)} · ${c}</button>`).join('')}</div><div class="list" id="tList"></div>` : '<p>Hali teglar yo‘q. Sahifa pastidagi «+ teg» tugmasini bosing.</p>';
    if (!tags.length) return;
    $('.row', root).addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) PANELS.tags.render(root, b.dataset.t); });
    if (sel) { $('#tList').innerHTML = allPages(false).filter(o => o.p.tags.includes(sel)).map(o => resultBtn(o)).join(''); wireResults($('#tList')); }
  },
};
PANELS.history = {
  title: 'Versiyalar tarixi',
  render(root, id) {
    const p = pg(id); if (!p) return;
    const H = [...p.history].reverse();
    root.innerHTML = `<p>Har bir tahrir boshlanishidan oldingi holat saqlanadi (oxirgi 40 ta). Kerakli versiyani tiklashingiz mumkin, hozirgi matn ham tarixga tushadi.</p>` + (H.length ? `<div class="list">${H.map((h, i) => `<div class="layer"><div style="flex:1"><b>${esc(fmtWhen(h.t))}</b><p style="font:19px/1.25 Caveat">${esc(h.text.slice(0, 140))}${h.text.length > 140 ? '…' : ''}</p><div class="row"><button class="btn ghost" data-v="${i}">${ic('eye')}Ko‘rish</button><button class="btn" data-r="${i}">${ic('clock')}Tiklash</button></div></div></div>`).join('')}</div>` : '<p><b>Hozircha eski versiyalar yo‘q.</b></p>');
    root.onclick = async e => {
      const v = e.target.closest('[data-v]'), r = e.target.closest('[data-r]');
      if (v) Dlg.open({ title: fmtWhen(H[+v.dataset.v].t), html: `<pre>${esc(H[+v.dataset.v].text)}</pre>` });
      if (r) {
        const h = H[+r.dataset.r];
        if (!(await Dlg.confirm('Versiyani tiklash', `${fmtWhen(h.t)} dagi matn qaytariladi. Hozirgi matn tarixda qoladi.`, 'Tiklash'))) return;
        p.history.push({ t: Date.now(), text: p.text }); p.text = h.text; p.marks = []; p.updated = Date.now(); if (p.secret) p._sdirty = true; dirty(); rerenderPage(p.id); PANELS.history.render(root, id); toast('Versiya tiklandi');
      }
    };
  },
};
PANELS.trash = {
  title: 'Savat',
  render(root) {
    const pages = Object.values(S.pages).filter(p => p.deleted).sort((a, b) => b.deleted - a.deleted);
    const books = S.books.filter(b => b.deleted);
    root.innerHTML = `<p>O‘chirilgan sahifa va daftarlar 30 kun saqlanadi, keyin butunlay o‘chadi.</p>`
      + (books.length ? '<h3>Daftarlar</h3>' + books.map(b => `<div class="layer"><div style="flex:1"><b>${esc(b.title)}</b><p>${30 - daysAgo(b.deleted)} kundan keyin o‘chadi</p><button class="btn" data-rb="${esc(b.id)}">Tiklash</button></div></div>`).join('') : '')
      + (pages.length ? '<h3>Sahifalar</h3>' + pages.map(p => `<div class="layer"><div style="flex:1"><b>${esc(pageTitle(p))}</b><p>${esc(S.books.find(b => b.id === p.bookId)?.title || '')} · ${30 - daysAgo(p.deleted)} kundan keyin o‘chadi</p><div class="row"><button class="btn" data-rp="${esc(p.id)}">Tiklash</button><button class="btn ghost" data-xp="${esc(p.id)}">Butunlay o‘chirish</button></div></div></div>`).join('') : '')
      + (!pages.length && !books.length ? '<p><b>Savat bo‘sh.</b></p>' : '');
    root.onclick = async e => {
      const rb = e.target.closest('[data-rb]'), rp = e.target.closest('[data-rp]'), xp = e.target.closest('[data-xp]');
      if (rb) { const b = S.books.find(x => x.id === rb.dataset.rb); b.deleted = 0; dirty(); if (U.view === 'shelf') renderShelf(); toast('Daftar tiklandi'); }
      if (rp) { const p = pg(rp.dataset.rp); const b = S.books.find(x => x.id === p.bookId); p.deleted = 0; if (b && !b.pages.includes(p.id)) b.pages.push(p.id); if (b) b.updated = Date.now(); p.updated = Date.now(); dirty(); if (U.view === 'desk') renderSpread(); toast('Sahifa daftar oxiriga qaytarildi'); }
      if (xp) { if (!(await Dlg.confirm('Butunlay o‘chirish', 'Bu sahifani qaytarib bo‘lmaydi.', 'O‘chirish', 'red'))) return; delete S.pages[xp.dataset.xp]; dirty(); }
      if (rb || rp || xp) PANELS.trash.render(root);
    };
  },
};
PANELS.settings = {
  title: 'Sozlamalar',
  render(root) {
    const s = S.settings; const b = U.view === 'desk' ? book() : null;
    root.innerHTML = `
    <h3>Umumiy</h3>
    <label class="row"><input type="checkbox" id="sSound" ${s.sound ? 'checked' : ''}> Yozish va varaqlash ovozlari</label>
    <div class="field"><label>Ko‘rinish</label><div class="opts" id="sTheme">${[['auto', 'Avto (soatga qarab)'], ['day', 'Kun'], ['night', 'Tun, chiroq yonida']].map(([k, n]) => `<button data-v="${k}" class="${s.theme === k ? 'on' : ''}">${n}</button>`).join('')}</div></div>
    <div class="field"><label>Ovozli yozish tili</label><select class="in" id="sLang">${[['uz-UZ', 'O‘zbekcha'], ['ru-RU', 'Ruscha'], ['en-US', 'Inglizcha'], ['tr-TR', 'Turkcha']].map(([k, n]) => `<option value="${k}" ${s.voiceLang === k ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
    <h3>Parol va qulf</h3>
    ${HAS_CRYPTO ? (META.lock ? `<p>Daftarlar parol bilan shifrlangan.</p><div class="row"><button class="btn ghost" id="sChg">${ic('key')}Parolni o‘zgartirish</button><button class="btn ghost" id="sRm">Parolni olib tashlash</button></div>
      <div class="field"><label>Avtomatik qulflash</label><select class="in" id="sAuto">${[[1, '1 daqiqa'], [3, '3 daqiqa'], [5, '5 daqiqa'], [10, '10 daqiqa'], [30, '30 daqiqa'], [0, 'Hech qachon']].map(([k, n]) => `<option value="${k}" ${+s.autoLock === k ? 'selected' : ''}>${n} harakatsizlikdan keyin</option>`).join('')}</select></div>`
      : `<p>Parol qo‘ysangiz, barcha yozuvlar AES-256 bilan shifrlanadi va daftar parolsiz ochilmaydi.</p><button class="btn" id="sSet">${ic('lock')}Parol qo‘yish</button>`) : '<p>Bu brauzerda shifrlash mavjud emas (https kerak).</p>'}
    <h3>Eslatma</h3>
    <label class="row"><input type="checkbox" id="sRem" ${s.remind.on ? 'checked' : ''}> Har kuni yozishni eslatish, soat <input class="in" type="time" id="sRemT" value="${esc(s.remind.time)}" style="width:130px"></label>
    <p>Eslatma ilova (yoki sayt) ochiq turganda chiqadi. Telefonda ilova sifatida o‘rnatsangiz qulayroq bo‘ladi.</p>
    ${b ? `<h3>«${esc(b.title)}» daftari</h3><div id="sBook">${bookForm(b)}</div><button class="btn red" id="sDelBook">${ic('trash')}Daftarni savatga tashlash</button>` : ''}
    <h3>Klaviatura</h3>
    <p>← → : varaqlash (yozayotganda Alt + ← →)<br>Ctrl+F : qidirish · Ctrl+S : darhol saqlash<br>Ctrl+Enter : yangi sahifa · Esc : panelni yopish<br>Ctrl+Z : bekor qilish</p>`;
    $('#sSound').onchange = e => { s.sound = e.target.checked; Snd.init(); dirty(); };
    $('#sTheme').onclick = e => { const x = e.target.closest('[data-v]'); if (!x) return; s.theme = x.dataset.v; $$('#sTheme button').forEach(y => y.classList.toggle('on', y === x)); applyTheme(); dirty(); };
    $('#sLang').onchange = e => { s.voiceLang = e.target.value; dirty(); };
    $('#sRem').onchange = async e => { s.remind.on = e.target.checked; if (s.remind.on && 'Notification' in window && Notification.permission === 'default') { try { await Notification.requestPermission(); } catch (er) {} } dirty(); };
    $('#sRemT').onchange = e => { s.remind.time = e.target.value || '21:00'; dirty(); };
    const sa = $('#sAuto'); if (sa) sa.onchange = e => { s.autoLock = +e.target.value; dirty(); };
    const set = $('#sSet'); if (set) set.onclick = setLock;
    const chg = $('#sChg'); if (chg) chg.onclick = setLock;
    const rm = $('#sRm'); if (rm) rm.onclick = removeLock;
    if (b) {
      const t = $('#sBook input[name=title]');
      t.oninput = () => { b.title = t.value.trim() || 'Daftar'; b.updated = Date.now(); renderCover(); renderTop(); dirty(); };
      wireOpts($('#sBook'), b, () => { b.updated = Date.now(); renderCover(); renderSpread(); dirty(); });
      $('#sDelBook').onclick = async () => { if (!(await Dlg.confirm('Daftarni o‘chirish', 'Daftar savatga tushadi, 30 kun ichida tiklash mumkin.', 'Savatga tashlash', 'red'))) return; b.deleted = Date.now(); dirty(); panel(''); closeBook(); };
    }
  },
};

/* =============== Zaxira (eng muhim qism) =============== */
async function exportObj() {
  const rec = await wrap();
  return { app: 'daftarcha', v: 1, exportedAt: Date.now(), lock: rec.enc ? META.lock : null, rec };
}
async function exportText() { return JSON.stringify(await exportObj()); }
async function downloadBackup() {
  const txt = await exportText();
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'application/json' }));
  a.download = `daftarcha-zaxira-${dayKey()}.json`; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  S.settings.lastExport = Date.now(); dirty();
  toast(IN_FRAME ? 'Agar fayl yuklanmagan bo‘lsa, «Nusxa olish» tugmasini ishlating' : 'Zaxira fayli yuklab olindi ✓');
}
async function importBackup(file) {
  let o; try { o = JSON.parse(await file.text()); } catch (e) { return toast('Bu fayl daftarcha zaxirasi emas'); }
  return importObj(o);
}
async function importObj(o) {
  if (!o || o.app !== 'daftarcha' || !o.rec) return toast('Bu fayl daftarcha zaxirasi emas');
  let st;
  try {
    if (o.rec.enc) {
      const pass = await Dlg.open({ title: 'Zaxira paroli', html: '<p>Bu zaxira parol bilan shifrlangan. Zaxira olingan paytdagi parolni kiriting.</p><div class="field"><input class="in" name="p" type="password"></div>', buttons: [{ t: 'Bekor qilish', cls: 'ghost', v: null }, { t: 'Ochish', submit: true, get: f => f.p.value }] });
      if (!pass) return;
      const k = await Crypt.key(pass, unb64(o.lock.salt)); st = JSON.parse(await Crypt.open(k, o.rec));
    } else st = JSON.parse(o.rec.data);
  } catch (e) { return toast('Parol noto‘g‘ri yoki fayl buzilgan'); }
  const mode = await Dlg.open({ title: 'Zaxirani tiklash', html: `<p>Zaxira: ${esc(fmtWhen(o.exportedAt))}, ${Object.keys(st.pages || {}).length} sahifa.</p><p><b>Birlashtirish</b> — hozirgi yozuvlar qoladi, zaxiradagi yangi/yetishmayotganlari qo‘shiladi (tavsiya).<br><b>Almashtirish</b> — hozirgi holat zaxiradagi bilan to‘liq almashadi.</p>`, buttons: [{ t: 'Bekor qilish', cls: 'ghost', v: null }, { t: 'Almashtirish', cls: 'ghost', v: 'replace' }, { t: 'Birlashtirish', v: 'merge', submit: true, get: () => 'merge' }] });
  if (!mode) return;
  await keepSafetyCopy();
  if (mode === 'replace') { const set = S.settings; S = st; S.settings = { ...set, ...(st.settings || {}), cloud: set.cloud }; }
  else merge(st);
  normalize(); await persist(); reRenderAll(); toast('Zaxira tiklandi ✓');
}
async function keepSafetyCopy() { try { const w = await wrap(); await DB.put('snap', 'oldin-' + dayKey() + '-' + fmtTime(Date.now()).replace(':', ''), w); } catch (e) {} }
function merge(B) {
  for (const bk of B.books || []) { const ak = S.books.find(x => x.id === bk.id); if (!ak) S.books.push(bk); else if ((bk.updated || 0) > (ak.updated || 0)) Object.assign(ak, bk); }
  for (const [id, p] of Object.entries(B.pages || {})) { const ap = S.pages[id]; if (!ap || (p.updated || 0) > (ap.updated || 0)) S.pages[id] = p; }
  for (const [k, v] of Object.entries(B.days || {})) S.days[k] = Math.max(S.days[k] || 0, v);
}
function reRenderAll() {
  if (U.view === 'desk' && book()) { U.i = clamp(U.i, 0, maxI()); renderCover(); renderSpread(); renderDock(); } else showShelf();
  renderTop(); if (U.panel === 'history') panel(''); else if (U.panel) panel(U.panel, 0);
}
$('#fileImport').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (f) importBackup(f); });

const Dir = {
  supported: 'showDirectoryPicker' in window && !IN_FRAME,
  async pick() {
    try { const h = await window.showDirectoryPicker({ id: 'daftarcha', mode: 'readwrite' }); await DB.put('kv', 'dir', h); U.dirName = h.name; await Dir.write(h); toast(`«${h.name}» papkasiga har kuni zaxira yoziladi ✓`); }
    catch (e) { if (e.name !== 'AbortError') toast('Papkani tanlab bo‘lmadi'); }
  },
  async write(h) {
    const fh = await h.getFileHandle(`daftarcha-${dayKey()}.json`, { create: true });
    const w = await fh.createWritable(); await w.write(await exportText()); await w.close();
    S.settings.lastDirBackup = Date.now(); dirty();
  },
  async auto(gesture) {
    if (!Dir.supported || !DB.db) return;
    const h = await DB.get('kv', 'dir'); if (!h) return; U.dirName = h.name;
    if (Date.now() - (S.settings.lastDirBackup || 0) < 20 * 3600e3) return;
    try {
      let perm = await h.queryPermission({ mode: 'readwrite' });
      if (perm !== 'granted' && gesture) perm = await h.requestPermission({ mode: 'readwrite' });
      if (perm !== 'granted') { U.dirNeedsGesture = true; return; }
      U.dirNeedsGesture = false; await Dir.write(h); toast('Kunlik zaxira papkaga yozildi ✓');
    } catch (e) { console.warn(e); }
  },
};

const Cloud = {
  t: 0, key: null,
  get cfg() { return S && S.settings.cloud; },
  async loadKey() { if (DB.db) Cloud.key = await DB.get('kv', 'cloudKey') || null; },
  schedule() { if (!this.cfg || !this.key) return; clearTimeout(this.t); this.t = setTimeout(() => this.push().catch(e => console.warn(e)), 15000); },
  async rpc(fn, body) {
    const c = this.cfg; const r = await fetch(c.url.replace(/\/$/, '') + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: c.anon, Authorization: 'Bearer ' + c.anon, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + (await r.text()).slice(0, 120));
    const t = await r.text(); return t ? JSON.parse(t) : null;
  },
  async push() {
    if (!this.cfg || !this.key) return;
    await sealSecrets();
    const sealed = await Crypt.seal(this.key, JSON.stringify(S, replacer));
    await this.rpc('daftar_put', { p_id: this.cfg.id, p_data: JSON.stringify(sealed) });
    S.settings.cloud.last = Date.now(); LS.set('cloudLast', String(Date.now()));
  },
  async pull(silent) {
    if (!this.cfg || !this.key) return;
    const rows = await this.rpc('daftar_get', { p_id: this.cfg.id });
    const row = Array.isArray(rows) ? rows[0] : rows; if (!row || !row.data) { if (!silent) toast('Bulutda hali nusxa yo‘q'); return; }
    const st = JSON.parse(await Crypt.open(this.key, JSON.parse(row.data)));
    merge(st); normalize(); await persist(); reRenderAll(); if (!silent) toast('Bulutdagi nusxa bilan birlashtirildi ✓');
  },
  async setup() {
    const c = this.cfg || {};
    const r = await Dlg.open({
      title: 'Bulutga ulash (Supabase)', html: `<p>Bepul Supabase loyihasida yozuvlaringiz <b>shifrlangan holda</b> saqlanadi: Supabase ham, boshqa hech kim ham ularni o‘qiy olmaydi. Sozlash yo‘riqnomasi README.md faylida.</p>
      <div class="field"><label>Project URL</label><input class="in" name="url" value="${esc(c.url || '')}" placeholder="https://xxxx.supabase.co"></div>
      <div class="field"><label>anon public key</label><input class="in" name="anon" value="${esc(c.anon || '')}" placeholder="eyJhbGci…"></div>
      <div class="field"><label>Sinxron paroli (har bir qurilmada bir xil, kamida 10 belgi)</label><input class="in" name="pass" type="password" autocomplete="new-password"></div><p class="er" style="color:#b3202a"></p>`,
      buttons: [{ t: 'Bekor qilish', cls: 'ghost', v: null }, { t: 'Ulash', submit: true, get: f => { const o = { url: f.url.value.trim(), anon: f.anon.value.trim(), pass: f.pass.value }; if (!/^https:\/\//.test(o.url) || o.anon.length < 20 || o.pass.length < 10) { $('.er', f).textContent = 'Hamma maydonlarni to‘ldiring (parol kamida 10 belgi).'; return undefined; } return o; } }],
    });
    if (!r) return;
    try {
      const id = await Crypt.sha('daftarcha-id:' + r.pass);
      const key = await Crypt.key(r.pass, te.encode('daftarcha-sync:' + id.slice(0, 16)));
      S.settings.cloud = { url: r.url, anon: r.anon, id, last: 0 }; this.key = key; await DB.put('kv', 'cloudKey', key);
      await this.pull(true); await this.push(); dirty(); toast('Bulut ulandi ✓ Yozuvlar avtomatik sinxronlanadi'); if (U.panel === 'backup') panel('backup', 0);
    } catch (e) { toast('Ulanib bo‘lmadi: ' + e.message); }
  },
};

PANELS.backup = {
  title: 'Zaxira va saqlash',
  async render(root) {
    const s = S.settings; let persisted = null, est = null;
    try { persisted = navigator.storage && navigator.storage.persisted ? await navigator.storage.persisted() : null; est = navigator.storage && navigator.storage.estimate ? await navigator.storage.estimate() : null; } catch (e) {}
    const snaps = (await DB.keys('snap')).sort().reverse();
    const lay = (ok, title, text, btns = '') => `<div class="layer"><span class="dot ${ok}"></span><div style="flex:1"><b>${title}</b><p>${text}</p>${btns ? `<div class="row">${btns}</div>` : ''}</div></div>`;
    const expAge = s.lastExport ? daysAgo(s.lastExport) : null;
    root.innerHTML = `<p>Yozuvlaringiz bir vaqtning o‘zida bir nechta joyda saqlanadi. Yashil chiroqlar qancha ko‘p bo‘lsa, shuncha xavfsiz.</p>`
      + lay(DB.db ? 'ok' : 'bad', 'Brauzer bazasi (IndexedDB)', DB.db ? `Har bir harfdan keyin avtomatik saqlanadi. Oxirgisi: ${esc(fmtWhen(U.lastSave))}` : 'Ishlamayapti (yashirin rejim bo‘lishi mumkin).')
      + lay(LS.get('state') ? 'ok' : 'warn', 'Ikkinchi nusxa (localStorage)', LS.get('state') ? 'Bazaga qo‘shimcha ravishda yana bir nusxa.' : 'Hajm yetmadi (rasmlar ko‘p bo‘lsa shunday bo‘ladi). Fayl yoki bulutdan foydalaning.')
      + lay(persisted ? 'ok' : 'warn', 'Doimiy saqlash ruxsati', persisted ? 'Berilgan: brauzer joy tejash uchun ma’lumotni o‘zi o‘chirmaydi.' : 'Berilmagan: joy tugasa, brauzer ma’lumotni o‘chirishi mumkin.' + (est ? ` Band: ${(est.usage / 1048576).toFixed(1)} MB.` : ''), persisted ? '' : `<button class="btn ghost" id="bPersist">Ruxsat so‘rash</button>`)
      + lay(snaps.length ? 'ok' : 'warn', 'Kunlik avtomatik nusxalar', `${snaps.length} ta nusxa (oxirgi 21 kun). Biror narsa buzilsa, o‘sha kundagi holatga qaytish mumkin.`, snaps.length ? `<button class="btn ghost" id="bSnaps">${ic('clock')}Nusxalarni ko‘rish</button>` : '')
      + lay(expAge !== null && expAge < 8 ? 'ok' : 'warn', 'Faylga zaxira', s.lastExport ? `Oxirgi marta ${expAge} kun oldin. Faylni Telegram “Saqlangan xabarlar”, Google Drive yoki fleshkaga tashlab qo‘ying.` : 'Hali olinmagan. Haftada bir marta olib qo‘ying.', `<button class="btn" id="bExp">${ic('download')}Yuklab olish</button><button class="btn ghost" id="bCopy">${ic('copy')}Nusxa olish</button><button class="btn ghost" id="bImp">${ic('upload')}Fayldan tiklash</button>`)
      + lay(U.dirName ? 'ok' : 'warn', 'Avto-zaxira papkasi', Dir.supported ? (U.dirName ? `«${esc(U.dirName)}» papkasiga har kuni yoziladi. Oxirgi: ${esc(fmtWhen(s.lastDirBackup))}${U.dirNeedsGesture ? ' (ruxsatni yangilash uchun sahifani bir marta bosing)' : ''}` : 'Kompyuterdagi papkani tanlang (masalan, Google Drive yoki OneDrive papkasi) — har kuni o‘zi fayl yozadi.') : 'Bu funksiya kompyuterdagi Chrome yoki Edge’da ishlaydi.', Dir.supported ? `<button class="btn ghost" id="bDir">${ic('folder')}${U.dirName ? 'Boshqa papka' : 'Papka tanlash'}</button>` : '')
      + lay(s.cloud ? 'ok' : 'warn', 'Bulut (Supabase, shifrlangan)', s.cloud ? `Ulangan. Oxirgi sinxron: ${esc(fmtWhen(s.cloud.last))}. Telefon va kompyuterda bir xil parol bilan ulang.` + (Cloud.key ? '' : ' Bu qurilmada parol kiritilmagan.') : 'Ulanmagan. Telefon yoki kompyuter yo‘qolsa ham yozuvlar qoladi.', `<button class="btn ghost" id="bCloud">${ic('cloud')}${s.cloud ? 'Qayta sozlash' : 'Ulash'}</button>${s.cloud && Cloud.key ? `<button class="btn ghost" id="bSync">Hozir sinxronlash</button><button class="btn ghost" id="bCloudOff">Uzish</button>` : ''}`)
      + lay('ok', 'Qog‘oz nusxa (PDF)', 'Daftarni chop eting yoki «PDF sifatida saqlash»ni tanlang. Qog‘oz eng ishonchli zaxira.', `<button class="btn ghost" id="bPrint">${ic('print')}Chop etish / PDF</button>`)
      + (IN_FRAME ? '<p><b>Eslatma:</b> Claude ichidagi ko‘rinishda yuklab olish, chop etish va bulut yopiq bo‘lishi mumkin. Netlify’dagi saytda hammasi ishlaydi.</p>' : '')
      + `<div id="snapList"></div>`;
    const on = (id, fn) => { const el = $('#' + id); if (el) el.onclick = fn; };
    on('bPersist', async () => { try { const ok = await navigator.storage.persist(); toast(ok ? 'Ruxsat berildi ✓' : 'Brauzer rad etdi. Saytni ilova sifatida o‘rnating yoki xatcho‘p qiling va qayta urinib ko‘ring.'); } catch (e) { toast('Brauzer bu funksiyani qo‘llamaydi'); } PANELS.backup.render(root); });
    on('bExp', downloadBackup);
    on('bCopy', async () => { try { await navigator.clipboard.writeText(await exportText()); S.settings.lastExport = Date.now(); dirty(); toast('Zaxira matni nusxalandi. Uni xavfsiz joyga (masalan, o‘zingizga xabar qilib) saqlang.'); } catch (e) { toast('Nusxalab bo‘lmadi'); } });
    on('bImp', () => $('#fileImport').click());
    on('bDir', Dir.pick);
    on('bCloud', () => Cloud.setup());
    on('bSync', async () => { try { await Cloud.pull(true); await Cloud.push(); toast('Sinxronlandi ✓'); PANELS.backup.render(root); } catch (e) { toast('Sinxronlab bo‘lmadi: ' + e.message); } });
    on('bCloudOff', async () => { if (!(await Dlg.confirm('Bulutni uzish', 'Bulutdagi nusxa o‘chmaydi, faqat bu qurilma sinxronlashni to‘xtatadi.'))) return; S.settings.cloud = null; Cloud.key = null; await DB.del('kv', 'cloudKey'); dirty(); PANELS.backup.render(root); });
    on('bPrint', printBook);
    on('bSnaps', () => {
      $('#snapList').innerHTML = '<h3>Avtomatik nusxalar</h3>' + snaps.map(k => `<div class="layer"><div style="flex:1"><b>${esc(k.startsWith('oldin-') ? 'Tiklashdan oldingi holat ' + k.slice(6) : fmtDate(parseDay(k)) + ' boshidagi holat')}</b><div class="row"><button class="btn ghost" data-snap="${esc(k)}">Shu holatga qaytarish</button></div></div></div>`).join('');
      $('#snapList').onclick = async e => {
        const b = e.target.closest('[data-snap]'); if (!b) return;
        const w = await DB.get('snap', b.dataset.snap); let st;
        try { st = await unwrap(w); } catch (er) { return toast('Bu nusxa boshqa parol bilan shifrlangan'); }
        const mode = await Dlg.open({ title: 'Nusxani tiklash', html: '<p><b>Birlashtirish</b> — o‘chib ketgan narsalar qaytadi, hozirgilar qoladi.<br><b>Almashtirish</b> — hammasi o‘sha kundagi holatga qaytadi.</p>', buttons: [{ t: 'Bekor qilish', cls: 'ghost', v: null }, { t: 'Almashtirish', cls: 'ghost', v: 'replace' }, { t: 'Birlashtirish', submit: true, get: () => 'merge' }] });
        if (!mode) return; await keepSafetyCopy();
        if (mode === 'replace') { const set = S.settings; S = st; S.settings = set; } else merge(st);
        normalize(); await persist(); reRenderAll(); toast('Tiklandi ✓');
      };
      $('#snapList').scrollIntoView({ behavior: 'smooth' });
    });
  },
};
function printBook() {
  const b = book() || S.books.find(x => !x.deleted);
  const ff = (FONTS.find(f => f[0] === b.font) || FONTS[0])[2];
  $('#print').innerHTML = b.pages.map((id, i) => { const p = pg(id); if ((p.secret && p._locked) || (p.seal && !sealOpen(p))) return ''; return `<section class="pp" style="font-family:'${ff}',cursive;color:${esc(b.ink)}"><h4><span>${esc(fmtDate(p.created))} ${esc(p.mood)}</span><span>${i + 1}</span></h4><div class="tx">${esc(p.text)}</div>${p.drawing ? `<img src="${p.drawing}" alt="">` : ''}</section>`; }).join('');
  try { window.print(); } catch (e) { toast('Chop etish bu oynada yopiq'); }
  if (IN_FRAME) toast('Agar chop etish oynasi chiqmasa, saytni Netlify’da oching');
}

/* =============== Parol qulfi =============== */
async function setLock() {
  const pass = await Dlg.newPass(META.lock ? 'Parolni o‘zgartirish' : 'Parol qo‘yish', 'Muhim: parolni unutsangiz, yozuvlarni hech kim, hatto dasturchi ham tiklay olmaydi. Uni xavfsiz joyga yozib qo‘ying.');
  if (!pass) return;
  const salt = Crypt.rand(16); const k = await Crypt.key(pass, salt);
  META.lock = { salt: b64(salt), check: await Crypt.seal(k, 'daftarcha-ok') }; KEY = k;
  await Store.saveMeta();
  // Eski shifrlanmagan nusxalarni almashtiramiz
  const keys = await DB.keys('snap'); for (const kk of keys) await DB.del('snap', kk); U.snapDay = '';
  await persist(); renderTop(); if (U.view === 'desk') renderCover(); if (U.panel === 'settings') panel('settings', 0);
  toast('Parol qo‘yildi. Yozuvlar shifrlandi 🔒');
}
async function removeLock() {
  const ok = await Dlg.open({ title: 'Parolni olib tashlash', html: '<div class="field"><label>Hozirgi parol</label><input class="in" name="p" type="password"></div><p class="er" style="color:#b3202a"></p>', buttons: [{ t: 'Bekor qilish', cls: 'ghost', v: null }, { t: 'Olib tashlash', cls: 'red', submit: true, get: f => f.p.value || undefined }] });
  if (!ok) return;
  try { const k = await Crypt.key(ok, unb64(META.lock.salt)); if ((await Crypt.open(k, META.lock.check)) !== 'daftarcha-ok') throw 0; } catch (e) { return toast('Parol noto‘g‘ri'); }
  META.lock = null; KEY = null; await Store.saveMeta(); await persist(); renderTop(); if (U.panel === 'settings') panel('settings', 0); toast('Parol olib tashlandi');
}
function lockScreen(onOk) {
  const d = document.createElement('div'); d.className = 'lock';
  d.innerHTML = `<div><svg class="pad" viewBox="0 0 100 100" aria-hidden="true"><path class="sh" d="M30 46V32a20 20 0 0 1 40 0v14" fill="none" stroke="#d9a35a" stroke-width="8" stroke-linecap="round"/><rect x="18" y="44" width="64" height="48" rx="10" fill="#d9a35a"/><circle cx="50" cy="64" r="6" fill="#3a2516"/><rect x="47" y="66" width="6" height="14" rx="3" fill="#3a2516"/></svg>
  <h2>Daftarcha qulflangan</h2><p>Davom etish uchun parolni kiriting</p>
  <form><input type="password" autocomplete="current-password" aria-label="Parol" autofocus><button class="btn">Ochish</button></form>
  <button class="forgot" type="button">Parolni unutdim</button></div>`;
  document.body.append(d);
  const inp = $('input', d); setTimeout(() => inp.focus(), 50);
  $('form', d).addEventListener('submit', async e => {
    e.preventDefault();
    try {
      const k = await Crypt.key(inp.value, unb64(META.lock.salt));
      if ((await Crypt.open(k, META.lock.check)) !== 'daftarcha-ok') throw 0;
      KEY = k; Snd.init(); d.classList.add('opening'); setTimeout(() => d.remove(), 1300); onOk();
    } catch (er) { $('form', d).classList.add('shake'); setTimeout(() => $('form', d).classList.remove('shake'), 500); inp.select(); }
  });
  $('.forgot', d).onclick = async () => {
    const v = await Dlg.open({ title: 'Parolni unutdingizmi?', html: '<p>Yozuvlar parol bilan shifrlangan, shuning uchun ularni parolsiz ochishning iloji yo‘q. Bu sizni himoya qiladi.</p><p>Agar faylga yoki bulutga olingan zaxirangiz bo‘lsa va uning parolini eslasangiz, hammasini tozalab, zaxiradan tiklashingiz mumkin.</p><p>Hammasini o‘chirib yangidan boshlash uchun <b>OCHIRISH</b> deb yozing:</p><input class="in" name="w" autocomplete="off">', buttons: [{ t: 'Orqaga', cls: 'ghost', v: null }, { t: 'Hammasini o‘chirish', cls: 'red', submit: true, get: f => f.w.value.trim().toUpperCase() === 'OCHIRISH' ? true : undefined }] });
    if (!v) return;
    await DB.del('kv', 'state'); await DB.del('kv', 'meta'); for (const k of await DB.keys('snap')) await DB.del('snap', k); LS.del('state'); LS.del('meta');
    location.reload();
  };
}
async function lockNow() {
  if (!META.lock) return;
  clearTimeout(saveT); await persist();
  closePop(); panel(''); $$('.dlg').forEach(x => x.remove());
  S = null; KEY = null; U.open = false;
  $('#L').innerHTML = ''; $('#R').innerHTML = ''; $('#books').innerHTML = '';
  lockScreen(afterUnlock);
}
async function afterUnlock() {
  const w = await Store.loadState();
  try { S = w ? await unwrap(w) : null; } catch (e) { S = null; toast('Ma’lumotni ochib bo‘lmadi'); }
  start();
}

/* =============== Xotiralar va eslatmalar =============== */
function memoriesToday() {
  const n = new Date(); const md = `${pad(n.getMonth() + 1)}-${pad(n.getDate())}`;
  return allPages(false).filter(o => { const d = new Date(o.p.created); return d.getFullYear() < n.getFullYear() && dayKey(d).slice(5) === md && o.p.text.trim() && !(o.p.secret && o.p._locked); });
}
function renderMemory() {
  const m = memoriesToday(); const box = $('#memoryBox');
  if (!m.length) { box.innerHTML = ''; return; }
  const o = m[0]; const y = new Date().getFullYear() - new Date(o.p.created).getFullYear();
  box.innerHTML = `<div class="memory">${y} yil oldin bugun siz shunday yozgan edingiz: «${esc(o.p.text.trim().slice(0, 120))}${o.p.text.length > 120 ? '…' : ''}»<br><button data-b="${esc(o.b.id)}" data-vi="${o.vi}">O‘sha sahifani ochish</button></div>`;
  $('button', box).onclick = e => jumpTo(e.target.dataset.b, +e.target.dataset.vi);
}
function tick() {
  if (!S) return;
  // avto-qulf
  if (META.lock && +S.settings.autoLock > 0 && Date.now() - U.lastAct > S.settings.autoLock * 60e3) { lockNow(); return; }
  // kunlik eslatma
  const r = S.settings.remind; const today = dayKey();
  if (r.on && S.settings.lastRemindDay !== today && !S.days[today]) {
    const [h, m] = (r.time || '21:00').split(':').map(Number); const n = new Date();
    if (n.getHours() * 60 + n.getMinutes() >= h * 60 + m) {
      S.settings.lastRemindDay = today; dirty();
      toast('Bugun hali daftaringizga yozmadingiz ✍️', { btn: 'Yozish', on: () => { if (U.view !== 'desk') openBook(S.settings.lastBook || S.books[0].id); } });
      try { if ('Notification' in window && Notification.permission === 'granted') new Notification('Daftarcha', { body: 'Bugun hali daftaringizga yozmadingiz ✍️', icon: 'icon-192.png' }); } catch (e) {}
    }
  }
  // haftalik zaxira eslatmasi
  if (!S.settings.cloud && !U.dirName && !U.backupNagged && Object.keys(S.pages).length > 3 && Date.now() - (S.settings.lastExport || S.created || 0) > 7 * 864e5) {
    U.backupNagged = true; toast('Bir haftadan beri zaxira olinmadi. Faylga saqlab qo‘yaylikmi?', { btn: 'Zaxira', on: () => panel('backup') });
  }
}

/* =============== Klaviatura, swipe, o‘lcham =============== */
document.addEventListener('keydown', e => {
  U.lastAct = Date.now();
  if ($('.dlg') || $('.lock')) return;
  const typing = /^(TEXTAREA|INPUT|SELECT)$/.test(e.target.tagName);
  const mod = e.ctrlKey || e.metaKey;
  if (mod && e.key.toLowerCase() === 'f') { e.preventDefault(); panel('search'); setTimeout(() => { const q = $('#q'); q && q.focus(); q && q.select(); }, 60); return; }
  if (mod && e.key.toLowerCase() === 's') { e.preventDefault(); clearTimeout(saveT); persist().then(() => toast('Saqlandi ✓')); return; }
  if (mod && e.key.toLowerCase() === 'p' && U.view === 'desk') { e.preventDefault(); printBook(); return; }
  if (mod && e.key === 'Enter' && U.view === 'desk' && U.open) { e.preventDefault(); addPage(); return; }
  if (e.key === 'Escape') { if (popEl) closePop(); else if (U.panel) panel(''); return; }
  if (U.view !== 'desk' || !U.open) return;
  if ((!typing || e.altKey) && (e.key === 'ArrowRight' || e.key === 'PageDown')) { e.preventDefault(); flip(1); }
  if ((!typing || e.altKey) && (e.key === 'ArrowLeft' || e.key === 'PageUp')) { e.preventDefault(); flip(-1); }
});
let tStart = null;
$('#stage').addEventListener('touchstart', e => { if (e.touches.length === 1 && U.tool !== 'draw' && U.tool !== 'erase' && U.tool !== 'sticker') tStart = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now() }; }, { passive: true });
$('#stage').addEventListener('touchend', e => {
  if (!tStart) return; const t = e.changedTouches[0]; const dx = t.clientX - tStart.x, dy = t.clientY - tStart.y; const dt = Date.now() - tStart.t; tStart = null;
  const sel = document.activeElement && document.activeElement.selectionStart !== document.activeElement.selectionEnd;
  if (!sel && dt < 600 && Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2) flip(dx < 0 ? 1 : -1);
}, { passive: true });
function checkMode() {
  const single = innerWidth < 760 || innerHeight > innerWidth * 1.15;
  if (single !== U.single) { U.single = single; document.body.classList.toggle('single', single); if (U.view === 'desk' && book()) { U.i = clamp(U.i, 0, maxI()); renderSpread(); } }
}
let rsT = 0; addEventListener('resize', () => { clearTimeout(rsT); rsT = setTimeout(checkMode, 150); });
let firstGesture = true;
document.addEventListener('pointerdown', () => {
  U.lastAct = Date.now(); Snd.init();
  if (firstGesture && S) {
    firstGesture = false;
    try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
    Dir.auto(true);
  }
}, true);
document.addEventListener('visibilitychange', () => { if (document.hidden && S) { clearTimeout(saveT); persist(); if (Cloud.cfg && Cloud.key) Cloud.push().catch(() => {}); } });
addEventListener('pagehide', () => { if (S) { clearTimeout(saveT); persist(); } });

/* =============== Ishga tushirish =============== */
function start() {
  if (!S) S = freshState();
  normalize(); purgeTrash();
  applyTheme(); checkMode(); setTool('write');
  U.lastSave = Date.now(); setStatus('ok'); persist();
  showShelf();
  const last = S.books.find(b => b.id === S.settings.lastBook && !b.deleted);
  if (last && !memoriesToday().length) openBook(last.id);
  if (memoriesToday().length && S.settings.lastMemoryDay !== dayKey()) { S.settings.lastMemoryDay = dayKey(); Snd.ding(); }
  Cloud.loadKey().then(() => { if (Cloud.cfg && Cloud.key) Cloud.pull(true).catch(e => console.warn(e)); });
  Dir.auto(false);
  if (IN_FRAME && !S.settings.noteHidden) {
    const n = document.createElement('div'); n.className = 'note';
    n.innerHTML = '<span>Bu Claude ichidagi ko‘rinish: bu yerda saqlangan yozuvlar faqat shu brauzerda qoladi, yuklab olish va mikrofon yopiq. Doimiy foydalanish uchun Netlify’dagi saytni oching.</span><button aria-label="Yopish">×</button>';
    $('button', n).onclick = () => { n.remove(); S.settings.noteHidden = true; dirty(); }; document.body.append(n);
  }
}
async function boot() {
  checkMode();
  await DB.open();
  META = await Store.loadMeta();
  if (META.lock && HAS_CRYPTO) { lockScreen(afterUnlock); }
  else {
    const w = await Store.loadState();
    try { S = w ? await unwrap(w) : null; } catch (e) { console.error(e); S = null; }
    start();
  }
  setInterval(tick, 20000);
  if ('serviceWorker' in navigator && !IN_FRAME && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => {});
}
boot();
}
