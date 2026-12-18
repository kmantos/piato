{
const { F, B, M, P, PROF, scaleIng, START } = window.DATA;
const CBASE = window.CONTENT;
const mkC = pk => ({ ...CBASE, ...((CBASE.byProfile || {})[pk] || {}) });
let PK = (() => { try { return localStorage.getItem('piato.prof'); } catch (e) { return null; } })();
if (!PROF[PK]) PK = 'k';
let C = mkC(PK);
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (x, d = 0) => Number(x).toLocaleString('el-GR', { minimumFractionDigits: d, maximumFractionDigits: d });
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- εικονίδια (SVG)
const IP = {
  sun: '<path d="M12 3v2M5.6 5.6 7 7M3 12h2M19 12h2M17 7l1.4-1.4"/><path d="M7 16a5 5 0 0 1 10 0"/><path d="M3 19h18"/>',
  apple: '<path d="M12 7c-1.5-1.2-4-1.4-5.5.3C4.5 9.5 5.3 14.5 8 17.5c1.2 1.3 2.4 1.7 4 1 1.6.7 2.8.3 4-1 2.7-3 3.5-8 1.5-10.2C16 5.6 13.5 5.8 12 7z"/><path d="M12 7c0-2 1-3.5 3-4"/>',
  plate: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><path d="M2 4v5M2 9v11M22 4c-1.2 1-1.5 3-1.5 5h1.5v11"/>',
  cup: '<path d="M5 8h12v5a6 6 0 0 1-12 0z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M9 3c-.5 1 .5 2 0 3M13 3c-.5 1 .5 2 0 3"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/><path d="M7.5 15h9"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h1M12 12h1M16 12h0M8 16h1M12 16h1M16 16h0"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M8 7h7"/>',
  cart: '<path d="M3 4h2l2.4 11h10.2L20 8H6.2"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/>',
  swap: '<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
  store: '<path d="M4 9l1.5-5h13L20 9"/><path d="M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 9"/><path d="M5 11v9h14v-9M10 20v-5h4v5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  dumb: '<path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="M7 15l4-4 3 3 5-6"/>',
  flame: '<path d="M12 21c4 0 7-2.7 7-6.5 0-3.3-2.3-5.6-4-7.5-.3 2-1.3 3-2.5 3.5C13 7 11.5 4.5 9 3c.3 3-1.7 4.8-3 6.5S5 12.3 5 14.5C5 18.3 8 21 12 21z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6"/>',
  scale: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8 10a5 5 0 0 1 8 0l-3 2.5"/>',
  heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
  walk: '<circle cx="13" cy="4.5" r="1.5"/><path d="M10 21l2-6 2 2v4M9 11l2-3.5 3 1 2 3M11 7.5 8 13"/>',
  steth: '<path d="M6 3v5a4 4 0 0 0 8 0V3"/><path d="M10 12v3a5 5 0 0 0 10 0v-1"/><circle cx="20" cy="12" r="2"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  fish: '<path d="M3 12c3-4 8-5 12-3l4-3v12l-4-3c-4 2-9 1-12-3z"/><circle cx="8" cy="11" r=".8"/>',
  leaf: '<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19 13 11"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  medal: '<circle cx="12" cy="15" r="5"/><path d="M8.5 11 6 3h4l2 5 2-5h4l-2.5 8"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  ruler: '<path d="M3 17 17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',
  pot: '<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M2 10h20M9 6c0-1 1-2 3-2s3 1 3 2"/>'
};
const ic = (n, s = '') => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"${s ? ` style="${s}"` : ''}>${IP[n] || ''}</svg>`;

const MB = Object.fromEntries(M.map(m => [m.id, m]));
const SLOTS = [['b', 'Πρωινό', '#7dd3fc', 'sun'], ['s1', 'Δεκατιανό', '#2dd4bf', 'apple'], ['l', 'Μεσημεριανό', '#60a5fa', 'plate'], ['s2', 'Απογευματινό', '#a5b4fc', 'cup'], ['d', 'Βραδινό', '#818cf8', 'moon']];
const THM = { k: { ring2: '#22d3ee', ring3: '#ff6b81' } };
const cc = h => (THM[PK] || {})[h] || (THM.k[h]) || h;
const BASE = { b: 'b', s1: 's', l: 'l', s2: 's', d: 'd' };
const TIMES = Object.fromEntries(SLOTS.map(([s], i) => [s, C.calc.split[i][1]]));
const WD = ['Κυρ', 'Δευ', 'Τρι', 'Τετ', 'Πεμ', 'Παρ', 'Σαβ'];
const WDL = ['Κυριακή', 'Δευτέρα', 'Τρίτη', 'Τετάρτη', 'Πέμπτη', 'Παρασκευή', 'Σάββατο'];
const MON = ['Ιανουαρίου', 'Φεβρουαρίου', 'Μαρτίου', 'Απριλίου', 'Μαΐου', 'Ιουνίου', 'Ιουλίου', 'Αυγούστου', 'Σεπτεμβρίου', 'Οκτωβρίου', 'Νοεμβρίου', 'Δεκεμβρίου'];
const CATS = [['kreas', 'Κρέας & ψάρι', 'fish'], ['lax', 'Λαχανικά', 'leaf'], ['fru', 'Φρούτα', 'apple'], ['gal', 'Γαλακτοκομικά & αυγά', 'drop'], ['ntou', 'Ντουλάπι & φούρνος', 'pot']];
const NAV = [['today', 'Σήμερα', 'home'], ['plan', 'Ημερολόγιο', 'cal'], ['shop', 'Ψώνια', 'cart'], ['progress', 'Πρόοδος', 'chart'], null, ['swaps', 'Ισοδύναμα', 'swap'], ['recipes', 'Συνταγές', 'book'], ['calc', 'Υπολογισμοί', 'calc'], null, ['exercise', 'Άσκηση', 'dumb'], ['labs', 'Εξετάσεις', 'flask']];
const NT = NAV.indexOf(null), MORE = NAV.slice(NT + 1).filter(Boolean);
const VIEWS = NAV.filter(Boolean).map(x => x[0]);

// ---------- κατάσταση
const KEY = 'diatrofi30.v1';
// ST: όλα τα δεδομένα. p: ανά προφίλ (γεύματα ✓, αλλαγές, μετρήσεις, επιβραβεύσεις). shop: κοινή λίστα supermarket.
const blank = () => ({ chk: {}, sw: {}, log: [], bdg: [] });
function norm(j) {
  if (!j || typeof j !== 'object') return null;
  if (!j.p) j = { p: { k: { chk: j.chk || {}, sw: j.sw || {}, log: j.log || [], bdg: j.bdg || [] } }, shop: j.shop || {}, cyc: j.cyc || 0 }; // παλιά μορφή ενός προφίλ
  for (const k of Object.keys(PROF)) j.p[k] = { ...blank(), ...(j.p[k] || {}) };
  j.shop = j.shop || {}; j.cyc = j.cyc || 0; return j;
}
let ST = norm({ p: {} });
try { const j = norm(JSON.parse(localStorage.getItem(KEY) || 'null')); if (j) ST = j; } catch (e) {}
const S = {}; // προβολή του τρέχοντος προφίλ
for (const k of ['chk', 'sw', 'log', 'bdg']) Object.defineProperty(S, k, { get: () => ST.p[PK][k], set: v => { ST.p[PK][k] = v; } });
for (const k of ['shop', 'cyc']) Object.defineProperty(S, k, { get: () => ST[k], set: v => { ST[k] = v; } });
let remote = null, saving = false, pending = false;
const saveLocal = () => { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) {} };
async function pushRemote() {
  if (!remote) return;
  if (saving) { pending = true; return; }
  saving = true; $('saveState').textContent = 'Αποθήκευση…';
  try { await remote.set(JSON.parse(JSON.stringify(ST))); $('saveState').textContent = 'Συγχρονισμένο στον λογαριασμό σου'; }
  catch (e) { $('saveState').textContent = 'Αποθηκεύτηκε σε αυτή τη συσκευή'; }
  saving = false; if (pending) { pending = false; pushRemote(); }
}
let tmr; const save = () => { saveLocal(); clearTimeout(tmr); tmr = setTimeout(pushRemote, 600); };
(async () => {
  try {
    if (!window.claude?.use) return;
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const ref = db.doc('data/users/' + id + '/state');
    const snap = await Promise.race([ref.get(), new Promise((_, r) => setTimeout(() => r('t'), 10000))]);
    if (snap.exists) {
      const d = norm(snap.data() || {});
      if (d) {
        const same = d.cyc === CYC;
        for (const k of Object.keys(PROF)) {
          const a = ST.p[k], b = d.p[k];
          if (same) a.chk = { ...a.chk, ...b.chk };
          a.sw = { ...a.sw, ...b.sw }; a.bdg = [...new Set([...a.bdg, ...b.bdg])];
          const ids = new Set(a.log.map(x => x.id)); for (const x of b.log) if (!ids.has(x.id)) a.log.push(x);
        }
        if (same) ST.shop = { ...ST.shop, ...d.shop };
      }
      saveLocal(); renderAll();
    }
    remote = ref; $('saveState').textContent = 'Συγχρονισμένο στον λογαριασμό σου';
    if (!snap.exists && Object.values(ST.p).some(x => x.log.length || Object.keys(x.chk).length)) pushRemote();
  } catch (e) {}
})();

// ---------- ημερομηνίες
const start = new Date(START[0], START[1], START[2]);
const dateOf = n => { const d = new Date(start); d.setDate(d.getDate() + n - 1); return d; };
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = new Date(); today.setHours(0, 0, 0, 0);
const LEN = P.length; // κύκλος 28 ημερών (4 εβδομάδες) που ξαναρχίζει
const rawDay = Math.floor((today - start) / 864e5) + 1;
const CYC = rawDay < 1 ? 0 : Math.floor((rawDay - 1) / LEN);
const TODAY = rawDay < 1 ? 1 : (rawDay - 1) % LEN + 1;
// νέος κύκλος: τα ✓ γευμάτων και η λίστα supermarket ξεκινούν καθαρά (βάρος, μέση και επιβραβεύσεις μένουν)
if (ST.cyc !== CYC) { for (const k in ST.p) ST.p[k].chk = {}; ST.shop = {}; ST.cyc = CYC; saveLocal(); }

