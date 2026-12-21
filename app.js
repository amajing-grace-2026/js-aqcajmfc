'use strict';
/* ===== Data bawaan tim (dari pola jadwal Okt–Des 2026) ===== */
const DEFAULT_ROSTER = [
  {name:'Edwin',  wil:'B', max:5, slots:{VOL_FOH:10, SP_FOH:2, SS12_BC:1, SS12_STAGE:1}},
  {name:'Yohanes',aliases:['Johanes','Yohanes'], wil:'B', max:3, slots:{SS12_FOH:5}},
  {name:'Wewe',   wil:'B', max:4, slots:{SS12_FOH:2, SS12_BC:2, SP_FOH:2, SP_STAGE:1, SS12_STAGE:1}},
  {name:'Yongky', aliases:['Yongki','Yongkie'], wil:'BU', max:4, slots:{AOG_FOH:3, SS12_FOH:2, SS34_FOH:1, U12_FOH:1, U3_FOH:2, SS12_BC:1, SP_FOH:2, SP_BC:1, VOL_FOH:1}},
  {name:'Daniel', wil:'B', max:4, slots:{SS12_BC:3, AOG_FOH:2, AOG_BC:2, SS12_FOH:1, SP_FOH:2, SP_BC:2, VOL_FOH:1}},
  {name:'Budhi',  aliases:['Budi'], wil:'B', max:2, slots:{SS34_FOH:1}},
  {name:'Sindra', wil:'B', max:4, slots:{SS34_FOH:3, SS12_STAGE:1, SP_FOH:2}},
  {name:'Johan',  wil:'B', max:4, slots:{SS34_FOH:3, SS12_STAGE:2}},
  {name:'Jason',  wil:'B', max:4, slots:{VOL_STAGE:3, AOG_STAGE:2, VOL_BC:1}},
  {name:'Brian',  wil:'B', max:4, slots:{VOL_STAGE:3, AOG_FOH:2, AOG_STAGE:1, VOL_BC:1, AOG_BC:1, SS34_BC:2, SS12_BC:1, SP_BC:2, U3_STAGE:1}},
  {name:'Tyas',   wil:'B', max:3, slots:{AOG_STAGE:3, AOG_BC:2, AOG_FOH:1}},
  {name:'Victor', wil:'B', max:4, hindariPagi:true, slots:{VOL_BC:3, AOG_BC:3, SS34_BC:2, SS12_BC:1, SP_BC:1}},
  {name:'David',  wil:'B', max:4, slots:{VOL_BC:3, VOL_STAGE:2, SS12_STAGE:2, SP_STAGE:2}},
  {name:'Yola',   wil:'B', max:3, slots:{AOG_BC:2, AOG_STAGE:2, SS34_BC:2, SS34_STAGE:2, SS12_STAGE:1}},
  {name:'Pribadi',wil:'B', max:4, slots:{SS12_STAGE:3, SS34_STAGE:2, SP_STAGE:3}},
  {name:'Roy',    wil:'B', max:4, slots:{SS12_STAGE:2, SS34_STAGE:3, SP_STAGE:3}},
  {name:'Nathan', wil:'B', max:4, slots:{SS34_BC:3, SS12_BC:2, VOL_BC:1, AOG_BC:1, SP_BC:2}},
  {name:'Eko',    wil:'B', max:4, slots:{SS34_STAGE:3}},
  {name:'Steven', wil:'B', max:3, slots:{AOG_STAGE:3}},
  {name:'Jonson', wil:'B', max:3, trainee:true, slots:{SS12_STAGE2:3, SP_STAGE2:3}},
  {name:'Miko',   wil:'B', max:3, trainee:true, slots:{SS12_STAGE2:3, SP_STAGE2:2}},
  {name:'Bob',    wil:'U', max:5, slots:{U12_FOH:6}},
  {name:'Edo',    wil:'U', max:4, slots:{U3_FOH:4, U12_FOH:2}},
  {name:'Prass',  aliases:['Pras'], wil:'U', max:4, slots:{U3_FOH:2, U12_FOH:1, U12_STAGE:2, U3_STAGE:2}},
  {name:'Sutikno',wil:'U', max:4, slots:{U12_STAGE:3, U3_STAGE:3, U12_FOH:1}},
  {name:'Jerry',  wil:'U', max:4, slots:{U12_STAGE:3, U3_STAGE:3}},
  {name:'Momon',  wil:'U', max:4, slots:{U12_STAGE:3, U3_STAGE:3}},
  {name:'Tito',   wil:'U', max:3, trainee:true, slots:{U3_STAGE2:3}},
  {name:'Marvel', wil:'U', max:3, trainee:true, slots:{U3_STAGE2:3}},
];

const BULAN = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const HARI = ['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
const MONTH_WORDS = {jan:1,januari:1,feb:2,februari:2,mar:3,maret:3,apr:4,april:4,mei:5,may:5,jun:6,juni:6,jul:7,juli:7,agu:8,agt:8,ags:8,agustus:8,aug:8,sep:9,sept:9,september:9,okt:10,oct:10,oktober:10,nov:11,november:11,des:12,dec:12,desember:12};
const SVC = {
  VOL: {name:'VOLTAGE', wil:'B', kind:'sat', pagi:false, pos:['FOH','STAGE','BC']},
  AOG: {name:'ARMY OF GOD', wil:'B', kind:'sat', pagi:false, pos:['FOH','STAGE','BC']},
  SS12:{name:'SUNDAY SERVICE 1-2', wil:'B', kind:'sun', pagi:true, pos:['FOH','STAGE','STAGE2?','BC']},
  SS34:{name:'SUNDAY SERVICE 3-4', wil:'B', kind:'sun', pagi:false, pos:['FOH','STAGE','BC']},
  U12: {name:'UMUM 1-2', wil:'U', kind:'utr', pagi:true, pos:['FOH','STAGE']},
  U3:  {name:'AOG-UMUM 3', wil:'U', kind:'utr', pagi:false, pos:['FOH','STAGE','STAGE2?']},
};
// pasangan ibadah berurutan (boleh rangkap di hari yang sama)
const ADJ = {VOL:'AOG', AOG:'VOL', SS12:'SS34', SS34:'SS12', U12:'U3', U3:'U12'};

/* ===== State ===== */
const LS = 'jadwalSound.v1';
let S = load();
function load(){
  try{
    const s = JSON.parse(localStorage.getItem(LS));
    if(s && s.roster){
      if((s.rosterVer||1) < 2){ // tambahkan posisi cadangan baru tanpa menimpa ubahan pengguna
        for(const d of DEFAULT_ROSTER){ const r = s.roster.find(x => x.name === d.name); if(r) for(const k in d.slots) if(!(k in r.slots)) r.slots[k] = d.slots[k]; }
        s.rosterVer = 2;
      }
      return s;
    }
  }catch(e){}
  return {month: '2027-01', roster: structuredClone(DEFAULT_ROSTER), rosterVer: 2, izin:{}, acara:{}, result:{}, start:{}};
}
function save(){ localStorage.setItem(LS, JSON.stringify(S)); }
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ym = () => S.month.split('-').map(Number);
const daysIn = (y,m) => new Date(y, m, 0).getDate();
const member = n => S.roster.find(r => r.name === n);

function izinFor(){
  const k = S.month; S.izin[k] = S.izin[k] || {};
  for(const r of S.roster){
    if(!S.izin[k][r.name]) S.izin[k][r.name] = {off:'', pagi:!!r.hindariPagi, only:'', aktif:true};
  }
  return S.izin[k];
}
function parseDays(str, max){
  const out = new Set();
  for(const part of String(str).split(/[,;\s]+/)){
    if(!part) continue;
    const m = part.match(/^(\d{1,2})(?:-(\d{1,2}))?$/);
    if(!m) continue;
    const a = +m[1], b = m[2] ? +m[2] : a;
    for(let d=Math.min(a,b); d<=Math.max(a,b); d++) if(d>=1 && d<=max) out.add(d);
  }
  return out;
}
function availability(){
  const [y,m] = ym(), max = daysIn(y,m), iz = izinFor(), A = {};
  for(const r of S.roster){
    const z = iz[r.name];
    A[r.name] = {off: parseDays(z.off, max), pagi: z.pagi, only: z.only, aktif: z.aktif};
  }
  for(const ru of rules()) if(ru.jenis === 'pagi' && A[ru.nama]) A[ru.nama].pagi = true;
  return A;
}

/* ===== Aturan tambahan ===== */
const rules = () => (S.rules = S.rules || []);
/* Trainee yang ikut tandem dengan mentor (tab Training) */
const training = () => (S.training = S.training || []);
const traineeSet = () => new Set(training().map(t => t.nama));
/* ===== Aturan dasar (bisa diubah di tab Aturan) ===== */
const DEFAULT_CFG = {
  rataAktif: true,     // pemerataan beban
  rataLonggar: 0,      // 0 = ketat (mis. 2–3 hari), 1 = longgar (mis. 1–4 hari)
  rotasiAktif: true,   // rotasi FOH SS 3-4
  rotasiA: 'Johan', rotasiB: 'Sindra', rotasiMulai: '2027-01-03',
  maxSlotHari: 2,      // batas slot per orang per hari
  larangLintas: true,  // tidak boleh Barat & Utara di hari yang sama
  rangkapBerurutan: true, // rangkap hanya di ibadah berurutan (wilayah sama)
  bcSabtu: true,       // BC Sabtu diusahakan satu orang untuk VOLTAGE + ARMY OF GOD
  trainee: true,       // isi slot Stage ke-2 (trainee)
  pagi: ['SS12', 'U12'],  // ibadah yang dianggap pagi
};
const cfg = () => Object.assign({}, DEFAULT_CFG, S.cfg || {});
const IBADAH_LABEL = {'*':'semua ibadah', VOL:'VOLTAGE', AOG:'ARMY OF GOD', SS12:'SS 1-2', SS34:'SS 3-4', U12:'UMUM 1-2', U3:'AOG-UMUM 3', SP:'acara khusus'};
const ruleSvc = (ru, svc) => ru.ibadah === '*' || (ru.ibadah === 'SP' ? svc.kind === 'sp' : (svc.id === ru.ibadah || svc.key === ru.ibadah || svc.alt === ru.ibadah));
const rulePos = (ru, slot) => ru.posisi === '*' || cat(slot.pos) === ru.posisi;
const ruleHits = (jenis, name, svc, slot) => rules().some(ru => ru.jenis === jenis && ru.nama === name && ruleSvc(ru, svc) && rulePos(ru, slot));
const ruleMax = name => { const l = rules().filter(ru => ru.jenis === 'max' && ru.nama === name).map(ru => ru.angka); return l.length ? Math.min(...l) : Infinity; };
const rulePisah = name => rules().filter(ru => ru.jenis === 'pisah' && (ru.nama === name || ru.nama2 === name)).map(ru => ru.nama === name ? ru.nama2 : ru.nama);
function ruleText(ru){
  const tempat = `${IBADAH_LABEL[ru.ibadah]} (${ru.posisi === '*' ? 'semua posisi' : ru.posisi})`;
  return ru.jenis === 'tetap' ? `<b>${esc(ru.nama)}</b> selalu ditempatkan di ${tempat}`
    : ru.jenis === 'larang' ? `<b>${esc(ru.nama)}</b> tidak boleh di ${tempat}`
    : ru.jenis === 'max' ? `<b>${esc(ru.nama)}</b> maksimal ${ru.angka} hari tugas per bulan`
    : ru.jenis === 'pagi' ? `<b>${esc(ru.nama)}</b> selalu dihindarkan dari ibadah pagi`
    : `<b>${esc(ru.nama)}</b> dan <b>${esc(ru.nama2)}</b> tidak bertugas di hari yang sama`;
}

/* ===== Parser teks WA ===== */
function parsePaste(text){
  const [, tm] = ym(), iz = izinFor(), msgs = [], max = daysIn(...ym());
  let defMonth = tm; // bulan bawaan; bisa diganti oleh judul mis. "Yg tidak bisa Desember:"
  for(let raw of text.split(/\n/)){
    let line = raw.replace(/[​-‏⁠﻿]/g,'').trim();
    if(!line) continue;
    line = line.replace(/^\s*\d+\s*[.)]\s*/, '');
    // cari nama
    let found = null, foundTok = null;
    for(const r of S.roster){
      for(const nm of [r.name, ...(r.aliases||[])]){
        const re = new RegExp('(^|[^a-z])' + nm.toLowerCase() + '([^a-z]|$)', 'i');
        if(re.test(line)){ found = r; foundTok = nm; break; }
      }
      if(found) break;
    }
    if(!found){
      const mw = (line.toLowerCase().match(/[a-z]+/g) || []).find(w => MONTH_WORDS[w]);
      if(mw && !/\d/.test(line)){ defMonth = MONTH_WORDS[mw]; msgs.push('ℹ️ Judul daftar: bulan ' + BULAN[defMonth-1] + ' (baris tanpa nama bulan dianggap bulan ini)'); continue; }
      if(/[a-z]/i.test(line) && /\d/.test(line)) msgs.push('⚠️ Nama tidak dikenal: "' + line + '" (tambahkan di tab Tim)'); continue; }
    const z = iz[found.name];
    const notes = [];
    if(/pagi/i.test(line)){ z.pagi = true; notes.push('hindari pagi'); }
    if(/hanya/i.test(line)){
      if(/3\s*-?\s*4/.test(line)){ z.only = 'SS34'; notes.push('hanya SS 3-4'); }
      else if(/1\s*-?\s*2/.test(line)){ z.only = 'SS12'; notes.push('hanya SS 1-2'); }
      msgs.push('✓ ' + found.name + ': ' + notes.join(', '));
      continue;
    }
    let t = line.replace(/\([^)]*\)/g,' ').replace(new RegExp(foundTok,'i'),' ');
    t = t.replace(/(\d{1,2})\s*(?:s\.?\s*d\.?|s\/d|sampai|–|-)\s*(\d{1,2})/gi, '$1-$2');
    const re = /(\d{1,2})-(\d{1,2})|(\d{1,2})|([a-zA-Z]+)/g;
    let pending = [], days = new Set(), mm;
    const flush = mon => { if(mon === tm) pending.forEach(d => days.add(d)); pending = []; };
    while((mm = re.exec(t))){
      if(mm[1]){ for(let d=+mm[1]; d<=+mm[2]; d++) pending.push(d); }
      else if(mm[3]) pending.push(+mm[3]);
      else { const w = mm[4].toLowerCase(); if(MONTH_WORDS[w]) flush(MONTH_WORDS[w]); }
    }
    flush(defMonth);
    const valid = [...days].filter(d => d>=1 && d<=max).sort((a,b)=>a-b);
    const prev = parseDays(z.off, max); valid.forEach(d => prev.add(d));
    z.off = [...prev].sort((a,b)=>a-b).join(', ');
    msgs.push('✓ ' + found.name + ': ' + (valid.length ? 'tidak bisa tgl ' + valid.join(', ') : 'tidak ada tanggal di ' + BULAN[tm-1]) + (notes.length ? ' · ' + notes.join(', ') : ''));
  }
  save();
  return msgs;
}

/* ===== Susun daftar ibadah ===== */
function buildServices(){
  const [y,m] = ym(), list = [], acara = (S.acara[S.month]||[]).slice().sort((a,b)=>a.tgl-b.tgl);
  const mk = (date, id, extra={}) => {
    const base = SVC[id] || {};
    const def = Object.assign({}, base, extra);
    return {date, dow:new Date(y,m-1,date).getDay(), id, key: def.key || id, name:def.name, wil:def.wil, kind:def.kind, pagi: def.kind === 'sp' ? false : cfg().pagi.includes(id),
      slots: def.pos.map(p => ({pos:p.replace('?',''), opt:p.endsWith('?'), who:null}))};
  };
  const sp = (a) => mk(a.tgl, 'SP', {key:'SP', name:a.nama.toUpperCase(), wil:'B', kind:'sp', pagi:false, pos:['FOH','STAGE', ...(a.stage2?['STAGE2']:['STAGE2?']), 'BC']});
  const spu = (a) => mk(a.tgl, 'SPU', {key:'U12', name:a.nama.toUpperCase(), wil:'U', kind:'sp', pagi:false, pos:['FOH','STAGE']});
  for(let d=1; d<=daysIn(y,m); d++){
    const dow = new Date(y,m-1,d).getDay(), todays = acara.filter(a => +a.tgl === d);
    const ins = []; // acara tanpa pengganti
    if(dow === 6){
      for(const id of ['VOL','AOG']){
        const rep = todays.find(a => a.ganti === id);
        if(rep){ const x = sp(rep); x.alt = id; list.push(x); } else list.push(mk(d, id));
      }
    }
    if(dow === 0){ ['SS12','SS34'].forEach(id => list.push(mk(d,id))); }
    for(const a of todays) if(!a.ganti || dow !== 6) list.push(sp(a));
    for(const a of todays) if(a.utara) ins.push(spu(a));
    if(dow === 0){ ['U12','U3'].forEach(id => list.push(mk(d,id))); }
    list.push(...ins);
  }
  return list;
}