// ---------- υπολογισμοί
function tot(ing) { const t = { k: 0, p: 0, c: 0, f: 0, fib: 0, sf: 0 }; for (const [id, g] of ing) { const x = F[id], r = x.per ? g : g / 100; for (const k in t) t[k] += x[k] * r; } return t; }
const pmap = (id, pk = PK) => PROF[pk].map[id] || id; // το γεύμα που τρώει αυτό το προφίλ στη θέση του αρχικού
const orig = (n, i, pk = PK) => (PROF[pk].dayMap || {})[n + '-' + SLOTS[i][0]] || pmap(P[n - 1][i], pk); // αρχικό γεύμα της μέρας για το προφίλ
const ingP = (id, pk = PK) => scaleIng(MB[id].ing, PROF[pk].scale); // ποσότητες του προφίλ
let mealT = {};
const calcT = () => { mealT = Object.fromEntries(M.map(m => [m.id, tot(ingP(m.id))])); };
calcT();
const dayMeals = (n, pk = PK) => { const d = P[n - 1], sw = ST.p[pk].sw; return SLOTS.map(([s], i) => { const o = sw[n + '-' + s]; return o && MB[o] ? o : orig(n, i, pk); }); };
function dayT(n, onlyDone) { const t = { k: 0, p: 0, c: 0, f: 0, fib: 0, sf: 0 }; dayMeals(n).forEach((id, i) => { if (onlyDone && !S.chk[n + '-' + SLOTS[i][0]]) return; for (const k in t) t[k] += mealT[id][k]; }); return t; }
const doneCount = n => SLOTS.filter(([s]) => S.chk[n + '-' + s]).length;
function streak() { let s = 0, n = TODAY; if (rawDay < 1) return 0; if (doneCount(n) < 4) n--; while (n >= 1 && doneCount(n) >= 4) { s++; n--; } return s; }
const FR = [[0, ''], [0.25, '¼'], [1 / 3, '⅓'], [0.5, '½'], [2 / 3, '⅔'], [0.75, '¾'], [1, '']];
function frac(v) {
  if (v < 0.2) return 'λίγο';
  let w = Math.floor(v), r = v - w, best = FR[0];
  for (const f of FR) { if (w >= 1 && ![0, 0.5, 1].includes(f[0])) continue; if (Math.abs(f[0] - r) < Math.abs(best[0] - r)) best = f; }
  if (best[0] === 1) { w++; best = FR[0]; }
  return (w ? String(w) : '') + best[1];
}
const PL = { 'φέτα': 'φέτες', 'γκοφρέτα': 'γκοφρέτες', 'φρυγανιά': 'φρυγανιές', 'χούφτα': 'χούφτες', 'πίτα': 'πίτες', 'ψωμάκι': 'ψωμάκια', 'τορτίγια': 'τορτίγιες', 'καρότο': 'καρότα', 'κρεμμύδι': 'κρεμμύδια', 'μέτρια πατάτα': 'μέτριες πατάτες', 'φλιτζ.': 'φλιτζ.' };
function hh(id, g) {
  const x = F[id];
  if (x.per) return { q: g + ' ' + (PCS[id] ? PCS[id][g === 1 ? 0 : 1] : 'τεμ.'), h: '', tags: [] };
  const tags = [];
  if (x.st === 'ωμό') tags.push(['', 'ωμό βάρος']); else if (x.st === 'μαγειρεμένο') tags.push(['c', 'μαγειρεμένο']); else if (x.st === 'καθαρό') tags.push(['c', 'καθαρό βάρος']); else if (x.st === 'κατεψυγμένο') tags.push(['', 'ωμό βάρος, κατεψυγμένο']);
  let h = '';
  if (x.ck) {
    const cg = Math.round(g * x.ck[0] / 5) * 5;
    h = '≈ ' + cg + ' γρ. ' + x.ck[1];
    if (x.ck[2]) h += ' (≈ ' + frac(cg / x.ck[2]) + ' ' + x.ck[3] + ')';
    else if (x.u) h += ' · ' + frac(g / x.u[0]) + ' ' + x.u[1];
  } else if (id === 'oil') h = g < 13 ? frac(g / 4.5) + ' κ.γ.' : frac(g / 13) + ' κ.σ.';
  else if (x.u) { const sm = x.u[2] && g / x.u[0] < 0.5, v = sm ? g / x.u[2] : g / x.u[0], w = sm ? x.u[3] : x.u[1]; h = '≈ ' + frac(v) + ' ' + (v >= 1.25 && PL[w] || w); }
  return { q: nf(g, g % 1 ? 1 : 0) + ' γρ.', h, tags };
}

// ---------- δακτύλιοι
function rings(vals, size, stroke, gap) {
  const c = size / 2; let s = '';
  vals.forEach(([v, col], i) => {
    const r = c - stroke / 2 - i * (stroke + gap), L = 2 * Math.PI * r, f = Math.max(0, Math.min(1, v));
    s += `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${col}" stroke-opacity=".18" stroke-width="${stroke}"/>`;
    if (f > 0.001) s += `<circle class="arc" cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${col}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${L * f} ${L}" transform="rotate(-90 ${c} ${c})"/>`;
  });
  return s;
}

// ---------- κάρτα γεύματος
function mealCard(n, idx) {
  const [slot, label, col0, icon] = SLOTS[idx], col = cc(col0), key = n + '-' + slot;
  const id = dayMeals(n)[idx], m = MB[id], t = mealT[id], done = !!S.chk[key], swapped = !!S.sw[key];
  const ing = ingP(id).map(([fid, g]) => { const h = hh(fid, g); return `<li><span>${esc(F[fid].n)}</span><span class="q">${h.q}</span>${h.h || h.tags.length ? `<span class="h">${h.tags.map(t => `<span class="tag ${t[0]}">${esc(t[1])}</span>`).join('')}${esc(h.h)}</span>` : ''}</li>`; }).join('');
  const mac = [['Πρωτεΐνη', t.p, 50, cc('#60a5fa')], ['Υδατ.', t.c, 80, '#2dd4bf'], ['Λίπος', t.f, 35, '#fcd34d'], ['Ίνες', t.fib, 15, cc('#a5b4fc')]];
  return `<article class="glass meal ${done ? 'done' : ''} ${m.out ? 'out' : ''}" id="m-${key}">
    <div class="mh"><div class="mi" style="background:${m.out ? 'var(--coral)' : col}">${ic(m.out ? 'store' : icon)}</div>
      <div><div class="mt">${label} · ${ic('clock', 'width:14px;height:14px')} ${TIMES[slot]}${m.out ? ' · <span style="color:#ffb3bf">έξοδος</span>' : ''}${swapped ? ' · άλλαξε' : ''}${m.time ? ' · ' + m.time + '′ ετοιμασία' : ''}</div><div class="mn">${esc(m.n)}</div></div>
      <div class="kc">${nf(t.k)}<small>kcal</small></div></div>
    <div class="macros">${mac.map(([l, v, mx, c]) => `<div>${l}<b>${nf(v)} γρ.</b><div class="prog"><i style="width:${Math.min(100, v / mx * 100)}%;background:${c}"></i></div></div>`).join('')}</div>
    <ul class="ing">${ing}</ul>
    ${m.tip ? `<div class="tip">${ic('bulb', 'width:18px;height:18px;color:var(--yel)')}<span>${esc(m.tip)}</span></div>` : ''}
    <div class="acts"><label class="eat"><input type="checkbox" data-chk="${key}" ${done ? 'checked' : ''}><span class="bx">${ic('check', 'width:18px;height:18px;stroke-width:3')}</span>Το έφαγα</label><span class="sp"></span>
      ${m.recipe ? `<button class="btn" data-rec="${m.recipe}">${ic('book')}Συνταγή</button>` : ''}
      <button class="btn" data-alt="${key}" data-i="${idx}" aria-expanded="false">${ic('swap')}Αλλαγή</button></div>
    <div class="alts" id="alt-${key}" hidden></div></article>`;
}
function dayHTML(n) {
  const d = dateOf(n), note = P[n - 1][5], t = dayT(n);
  return `<div class="dayhead"><div><div class="hi">Μέρα ${n} · Εβδομάδα ${Math.ceil(n / 7)}</div><h2 style="margin:0">${WDL[d.getDay()]}</h2></div><span class="sp"></span>
    <span class="pill">${nf(t.k)} kcal</span><span class="pill">${nf(t.p)} γρ. πρωτεΐνη</span><span class="pill">${nf(t.fib)} γρ. ίνες</span><span class="pill" style="color:var(--teal)">${ic('check', 'width:16px;height:16px')} ${doneCount(n)}/5</span></div>
    ${note ? `<div class="glass note">${ic('star', 'color:var(--yel)')}<span>${esc(note)}</span></div>` : ''}
    <div class="meals">${SLOTS.map((_, i) => mealCard(n, i)).join('')}</div>
    <div class="tip" style="margin-top:14px">${ic('drop', 'width:18px;height:18px;color:var(--sky)')}<span>${esc(C.dayTip)}</span></div>`;
}