/* ===== Mesin penyusun ===== */
const cat = pos => pos === 'STAGE2' ? 'STAGE' : pos;
function weightOf(r, svc, slot, ctx){
  const key = svc.key + '_' + slot.pos;
  let w = r.slots[key] || 0;
  if(svc.alt) w = Math.max(w, r.slots[svc.alt + '_' + slot.pos] || 0); // acara pengganti mewarisi tim ibadah aslinya
  const C = cfg();
  if(C.rotasiAktif && key === 'SS34_FOH' && (r.name === C.rotasiA || r.name === C.rotasiB)){
    w = (r.name === ctx.ss34pref[svc.date]) ? 6 : 1;
  }
  if(ruleHits('tetap', r.name, svc, slot)) w = Math.max(w, 10);
  return w;
}
// Rotasi FOH SS 3-4 otomatis & bersambung antar bulan: Minggu mulai = orang A, lalu selang-seling tiap Minggu
function ss34Name(y, m, d){
  const C = cfg(), [sy, sm, sd] = (C.rotasiMulai || '2027-01-03').split('-').map(Number);
  const weeks = Math.round((Date.UTC(y, m-1, d) - Date.UTC(sy, sm-1, sd)) / (7*864e5));
  return ((weeks % 2) + 2) % 2 === 0 ? C.rotasiA : C.rotasiB;
}
// Target pemerataan: perkiraan rata-rata hari tugas per orang aktif, plus batas atas & bawah
function loadTarget(svcs, A){
  // yang dihitung: anggota aktif yang punya posisi biasa/utama (bobot ≥ 2); yang hanya cadangan tidak dipaksa ikut kuota
  const TR = traineeSet();
  const E = S.roster.filter(r => A[r.name] && A[r.name].aktif && !TR.has(r.name) && Object.values(r.slots).some(w => w >= 2));
  let req = 0, opt = 0; svcs.forEach(s => s.slots.forEach(x => x.opt ? opt++ : req++));
  const mean = E.length ? (req + opt * 0.7) / 1.15 / E.length : 0;
  const L = +cfg().rataLonggar || 0;
  return {E, mean, hi: Math.max(1, Math.ceil(mean) + L), lo: Math.max(1, Math.floor(mean) - L)};
}
function generate(iters = 2500){
  const svcs = buildServices(), A = availability(), [y,m] = ym();
  const ss34pref = {};
  svcs.filter(s => s.id === 'SS34').forEach(s => { ss34pref[s.date] = ss34Name(y, m, s.date); });
  const ctx = {ss34pref};
  // kandidat per slot
  const flat = [], TRN = traineeSet();
  svcs.forEach((svc, si) => svc.slots.forEach((slot, pi) => {
    const cands = [];
    for(const r of S.roster){
      const a = A[r.name];
      if(!a.aktif || a.off.has(svc.date)) continue;
      if(TRN.has(r.name)) continue; // trainee hanya ikut tandem, tidak dijadwalkan sendiri
      if(a.only && a.only !== svc.id) continue;
      if(ruleHits('larang', r.name, svc, slot)) continue;
      const w = weightOf(r, svc, slot, ctx);
      if(w > 0) cands.push({r, w});
      else if(!slot.opt && r.wil.includes(svc.wil) && Object.keys(r.slots).some(k => cat(k.split('_')[1]) === cat(slot.pos)))
        cands.push({r, w:0, fb:true});
    }
    cands.forEach(c => { c.rmax = ruleMax(c.r.name); c.pisah = rulePisah(c.r.name); });
    const real = cands.filter(c => !c.fb).length, top = Math.max(0, ...cands.map(c => c.w));
    flat.push({si, pi, svc, slot, cands, real, top});
  }));
  const dayAdj = (d) => [d-1, d+1];
  const T = loadTarget(svcs, A), C = cfg();
  let best = null, bestScore = -Infinity;
  for(let it=0; it<iters; it++){
    const order = flat.map(f => ({f, k: (f.top>=5 ? 0 : 1000) + (f.slot.opt ? 500 : 0) + f.real + Math.random()*3}))
      .sort((a,b) => a.k - b.k).map(x => x.f);
    const on = {};   // on[name][date] = [svc]
    const days = {}; // jumlah hari tugas
    const pick = {};
    let total = 0;
    for(const f of order){
      const {svc, slot} = f, opts = [];
      for(const c of f.cands){
        if(f.slot.opt && (!C.trainee || c.fb || c.w < 1)) continue;
        const n = c.r.name, today = (on[n] && on[n][svc.date]) || [];
        if(today.includes(svc)) continue;
        if(today.length >= C.maxSlotHari) continue;
        if(C.larangLintas && today.some(t => t.wil !== svc.wil)) continue;
        let s = c.fb ? -30 : c.w * 12;
        const dcount = days[n] || 0;
        const cap = C.rataAktif ? Math.min(c.r.max || 99, T.hi) : (c.r.max || 99);
        if(f.slot.opt && !today.length && dcount + 1 > cap) continue; // slot tambahan tidak boleh melewati batas
        if(!today.length && dcount + 1 > c.rmax) continue;                         // aturan: maksimal hari
        if(c.pisah.some(p => on[p] && on[p][svc.date])) continue;                 // aturan: jangan di hari yang sama
        if(!today.length){
          s -= (C.rataAktif ? 8 : 3) * (2*dcount + 1);   // makin sering bertugas, makin mahal
          if(dcount + 1 > cap) s -= C.rataAktif ? 80 : 35; // di atas batas
          if(C.rataAktif && dcount < T.lo && !c.fb && T.E.includes(c.r)) s += 10; // dorong yang belum kebagian (di posisinya sendiri)
          if(dayAdj(svc.date).some(d => on[n] && on[n][d])) s -= 2;
        } else {
          const t = today[0], tSlot = t.slots.find(x => x.who === n);
          const pair = ADJ[t.id] === svc.id || (svc.kind === 'sp' && t.kind === 'sat') || (t.kind === 'sp' && svc.kind === 'sat');
          if(C.rangkapBerurutan && !pair) continue;
          if(C.bcSabtu && pair && cat(slot.pos) === 'BC' && tSlot && tSlot.pos === 'BC' && svc.kind !== 'sun') s += 8;
          else if(pair) s -= 4;
          else s -= 15;
        }
        if(A[n].pagi && svc.pagi) s -= 45;
        opts.push({c, s});
      }
      if(!opts.length){ if(!slot.opt) total -= 200; pick[f.si+'.'+f.pi] = null; continue; }
      const mx = Math.max(...opts.map(o => o.s)), temp = 6;
      const ws = opts.map(o => Math.exp((o.s - mx)/temp)); let rnd = Math.random() * ws.reduce((a,b)=>a+b,0), k = 0;
      while(rnd > ws[k] && k < ws.length-1){ rnd -= ws[k]; k++; }
      const ch = opts[k], n = ch.c.r.name;
      slot.who = n; // sementara, untuk deteksi BC rangkap
      pick[f.si+'.'+f.pi] = n;
      on[n] = on[n] || {}; on[n][svc.date] = on[n][svc.date] || [];
      if(!on[n][svc.date].length) days[n] = (days[n]||0) + 1;
      on[n][svc.date].push(svc);
      total += ch.s;
    }
    // pemerataan: hukum selisih dari rata-rata dan yang di bawah batas bawah
    if(C.rataAktif) for(const r of T.E){
      const d = days[r.name] || 0;
      total -= 15 * (d - T.mean) ** 2;
      if(d < T.lo) total -= 80 * (T.lo - d);
      if(d > T.hi) total -= 80 * (d - T.hi);
    }
    flat.forEach(f => f.slot.who = null);
    if(total > bestScore){ bestScore = total; best = pick; }
  }
  flat.forEach(f => f.slot.who = best[f.si+'.'+f.pi] || null);
  assignTandem(svcs);
  return svcs;
}

// Pasangkan trainee ke slot mentornya: satu kali per hari, maksimal t.maks per bulan, tersebar merata
function assignTandem(svcs){
  svcs.forEach(s => s.slots.forEach(x => delete x.tandem));
  const A = availability(), busy = {}, TRS = traineeSet();
  const mark = (n, d) => (busy[n] = busy[n] || new Set()).add(d);
  svcs.forEach(s => s.slots.forEach(x => { if(x.who) mark(x.who, s.date); }));
  for(const t of training()){
    const a = A[t.nama]; if(a && !a.aktif) continue;
    const byDay = [], seen = new Set();
    svcs.forEach(s => s.slots.forEach(x => {
      if(!x.who || x.tandem || cat(x.pos) !== 'STAGE') return;          // tandem selalu di Stage
      if(!t.semua && !t.mentor.includes(x.who)) return;
      if(TRS.has(x.who)) return;
      if(a && (a.off.has(s.date) || (a.only && a.only !== s.id) || (a.pagi && s.pagi))) return;
      if(seen.has(s.date) || (busy[t.nama] && busy[t.nama].has(s.date))) return;
      seen.add(s.date); byDay.push(x);
    }));
    const n = Math.min(t.maks || 4, byDay.length);
    for(let k = 0; k < n; k++){ const x = byDay[Math.floor(k * byDay.length / n)]; x.tandem = t.nama; }
  }
}

/* ===== Pemeriksaan ===== */
function check(svcs){
  const A = availability(), out = [], on = {}, C = cfg(), T = loadTarget(svcs, A);
  svcs.forEach(svc => {
    const seen = new Set();
    svc.slots.forEach(sl => {
      const tag = `${svc.date} ${BULAN[ym()[1]-1].slice(0,3)} · ${svc.name} · ${sl.pos==='STAGE2'?'STAGE':sl.pos}`;
      if(!sl.who){ if(!sl.opt) out.push(['bad', `${tag}: KOSONG`]); return; }
      const n = sl.who, a = A[n], r = member(n);
      if(!a || !r){ out.push(['bad', `${tag}: "${n}" tidak ada di data tim`]); return; }
      if(seen.has(n)) out.push(['bad', `${tag}: ${n} dobel di ibadah yang sama`]); seen.add(n);
      if(a.off.has(svc.date)) out.push(['bad', `${tag}: ${n} izin tidak bisa tgl ini`]);
      if(!a.aktif) out.push(['bad', `${tag}: ${n} ditandai tidak aktif`]);
      if(a.only && a.only !== svc.id) out.push(['bad', `${tag}: ${n} hanya bisa ${IBADAH_LABEL[a.only] || a.only}`]);
      if(ruleHits('larang', n, svc, sl)) out.push(['bad', `${tag}: ${n} melanggar aturan tambahan (tidak boleh di sini)`]);
      if(a.pagi && svc.pagi) out.push(['warn', `${tag}: ${n} minta dihindarkan dari ibadah pagi`]);
      if(!r.slots[svc.key+'_'+sl.pos] && !(svc.alt && r.slots[svc.alt+'_'+sl.pos]) && !(sl.pos==='STAGE2' && r.slots[svc.key+'_STAGE'])) out.push(['warn', `${tag}: ${n} di luar posisi biasanya (darurat)`]);
      on[n] = on[n] || {}; (on[n][svc.date] = on[n][svc.date] || []).push(svc);
    });
  });
  // tandem trainee
  const TRS = traineeSet(), tandemCount = {};
  svcs.forEach(svc => svc.slots.forEach(sl => {
    const tag = `${svc.date} ${BULAN[ym()[1]-1].slice(0,3)} · ${svc.name}`;
    if(sl.who && TRS.has(sl.who)) out.push(['warn', `${tag}: ${sl.who} sedang training, seharusnya hanya tandem`]);
    if(!sl.tandem) return;
    const t = training().find(x => x.nama === sl.tandem), a = A[sl.tandem];
    tandemCount[sl.tandem] = (tandemCount[sl.tandem]||0) + 1;
    if(a && a.off.has(svc.date)) out.push(['bad', `${tag}: ${sl.tandem} (training) izin tidak bisa tgl ini`]);
    if(cat(sl.pos) !== 'STAGE') out.push(['warn', `${tag}: ${sl.tandem} (training) tandem di ${sl.pos}, seharusnya di Stage`]);
    else if(!sl.who) out.push(['warn', `${tag}: ${sl.tandem} (training) tandem di slot Stage yang kosong`]);
    else if(t && !t.semua && !t.mentor.includes(sl.who)) out.push(['warn', `${tag}: ${sl.tandem} (training) tandem dengan ${sl.who}, bukan orang Stage pilihannya`]);
  }));
  for(const t of training()){
    const c = tandemCount[t.nama] || 0;
    if(A[t.nama] && !A[t.nama].aktif) continue;
    if(c === 0) out.push(['warn', `${t.nama} (training) belum dapat jadwal tandem — orang Stage pilihannya tidak bertugas di hari yang cocok`]);
    else if(c > (t.maks || 4)) out.push(['warn', `${t.nama} (training) tandem ${c}x, melebihi maks ${t.maks || 4}`]);
  }
  const days = {};
  for(const n in on){
    days[n] = Object.keys(on[n]).length;
    for(const d in on[n]){
      const l = [...new Set(on[n][d])];
      if(C.larangLintas && new Set(l.map(s => s.wil)).size > 1) out.push(['bad', `Tgl ${d}: ${n} bertugas di Barat & Utara sekaligus`]);
      if(on[n][d].length > C.maxSlotHari) out.push(['bad', `Tgl ${d}: ${n} pegang ${on[n][d].length} slot (batas ${C.maxSlotHari})`]);
      for(const p of rulePisah(n)) if(n < p && on[p] && on[p][d]) out.push(['bad', `Tgl ${d}: ${n} dan ${p} bertugas di hari yang sama (aturan tambahan)`]);
    }
    if(days[n] > ruleMax(n)) out.push(['bad', `${n}: ${days[n]} hari tugas, melebihi aturan maksimal ${ruleMax(n)}`]);
    if(C.rataAktif && member(n) && days[n] > T.hi) out.push(['warn', `${n}: ${days[n]} hari tugas, di atas batas pemerataan (${T.hi})`]);
  }
  if(C.rataAktif) for(const r of T.E) if((days[r.name]||0) < T.lo) out.push(['warn', `${r.name}: hanya ${days[r.name]||0} hari tugas, di bawah batas pemerataan (${T.lo})`]);
  return {issues: out, days, T, tandemCount};
}

/* ===== Tampilan ===== */
function renderIzin(){
  const iz = izinFor(), [y,m] = ym();
  const rows = S.roster.map(r => {
    const z = iz[r.name], has = z.off || z.only || (z.pagi && !r.hindariPagi);
    return `<tr class="${has?'has':''} ${z.aktif?'':'off'}" data-n="${esc(r.name)}">
      <td><b>${esc(r.name)}</b><br><small>${r.wil==='U'?'Utara':r.wil==='BU'?'Barat+Utara':'Barat'}${r.trainee?' · trainee':''}</small></td>
      <td><input type="text" data-f="off" value="${esc(z.off)}" placeholder="—"></td>
      <td><label><input type="checkbox" data-f="pagi" ${z.pagi?'checked':''}> hindari pagi</label></td>
      <td><select data-f="only"><option value="">semua ibadah</option><option value="SS12" ${z.only==='SS12'?'selected':''}>hanya SS 1-2</option><option value="SS34" ${z.only==='SS34'?'selected':''}>hanya SS 3-4</option><option value="AOG" ${z.only==='AOG'?'selected':''}>AOG saja</option><option value="VOL" ${z.only==='VOL'?'selected':''}>Voltage saja</option></select></td>
      <td><button class="edit-btn" data-edit="${esc(r.name)}">Edit</button></td>
      <td><label><input type="checkbox" data-f="aktif" ${z.aktif?'checked':''}> aktif</label></td></tr>`;
  }).join('');
  $('#izinTable').innerHTML = `<tr><th>Nama</th><th>Tidak bisa tgl (${BULAN[m-1]} ${y})</th><th></th><th>Batasan</th><th></th><th></th></tr>` + rows;
}
$('#izinTable').addEventListener('change', e => {
  const tr = e.target.closest('tr'); if(!tr) return;
  const z = izinFor()[tr.dataset.n], f = e.target.dataset.f;
  z[f] = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
  save(); renderIzin();
});

function renderAcara(){
  const l = S.acara[S.month] || [];
  $('#acaraList').innerHTML = l.length ? l.map((a,i) => `<div class="acara-item"><span><b>Tgl ${a.tgl}</b> — ${esc(a.nama)}${a.stage2?' · 2 stage':''}${a.utara?' · + Utara':''}${a.ganti?' · gantikan '+(a.ganti==='VOL'?'VOLTAGE':'ARMY OF GOD'):''}</span><button data-del="${i}">Hapus</button></div>`).join('') : '<p class="hint">Belum ada acara khusus.</p>';
}
$('#acaraList').addEventListener('click', e => {
  if(e.target.dataset.del === undefined) return;
  S.acara[S.month].splice(+e.target.dataset.del, 1); save(); renderAcara();
});
$('#btnAcara').onclick = () => {
  const tgl = +$('#acTgl').value, nama = $('#acNama').value.trim(), [y,m] = ym();
  if(!tgl || tgl > daysIn(y,m) || !nama){ alert('Isi tanggal dan nama acara.'); return; }
  (S.acara[S.month] = S.acara[S.month] || []).push({tgl, nama, stage2:$('#acStage2').checked, utara:$('#acUtara').checked, ganti:$('#acGanti').value});
  $('#acTgl').value = ''; $('#acNama').value = ''; save(); renderAcara();
};