// ---------- ΣΗΜΕΡΑ
let factI = (TODAY * 7) % C.facts.length;
function renderToday() {
  const n = TODAY, d = dateOf(n), t = dayT(n), e = dayT(n, true), dc = doneCount(n), st = streak();
  const hr = new Date().getHours();
  $('tHi').textContent = (hr < 12 ? 'Καλημέρα' : hr < 18 ? 'Καλό απόγευμα' : 'Καλησπέρα') + ' ' + PROF[PK].voc + '!';
  $('tTitle').textContent = 'Μέρα ' + n;
  $('tDate').textContent = WDL[d.getDay()] + ' · Εβδομάδα ' + Math.ceil(n / 7) + (CYC ? ' · ' + (CYC + 1) + 'ος κύκλος' : '');
  const sk = `${ic('flame', 'width:16px;height:16px')} ${st} ${st === 1 ? 'μέρα' : 'μέρες'} σερί`;
  $('tStreak').innerHTML = sk; $('mStreak').innerHTML = sk;
  $('ringSvg').innerHTML = rings([[e.k / t.k, cc('#3b82f6')], [e.p / t.p, cc('ring2')], [dc / 5, cc('ring3')]], 200, 22, 5);
  $('ringLbl').innerHTML = [[cc('#3b82f6'), nf(e.k) + ' / ' + nf(t.k), 'θερμίδες'], [cc('ring2'), nf(e.p) + ' / ' + nf(t.p) + ' γρ.', 'πρωτεΐνη'], [cc('ring3'), dc + ' / 5', 'γεύματα ✓']].map(([c, v, l]) => `<div><i style="background:${c}"></i><b>${v}</b><span class="k">${l}</span></div>`).join('');
  $('tProg').style.width = (n / LEN * 100) + '%'; $('tProgTxt').textContent = n + ' / ' + LEN;
  $('tCheer').textContent = C.cheers[(n - 1) % C.cheers.length];
  $('factIc').innerHTML = ic('bulb'); $('tFact').textContent = C.facts[factI];
  // [ετικέτα, τιμή, κάτω, πάνω, χρώμα, είδος]: range = εύρος στόχου, min = τουλάχιστον, max = έως
  const T = C.targets, mac = [['Πρωτεΐνη', t.p, ...T.p, cc('#60a5fa'), 'range'], ['Υδατάνθρακες', t.c, ...T.c, '#2dd4bf', 'range'], ['Λίπος', t.f, ...T.f, '#fcd34d', 'range'], ['Φυτικές ίνες', t.fib, ...T.fib, cc('#a5b4fc'), 'min'], ['Κορεσμένα', t.sf, 0, T.sf, '#ff6b81', 'max']];
  $('tMac').innerHTML = '<h3>Τα θρεπτικά της ημέρας</h3><p class="small mute" style="margin:-4px 0 6px">Όσα έχει το πλάνο της μέρας. Η ανοιχτή ζώνη στη μπάρα είναι ο στόχος.</p>' + mac.map(([l, v, lo, hi, c, kd]) => {
    const sc = hi * 1.25, r = Math.round(v);
    const ok = kd === 'range' ? r >= lo && r <= hi : kd === 'min' ? r >= lo : r <= hi;
    const txt = kd === 'range' ? `στόχος ${lo}-${hi} γρ.` : kd === 'min' ? `στόχος ${lo}+ γρ.` : `όριο έως ${hi} γρ.`;
    const b0 = kd === 'max' ? 0 : lo / sc * 100, b1 = kd === 'min' ? 100 : hi / sc * 100;
    return `<div style="margin:10px 0"><div class="row small"><span class="mute">${l}</span><span class="sp"></span><b>${nf(v)} γρ.</b></div><div class="prog"><span class="band" style="left:${b0}%;width:${b1 - b0}%"></span><i style="width:${Math.min(100, v / sc * 100)}%;background:${c}"></i></div><div class="tgt ${ok ? 'ok' : 'no'}">${ok ? '✓ ' : ''}${txt}</div></div>`;
  }).join('');
  $('tDay').innerHTML = dayHTML(n);
}

// ---------- ΠΛΑΝΟ
let selDay = TODAY;
const WEEKS = [[1, 7, 'Εβδ. 1'], [8, 14, 'Εβδ. 2'], [15, 21, 'Εβδ. 3'], [22, 28, 'Εβδ. 4']];
const weekOf = n => WEEKS.findIndex(w => n >= w[0] && n <= w[1]);
const wkBtns = (sel, attr) => WEEKS.map((w, i) => `<button aria-pressed="${i === sel}" ${attr}="${i}" aria-label="Εβδομάδα ${i + 1}">Εβδ. ${i + 1}</button>`).join('');
function renderPlan() {
  const wi = weekOf(selDay);
  $('weeks').innerHTML = wkBtns(wi, 'data-week');
  let h = '';
  for (let n = WEEKS[wi][0]; n <= WEEKS[wi][1]; n++) {
    const d = dateOf(n), out = dayMeals(n).some(id => MB[id].out), dc = doneCount(n);
    const tip = `Μέρα ${n} · ${WDL[d.getDay()]}` + (out ? ' · φαγητό έξω' : '') + ` · ${dc}/5 γεύματα`;
    h += `<button aria-pressed="${n === selDay}" class="${n === TODAY ? 'td' : ''}" data-day="${n}" title="${tip}" aria-label="${tip}">${dc === 5 ? '<span class="ok">✓</span>' : ''}${out ? '<span class="bd"></span>' : ''}<span class="wd">${n === TODAY ? 'Σήμερα' : 'Μέρα ' + n}</span><span class="dn wdn">${WD[d.getDay()]}</span><span class="pr">${[0, 1, 2, 3, 4].map(i => `<i class="${i < dc ? 'on' : ''}"></i>`).join('')}</span></button>`;
  }
  $('days').innerHTML = h;
  if (!$('dlg')) $('days').insertAdjacentHTML('afterend', '<div class="dlg" id="dlg"><span><i style="width:6px;height:6px;border-radius:50%;background:var(--coral)"></i>φαγητό έξω</span><span><i style="width:14px;height:4px;border-radius:2px;background:var(--teal)"></i>γεύματα που τσέκαρες</span></div>');
  $('pDay').innerHTML = dayHTML(selDay);
}

// ---------- ΕΞΕΤΑΣΕΙΣ
function renderLabs() {
  const fl = { high: 'Εκτός ορίων', border: 'Οριακό', ok: 'Φυσιολογικό' };
  $('labsGrid').innerHTML = C.labs.map(l => `<div class="glass pad lab ${l.s}"><div class="row"><b>${esc(l.n)}</b><span class="sp"></span><span class="st ${l.s}">${fl[l.s]}</span></div>
    ${l.v !== '' ? `<div class="v">${typeof l.v === 'number' ? nf(l.v, l.v % 1 ? 1 : 0) : esc(l.v)} <small>${esc(l.u)}</small></div><div class="small mute">Όριο: ${esc(l.ref)}</div>` : ''}
    <p style="margin:0">${esc(l.what)}</p>${l.diet ? `<p class="small" style="margin:0"><b style="color:var(--teal)">Διατροφή:</b> ${esc(l.diet)}</p>` : ''}${l.doc ? `<p class="small row" style="margin:0;color:#ffb3bf">${ic('steth', 'width:16px;height:16px')}<b>Χρειάζεται και ιατρική εκτίμηση</b></p>` : ''}</div>`).join('');
  const L = C.liver;
  $('liver').innerHTML = `<h3>${esc(L.title)}</h3><p>${esc(L.text)}</p>${L.fib4 ? `<div class="row" style="margin:8px 0"><b>Δείκτης ίνωσης FIB-4</b><span class="sp"></span><span class="big" style="font-size:30px">0,27</span></div><div class="gauge" aria-hidden="true"><i style="left:${0.27 / 3.5 * 100}%"></i></div><div class="row small mute" style="margin-top:4px"><span>0 · χαμηλός</span><span class="sp"></span><span>1,3</span><span class="sp"></span><span>2,67 · υψηλός</span></div><p class="small mute" style="margin-top:10px">${esc(L.fib4)}</p>` : ''}<p><b style="color:var(--teal)">Στόχος:</b> ${esc(L.goal)}</p>`;
  $('docBox').innerHTML = `<h3>${ic('steth')}Χρειάζεται γιατρό, όχι μόνο διατροφή</h3>` + C.doctor.map(([a, b]) => `<p><b>${esc(a)}.</b> ${esc(b)}</p>`).join('');
}

// ---------- ΥΠΟΛΟΓΙΣΜΟΙ
function hbar(l, v, mx, txt, bg) { return `<div class="hbar"><span class="small">${l}</span><div class="t"><i style="width:${v / mx * 100}%${bg ? ';background:' + bg : ''}">${txt}</i></div></div>`; }
function renderCalc() {
  const c = C.calc;
  const avg = Array.from({ length: LEN }, (_, i) => dayT(i + 1)).reduce((a, t) => { for (const k in t) a[k] = (a[k] || 0) + t[k] / LEN; return a; }, {});
  $('calcGrid').innerHTML = `
  <div class="glass pad"><h3>1. Βασικός μεταβολισμός (BMR)</h3><p class="mute small">Όσες θερμίδες καις ξαπλωμένος όλη μέρα.</p>
    ${c.bmr.map(([a, b]) => `<p style="margin:.25em 0">${a ? `<span class="mute small">${esc(a)}</span><br>` : ''}<b>${esc(b)}</b></p>`).join('')}
    <div class="big" style="margin-top:12px">${esc(c.bmrVal)}</div><p class="small mute">${esc(c.note)}</p></div>
  <div class="glass pad"><h3>2. Ημερήσιες ανάγκες & έλλειμμα</h3>
    ${c.tdee.map(([l, v], i) => hbar(esc(l), v, 2600, nf(v) + ' kcal', i === 2 ? 'linear-gradient(90deg,#ff6b81,#ff9aa9)' : '')).join('')}
    <p class="small">${esc(c.deficit)}</p></div>
  <div class="glass pad"><h3>3. Μακροθρεπτικά (στόχος)</h3>
    ${c.macros.map(m => `<div style="margin:12px 0"><div class="row"><b>${m.n}</b><span class="sp"></span><b style="color:var(--sky)">${m.g}</b>${m.pct ? `<span class="cnt">${m.pct}%</span>` : ''}</div><div class="small mute">${esc(m.why)}</div></div>`).join('')}
    <div class="tip"><span><b>Μέσος όρος του προγράμματος (κύκλος 4 εβδομάδων):</b> ${nf(avg.k)} kcal · πρωτεΐνη ${nf(avg.p)} γρ. · υδατάνθρακες ${nf(avg.c)} γρ. · λίπος ${nf(avg.f)} γρ. (κορεσμένα ${nf(avg.sf, 1)} γρ.) · ίνες ${nf(avg.fib)} γρ.</span></div></div>
  <div class="glass pad"><h3>4. Κατανομή στα 5 γεύματα</h3><p class="small mute">Με βάση το ωράριό σου: ξύπνημα 07:40, μεσημεριανό ≈ 15:30, ύπνος 23:10.</p>
    ${c.split.map(([nm, tm, k], i) => hbar(`<b>${nm}</b><br><span class="mute">${tm}</span>`, k, 620, '≈ ' + k + ' kcal', cc(SLOTS[i][2]))).join('')}
    <p class="small mute">Το βραδινό τελειώνει τουλάχιστον 2 ώρες πριν τον ύπνο.</p></div>`;
}