/* Tombol + / − di kolom Stage: tambah/kurangi baris (maks 3 orang, min 1) */
const STAGE_MAX = 3;
const stageRows = s => s.slots.filter(x => cat(x.pos) === 'STAGE').reduce((n, x) => n + 1 + (x.tandem ? 1 : 0), 0);
function stagePlusMinus(i, plus){
  const s = S.result[S.month][i], n = stageRows(s);
  if(plus){
    if(n >= STAGE_MAX) return;
    let last = -1; s.slots.forEach((x, j) => { if(cat(x.pos) === 'STAGE') last = j; });
    s.slots.splice(last + 1, 0, {pos:'STAGE2', who:null, opt:true, manual:true});
  } else {
    if(n <= 1) return;
    const idx = s.slots.map((x, j) => j).filter(j => cat(s.slots[j].pos) === 'STAGE');
    const st2 = idx.filter(j => s.slots[j].pos === 'STAGE2'), j = st2.length ? st2[st2.length-1] : idx[idx.length-1], x = s.slots[j];
    if(x.tandem) delete x.tandem;
    else if(x.pos === 'STAGE2') s.slots.splice(j, 1);
    else return;
  }
  save(); renderJadwal();
}
$('#jadwalOut').addEventListener('click', e => {
  const pm = e.target.dataset.pm; if(pm) stagePlusMinus(+pm.slice(1), pm[0] === '+');
});
function cellSelect(svcIdx, slotIdx, who, opt, flag){
  const names = S.roster.map(r => r.name);
  if(who && !names.includes(who)) names.push(who);
  return `<select data-s="${svcIdx}.${slotIdx}" class="${!who && !opt ? 'empty' : ''} ${flag?'flag':''}"><option value="">${opt?'—':'KOSONG'}</option>${names.map(n => `<option ${n===who?'selected':''}>${esc(n)}</option>`).join('')}</select>`;
}
function renderJadwal(){
  const svcs = S.result[S.month], [y,m] = ym();
  if(!svcs){ $('#jadwalOut').innerHTML = '<div class="card">Belum ada jadwal. Tekan <b>Susun ulang</b>.</div>'; $('#cekOut').innerHTML=''; $('#bebanOut').innerHTML=''; return; }
  const {issues, days, T, tandemCount} = check(svcs), TRS = traineeSet();
  const flagged = new Set(issues.filter(x => x[0] !== 'ok').map(x => x[1]));
  const isFlag = (svc, sl) => sl.who && [...flagged].some(t => t.includes(`${svc.date} `) && t.includes(svc.name) && t.includes(sl.who));
  let html = `<div class="sheet"><table class="jd"><caption>JADWAL SOUND<div>${BULAN[m-1].toUpperCase()} ${y}</div></caption>
    <thead><tr><th rowspan="2">WILAYAH</th><th rowspan="2">TGL</th><th rowspan="2">IBADAH</th><th colspan="3">NAMA PELAYAN</th></tr><tr><th>FOH</th><th>STAGE</th><th>BC</th></tr></thead>`;
  const byDate = {}; svcs.forEach((s,i) => (byDate[s.date] = byDate[s.date] || []).push(i));
  for(const d of Object.keys(byDate).map(Number).sort((a,b)=>a-b)){
    const idx = byDate[d];
    html += '<tbody class="grp">'; // satu tanggal = satu blok, tidak terpotong saat dicetak
    idx.forEach((i, k) => {
      const s = svcs[i], cls = s.kind === 'sat' ? 'sat' : s.kind === 'sun' ? 'sun' : s.kind === 'utr' ? 'utr' : 'sp';
      const sl = p => s.slots.map((x,j)=>[x,j]).filter(([x]) => x.pos === p);
      const tandemSel = (x, j) => !x.tandem ? '' : `<span class="tandem"><select data-t="${i}.${j}"><option value="">(hapus tandem)</option>${
        [...new Set([...training().map(t => t.nama), x.tandem])].map(n => `<option ${n===x.tandem?'selected':''}>${esc(n)}</option>`).join('')}</select></span>`;
      const cell = p => sl(p).map(([x,j]) => cellSelect(i, j, x.who, x.opt, isFlag(s,x)) + tandemSel(x, j)).join('');
      let wilCell = '';
      if(k === 0 || svcs[idx[k-1]].wil !== s.wil){
        let span = 1; while(idx[k+span] !== undefined && svcs[idx[k+span]].wil === s.wil) span++;
        wilCell = `<td class="wil ${s.wil}" rowspan="${span}">${s.wil==='B'?'BARAT':'UTARA'}</td>`;
      }
      const dateCls = idx.some(j => svcs[j].kind === 'sp') ? 'sp' : (s.dow === 6 ? 'sat' : 'sun');
      html += `<tr class="${cls}">${wilCell}${k===0?`<td class="tgl ${dateCls}" rowspan="${idx.length}">${d}<br><small>${HARI[s.dow]}</small></td>`:''}
        <td class="ib ${s.id}">${esc(s.name)}</td><td class="p">${cell('FOH')}</td>
        <td class="p st">${cell('STAGE')}${sl('STAGE2').map(([x,j]) => '<span class="sel2">' + cellSelect(i, j, x.who, x.opt, isFlag(s,x)) + tandemSel(x, j) + '</span>').join('')}<span class="pm"><button data-pm="+${i}" title="Tambah baris Stage (maks ${STAGE_MAX})" ${stageRows(s)>=STAGE_MAX?'disabled':''}>+</button><button data-pm="-${i}" title="Kurangi baris Stage (min 1)" ${stageRows(s)<=1?'disabled':''}>−</button></span></td>
        <td class="p">${s.slots.some(x=>x.pos==='BC') ? cell('BC') : ''}</td></tr>`;
    });
    html += '</tbody>';
  }
  $('#jadwalOut').innerHTML = html + '</table></div>';
  const bad = issues.filter(x=>x[0]==='bad'), warn = issues.filter(x=>x[0]==='warn');
  $('#cekOut').innerHTML = `<h2>Pemeriksaan aturan</h2><ul class="cek">${
    !issues.length ? '<li class="ok">✓ Semua aturan terpenuhi.</li>' : ''}${
    bad.map(x=>`<li class="bad">❌ ${esc(x[1])}</li>`).join('')}${warn.map(x=>`<li class="warn">⚠️ ${esc(x[1])}</li>`).join('')}</ul>
    <p class="hint">Merah = melanggar aturan keras / slot kosong. Oranye = aturan lunak. Nama bisa diganti langsung lewat kotak pilihan di tabel. Trainee yang tandem tampil seperti nama lain, tepat di bawah pasangan Stage-nya. Tombol + / − di kolom Stage menambah atau mengurangi baris Stage (maks 3 orang, min 1); baris baru diisi manual.</p>`;
  const A = availability();
  const trLine = training().length ? `<div class="beban-tr"><b>Training (tandem):</b> ${training().map(t => `${esc(t.nama)} ${tandemCount[t.nama]||0}x di Stage${t.semua ? '' : ' dengan ' + t.mentor.map(esc).join('/')}`).join(' · ')}</div>` : '';
  $('#bebanOut').innerHTML = `<h2>Beban tugas (hari)</h2>${trLine}<div class="beban">${S.roster.filter(r=>A[r.name].aktif && !TRS.has(r.name))
    .slice().sort((a,b) => (days[b.name]||0) - (days[a.name]||0) || a.name.localeCompare(b.name)).map(r => {
    const n = days[r.name]||0; return `<span class="${n<T.lo?'zero':n>T.hi?'hi':''}">${esc(r.name)}: ${n}</span>`; }).join('')}</div>
    <p class="hint">Rata-rata ±${T.mean.toFixed(1)} hari/orang · target pemerataan ${T.lo}–${T.hi} hari. Merah = di bawah target, oranye = di atas.</p>`;
}
$('#jadwalOut').addEventListener('change', e => {
  const t = e.target.dataset.s || e.target.dataset.t; if(!t) return;
  const [i,j] = t.split('.').map(Number), sl = S.result[S.month][i].slots[j];
  if(e.target.dataset.t){ if(e.target.value) sl.tandem = e.target.value; else delete sl.tandem; }
  else sl.who = e.target.value || null;
  save(); renderJadwal();
});

function runGenerate(){
  $('#jadwalOut').innerHTML = '<div class="card">Menyusun…</div>';
  setTimeout(() => { S.result[S.month] = generate(); save(); renderJadwal(); }, 20);
}

/* ===== Ekspor ===== */
const posTxt = (s, p) => s.slots.filter(x => x.pos === p || (p==='STAGE' && x.pos==='STAGE2')).map(x => (x.who || (x.opt ? '' : 'KOSONG')) + (x.tandem ? ` & ${x.tandem}` : '')).filter(Boolean).join(' & ');
$('#btnWA').onclick = async () => {
  const svcs = S.result[S.month]; if(!svcs) return; const [y,m] = ym();
  let t = `*JADWAL SOUND ${BULAN[m-1].toUpperCase()} ${y}*\n`, last = 0;
  for(const s of svcs){
    if(s.date !== last){ t += `\n*${HARI[s.dow]}, ${s.date} ${BULAN[m-1]}*\n`; last = s.date; }
    t += `• ${s.wil==='U'?'[Utara] ':''}${s.name}: FOH ${posTxt(s,'FOH')} | Stage ${posTxt(s,'STAGE')}${s.slots.some(x=>x.pos==='BC')?' | BC '+posTxt(s,'BC'):''}\n`;
  }
  try{ await navigator.clipboard.writeText(t); alert('Teks jadwal disalin. Tinggal tempel di WhatsApp.'); }
  catch(e){ prompt('Salin teks ini:', t); }
};
$('#btnCSV').onclick = () => {
  const svcs = S.result[S.month]; if(!svcs) return;
  const rows = [['Wilayah','Tgl','Hari','Ibadah','FOH','Stage','BC']].concat(svcs.map(s =>
    [s.wil==='U'?'UTARA':'BARAT', s.date, HARI[s.dow], s.name, posTxt(s,'FOH'), posTxt(s,'STAGE'), posTxt(s,'BC')]));
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g,'""')}"`).join(',')).join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿'+csv], {type:'text/csv'}));
  a.download = `JADWAL SOUND_${S.month}.csv`; a.click();
};
$('#btnPrint').onclick = () => window.print();

/* ===== Tim ===== */
function renderRoster(){ $('#rosterJson').value = '[\n' + S.roster.map(r => ' ' + JSON.stringify(r)).join(',\n') + '\n]'; }
$('#btnSaveRoster').onclick = () => {
  try{
    const r = JSON.parse($('#rosterJson').value);
    if(!Array.isArray(r) || r.some(x => !x.name || !x.slots || !x.wil)) throw new Error('Setiap orang wajib punya name, wil, slots');
    S.roster = r; save(); $('#rosterMsg').className='msg ok'; $('#rosterMsg').textContent='Tersimpan.'; renderIzin(); renderAturan(); renderTraining();
  }catch(e){ $('#rosterMsg').className='msg err'; $('#rosterMsg').textContent='Gagal: ' + e.message; }
};
$('#btnResetRoster').onclick = () => { if(confirm('Kembalikan data tim bawaan?')){ S.roster = structuredClone(DEFAULT_ROSTER); save(); renderRoster(); renderIzin(); renderAturan(); renderTraining(); } };

/* ===== Tab Aturan ===== */
let editIdx = -1; // indeks aturan tambahan yang sedang diubah (-1 = tambah baru)
const msg = (id, ok, t) => { $(id).className = 'msg ' + (ok ? 'ok' : 'err'); $(id).textContent = t; };
function renderAturan(){
  const opts = S.roster.map(r => `<option>${esc(r.name)}</option>`).join('');
  for(const id of ['#atNama', '#atNama2']){ const v = $(id).value; $(id).innerHTML = opts; if(v) $(id).value = v; }
  const l = rules();
  $('#aturanList').innerHTML = l.length ? l.map((ru,i) => `<div class="aturan-item ${i===editIdx?'editing':''}"><span>${ruleText(ru)}</span>
      <span class="row" style="margin:0"><button data-edit="${i}">Ubah</button><button data-del="${i}">Hapus</button></span></div>`).join('')
    : '<p class="hint">Belum ada aturan tambahan.</p>';
  const j = $('#atJenis').value;
  document.querySelectorAll('.aturan-form [data-for]').forEach(el => el.hidden = !el.dataset.for.split(' ').includes(j));
  $('#atFormTitle').textContent = editIdx >= 0 ? 'Ubah aturan' : 'Tambah aturan baru';
  $('#btnAturan').textContent = editIdx >= 0 ? 'Simpan perubahan' : 'Tambah aturan';
  $('#btnAturanBatal').hidden = editIdx < 0;
  renderCfg(); renderUtama();
}
$('#atJenis').onchange = renderAturan;
$('#aturanList').addEventListener('click', e => {
  const d = e.target.dataset;
  if(d.del !== undefined){
    if(!confirm('Hapus aturan ini?')) return;
    rules().splice(+d.del, 1); if(editIdx === +d.del) editIdx = -1; else if(editIdx > +d.del) editIdx--;
    save(); renderAturan(); msg('#aturanMsg', true, 'Aturan dihapus. Tekan "Susun ulang" di tab Jadwal agar jadwal ikut berubah.');
  } else if(d.edit !== undefined){
    editIdx = +d.edit; const ru = rules()[editIdx];
    $('#atJenis').value = ru.jenis; $('#atNama').value = ru.nama;
    if(ru.nama2) $('#atNama2').value = ru.nama2;
    if(ru.ibadah) $('#atIbadah').value = ru.ibadah;
    if(ru.posisi) $('#atPosisi').value = ru.posisi;
    if(ru.angka !== undefined) $('#atAngka').value = ru.angka;
    renderAturan(); $('#atFormTitle').scrollIntoView({behavior:'smooth', block:'center'});
  }
});
$('#btnAturanBatal').onclick = () => { editIdx = -1; renderAturan(); $('#aturanMsg').textContent = ''; };
$('#btnAturan').onclick = () => {
  const ru = {jenis: $('#atJenis').value, nama: $('#atNama').value};
  if(ru.jenis === 'tetap' || ru.jenis === 'larang'){ ru.ibadah = $('#atIbadah').value; ru.posisi = $('#atPosisi').value; }
  if(ru.jenis === 'max'){ ru.angka = Math.max(0, parseInt($('#atAngka').value, 10) || 0); }
  if(ru.jenis === 'pisah'){ ru.nama2 = $('#atNama2').value; if(ru.nama2 === ru.nama){ msg('#aturanMsg', false, 'Pilih dua orang yang berbeda.'); return; } }
  const wasEdit = editIdx >= 0;
  if(wasEdit) rules()[editIdx] = ru; else rules().push(ru);
  editIdx = -1; save(); renderAturan();
  msg('#aturanMsg', true, (wasEdit ? 'Aturan diubah.' : 'Aturan ditambahkan.') + ' Tekan "Susun ulang" di tab Jadwal agar jadwal ikut berubah.');
};