// ---------- ΣΥΝΤΑΓΕΣ
const PREP = { r_muffins: 'muffin', r_oatbars: 'oatbar' };
const recipeMeal = rid => M.find(m => m.recipe === rid);
function rIcon(rid) { const s = C.recipes[rid][0].toLowerCase(); return PREP[rid] ? 'pot' : /σολομ|τσιπουρ|τόνο|κροκέτ/.test(s) ? 'fish' : /φακ|σπανακ|κολοκυθ|γεμιστ/.test(s) ? 'leaf' : /πανκέικ|ομελέτα|ποπ/.test(s) ? 'sun' : 'plate'; }
function openRecipe(rid) {
  const r = C.recipes[rid]; if (!r) return;
  let ing, kc;
  if (PREP[rid]) { const b = B[PREP[rid]]; ing = b.ing; kc = 'Παρτίδα: ' + b.y + ' ' + b.unit; }
  else { const m = recipeMeal(rid); ing = ingP(m.id); kc = '1 μερίδα ≈ ' + nf(mealT[m.id].k) + ' kcal'; }
  const used = M.filter(m => m.recipe === rid).map(m => m.id);
  const days = P.map((d, i) => d.slice(0, 5).some(x => used.includes(x)) ? i + 1 : 0).filter(Boolean);
  $('mBody').innerHTML = `<h2 id="mTitle" style="padding-right:54px">${esc(r[0])}</h2><div class="row" style="margin-bottom:14px"><span class="pill">${ic('clock', 'width:16px;height:16px')} ${esc(r[1])}</span><span class="pill">${esc(kc)}</span></div>
    <div class="grid g2"><div><h3>Υλικά</h3><ul class="ing" style="grid-template-columns:1fr">${ing.map(([f, g]) => { const h = hh(f, g); return `<li><span>${esc(F[f].n)}</span><span class="q">${h.q}</span>${h.h ? `<span class="h">${esc(h.h)}</span>` : ''}</li>`; }).join('')}</ul>
    <p class="small"><b>Και:</b> ${esc(r[2])}</p></div>
    <div><h3>Βήματα</h3><ol class="steps">${r[3].map(s => `<li><span>${esc(s)}</span></li>`).join('')}</ol>${r[4] ? `<div class="tip">${ic('bulb', 'width:18px;height:18px;color:var(--yel)')}<span>${esc(r[4])}</span></div>` : ''}
    ${days.length ? `<p class="small mute">Στο πρόγραμμα: μέρες ${days.join(', ')}</p>` : ''}</div></div>`;
  $('modal').classList.add('on'); $('mClose').focus();
}
function renderRecipes() {
  const q = $('rq').value.trim().toLowerCase();
  const list = Object.entries(C.recipes).filter(([id, r]) => !q || (r[0] + ' ' + r[2] + ' ' + r[3].join(' ')).toLowerCase().includes(q));
  $('rGrid').innerHTML = list.map(([id, r]) => { const m = recipeMeal(id); return `<button class="glass rcard" data-rec="${id}"><span class="ric">${ic(rIcon(id))}</span><span><b>${esc(r[0])}</b><span class="small mute">${esc(r[1])}${!PREP[id] && m ? ' · ≈ ' + nf(mealT[m.id].k) + ' kcal' : ' · σπιτική παρτίδα'}</span></span></button>`; }).join('') || '<p class="mute">Δεν βρέθηκε συνταγή.</p>';
}

// ---------- ΨΩΝΙΑ
let shopW = Math.max(0, weekOf(TODAY));
const PCS = { chburger: ['μπιφτέκι', 'μπιφτέκια'], muffin: ['μάφιν', 'μάφιν'], oatbar: ['μπάρα', 'μπάρες'] };
const PACK = { chslice: [100, 'συσκ. 100 γρ.'], peas: [500, 'σακ. 500 γρ.'] };
const PIECE = { chslice: 15, egg: 50, banana: 120, apple: 160, orange: 160, mand: 80, pear: 170, kiwi: 75, tomato: 120, carrot: 70, zucchini: 200, onion: 100, potato: 150, sweetpot: 200, pita: 85, bun: 70, tortilla: 60, tuna: 112, avocado: 200 };
const PIECEN = { chslice: 'φέτες', egg: 'αυγά', banana: 'μπανάνες', apple: 'μήλα', orange: 'πορτοκάλια', mand: 'μανταρίνια', pear: 'αχλάδια', kiwi: 'ακτινίδια', tomato: 'ντομάτες', carrot: 'καρότα', zucchini: 'κολοκυθάκια', onion: 'κρεμμύδια', potato: 'πατάτες', sweetpot: 'γλυκοπατάτες', pita: 'πίτες', bun: 'ψωμάκια', tortilla: 'τορτίγιες', tuna: 'κονσέρβες', avocado: 'αβοκάντο' };
function shopList(wi) {
  const need = {}, prep = {}, days = {}, addD = (f, n) => (days[f] = days[f] || new Set()).add(n);
  for (const pk of Object.keys(PROF)) for (let n = WEEKS[wi][0]; n <= WEEKS[wi][1]; n++) for (const id of dayMeals(n, pk)) for (const [f, g] of ingP(id, pk)) { // κοινή λίστα: και τα δύο προφίλ
    const x = F[f]; if (x.cat === 'out') continue;
    addD(f, n); if (x.cat === 'prep') prep[f] = (prep[f] || 0) + g; else need[f] = (need[f] || 0) + g;
  }
  const batches = [];
  for (const [f, g] of Object.entries(prep)) { const b = B[f], k = Math.ceil(g / b.y); batches.push([f, k]); for (const [i, q] of b.ing) { need[i] = (need[i] || 0) + q * k; for (const n of days[f]) addD(i, n); } }
  return { need, batches, days };
}
const WD2 = ['Κυ', 'Δε', 'Τρ', 'Τε', 'Πε', 'Πα', 'Σα'];
const dayPills = set => set ? `<span class="dys" aria-label="Μέρες: ${[...set].sort((a, b) => a - b).map(n => WDL[dateOf(n).getDay()]).join(', ')}">${[...set].sort((a, b) => a - b).map(n => `<span title="${WDL[dateOf(n).getDay()]} · Μέρα ${n}">${WD2[dateOf(n).getDay()]}</span>`).join('')}</span>` : '';
function qtyTxt(f, g) {
  if (F[f].per) return g + ' ' + (PCS[f] ? PCS[f][g === 1 ? 0 : 1] : 'τεμ.');
  if (f === 'lemon') return Math.ceil(g / 40) + ' λεμόνια';
  const w = g >= 1000 ? nf(g / 1000, 2) + ' κ.' : nf(Math.ceil(g / 10) * 10) + ' γρ.';
  if (PIECE[f]) return w + `<small>≈ ${Math.max(1, Math.ceil(g / PIECE[f] - 0.15))} ${PIECEN[f]}${PACK[f] ? ' · ' + Math.ceil(g / PACK[f][0] - 0.05) + ' ' + PACK[f][1] : ''}</small>`;
  if (f === 'oil') return '≈ ' + nf(g / 0.92) + ' ml';
  return w;
}
function renderShop() {
  $('shopWeeks').innerHTML = wkBtns(shopW, 'data-sw');
  const { need, batches, days } = shopList(shopW);
  const cols = CATS.map(([c, l, icn]) => {
    const items = Object.entries(need).filter(([f]) => F[f].cat === c).sort((a, b) => F[a[0]].n.localeCompare(F[b[0]].n, 'el'));
    if (!items.length) return '';
    const got = items.filter(([f]) => S.shop['w' + shopW + '-' + f]).length;
    return `<div class="glass pad"><h3>${ic(icn, 'color:var(--sky)')}${l}<span class="sp"></span><span class="cnt">${got}/${items.length}</span></h3><ul>${items.map(([f, g]) => { const k = 'w' + shopW + '-' + f, on = !!S.shop[k]; return `<li class="${on ? 'got' : ''}"><label><input type="checkbox" data-shop="${k}" ${on ? 'checked' : ''}><span class="bx">${ic('check', 'width:16px;height:16px;stroke-width:3')}</span><span class="nm">${esc(F[f].n)}${dayPills(days[f])}</span><span class="q">${qtyTxt(f, g)}</span></label></li>`; }).join('')}</ul></div>`;
  }).join('');
  const bt = `<div class="glass pad"><h3>${ic('pot', 'color:var(--sky)')}Σπιτικές παρασκευές</h3><ul class="list">${batches.map(([f, k]) => `<li>${esc(F[f].n)}: <b>${k} ${k > 1 ? 'παρτίδες' : 'παρτίδα'}</b> (${B[f].y} ${B[f].unit} η καθεμία). Τα υλικά έχουν ήδη μπει στη λίστα.</li>`).join('')}</ul>
    <p class="small mute">Πάντα στο ντουλάπι: σκόρδο, ρίγανη, πάπρικα (γλυκιά & καπνιστή), κύμινο, κανέλα, θυμάρι, δάφνη, πιπέρι, κάρυ, κουρκουμάς, τζίντζερ, μπαχάρι, μοσχοκάρυδο, άνηθος, μαϊντανός, δυόσμος, ξίδι, baking powder, λαδόκολλα, αλάτι (λίγο!).</p>
    <p class="small mute">Αν μαγειρεύεις το ίδιο φαγητό και για την οικογένεια, πολλαπλασίασε τα υλικά εκείνης της συνταγής.</p></div>`;
  $('shopGrid').innerHTML = cols + bt;
}