/* Aturan dasar */
const SVC_LIST = ['VOL','AOG','SS12','SS34','U12','U3'];
function renderCfg(){
  const C = cfg(), names = S.roster.map(r => r.name);
  const sel = (id, v) => `<select id="${id}">${names.map(n => `<option ${n===v?'selected':''}>${esc(n)}</option>`).join('')}</select>`;
  const chk = (id, v) => `<input type="checkbox" id="${id}" ${v?'checked':''}>`;
  $('#cfgForm').innerHTML = `
  <div class="item"><label>${chk('cRata', C.rataAktif)} Pemerataan beban tugas</label>
    <div class="desc">Setiap orang aktif ditarget mendapat jumlah hari tugas yang hampir sama (di sekitar rata-rata bulan itu). Lebih diutamakan daripada pemegang posisi tetap.</div>
    <div class="sub">Rentang target: <select id="cLonggar"><option value="0" ${+C.rataLonggar===0?'selected':''}>Ketat (mis. 2–3 hari)</option><option value="1" ${+C.rataLonggar===1?'selected':''}>Longgar (mis. 1–4 hari)</option></select></div></div>
  <div class="item"><label>${chk('cRotasi', C.rotasiAktif)} Rotasi FOH SUNDAY SERVICE 3-4</label>
    <div class="desc">Dua orang bergantian tiap Minggu, bersambung antar bulan.</div>
    <div class="sub">${sel('cRotA', C.rotasiA)} ↔ ${sel('cRotB', C.rotasiB)} · <span>orang pertama bertugas pada Minggu</span><input type="date" id="cRotMulai" value="${esc(C.rotasiMulai)}"></div></div>
  <div class="item"><label>Ibadah pagi</label>
    <div class="desc">Orang dengan tanda "hindari pagi" dijauhkan dari ibadah ini (kecuali terpaksa).</div>
    <div class="sub">${SVC_LIST.map(id => `<label><input type="checkbox" class="cPagi" value="${id}" ${C.pagi.includes(id)?'checked':''}> ${SVC[id].name}</label>`).join('')}</div></div>
  <div class="item"><label>Batas slot per orang per hari</label>
    <div class="sub"><select id="cMaxSlot">${[1,2,3].map(n => `<option ${n===+C.maxSlotHari?'selected':''}>${n}</option>`).join('')}</select> slot</div></div>
  <div class="item"><label>${chk('cRangkap', C.rangkapBerurutan)} Rangkap hanya di ibadah berurutan</label>
    <div class="desc">Kalau satu orang pegang 2 slot di hari yang sama, harus di ibadah yang berurutan di wilayah yang sama (mis. VOLTAGE + ARMY OF GOD, SS 1-2 + SS 3-4).</div></div>
  <div class="item"><label>${chk('cLintas', C.larangLintas)} Tidak boleh Barat & Utara di hari yang sama</label></div>
  <div class="item"><label>${chk('cBC', C.bcSabtu)} BC Sabtu satu orang untuk VOLTAGE + ARMY OF GOD</label>
    <div class="desc">Diusahakan, bukan wajib.</div></div>
  <div class="item"><label>${chk('cTrainee', C.trainee)} Isi slot Stage ke-2 (trainee)</label>
    <div class="desc">Trainee (Jonson, Miko, Tito, Marvel, dll.) dipasangkan dengan senior di SS 1-2 dan AOG-UMUM 3 bila jatahnya masih ada.</div></div>`;
}
$('#btnCfgSave').onclick = () => {
  const a = $('#cRotA').value, b = $('#cRotB').value;
  if($('#cRotasi').checked && a === b){ msg('#cfgMsg', false, 'Rotasi harus dua orang yang berbeda.'); return; }
  S.cfg = {
    rataAktif: $('#cRata').checked, rataLonggar: +$('#cLonggar').value,
    rotasiAktif: $('#cRotasi').checked, rotasiA: a, rotasiB: b, rotasiMulai: $('#cRotMulai').value || DEFAULT_CFG.rotasiMulai,
    pagi: [...document.querySelectorAll('.cPagi:checked')].map(x => x.value),
    maxSlotHari: +$('#cMaxSlot').value, rangkapBerurutan: $('#cRangkap').checked,
    larangLintas: $('#cLintas').checked, bcSabtu: $('#cBC').checked, trainee: $('#cTrainee').checked,
  };
  save(); renderCfg(); msg('#cfgMsg', true, 'Aturan dasar disimpan. Tekan "Susun ulang" di tab Jadwal agar jadwal ikut berubah.');
};
$('#btnCfgReset').onclick = () => { if(confirm('Kembalikan semua aturan dasar ke bawaan?')){ delete S.cfg; save(); renderCfg(); msg('#cfgMsg', true, 'Aturan dasar dikembalikan ke bawaan.'); } };

/* Pemegang posisi utama, dibaca dari data Tim */
function renderUtama(){
  const POS = ['FOH','STAGE','STAGE2','BC'], groups = [...SVC_LIST, 'SP'], label = {...Object.fromEntries(SVC_LIST.map(k => [k, SVC[k].name])), SP:'ACARA KHUSUS'};
  let rows = '';
  for(const g of groups){
    const cells = POS.map(p => {
      const l = S.roster.filter(r => (r.slots[g+'_'+p]||0) >= 3).sort((a,b) => b.slots[g+'_'+p] - a.slots[g+'_'+p]).map(r => esc(r.name) + (r.slots[g+'_'+p] >= 5 ? ' ★' : ''));
      return `<td>${l.join(', ') || '—'}</td>`;
    }).join('');
    rows += `<tr><td><b>${label[g]}</b></td>${cells}</tr>`;
  }
  $('#utamaList').innerHTML = `<table class="utama"><tr><th>Ibadah</th><th>FOH</th><th>Stage</th><th>Stage 2</th><th>BC</th></tr>${rows}</table>
    <p class="hint">★ = pemegang tetap (bobot 5 ke atas). Aturan tambahan "Selalu ditempatkan di…" tidak tampil di sini, lihat daftar di atas.</p>`;
}

/* ===== Tab Training ===== */
let trEditIdx = -1;
const MON3 = () => BULAN[ym()[1]-1].slice(0,3);
// Orang yang bertugas di STAGE pada jadwal bulan ini, beserta tanggalnya
function stageThisMonth(){
  const r = S.result[S.month]; if(!r) return null;
  const TRS = traineeSet(), map = {};
  r.forEach(s => s.slots.forEach(x => {
    if(x.who && cat(x.pos) === 'STAGE' && !TRS.has(x.who)) (map[x.who] = map[x.who] || new Set()).add(s.date);
  }));
  return Object.keys(map).sort((a,b) => a.localeCompare(b)).map(n => ({name: n, dates: [...map[n]].sort((a,b) => a-b)}));
}
// Tanggal tandem trainee di jadwal bulan ini
function tandemDates(nama){
  const r = S.result[S.month]; if(!r) return [];
  return [...new Set(r.filter(s => s.slots.some(x => x.tandem === nama)).map(s => s.date))].sort((a,b) => a-b);
}
function applyTandem(){ const r = S.result[S.month]; if(r){ assignTandem(r); save(); } }
function renderTraining(){
  const list = stageThisMonth(), cur = $('#trMentor').value;
  if(!list){
    $('#trMentor').innerHTML = '<option value="">— jadwal bulan ini belum disusun —</option>';
    $('#trMentor').disabled = true;
    $('#trainingMsg').className = 'msg err';
    $('#trainingMsg').innerHTML = 'Jadwal bulan ini belum disusun, jadi daftar orang Stage belum ada. <button id="btnTrGen" class="primary">Susun jadwal bulan ini</button>';
    $('#btnTrGen').onclick = () => { S.result[S.month] = generate(); save(); $('#trainingMsg').textContent = ''; renderTraining(); };
  } else {
    $('#trMentor').disabled = false;
    $('#trMentor').innerHTML = '<option value="">— pilih orang Stage —</option>' + list.map(p =>
      `<option value="${esc(p.name)}">${esc(p.name)} — Stage tgl ${p.dates.join(', ')}</option>`).join('');
    if(cur && list.some(p => p.name === cur)) $('#trMentor').value = cur;
  }
  $('#trNamaList').innerHTML = S.roster.map(r => `<option value="${esc(r.name)}">`).join('');
  $('#trainingList').innerHTML = training().length ? training().map((t, i) => {
    const d = tandemDates(t.nama);
    const ket = !S.result[S.month] ? '' : d.length ? ` · ikut tgl ${d.join(', ')} ${MON3()}` : ' · <span style="color:var(--bad)">belum ikut jadwal bulan ini (pasangannya tidak bertugas di Stage)</span>';
    return `<div class="aturan-item ${i===trEditIdx?'editing':''}"><span><b>${esc(t.nama)}</b> di tandem dengan <b>${t.semua ? 'siapa saja di Stage' : t.mentor.map(esc).join(' / ')}</b>${ket}</span>
      <span class="row" style="margin:0"><button data-tedit="${i}">Ubah</button><button data-tdel="${i}">Hapus</button></span></div>`;
  }).join('') : '<p class="hint">Belum ada trainee.</p>';
  $('#btnTraining').textContent = trEditIdx >= 0 ? 'Simpan' : 'Tambah';
  $('#btnTrainingBatal').hidden = trEditIdx < 0;
}
$('#trainingList').addEventListener('click', e => {
  const d = e.target.dataset;
  if(d.tdel !== undefined){
    const t = training()[+d.tdel];
    if(!confirm(`Hapus ${t.nama} dari daftar trainee?`)) return;
    training().splice(+d.tdel, 1); trEditIdx = -1; applyTandem(); renderTraining();
    msg('#trainingMsg', true, `${t.nama} dihapus. Jadwal di tab 3. Jadwal sudah diperbarui.`);
  } else if(d.tedit !== undefined){
    trEditIdx = +d.tedit; const t = training()[trEditIdx];
    $('#trNama').value = t.nama; renderTraining();
    if(t.mentor[0]) $('#trMentor').value = t.mentor[0];
    $('#trNama').focus();
  }
});
$('#btnTrainingBatal').onclick = () => { trEditIdx = -1; $('#trNama').value = ''; $('#trMentor').value = ''; renderTraining(); };
$('#btnTraining').onclick = () => {
  const nama = $('#trNama').value.trim().replace(/\s+/g, ' '), mentor = $('#trMentor').value;
  if(!nama){ msg('#trainingMsg', false, 'Isi nama trainee.'); return; }
  if(!mentor){ msg('#trainingMsg', false, 'Pilih orang Stage yang menjadi pasangan tandemnya.'); return; }
  if(mentor.toLowerCase() === nama.toLowerCase()){ msg('#trainingMsg', false, 'Trainee tidak bisa tandem dengan dirinya sendiri.'); return; }
  const dup = training().findIndex(t => t.nama.toLowerCase() === nama.toLowerCase());
  if(dup >= 0 && dup !== trEditIdx){ msg('#trainingMsg', false, `${nama} sudah ada di daftar. Pakai tombol Ubah.`); return; }
  // orang baru → tambahkan ke data tim (tanpa posisi, hanya ikut tandem); wilayah mengikuti pasangannya
  let r = S.roster.find(x => x.name.toLowerCase() === nama.toLowerCase()), baru = false;
  if(!r){ const m = member(mentor); r = {name: nama, wil: m ? m.wil : 'B', max: 4, trainee: true, slots: {}}; S.roster.push(r); baru = true; }
  const entry = {nama: r.name, mentor: [mentor], semua: false, maks: 99};
  const wasEdit = trEditIdx >= 0;
  if(wasEdit) training()[trEditIdx] = entry; else training().push(entry);
  trEditIdx = -1; $('#trNama').value = ''; $('#trMentor').value = '';
  save(); applyTandem(); renderTraining(); renderIzin(); renderRoster(); renderAturan();
  const d = tandemDates(r.name);
  msg('#trainingMsg', true, `${r.name} di tandem dengan ${mentor}` + (d.length ? ` pada tgl ${d.join(', ')} ${MON3()}.` : '.') + ' Jadwal di tab 3. Jadwal sudah diperbarui.' + (baru ? ' (Nama baru juga ditambahkan ke tab Izin.)' : ''));
};

/* ===== Navigasi & init ===== */
function tab(name){
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  document.querySelectorAll('.tab').forEach(t => t.hidden = t.id !== 'tab-' + name);
  if(name === 'jadwal'){ if(!S.result[S.month]) runGenerate(); else renderJadwal(); }
  if(name === 'training') renderTraining();
}
document.querySelectorAll('nav button').forEach(b => b.onclick = () => tab(b.dataset.tab));
$('#btnGen1').onclick = () => { runGenerate(); tab('jadwal'); };
$('#btnGen').onclick = runGenerate;
$('#btnParse').onclick = () => {
  const msgs = parsePaste($('#paste').value);
  $('#parseMsg').className = 'msg ' + (msgs.some(x => x.startsWith('⚠️')) ? 'err' : 'ok');
  $('#parseMsg').textContent = msgs.join('\n') || 'Tidak ada yang terbaca.';
  renderIzin();
};
$('#btnClearIzin').onclick = () => { if(confirm('Hapus semua izin bulan ini?')){ delete S.izin[S.month]; save(); renderIzin(); } };
$('#bulan').onchange = e => { if(e.target.value){ S.month = e.target.value; save(); refresh(); } };
/* Tambah / ubah orang (tab Izin) */
const OR_POS = ['FOH', 'STAGE', 'STAGE2', 'BC'], OR_IB = [...SVC_LIST, 'SP'];
const OR_LVL = [['', '—'], ['1', 'Cadangan'], ['2', 'Biasa'], ['3', 'Utama']];
let orEdit = null; // nama orang yang sedang diubah (null = tambah baru)
const orAvail = id => id === 'SP' ? OR_POS : SVC[id].pos.map(p => p.replace('?', ''));
function orangForm(r){
  orEdit = r ? r.name : null; $('#parseMsg').textContent = '';
  $('#orTitle').textContent = r ? `Ubah data ${r.name}` : 'Tambah orang baru';
  $('#btnOrangAdd').textContent = r ? 'Simpan perubahan' : 'Simpan orang';
  $('#orNama').value = r ? r.name : ''; $('#orWil').value = r ? r.wil : 'B'; $('#orMax').value = String(r ? r.max : 3);
  if(r && ![...$('#orMax').options].some(o => o.value === String(r.max))) $('#orMax').insertAdjacentHTML('beforeend', `<option>${r.max}</option>`), $('#orMax').value = String(r.max);
  const sl = r ? r.slots : {};
  $('#orGrid').innerHTML = `<tr><th>Ibadah</th>${OR_POS.map(p => `<th>${p === 'STAGE2' ? 'STAGE 2' : p}</th>`).join('')}</tr>` + OR_IB.map(id => `<tr><td>${id === 'SP' ? 'ACARA KHUSUS' : SVC[id].name}</td>${OR_POS.map(p => {
    if(!orAvail(id).includes(p)) return '<td class="na">·</td>';
    const v = sl[id + '_' + p] ? String(sl[id + '_' + p]) : '', opts = OR_LVL.slice();
    if(v && !opts.some(o => o[0] === v)) opts.push([v, 'Utama ★']);
    return `<td><select class="orS" data-k="${id}_${p}">${opts.map(o => `<option value="${o[0]}" ${o[0]===v?'selected':''}>${o[1]}</option>`).join('')}</select></td>`;
  }).join('')}</tr>`).join('');
  const f = $('#orangForm'); f.hidden = false; f.scrollIntoView({behavior:'smooth', block:'center'}); $('#orNama').focus({preventScroll:true});
}
// ganti nama di seluruh data (izin, jadwal, kunci, rotasi, training, aturan, ...)
function renameAll(o, a, b){
  if(Array.isArray(o)){ o.forEach((v, i) => { if(v === a) o[i] = b; else if(v && typeof v === 'object') renameAll(v, a, b); }); return; }
  for(const k of Object.keys(o)){
    let v = o[k];
    if(v === a) v = b; else if(v && typeof v === 'object') renameAll(v, a, b);
    if(k === a){ delete o[k]; o[b] = v; } else o[k] = v;
  }
}
$('#btnOrangToggle').onclick = () => { if(!$('#orangForm').hidden && !orEdit) $('#orangForm').hidden = true; else orangForm(null); };
$('#btnOrangBatal').onclick = () => { $('#orangForm').hidden = true; orEdit = null; };
$('#izinTable').addEventListener('click', e => {
  const b = e.target.closest('[data-edit]'); if(!b) return;
  const r = S.roster.find(x => x.name === b.dataset.edit); if(r) orangForm(r);
});
$('#btnOrangAdd').onclick = () => {
  const nama = $('#orNama').value.trim().replace(/\s+/g, ' ');
  if(!nama){ msg('#parseMsg', false, 'Isi nama orangnya.'); return; }
  const low = nama.toLowerCase(), self = orEdit ? S.roster.find(x => x.name === orEdit) : null;
  if(S.roster.some(r => r !== self && (r.name.toLowerCase() === low || (r.aliases || []).some(a => a.toLowerCase() === low)))){ msg('#parseMsg', false, `${nama} sudah ada di daftar.`); return; }
  const slots = {};
  document.querySelectorAll('.orS').forEach(s => { if(s.value) slots[s.dataset.k] = +s.value; });
  if(!self) ['SS12', 'U3', 'SP'].forEach(id => { if(slots[id + '_STAGE'] && !slots[id + '_STAGE2']) slots[id + '_STAGE2'] = slots[id + '_STAGE']; }); // orang baru: Stage ikut mengisi Stage ke-2
  if(!Object.keys(slots).length){ msg('#parseMsg', false, 'Pilih minimal satu tugas (ibadah + posisi).'); return; }
  const wil = $('#orWil').value, max = +$('#orMax').value;
  if(self){
    const lama = self.name;
    // simpan posisi lain yang tidak ada di tabel (bila ada), lalu ganti dengan isian tabel
    Object.keys(self.slots).forEach(k => { if(!document.querySelector(`.orS[data-k="${k}"]`)) slots[k] = self.slots[k]; });
    self.slots = slots; self.wil = wil; self.max = max;
    if(nama !== lama){
      if(!S.cfg) S.cfg = structuredClone(cfg()); // aturan bawaan ikut disimpan agar nama di rotasi ikut berganti
      renameAll(S, lama, nama);
      self.aliases = [...new Set([...(self.aliases || []), lama])]; // nama lama tetap dikenali saat menempel daftar izin
    }
  } else S.roster.push({name: nama, wil, max, slots});
  save(); $('#orangForm').hidden = true; const wasEdit = !!self; orEdit = null; refresh();
  msg('#parseMsg', true, wasEdit ? `Data ${nama} diubah. Tekan "Susun ulang" di tab Jadwal agar jadwal ikut berubah.` : `${nama} ditambahkan (${wil === 'B' ? 'Barat' : wil === 'U' ? 'Utara' : 'Barat + Utara'}). Isi tanggal izinnya di tabel bawah bila ada, lalu tekan "Susun ulang" di tab Jadwal.`);
  const tr = [...document.querySelectorAll('#izinTable tr')].find(t => t.dataset.n === nama);
  if(tr){ tr.classList.add('baru'); tr.scrollIntoView({behavior:'smooth', block:'center'}); setTimeout(() => tr.classList.remove('baru'), 4000); }
};

function refresh(){
  $('#bulan').value = S.month;
  renderIzin(); renderAcara(); renderRoster(); renderAturan(); renderTraining();
  if(!$('#tab-jadwal').hidden) renderJadwal();
}
refresh();
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