// ---------- ΙΣΟΔΥΝΑΜΑ
const GROUPS = [
  ['Άμυλο', '≈ 100 kcal', 100, 'pot', ['bread', 'toast', 'rusk', 'ricecake', 'rice', 'pasta', 'orzo', 'potato', 'sweetpot', 'oats', 'pita', 'tortilla', 'lentils']],
  ['Πρωτεΐνη', '≈ 150 kcal', 150, 'fish', ['chicken', 'thigh', 'chslice', 'turkey', 'pork', 'beef', 'beefmince', 'bream', 'salmon', 'egg', 'ewhite', 'yog']],
  ['Γαλακτοκομικά & τυριά', '≈ 80 kcal', 80, 'drop', ['yog', 'milk', 'feta', 'cheese', 'mozz']],
  ['Φρούτα', '≈ 60 kcal', 60, 'apple', ['apple', 'orange', 'mand', 'pear', 'kiwi', 'banana', 'berries', 'pomeg']],
  ['Λίπος', '≈ 45 kcal', 45, 'leaf', ['oil', 'pist', 'cashew', 'peanut', 'pb', 'avocado', 'olives', 'chia']]
];
function renderSwaps() {
  $('swapGrid').innerHTML = GROUPS.map(([t, kt, kc, icn, ids]) => `<div class="glass pad"><h3 class="row">${ic(icn, 'color:var(--sky)')}${t}<span class="sp"></span><span class="cnt">${kt}</span></h3><div class="scroll"><table class="stack"><thead><tr><th>Τρόφιμο</th><th>Ποσότητα</th><th>Οικιακή μονάδα</th></tr></thead><tbody>${ids.map(f => { const g = Math.max(5, Math.round(kc / F[f].k * 100 / 5) * 5); const h = hh(f, g); return `<tr><td>${esc(F[f].n)}</td><td class="n" style="white-space:nowrap">${h.q} ${F[f].st === 'ωμό' ? '<span class="tag">ωμό</span>' : ''}</td><td class="small mute">${esc(h.h)}</td></tr>`; }).join('')}</tbody></table></div></div>`).join('') +
  `<div class="glass pad"><h3 class="row">${ic('leaf', 'color:var(--teal)')}Ελεύθερα λαχανικά</h3><p>Μαρούλι, ντομάτα, καρότο, σπανάκι, χόρτα, κρεμμύδι. Γέμιζε μισό πιάτο. Μετράς μόνο το λάδι.</p>
  <h3 class="row" style="margin-top:16px">${ic('swap', 'color:var(--sky)')}Αλλαγή ολόκληρου γεύματος</h3><p class="small">Πρωινά ≈ 340-410 kcal, σνακ ≈ 85-200, μεσημεριανά ≈ 520-590, βραδινά ≈ 390-490. Στο «Ημερολόγιο» πάτα <b>Αλλαγή</b> σε όποιο γεύμα. Σου προτείνει τα πιο κοντινά σε θερμίδες και η λίστα ψωνιών ενημερώνεται αυτόματα.</p></div>`;
}

function table(id, head, rows) { $(id).innerHTML = `<thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' class="n"' : ''}>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>`; }

// ---------- ΑΣΚΗΣΗ
function renderExercise() {
  const cw = CYC ? 4 : Math.ceil(TODAY / 7);
  $('exWeeks').innerHTML = C.exercise.map(e => `<div class="glass pad" style="${e.w === cw ? 'border-color:var(--sky)' : ''}"><div class="row"><svg viewBox="0 0 48 48" style="width:48px;height:48px">${rings([[e.pct / 100, e.w === cw ? cc('#3b82f6') : cc('#22d3ee')]], 48, 6, 0)}<text x="24" y="29" text-anchor="middle" fill="${cc('#eaf1ff')}" font-size="15" font-weight="800">${e.w}</text></svg><div><div class="hi">Εβδομάδα ${e.w}${e.w === cw ? ' · τώρα' : ''}</div><h3 style="margin:0">${e.goal}</h3></div><span class="sp"></span><span class="pill">${ic('walk', 'width:16px;height:16px')} ${e.steps}</span></div>
    <div class="grid small" style="margin-top:12px;gap:10px"><div class="row" style="align-items:start;flex-wrap:nowrap">${ic('walk', 'color:var(--sky)')}<span><b>Περπάτημα:</b> ${esc(e.walk)}</span></div><div class="row" style="align-items:start;flex-wrap:nowrap">${ic('dumb', 'color:var(--teal)')}<span><b>Ενδυνάμωση:</b> ${esc(e.str)}</span></div><div class="row" style="align-items:start;flex-wrap:nowrap">${ic('star', 'color:var(--yel)')}<span><b>Έξτρα:</b> ${esc(e.extra)}</span></div></div></div>`).join('');
  table('movesT', ['Άσκηση', 'Επαναλήψεις', 'Πώς'], C.moves);
  $('exNotes').innerHTML = `<h3 class="row">${ic('info', 'color:var(--sky)')}Πώς τις κάνεις</h3><p>${esc(C.exNotes)}</p><div class="tip">${ic('heart', 'width:18px;height:18px;color:var(--coral)')}<span>Γιατί και ενδυνάμωση, όχι μόνο περπάτημα; Ο μυς «καίει» γλυκόζη και τριγλυκερίδια, προστατεύει από τον διαβήτη και κρατά ψηλά τον μεταβολισμό στη δίαιτα.</span></div>`;
}

// ---------- ΠΡΟΟΔΟΣ
// ---------- εβδομαδιαία στατιστικά (ανά προφίλ)
const isF = () => C.profile.sex === 'Γυναίκα';
const ddm = s => s.split('-').reverse().slice(0, 2).join('/');
const dayN = s => Math.round(new Date(s + 'T00:00').getTime() / 864e5);
const r1 = x => Math.round(x * 10 + 1e-9 * Math.sign(x)) / 10;
const nfr = (x, a, b) => Number(x).toLocaleString('el-GR', { minimumFractionDigits: a, maximumFractionDigits: b });
const series = k => S.log.filter(x => x[k] > 0).sort((a, b) => a.d.localeCompare(b.d));
const BASEV = () => ({ w: C.profile.w, waist: C.profile.waist });
function valAt(k, d) { const s = series(k).filter(x => x.d <= d); return s.length ? s[s.length - 1][k] : (BASEV()[k] ?? null); }
const bmiOf = w => w / Math.pow(C.profile.h / 100, 2);
function tapeFat(d) { // % λίπους από μεζούρα: Relative Fat Mass (μέση & ύψος), ελεγμένος σε σύγκριση με DEXA
  const wa = valAt('waist', d); return wa ? { v: (isF() ? 76 : 64) - 20 * C.profile.h / wa, how: 'τύπος RFM (μέση & ύψος)' } : null;
}
function fatCat(v) { const t = isF() ? [21, 25, 32] : [14, 18, 25]; return v < t[0] ? 'αθλητικό' : v < t[1] ? 'καλό' : v < t[2] ? 'μέτριο' : 'ψηλό (στόχος κάτω από ' + t[2] + '%)'; }
function bmiCat(v) { return v < 18.5 ? 'λιποβαρές' : v < 25 ? 'φυσιολογικό' : v < 30 ? 'υπέρβαρο' : v < 35 ? 'παχυσαρκία Ι' : v < 40 ? 'παχυσαρκία ΙΙ' : 'παχυσαρκία ΙΙΙ'; }
function pairBy(prim, fn, base) { // τελευταία μέτρηση και η μέτρηση ≈ 1 εβδομάδα πριν (τουλάχιστον 5 μέρες)
  const s = series(prim);
  if (!s.length) return base == null ? null : { v: base, p: null, d: null, pd: null };
  const L = s[s.length - 1], P = [...s].reverse().find(x => dayN(L.d) - dayN(x.d) >= 5);
  const v = fn(L.d); if (v == null) return null;
  let p = P ? fn(P.d) : null, pd = P ? P.d : null;
  if (p == null && base != null && dayN(L.d) - dayN(iso(start)) >= 0) { p = base; pd = iso(start); }
  return { v, p, d: L.d, pd };
}
function weekMetrics() {
  const P0 = BASEV(), h = C.profile.h, F = isF(), G = C.profile.waistGoal;
  const fatKg = d => { const f = valAt('fat', d), w = valAt('w', d); return f && w ? w * f / 100 : null; };
  return [
    ['Βάρος', 'w', d => valAt('w', d), P0.w, 2, ' κ.', -1, v => { const t = r1(v - P0.w); return Math.abs(t) < 0.05 ? 'αρχή: ' + nfr(P0.w, 1, 2) + ' κ.' : 'από την αρχή: ' + (t < 0 ? '−' : '+') + nf(Math.abs(t), 1) + ' κ. (' + nf(Math.abs(t) / P0.w * 100, 1) + '%)'; }],
    ['ΔΜΣ (BMI)', 'w', d => bmiOf(valAt('w', d)), bmiOf(P0.w), 1, '', -1, v => bmiCat(v) + (v >= 25 ? ' · φυσιολογικό κάτω από 25 (≈ ' + nf(24.9 * Math.pow(h / 100, 2), 0) + ' κ.)' : '')],
    ['Λίπος (ζυγαριά)', 'fat', d => valAt('fat', d), null, 1, '%', -1, v => fatCat(v)],
    ['Κιλά λίπους', 'fat', fatKg, null, 1, ' κ.', -1, () => 'βάρος × % λίπους'],
    ['Άλιπη μάζα', 'fat', d => { const k = fatKg(d); return k == null ? null : valAt('w', d) - k; }, null, 1, ' κ.', 1, () => 'μύες, νερό, όργανα, οστά: θέλουμε να μένει σταθερή'],
    ['Μυϊκή μάζα (ζυγαριά)', 'mus', d => valAt('mus', d), null, 1, ' κ.', 1, () => 'στόχος: να μη μειώνεται'],
    ['Νερό σώματος', 'wat', d => valAt('wat', d), null, 1, '%', 0, () => 'φυσιολογικό ' + (F ? '45-60%' : '50-65%') + ' · ανεβαίνει όσο φεύγει λίπος'],
    ['Σπλαχνικό λίπος', 'vis', d => valAt('vis', d), null, 1, '', -1, v => v < 10 ? 'φυσιολογικό (1-9)' : v < 15 ? 'υψηλό (10-14) · στόχος κάτω από 10' : 'πολύ υψηλό (15+) · στόχος κάτω από 10'],
    ['Μέση', 'waist', d => valAt('waist', d), P0.waist, 1, ' εκ.', -1, v => v < G ? 'κάτω από τον στόχο των ' + G + ' εκ.!' : 'άλλα ' + nf(v - G, 1) + ' εκ. ως τον στόχο (κάτω από ' + G + ')'],
    ['Μέση / ύψος', 'waist', d => valAt('waist', d) / h, P0.waist / h, 2, '', -1, v => v < 0.5 ? 'πολύ καλό (κάτω από 0,50)' : 'στόχος κάτω από 0,50 (μέση ' + nf(h / 2, 1) + ' εκ.)'],
    ['Μέση / γλουτοί', 'hip', d => { const hi = valAt('hip', d), wa = valAt('waist', d); return hi && wa ? wa / hi : null; }, null, 2, '', -1, v => (v < (F ? 0.85 : 0.9) ? 'καλό' : 'ψηλό') + ' · όριο ' + (F ? '0,85' : '0,90') + ' για ' + (F ? 'γυναίκες' : 'άνδρες')],
    ['Λίπος (μεζούρα)', 'waist', d => { const t = tapeFat(d); return t && t.v; }, (() => { const t = tapeFat('0000-00-00'); return t && t.v; })(), 1, '%', -1, v => tapeFat(series('waist').slice(-1)[0]?.d || '0000-00-00').how]
  ];
}
function deltaTxt(v, p, dec, unit, dir, tol = 0) {
  if (p == null) return '<span class="dl eq">πρώτη μέτρηση</span>';
  const q = Math.pow(10, dec), d = Math.round((v - p) * q + 1e-9 * Math.sign(v - p)) / q, eps = 0.5 / q;
  if (Math.abs(d) < eps) return '<span class="dl eq">= ίδιο</span>';
  const cls = dir === 0 || Math.abs(d) <= tol ? 'eq' : (d * dir > 0 ? 'good' : 'bad');
  return `<span class="dl ${cls}">${d < 0 ? '▼ −' : '▲ +'}${nf(Math.abs(d), dec)}${unit}</span>`;
}
function renderWeek() {
  const ms = weekMetrics().map(([l, prim, fn, base, dec, unit, dir, ex]) => ({ l, r: pairBy(prim, fn, base), dec, unit, dir, ex })).filter(m => m.r && m.r.v != null && isFinite(m.r.v));
  const wS = series('w'), lastW = wS.length ? wS[wS.length - 1] : null, w0 = C.profile.w;
  const sum = [];
  if (lastW) {
    const lost = w0 - lastW.w, wk = (dayN(lastW.d) - dayN(iso(start))) / 7;
    if (wk >= 1) {
      const rate = lost / wk;
      sum.push(`Μέσος ρυθμός από την αρχή: <b>${rate >= 0 ? '−' : '+'}${nf(Math.abs(rate), 2)} κ./εβδομάδα</b> (καλός ρυθμός: 0,5-1 κ.).`);
      for (const [pct, lbl] of [[0.05, '−5%'], [0.1, '−10%']]) {
        const gw = w0 * (1 - pct); if (lastW.w <= gw) { sum.push(`Ο στόχος ${lbl} (${nf(gw, 1)} κ.) <b>επιτεύχθηκε!</b>`); continue; }
        if (rate > 0.05) { const dt = new Date(new Date(lastW.d + 'T00:00').getTime() + (lastW.w - gw) / rate * 7 * 864e5); sum.push(`Με αυτόν τον ρυθμό, στόχος ${lbl} (${nf(gw, 1)} κ.) γύρω στις <b>${dt.getDate()}/${dt.getMonth() + 1}/${dt.getFullYear()}</b>.`); break; }
      }
    }
  }
  const fS = series('fat');
  if (fS.length >= 2) {
    const a = fS[0], b = fS[fS.length - 1], wa = valAt('w', a.d), wb = valAt('w', b.d);
    if (wa && wb) {
      const dW = r1(wb - wa), dF = r1(wb * b.fat / 100 - wa * a.fat / 100), dL = r1(dW - dF);
      if (dW < -0.2) { const pf = Math.round(Math.max(0, dF / dW) * 100); sum.push(`Από ${ddm(a.d)} ως ${ddm(b.d)}: <b>−${nf(-dW, 1)} κ.</b>, από τα οποία <b>${dF <= 0 ? '−' : '+'}${nf(Math.abs(dF), 1)} κ. λίπος</b> και ${dL <= 0 ? '−' : '+'}${nf(Math.abs(dL), 1)} κ. άλιπη μάζα (${pf >= 100 ? 'όλη η απώλεια ήταν λίπος, τέλεια' : pf + '% της απώλειας ήταν λίπος · στόχος πάνω από 75%'}).`); }
      else sum.push(`Από ${ddm(a.d)} ως ${ddm(b.d)}: λίπος ${dF <= 0 ? '−' : '+'}${nf(Math.abs(dF), 1)} κ., άλιπη μάζα ${dL <= 0 ? '−' : '+'}${nf(Math.abs(dL), 1)} κ.`);
    }
  }
  const any = ms.some(m => m.r.d), ref = ms.find(m => m.r.d && m.r.pd);
  const head = !any ? 'Αρχικές τιμές με βάση το βάρος και τη μέση της έναρξης. Πέρασε την πρώτη μέτρηση την Πέμπτη για να δεις τις αλλαγές.'
    : ref ? `Τελευταία μέτρηση ${ddm(ref.r.d)}, σύγκριση με ${ddm(ref.r.pd)}${ref.r.pd === iso(start) ? ' (έναρξη)' : ''}.` : 'Η σύγκριση εμφανίζεται από τη δεύτερη εβδομάδα.';
  $('weekBox').innerHTML = `<h3 class="row">${ic('chart', 'color:var(--sky)')}Αυτή την εβδομάδα</h3><p class="small mute" style="margin-top:-4px">${head}</p>`
    + (sum.length ? `<ul class="list wsum small">${sum.map(s => `<li>${s}</li>`).join('')}</ul>` : '')
    + `<div class="wkg">${ms.map(m => `<div class="wkt"><div class="l">${m.l}</div><b>${nfr(m.r.v, m.dec === 2 && m.unit === ' κ.' ? 1 : m.dec, m.dec)}${m.unit}</b>${m.r.d ? deltaTxt(m.r.v, m.r.p, m.unit === ' κ.' && m.dec === 2 ? 1 : m.dec, m.unit, m.dir, m.dir > 0 && m.unit === ' κ.' ? 0.3 : 0) + (ref && m.r.pd && (m.r.d !== ref.r.d || m.r.pd !== ref.r.pd) ? ` <span class="wx" style="display:inline">(${ddm(m.r.pd)} → ${ddm(m.r.d)})</span>` : '') : '<span class="dl eq">έναρξη</span>'}<div class="wx">${m.ex(m.r.v)}</div></div>`).join('')}</div>`
    + `<p class="small mute" style="margin:12px 0 0">Οι ζυγαριές λιπομέτρησης και οι τύποι με μεζούρα είναι εκτιμήσεις: η απόλυτη τιμή μπορεί να απέχει μερικές μονάδες, η τάση όμως είναι αξιόπιστη. Κοίτα τη διαδρομή 3-4 εβδομάδων, όχι μία μέτρηση.</p>`;
}
function renderProgress() {
  const log = [...S.log].sort((a, b) => a.d.localeCompare(b.d));
  const ws = log.filter(x => x.w), last = ws.length ? ws[ws.length - 1].w : C.profile.w;
  const lostKg = C.profile.w - last, goal5 = C.profile.w * 0.05;
  const wl = log.filter(x => x.waist), lastWaist = wl.length ? wl[wl.length - 1].waist : C.profile.waist;
  const allChk = Object.values(S.chk).filter(Boolean).length, possible = TODAY * 5;
  $('stats').innerHTML = '<div class="sts">' + [[nf(last, 2) + ' κ.', 'τελευταίο βάρος'], [(Math.abs(lostKg) < 0.05 ? '' : lostKg > 0 ? '−' : '+') + nf(Math.abs(lostKg), 1) + ' κ.', 'από ' + nf(C.profile.w, 2)], [nf(Math.min(100, Math.max(0, lostKg / goal5 * 100))) + '%', 'του στόχου −5%'], [nf(last / (C.profile.h / 100) ** 2, 1), 'ΔΜΣ'], [nf(lastWaist, 1) + ' εκ.', 'μέση (στόχος < ' + C.profile.waistGoal + ')'], [streak() + '', 'μέρες σερί']]
    .map(([a, b]) => `<div class="stat glass"><b>${a}</b><span>${b}</span></div>`).join('') + `</div><div class="stat glass" style="margin-top:10px"><div class="row small"><span class="mute">Γεύματα ✓ σε αυτόν τον κύκλο</span><span class="sp"></span><b style="font-size:14px">${allChk}/${possible}</b></div><div class="prog" style="margin-top:6px"><i style="width:${possible ? Math.min(100, allChk / possible * 100) : 0}%"></i></div></div>`;
  $('logList').innerHTML = log.length ? '<ul class="list" style="margin-top:10px">' + log.slice().reverse().map(x => `<li>${esc(x.d.split('-').reverse().join('/'))}: ${[x.w && nfr(x.w, 1, 2) + ' κ.', x.waist && 'μέση ' + nf(x.waist, 1), x.fat && 'λίπος ' + nf(x.fat, 1) + '%', x.mus && 'μύες ' + nfr(x.mus, 1, 2) + ' κ.', x.wat && 'νερό ' + nf(x.wat, 1) + '%', x.vis && 'σπλαχν. ' + nfr(x.vis, 0, 1), x.hip && 'γλουτοί ' + nf(x.hip, 1)].filter(Boolean).join(' · ')} <button class="btn" style="min-height:32px;padding:2px 8px" data-del="${esc(x.id)}" aria-label="Διαγραφή μέτρησης">${ic('x', 'width:14px;height:14px')}</button></li>`).join('') + '</ul>' : '<p class="mute">Αφετηρία: ' + nf(C.profile.w, 2) + ' κιλά, μέση ' + nf(C.profile.waist, 1) + ' εκ. (' + C.profile.start + '). Μέτρηση κάθε Πέμπτη πρωί.</p>';
  drawCharts(); renderWeek();
  $('lgW').placeholder = nf(C.profile.w, 2).replace(/0$/, ''); $('lgWaist').placeholder = nf(C.profile.waist, 1);
  $('trackBox').innerHTML = `<h3 class="row">${ic('target', 'color:var(--sky)')}Πότε & πώς μετράς</h3>` + C.track.map(([a, b]) => `<p><b>${esc(a)}.</b> ${esc(b)}</p>`).join('');
  const bl = C.blood;
  $('bloodBox').innerHTML = `<h3 class="row">${ic('flask', 'color:var(--sky)')}Επόμενες εξετάσεις αίματος</h3><p><b style="color:var(--yel)">Πότε:</b> ${esc(bl.when)}</p><b>Επανάληψη</b><ul class="list">${bl.repeat.map(x => `<li>${esc(x)}</li>`).join('')}</ul><b>Πρόσθεσε (δεν τις είχες)</b><ul class="list">${bl.add.map(([a, b]) => `<li><b>${esc(a)}</b>: ${esc(b)}</li>`).join('')}</ul><b>Με παραπομπή γιατρού</b><ul class="list">${bl.doc.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
}
// γραμμικό γράφημα: ένας άξονας, γραμμές ανά σειρά, προαιρετικές γραμμές-στόχοι
const tOf = d => new Date(d + 'T00:00').getTime();
function lineChart(el, H, ser, o = {}) {
  const svg = el.tagName === 'svg' ? el : (el.querySelector('svg') || el.appendChild(document.createElementNS('http://www.w3.org/2000/svg', 'svg')));
  const W = svg.clientWidth || el.clientWidth || 500, padL = 40, padR = 16, top = 18, bot = 26;
  const all = ser.flatMap(s => s.pts), goals = (o.goals || []);
  const t0 = start.getTime(), t1 = Math.max(dateOf(LEN).getTime(), ...all.map(p => tOf(p.d)));
  const vs = [...all.map(p => p.v), ...goals.filter(g => g.fit).map(g => g.v)];
  let lo = Math.min(...vs), hi = Math.max(...vs); const span = Math.max(hi - lo, o.minSpan || 2); lo -= span * 0.15; hi += span * 0.15;
  if (o.zero) { lo = Math.min(lo, -span * 0.25); hi = Math.max(hi, span * 0.25); }
  const X = t => padL + (t - t0) / (t1 - t0) * (W - padL - padR), Y = v => top + (hi - v) / (hi - lo) * (H - top - bot);
  const stp = [0.5, 1, 2, 5, 10, 20].find(x => (hi - lo) / x <= 5) || 50, dec = stp < 1 ? 1 : 0, mu = cc('#9db0d1');
  let g = '';
  for (let k = Math.ceil(lo / stp) * stp; k <= hi; k += stp) g += `<text x="${padL - 6}" y="${Y(k) + 4}" fill="${mu}" font-size="11" text-anchor="end">${(o.sign && k > 0 ? '+' : '') + nf(k, dec)}</text><line x1="${padL}" x2="${W - padR}" y1="${Y(k)}" y2="${Y(k)}" stroke="rgba(255,255,255,${o.zero && Math.abs(k) < 1e-9 ? '.3' : '.07'})"/>`;
  for (const gl of goals) if (gl.v >= lo && gl.v <= hi) g += `<line x1="${padL}" x2="${W - padR}" y1="${Y(gl.v)}" y2="${Y(gl.v)}" stroke="#2dd4bf" stroke-dasharray="5 5"/><text x="${W - padR - 2}" y="${Y(gl.v) - 6}" fill="${cc('#eaf1ff')}" font-size="11" text-anchor="end">${gl.l}</text>`;
  for (const s of ser) {
    const xy = s.pts.map(p => [X(tOf(p.d)), Y(p.v)]);
    if (s.area && xy.length > 1) g += `<defs><linearGradient id="ga${el.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.c}" stop-opacity=".35"/><stop offset="1" stop-color="${s.c}" stop-opacity="0"/></linearGradient></defs><path d="M${xy.map(p => p.join(',')).join('L')}L${xy[xy.length - 1][0]},${H - bot}L${xy[0][0]},${H - bot}Z" fill="url(#ga${el.id})"/>`;
    if (xy.length > 1) g += `<polyline fill="none" stroke="${s.c}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${xy.map(p => p.join(',')).join(' ')}"/>`;
    g += xy.map(([x, y], i) => `<g><circle cx="${x}" cy="${y}" r="12" fill="transparent"/><circle cx="${x}" cy="${y}" r="4.5" fill="${s.c}" stroke="${cc('#0f1932')}" stroke-width="2"/><title>${ddm(s.pts[i].d)}: ${(o.sign && s.pts[i].v > 0 ? '+' : '') + nfr(s.pts[i].v, 0, o.dec ?? 1)}${o.unit || ''}${s.l ? ' (' + s.l + ')' : ''}</title></g>`).join('');
    if (xy.length) { const [x, y] = xy[xy.length - 1], v = s.pts[s.pts.length - 1].v; g += `<text x="${Math.min(x + 8, W - padR - 34)}" y="${y - 9}" fill="${cc('#eaf1ff')}" font-size="12" font-weight="700">${(o.sign && v > 0 ? '+' : '') + nfr(v, 0, o.dec ?? 1)}</text>`; }
  }
  g += `<text x="${padL}" y="${H - 6}" fill="${mu}" font-size="11">${ddm(iso(start))}</text><text x="${W - padR}" y="${H - 6}" fill="${mu}" font-size="11" text-anchor="end">${new Date(t1).getDate()}/${new Date(t1).getMonth() + 1}</text>`;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('role', 'img'); svg.innerHTML = g;
}
function chartBox(id, H, ser, o, empty) {
  const el = $(id);
  if (!ser.some(s => s.pts.length >= (o.need || 1))) { el.innerHTML = `<div class="chE">${empty}</div>`; return; }
  if (!el.querySelector('svg')) el.innerHTML = '<svg></svg>' + (o.legend ? '<div class="chL"></div>' : '');
  lineChart(el, H, ser, o);
  if (o.legend) el.querySelector('.chL').innerHTML = ser.map(s => `<span><i style="background:${s.c}"></i>${s.l}</span>`).join('');
}
function drawCharts() {
  const blue = cc('#60a5fa'), w0 = C.profile.w;
  lineChart($('chart'), 220, [{ pts: [{ d: iso(start), v: w0 }, ...series('w').filter(x => x.d >= iso(start)).map(x => ({ d: x.d, v: x.w }))], c: blue, area: true }], { goals: [{ v: w0 * 0.95, l: 'στόχος −5%: ' + nf(w0 * 0.95, 1) + ' κ.', fit: true }, { v: w0 * 0.9, l: '−10%: ' + nf(w0 * 0.9, 1) + ' κ.' }], unit: ' κ.', minSpan: 4 });
  lineChart($('chWaist'), 220, [{ pts: [{ d: iso(start), v: C.profile.waist }, ...series('waist').filter(x => x.d >= iso(start)).map(x => ({ d: x.d, v: x.waist }))], c: blue, area: true }], { goals: [{ v: C.profile.waistGoal, l: 'στόχος < ' + C.profile.waistGoal + ' εκ.', fit: true }], unit: ' εκ.', minSpan: 4 });
  const fs = series('fat').map(x => ({ d: x.d, w: valAt('w', x.d), f: x.fat })).filter(x => x.w), ms = series('mus');
  const fk = fs.map(x => ({ d: x.d, v: x.w * x.f / 100 })), mk = ms.map(x => ({ d: x.d, v: x.mus }));
  const rel = a => a.map(p => ({ d: p.d, v: Math.round((p.v - a[0].v) * 10) / 10 }));
  chartBox('chFM', 200, [{ pts: rel(fk), c: '#e76624', l: 'Κιλά λίπους' }, { pts: rel(mk), c: '#00a888', l: 'Μυϊκή μάζα' }], { zero: true, sign: true, unit: ' κ.', legend: true, minSpan: 2 }, 'Θα εμφανιστεί με τη 1η μέτρηση λίπους % και μυϊκής μάζας από τη ζυγαριά.');
  chartBox('chFat', 170, [{ pts: series('fat').map(x => ({ d: x.d, v: x.fat })), c: blue }], { unit: '%', minSpan: 3 }, 'Από τη ζυγαριά λιπομέτρησης.');
  chartBox('chVis', 170, [{ pts: series('vis').map(x => ({ d: x.d, v: x.vis })), c: blue }], { goals: [{ v: 9.5, l: 'φυσιολογικό < 10' }], minSpan: 3 }, 'Από τη ζυγαριά λιπομέτρησης.');
}
const chartRO = new ResizeObserver(() => { if ($('v-progress').classList.contains('on')) drawCharts(); }); chartRO.observe($('chart'));

// ---------- κομφετί & μηνύματα
const fx = $('fx'), cx = fx.getContext('2d'); let parts = [], raf = 0;
function confetti() {
  if (reduce) return;
  const dpr = devicePixelRatio || 1; fx.width = innerWidth * dpr; fx.height = innerHeight * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const cols = [cc('#3b82f6'), cc('#22d3ee'), '#2dd4bf', cc('#a5b4fc'), '#ff6b81', '#ffffff', '#fcd34d'];
  for (let i = 0; i < 150; i++) parts.push({ x: innerWidth / 2 + (Math.random() - .5) * 120, y: innerHeight * .55, vx: (Math.random() - .5) * 14, vy: -Math.random() * 15 - 6, r: Math.random() * Math.PI, vr: (Math.random() - .5) * .3, w: 6 + Math.random() * 6, h: 3 + Math.random() * 4, c: cols[i % cols.length], life: 0 });
  if (!raf) raf = requestAnimationFrame(tick);
}
function tick() {
  cx.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter(p => p.life < 140 && p.y < innerHeight + 20);
  for (const p of parts) { p.life++; p.vy += .38; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.globalAlpha = Math.max(0, 1 - p.life / 140); cx.fillStyle = p.c; cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); cx.restore(); }
  raf = parts.length ? requestAnimationFrame(tick) : (cx.clearRect(0, 0, innerWidth, innerHeight), 0);
}
let toastT;
function toast(icon, msg) { const t = $('toast'); t.innerHTML = ic(icon, 'color:var(--yel)') + '<span>' + esc(msg) + '</span>'; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 3200); }

// ---------- πλοήγηση
const R = { today: renderToday, plan: renderPlan, labs: renderLabs, calc: renderCalc, recipes: renderRecipes, shop: renderShop, swaps: renderSwaps, exercise: renderExercise, progress: renderProgress };
$('side').innerHTML = NAV.map(x => x ? `<a class="nl" href="#${x[0]}">${ic(x[2])}${x[1]}</a>` : '<div class="nsep"></div>').join('');
$('tabs').innerHTML = NAV.slice(0, NT).map(x => `<a href="#${x[0]}">${ic(x[2])}${x[1]}</a>`).join('') + `<button id="more" aria-expanded="false" aria-controls="sheet">${ic('grid')}Άλλα</button>`;
$('sheet').innerHTML = MORE.map(x => `<a href="#${x[0]}">${ic(x[2], 'color:var(--sky)')}${x[1]}</a>`).join('');
$('mClose').innerHTML = ic('x'); $('lgClose').innerHTML = ic('x'); $('lgOpen').innerHTML = ic('plus', 'width:18px;height:18px') + 'Νέα μέτρηση';
function renderProf() { const h = Object.entries(PROF).map(([k, p]) => `<button aria-pressed="${k === PK}" data-prof="${k}">${esc(p.name)}</button>`).join(''); $('profSw').innerHTML = h; $('profSwM').innerHTML = h; }
renderProf();
const cur = () => { const h = location.hash.slice(1); return VIEWS.includes(h) ? h : 'today'; };
function show() {
  const v = cur();
  for (const x of VIEWS) $('v-' + x).classList.toggle('on', x === v);
  for (const a of document.querySelectorAll('#side a, #tabs a')) a.setAttribute('aria-current', a.getAttribute('href') === '#' + v ? 'page' : 'false');
  const inMore = MORE.some(x => x[0] === v); $('more').setAttribute('aria-current', inMore ? 'page' : 'false');
  $('sheet').classList.remove('on'); $('more').setAttribute('aria-expanded', 'false');
  R[v]();
}
const renderAll = () => R[cur()]();
addEventListener('hashchange', () => { show(); scrollTo({ top: 0 }); });

// ---------- συμβάντα
function rerender() { const y = scrollY; renderAll(); scrollTo(0, y); }
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.chk) {
    const key = t.dataset.chk, n = +key.split('-')[0], before = doneCount(n);
    if (t.checked) S.chk[key] = true; else delete S.chk[key];
    save(); rerender();
    const after = doneCount(n);
    if (t.checked && after === 5 && before < 5) { confetti(); toast('trophy', 'Τέλεια μέρα! ' + streak() + ' ' + (streak() === 1 ? 'μέρα' : 'μέρες') + ' σερί'); }
    else if (t.checked) toast('check', C.cheers[(n + after) % C.cheers.length]);
  }
  if (t.dataset.shop) {
    if (t.checked) S.shop[t.dataset.shop] = 1; else delete S.shop[t.dataset.shop];
    save(); rerender();
    const { need } = shopList(shopW); if (t.checked && Object.keys(need).every(f => S.shop['w' + shopW + '-' + f])) { confetti(); toast('cart', 'Τα ψώνια της εβδομάδας ολοκληρώθηκαν!'); }
  }
});
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) { if (e.target === $('modal')) $('modal').classList.remove('on'); if (e.target === $('lgModal')) $('lgModal').classList.remove('on'); if (!e.target.closest('#sheet')) { $('sheet').classList.remove('on'); } return; }
  if (b.id === 'more') { const on = $('sheet').classList.toggle('on'); b.setAttribute('aria-expanded', on); return; }
  if (b.dataset.prof) { // αλλαγή προφίλ
    if (b.dataset.prof !== PK) { PK = b.dataset.prof; try { localStorage.setItem('piato.prof', PK); } catch (e) {} C = mkC(PK); calcT(); renderProf(); rerender(); toast('check', 'Προφίλ: ' + PROF[PK].name); }
    return;
  }
  if (b.dataset.rec) openRecipe(b.dataset.rec);
  else if (b.id === 'mClose') $('modal').classList.remove('on');
  else if (b.id === 'lgClose') $('lgModal').classList.remove('on');
  else if (b.id === 'lgOpen') { $('lgDate').value = iso(new Date()); $('lgModal').classList.add('on'); $('lgW').focus(); }
  else if (b.id === 'nextFact') { factI = (factI + 1) % C.facts.length; $('tFact').textContent = C.facts[factI]; }
  else if (b.dataset.week) { selDay = WEEKS[+b.dataset.week][0]; renderPlan(); }
  else if (b.dataset.day) { selDay = +b.dataset.day; renderPlan(); }
  else if (b.dataset.sw) { shopW = +b.dataset.sw; renderShop(); }
  else if (b.dataset.alt) {
    const key = b.dataset.alt, idx = +b.dataset.i, n = +key.split('-')[0], box = $('alt-' + key);
    if (!box.hidden) { box.hidden = true; b.setAttribute('aria-expanded', 'false'); return; }
    const curId = dayMeals(n)[idx], ck = mealT[curId].k, base = BASE[SLOTS[idx][0]];
    const opts = M.filter(m => m.id !== curId && (m.slot === base || ((base === 'l' || base === 'd') && m.slot === 'x' && !['o_xmas', 'o_nye'].includes(m.id)))).sort((a, c) => Math.abs(mealT[a.id].k - ck) - Math.abs(mealT[c.id].k - ck)).slice(0, 8);
    box.innerHTML = (S.sw[key] ? `<button data-pick="${key}" data-to=""><span>Επαναφορά στο αρχικό: ${esc(MB[orig(n, idx)].n)}</span>${ic('swap', 'width:16px;height:16px')}</button>` : '') + opts.map(m => { const d = mealT[m.id].k - ck; return `<button data-pick="${key}" data-to="${m.id}"><span>${esc(m.n)}</span><span class="mute small" style="white-space:nowrap">${nf(mealT[m.id].k)} kcal (${d >= 0 ? '+' : '−'}${nf(Math.abs(d))})</span></button>`; }).join('');
    box.hidden = false; b.setAttribute('aria-expanded', 'true');
  }
  else if (b.dataset.pick) { const key = b.dataset.pick; if (b.dataset.to) S.sw[key] = b.dataset.to; else delete S.sw[key]; save(); rerender(); toast('swap', 'Το γεύμα άλλαξε. Η λίστα ψωνιών ενημερώθηκε.'); }
  else if (b.dataset.del) { S.log = S.log.filter(x => x.id !== b.dataset.del); save(); renderProgress(); }
});
$('rq').addEventListener('input', renderRecipes);
addEventListener('keydown', e => { if (e.key === 'Escape') { $('modal').classList.remove('on'); $('lgModal').classList.remove('on'); $('sheet').classList.remove('on'); } });
$('lgDate').value = iso(new Date());
$('logForm').addEventListener('submit', e => {
  e.preventDefault();
  const F = { w: 'lgW', waist: 'lgWaist', fat: 'lgFat', mus: 'lgMus', wat: 'lgWat', vis: 'lgVis', hip: 'lgHip' }, d = $('lgDate').value, got = {};
  for (const [k, id] of Object.entries(F)) { const v = parseFloat($(id).value); if (v > 0) got[k] = v; }
  if (!d || !Object.keys(got).length) return;
  const ex = S.log.find(x => x.d === d);
  if (ex) Object.assign(ex, got, { t: Date.now() }); else S.log.push({ id: d + '-' + Date.now().toString(36), d, w: null, waist: null, ...got, t: Date.now() });
  save(); for (const id of Object.values(F)) $(id).value = ''; $('lgModal').classList.remove('on'); renderProgress();
  toast('check', 'Η μέτρηση αποθηκεύτηκε.');
});
show();
}
