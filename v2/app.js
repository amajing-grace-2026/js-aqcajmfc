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
// v2 memakai penyimpanan sendiri; saat pertama dibuka menyalin data versi 1 (data v1 tidak disentuh)
const LS = 'jadwalSound.v2', LS_V1 = 'jadwalSound.v1';
// Pola rangkap dari jadwal Okt–Des 2026 (bisa diubah di tab Berturut-turut)
const DEFAULT_BERTURUT = [
  {nama:'Victor', a:{ib:'VOL', pos:'BC'},    b:{ib:'AOG', pos:'BC'},    utama:true},
  {nama:'Nathan', a:{ib:'VOL', pos:'BC'},    b:{ib:'AOG', pos:'BC'},    utama:true},
  {nama:'Brian',  a:{ib:'VOL', pos:'BC'},    b:{ib:'AOG', pos:'BC'},    utama:true},
  {nama:'Brian',  a:{ib:'VOL', pos:'STAGE'}, b:{ib:'AOG', pos:'FOH'},   utama:false},
  {nama:'Brian',  a:{ib:'VOL', pos:'STAGE'}, b:{ib:'AOG', pos:'STAGE'}, utama:false},
  {nama:'Jason',  a:{ib:'VOL', pos:'STAGE'}, b:{ib:'AOG', pos:'STAGE'}, utama:false},
  {nama:'Johan',  a:{ib:'SS12', pos:'STAGE'},b:{ib:'SS34', pos:'FOH'},  utama:false},
  {nama:'Edo',    a:{ib:'U12', pos:'FOH'},   b:{ib:'U3', pos:'FOH'},    utama:false},
];
let S = load();
function load(){
  let s = null;
  try{ s = JSON.parse(localStorage.getItem(LS)); }catch(e){}
  if(!s || !s.roster){ try{ s = JSON.parse(localStorage.getItem(LS_V1)); if(s) s.dariV1 = true; }catch(e){ s = null; } }
  return upgrade(s);
}
function upgrade(s){
  if(s && s.roster){
    if(!Array.isArray(s.berturut)) s.berturut = structuredClone(DEFAULT_BERTURUT);
    s.kunci = s.kunci || {};
  }
  return upgradeV1(s);
}
function upgradeV1(s){
  try{
    if(s && s.roster){
      if((s.rosterVer||1) < 2){ // tambahkan posisi cadangan baru tanpa menimpa ubahan pengguna
        for(const d of DEFAULT_ROSTER){ const r = s.roster.find(x => x.name === d.name); if(r) for(const k in d.slots) if(!(k in r.slots)) r.slots[k] = d.slots[k]; }
        s.rosterVer = 2;
      }
      return s;
    }
  }catch(e){}
  return {month: '2027-01', roster: structuredClone(DEFAULT_ROSTER), rosterVer: 2, izin:{}, acara:{}, result:{}, start:{},
    berturut: structuredClone(DEFAULT_BERTURUT), kunci:{}};
}
function save(){ localStorage.setItem(LS, JSON.stringify(S)); catatRiwayat(); }

/* ===== Batalkan / ulangi =====
   Setiap perubahan jadwal (susun ulang, ganti nama, kunci, +/−, tandem) dicatat per bulan, termasuk kuncinya.
   Disimpan terpisah dari data utama supaya tidak ikut ke file progres. */
const LS_UNDO = 'jadwalSound.v2.undo', UNDO_MAX = 20;
let RW = {}; // RW[bulan] = {undo:[{l, s}], redo:[...]}
try{ RW = JSON.parse(localStorage.getItem(LS_UNDO)) || {}; }catch(e){}
const potret = () => ({month: S.month, ada: !!S.result[S.month], s: JSON.stringify({r: S.result[S.month] || null, k: S.kunci[S.month] || []})});
let potretAkhir = potret(), rwTunggu = false, rwLabel = '';
const rwBulan = () => (RW[S.month] = RW[S.month] || {undo:[], redo:[]});
function simpanRiwayat(){ try{ localStorage.setItem(LS_UNDO, JSON.stringify(RW)); }catch(e){ RW = {}; } }
// beberapa save() dalam satu klik dihitung sebagai satu perubahan
function catatRiwayat(){
  if(rwTunggu) return; rwTunggu = true;
  queueMicrotask(() => {
    rwTunggu = false;
    const kini = potret(), lama = potretAkhir, l = rwLabel || 'perubahan'; potretAkhir = kini; rwLabel = '';
    if(lama && lama.month === kini.month && lama.ada && lama.s !== kini.s){
      const b = rwBulan(); b.undo.push({l, s: lama.s}); if(b.undo.length > UNDO_MAX) b.undo.shift(); b.redo = [];
      simpanRiwayat();
    }
    renderRiwayat();
  });
}
function hapusRiwayat(){ RW = {}; potretAkhir = null; simpanRiwayat(); }
function jalankanRiwayat(dari, ke){
  const b = rwBulan(), x = b[dari].pop(); if(!x) return;
  b[ke].push({l: x.l, s: potret().s});
  const d = JSON.parse(x.s); S.result[S.month] = d.r; S.kunci[S.month] = d.k;
  potretAkhir = potret(); simpanRiwayat(); save(); renderJadwal(); renderKunci();
}
function renderRiwayat(){
  const b = RW[S.month] || {undo:[], redo:[]}, u = b.undo[b.undo.length-1], r = b.redo[b.redo.length-1];
  $('#btnUndo').disabled = !u; $('#btnUndo').textContent = '↩️ Batalkan' + (u ? ' ' + u.l : '');
  $('#btnRedo').disabled = !r; $('#btnRedo').textContent = '↪️ Ulangi' + (r ? ' ' + r.l : '');
}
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
  rataAntarBulan: true, // yang bertugas lebih banyak di bulan lalu diberi lebih sedikit bulan ini
  rataLonggar: 0,      // 0 = ketat (mis. 3–4 tugas), 1 = longgar (mis. 2–5 tugas)
  // daftar rotasi: dua orang bergantian tiap minggu di satu ibadah & posisi (bisa lebih dari satu)
  rotasi: [{aktif:true, ib:'SS34', pos:'FOH', a:'Johan', b:'Sindra', mulai:'2027-01-03'}],
  maxSlotHari: 2,      // batas slot per orang per hari
  larangLintas: true,  // tidak boleh Barat & Utara di hari yang sama
  rangkapBerurutan: true, // rangkap hanya di ibadah berurutan (wilayah sama)
  bcSabtu: true,       // BC Sabtu diusahakan satu orang untuk VOLTAGE + ARMY OF GOD
  trainee: true,       // isi slot Stage ke-2 (trainee)
  pagi: ['SS12', 'U12'],  // ibadah yang dianggap pagi
};
const cfg = () => {
  const C = Object.assign({}, DEFAULT_CFG, S.cfg || {});
  // data lama (satu rotasi FOH SS 3-4) diubah ke bentuk daftar
  if(S.cfg && !Array.isArray(S.cfg.rotasi) && 'rotasiA' in S.cfg)
    C.rotasi = [{aktif: S.cfg.rotasiAktif !== false, ib:'SS34', pos:'FOH', a:S.cfg.rotasiA, b:S.cfg.rotasiB, mulai:S.cfg.rotasiMulai || '2027-01-03'}];
  return C;
};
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
    : ru.jenis === 'max' ? `<b>${esc(ru.nama)}</b> maksimal ${ru.angka} tugas per bulan`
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
    return {date, dow:new Date(y,m-1,date).getDay(), id, key: def.key || id, name:def.name, wil:def.wil, kind:def.kind, pagi: def.kind === 'sp' ? !!def.pagi : cfg().pagi.includes(id),
      slots: def.pos.map(p => ({pos:p.replace('?',''), opt:p.endsWith('?'), who:null}))};
  };
  // acara/event: jumlah orang per posisi bisa diatur, di hari apa saja (data lama v1 tetap terbaca)
  const sp = (a) => {
    const e = acaraNorm(a), pos = [];
    for(let i=0; i<e.foh; i++) pos.push('FOH');
    for(let i=0; i<e.stage; i++) pos.push(i === 0 ? 'STAGE' : 'STAGE2');
    if(e.stage === 1 && e.wil === 'B') pos.push('STAGE2?'); // slot trainee opsional
    for(let i=0; i<e.bc; i++) pos.push('BC');
    return mk(a.tgl, 'SP', {key: e.wil === 'U' ? 'U12' : 'SP', name:a.nama.toUpperCase(), wil:e.wil, kind:'sp', pagi:e.pagi, pos});
  };
  const spu = (a) => mk(a.tgl, 'SPU', {key:'U12', name:a.nama.toUpperCase(), wil:'U', kind:'sp', pagi:!!a.pagi, pos:['FOH','STAGE']});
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

const acaraNorm = a => ({
  wil: a.wil || 'B',
  foh: a.foh !== undefined ? +a.foh : 1,
  stage: a.stage !== undefined ? +a.stage : (a.stage2 ? 2 : 1),
  bc: a.bc !== undefined ? +a.bc : 1,
  pagi: !!a.pagi,
});
const svcUid = s => `${s.date}|${s.id}|${s.name}`;

/* ===== Tugas berturut-turut (rangkap di hari yang sama) ===== */
const berturut = () => (S.berturut = S.berturut || []);
const ibMatch = (ib, svc) => ib === '*' || (ib === 'SP' ? svc.kind === 'sp' : (svc.id === ib || svc.alt === ib || (svc.id !== 'SP' && svc.key === ib)));
const posMatch = (p, slot) => p === '*' || cat(slot.pos) === p;
// apakah orang n boleh merangkap tugas (svc1,slot1) dan (svc2,slot2) di hari yang sama? → null | {utama}
function rangkapOK(n, svc1, slot1, svc2, slot2){
  for(const b of berturut()){
    if(b.nama !== n) continue;
    const ab = ibMatch(b.a.ib, svc1) && posMatch(b.a.pos, slot1) && ibMatch(b.b.ib, svc2) && posMatch(b.b.pos, slot2);
    const ba = ibMatch(b.a.ib, svc2) && posMatch(b.a.pos, slot2) && ibMatch(b.b.ib, svc1) && posMatch(b.b.pos, slot1);
    if(ab || ba) return {utama: !!b.utama};
  }
  return null;
}

/* ===== Kunci ===== */
const kunciList = () => (S.kunci[S.month] = S.kunci[S.month] || []);
// pasang kunci ke daftar ibadah; kembalikan daftar kunci yang tidak menemukan tempatnya
function applyKunci(svcs){
  const gagal = [];
  for(const k of kunciList()){
    const s = svcs.find(x => svcUid(x) === k.svc);
    const sl = s && (s.slots.find(x => x.pos === k.pos && (!x.who || x.who === k.nama) && !x.locked) || s.slots.find(x => x.pos === k.pos && !x.locked));
    if(!sl){ gagal.push(k); continue; }
    sl.who = k.nama; sl.locked = true; sl.opt = false;
  }
  return gagal;
}

/* ===== Mesin penyusun ===== */
const cat = pos => pos === 'STAGE2' ? 'STAGE' : pos;
function weightOf(r, svc, slot, ctx){
  const key = svc.key + '_' + slot.pos;
  let w = r.slots[key] || 0;
  if(svc.alt) w = Math.max(w, r.slots[svc.alt + '_' + slot.pos] || 0); // acara pengganti mewarisi tim ibadah aslinya
  for(const ro of ctx.rot){
    if(ro.ib === svc.id && ro.pos === cat(slot.pos) && (r.name === ro.a || r.name === ro.b))
      w = (r.name === rotName(ro, svc.date)) ? 6 : 1;
  }
  if(ruleHits('tetap', r.name, svc, slot)) w = Math.max(w, 10);
  return w;
}
// Rotasi otomatis & bersambung antar bulan: minggu tanggal mulai = orang A, lalu selang-seling tiap minggu
const rotAktif = () => (cfg().rotasi || []).filter(ro => ro.aktif && ro.a && ro.b && ro.a !== ro.b);
function rotName(ro, d){
  const [y, m] = ym(), [sy, sm, sd] = (ro.mulai || '2027-01-03').split('-').map(Number);
  const weeks = Math.floor((Date.UTC(y, m-1, d) - Date.UTC(sy, sm-1, sd)) / (7*864e5));
  return ((weeks % 2) + 2) % 2 === 0 ? ro.a : ro.b;
}
// Beban = jumlah tugas (jadwal), bukan jumlah hari: BC VOLTAGE + BC ARMY OF GOD di hari yang sama = 2 tugas
const hitungTugas = svcs => { const h = {}; svcs.forEach(s => s.slots.forEach(x => { if(x.who) h[x.who] = (h[x.who] || 0) + 1; })); return h; };
// Anggota yang ikut diratakan: punya posisi biasa/utama (bobot ≥ 2); yang hanya cadangan tidak dipaksa ikut kuota
const ikutRata = r => Object.values(r.slots).some(w => w >= 2);
// Yang posisinya hanya Stage ke-2 diratakan di antara mereka sendiri, karena jumlah slotnya memang lebih sedikit
const khususStage2 = r => !Object.entries(r.slots).some(([k, w]) => w >= 2 && !k.endsWith('_STAGE2'));
// Target pemerataan: rata-rata tugas per orang aktif, plus batas atas & bawah
function loadTarget(svcs, A){
  const TR = traineeSet(), L = +cfg().rataLonggar || 0, R = riwayatBeban(), antar = cfg().rataAntarBulan && R.bulan.length;
  const E = S.roster.filter(r => A[r.name] && A[r.name].aktif && !TR.has(r.name) && ikutRata(r));
  const kel = st2 => {
    const org = E.filter(r => khususStage2(r) === st2).length;
    let n = 0; svcs.forEach(s => s.slots.forEach(x => { if((x.pos === 'STAGE2') === st2) n++; }));
    const mean = org ? n / org : 0;
    return {org, mean, hi: Math.max(1, Math.ceil(mean) + L), lo: Math.max(st2 ? 0 : 1, Math.floor(mean) - L)};
  };
  const U = kel(false), K = kel(true), P = {};
  // sasaran per orang: digeser oleh selisih bulan-bulan lalu, tetapi tetap di dalam rentang lo–hi dan batas pribadinya
  for(const r of S.roster){
    if(!E.includes(r)){ P[r.name] = {mean: U.mean, lo: 0, hi: U.hi, tgt: U.mean}; continue; }
    const g = khususStage2(r) ? K : U, hi = Math.min(g.hi, r.max || 99, ruleMax(r.name)), lo = Math.min(g.lo, hi);
    P[r.name] = {mean: g.mean, lo, hi, tgt: Math.max(Math.min(lo, g.mean), Math.min(hi, g.mean - (antar ? R.selisih[r.name] || 0 : 0)))};
  }
  return {E, mean: U.mean, hi: U.hi, lo: U.lo, K, P, R};
}
// Beban dari paling banyak 3 bulan sebelumnya yang jadwalnya tersimpan. selisih > 0 = sudah lebih banyak dari rata-rata.
function riwayatBeban(){
  const [y, m] = ym(), bulan = [], selisih = {}, total = {}, TR = traineeSet();
  for(let k = 3; k >= 1; k--){
    const d = new Date(y, m-1-k, 1), key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`, res = S.result[key];
    if(!res) continue;
    bulan.push(key);
    const h = hitungTugas(res), iz = S.izin[key] || {};
    // yang tidak aktif di bulan itu tidak dihitung, supaya tidak "dibayar" saat kembali
    const ikut = S.roster.filter(r => !TR.has(r.name) && !(iz[r.name] && iz[r.name].aktif === false) && ikutRata(r));
    for(const st2 of [false, true]){
      const g = ikut.filter(r => khususStage2(r) === st2), rata = g.reduce((a, r) => a + (h[r.name] || 0), 0) / (g.length || 1);
      g.forEach(r => selisih[r.name] = (selisih[r.name] || 0) + (h[r.name] || 0) - rata);
    }
    S.roster.forEach(r => total[r.name] = (total[r.name] || 0) + (h[r.name] || 0));
  }
  return {bulan, selisih, total};
}
function generate(iters = 2500){
  const svcs = buildServices(), A = availability(), [y,m] = ym();
  const ctx = {rot: rotAktif()};
  applyKunci(svcs); // slot terkunci sudah terisi dan tidak diubah mesin
  // kandidat per slot
  const flat = [], TRN = traineeSet();
  svcs.forEach((svc, si) => svc.slots.forEach((slot, pi) => {
    if(slot.locked) return;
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
  const KR = C.rataAntarBulan && T.R.bulan.length ? 30 : 15; // lebih tegas bila ada riwayat bulan lalu
  let best = null, bestScore = -Infinity;
  for(let it=0; it<iters; it++){
    const order = flat.map(f => ({f, k: (f.top>=5 ? 0 : 1000) + (f.slot.opt ? 500 : 0) + f.real + Math.random()*3}))
      .sort((a,b) => a.k - b.k).map(x => x.f);
    const on = {};   // on[name][date] = [svc]
    const jml = {};  // jumlah tugas per orang
    const pick = {};
    let total = 0;
    for(const s of svcs) for(const x of s.slots) if(x.locked){ // tugas terkunci dihitung lebih dulu
      const n = x.who; on[n] = on[n] || {}; on[n][s.date] = on[n][s.date] || [];
      jml[n] = (jml[n]||0) + 1;
      on[n][s.date].push(s);
    }
    for(const f of order){
      const {svc, slot} = f, opts = [];
      for(const c of f.cands){
        if(f.slot.opt && (!C.trainee || c.fb || c.w < 1)) continue;
        const n = c.r.name, today = (on[n] && on[n][svc.date]) || [];
        if(today.includes(svc)) continue;
        if(today.length >= C.maxSlotHari) continue;
        if(C.larangLintas && today.some(t => t.wil !== svc.wil)) continue;
        let s = c.fb ? -90 : c.w * 12;
        const t0 = jml[n] || 0, P = T.P[n];
        const cap = C.rataAktif ? P.hi : (c.r.max || 99);
        if(f.slot.opt && t0 + 1 > cap) continue; // slot tambahan tidak boleh melewati batas
        if(t0 + 1 > c.rmax) continue;                                             // aturan: maksimal tugas
        if(c.pisah.some(p => on[p] && on[p][svc.date])) continue;                 // aturan: jangan di hari yang sama
        s -= (C.rataAktif ? 8 : 3) * (2*t0 + 1);          // makin banyak tugas, makin mahal
        if(C.rataAktif && !c.fb) s += 32 * (P.tgt - P.mean); // pemerataan antar bulan (hanya di posisinya sendiri)
        if(t0 + 1 > cap) s -= C.rataAktif ? 80 : 35;      // di atas batas
        if(C.rataAktif && t0 < P.lo && !c.fb) s += 10;    // dorong yang belum kebagian (di posisinya sendiri)
        if(!today.length){
          if(dayAdj(svc.date).some(d => on[n] && on[n][d])) s -= 2;
        } else {
          // rangkap di hari yang sama hanya untuk pasangan tugas di tab "Berturut-turut"
          let ok = true, utama = true;
          for(const t of today){
            const r = t.slots.filter(x => x.who === n).map(x => rangkapOK(n, t, x, svc, slot));
            if(!r.length || r.some(v => !v)){ ok = false; break; }
            if(r.some(v => !v.utama)) utama = false;
          }
          if(!ok) continue;
          s += utama ? 70 : -4; // pasangan "utamakan" tetap dipilih walau dihitung 2 tugas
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
      jml[n] = (jml[n]||0) + 1;
      on[n][svc.date].push(svc);
      total += ch.s;
    }
    // pemerataan: hukum selisih dari rata-rata dan yang di bawah batas bawah
    if(C.rataAktif) for(const r of T.E){
      const d = jml[r.name] || 0, P = T.P[r.name];
      total -= KR * (d - P.tgt) ** 2;
      if(d < P.lo) total -= 80 * (P.lo - d);
      if(d > P.hi) total -= 80 * (d - P.hi);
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
  // rangkap di hari yang sama harus ada di daftar Berturut-turut
  const per = {};
  svcs.forEach(s => s.slots.forEach(x => { if(x.who) (per[x.who + '|' + s.date] = per[x.who + '|' + s.date] || []).push([s, x]); }));
  for(const k in per){
    const l = per[k]; if(l.length < 2) continue;
    const [n, d] = k.split('|');
    for(let i=0; i<l.length; i++) for(let j=i+1; j<l.length; j++){
      if(l[i][0] === l[j][0]) continue; // dobel di ibadah yang sama sudah dilaporkan
      if(!rangkapOK(n, l[i][0], l[i][1], l[j][0], l[j][1]))
        out.push(['warn', `Tgl ${d}: ${n} merangkap ${l[i][0].name} ${cat(l[i][1].pos)} + ${l[j][0].name} ${cat(l[j][1].pos)}, tidak ada di daftar Berturut-turut`]);
    }
  }
  // kunci yang tidak menemukan tempatnya
  for(const k of kunciList()){
    const s = svcs.find(x => svcUid(x) === k.svc);
    if(!s || !s.slots.some(x => x.locked && x.who === k.nama && x.pos === k.pos)) out.push(['bad', `Kunci ${k.nama} · ${kunciLabel(k)} belum terpasang — tekan "Susun ulang"`]);
  }
  const jml = hitungTugas(svcs);
  for(const n in on){
    for(const d in on[n]){
      const l = [...new Set(on[n][d])];
      if(C.larangLintas && new Set(l.map(s => s.wil)).size > 1) out.push(['bad', `Tgl ${d}: ${n} bertugas di Barat & Utara sekaligus`]);
      if(on[n][d].length > C.maxSlotHari) out.push(['bad', `Tgl ${d}: ${n} pegang ${on[n][d].length} slot (batas ${C.maxSlotHari})`]);
      for(const p of rulePisah(n)) if(n < p && on[p] && on[p][d]) out.push(['bad', `Tgl ${d}: ${n} dan ${p} bertugas di hari yang sama (aturan tambahan)`]);
    }
    if(jml[n] > ruleMax(n)) out.push(['bad', `${n}: ${jml[n]} tugas, melebihi aturan maksimal ${ruleMax(n)}`]);
    if(C.rataAktif && T.P[n] && jml[n] > T.P[n].hi) out.push(['warn', `${n}: ${jml[n]} tugas, di atas batas (${T.P[n].hi})`]);
  }
  if(C.rataAktif) for(const r of T.E) if((jml[r.name]||0) < T.P[r.name].lo) out.push(['warn', `${r.name}: hanya ${jml[r.name]||0} tugas, di bawah batas pemerataan (${T.P[r.name].lo})`]);
  return {issues: out, jml, T, tandemCount};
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

const HARI_PANJANG = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
let acEditIdx = -1;
function renderAcara(){
  const l = S.acara[S.month] || [], [y,m] = ym(), pad = n => String(n).padStart(2,'0');
  $('#acTgl').min = `${y}-${pad(m)}-01`; $('#acTgl').max = `${y}-${pad(m)}-${pad(daysIn(y,m))}`;
  const order = l.map((a,i) => [a,i]).sort((p,q) => p[0].tgl - q[0].tgl);
  $('#acaraList').innerHTML = l.length ? order.map(([a,i]) => {
    const e = acaraNorm(a), dow = new Date(y, m-1, a.tgl).getDay();
    const isi = [e.foh && `FOH ${e.foh}`, e.stage && `Stage ${e.stage}`, e.bc && `BC ${e.bc}`].filter(Boolean).join(', ') || 'tanpa posisi';
    return `<div class="acara-item ${i===acEditIdx?'editing':''}"><span><b>${HARI_PANJANG[dow]}, ${a.tgl} ${BULAN[m-1]}</b> — ${esc(a.nama)} · ${e.wil==='U'?'Utara':'Barat'} · ${isi}${e.pagi?' · pagi':''}${a.utara?' · + Utara':''}${a.ganti?' · gantikan '+(a.ganti==='VOL'?'VOLTAGE':'ARMY OF GOD'):''}</span>
      <span class="row"><button data-edit="${i}">Ubah</button><button data-del="${i}">Hapus</button></span></div>`;
  }).join('') : '<p class="hint">Belum ada acara khusus / event tambahan.</p>';
  $('#acFormTitle').textContent = acEditIdx >= 0 ? 'Ubah acara' : 'Tambah acara / event';
  $('#btnAcara').textContent = acEditIdx >= 0 ? 'Simpan perubahan' : 'Tambah';
  $('#btnAcaraBatal').hidden = acEditIdx < 0;
}
function acaraForm(a){
  const [y,m] = ym(), pad = n => String(n).padStart(2,'0'), e = a ? acaraNorm(a) : {wil:'B', foh:1, stage:1, bc:1, pagi:false};
  $('#acTgl').value = a ? `${y}-${pad(m)}-${pad(a.tgl)}` : ''; $('#acNama').value = a ? a.nama : '';
  $('#acWil').value = e.wil; $('#acFoh').value = e.foh; $('#acStage').value = e.stage; $('#acBC').value = e.bc;
  $('#acPagi').checked = e.pagi; $('#acUtara').checked = !!(a && a.utara); $('#acGanti').value = (a && a.ganti) || '';
}
$('#acaraList').addEventListener('click', e => {
  const d = e.target.dataset;
  if(d.del !== undefined){
    const a = S.acara[S.month][+d.del];
    if(!confirm(`Hapus acara "${a.nama}" tgl ${a.tgl}?`)) return;
    S.acara[S.month].splice(+d.del, 1); acEditIdx = -1; acaraForm(null); save(); renderAcara(); renderKunci();
    msg('#acaraMsg', true, 'Acara dihapus. Tekan "Susun ulang" di tab Jadwal agar jadwal ikut berubah.');
  } else if(d.edit !== undefined){
    acEditIdx = +d.edit; acaraForm(S.acara[S.month][acEditIdx]); renderAcara();
  }
});
$('#btnAcaraBatal').onclick = () => { acEditIdx = -1; acaraForm(null); renderAcara(); };
$('#btnAcara').onclick = () => {
  const [y,m] = ym(), v = $('#acTgl').value, nama = $('#acNama').value.trim();
  if(!v || !nama){ msg('#acaraMsg', false, 'Isi tanggal dan nama acara.'); return; }
  const [ty, tm, td] = v.split('-').map(Number);
  if(ty !== y || tm !== m){ msg('#acaraMsg', false, `Tanggal harus di bulan ${BULAN[m-1]} ${y} (ganti bulan di atas untuk bulan lain).`); return; }
  const a = {tgl: td, nama, wil: $('#acWil').value, foh: +$('#acFoh').value, stage: +$('#acStage').value, bc: +$('#acBC').value,
    pagi: $('#acPagi').checked, utara: $('#acUtara').checked, ganti: $('#acGanti').value};
  if(a.foh + a.stage + a.bc === 0){ msg('#acaraMsg', false, 'Minimal satu posisi (FOH / Stage / BC).'); return; }
  const dow = new Date(y, m-1, td).getDay();
  if(a.ganti && dow !== 6){ a.ganti = ''; }
  const list = (S.acara[S.month] = S.acara[S.month] || []), wasEdit = acEditIdx >= 0;
  if(wasEdit) list[acEditIdx] = a; else list.push(a);
  acEditIdx = -1; acaraForm(null); save(); renderAcara(); renderKunci();
  msg('#acaraMsg', true, `${wasEdit ? 'Acara diubah' : 'Acara ditambahkan'}: ${HARI_PANJANG[dow]}, ${td} ${BULAN[m-1]} — ${nama}.` + ' Tekan "Susun ulang" di tab Jadwal agar jadwal ikut berubah.');
};

/* ===== Tab Kunci ===== */
// Ibadah yang ada di bulan ini (dari jadwal terakhir, atau disusun dari kalender bila belum ada jadwal)
const svcsBulanIni = () => S.result[S.month] || buildServices();
function kunciLabel(k){
  const [d, , name] = k.svc.split('|');
  return `${d} ${BULAN[ym()[1]-1].slice(0,3)} · ${name} · ${k.pos === 'STAGE2' ? 'STAGE 2' : k.pos}`;
}
function renderKunci(){
  const svcs = svcsBulanIni(), names = S.roster.map(r => r.name);
  const keep = id => $(id).value;
  const vN = keep('#kuNama'), vT = keep('#kuTgl'), vS = keep('#kuSvc'), vP = keep('#kuPos');
  $('#kuNama').innerHTML = names.map(n => `<option>${esc(n)}</option>`).join(''); if(vN) $('#kuNama').value = vN;
  const dates = [...new Set(svcs.map(s => s.date))].sort((a,b) => a-b);
  $('#kuTgl').innerHTML = dates.map(d => `<option value="${d}">${HARI_PANJANG[svcs.find(s => s.date === d).dow]}, ${d} ${BULAN[ym()[1]-1]}</option>`).join('');
  if(vT && dates.includes(+vT)) $('#kuTgl').value = vT;
  const onDate = svcs.filter(s => s.date === +$('#kuTgl').value);
  $('#kuSvc').innerHTML = onDate.map(s => `<option value="${esc(svcUid(s))}">${esc(s.name)}${s.wil==='U'?' (Utara)':''}</option>`).join('');
  if(vS && onDate.some(s => svcUid(s) === vS)) $('#kuSvc').value = vS;
  const sv = onDate.find(s => svcUid(s) === $('#kuSvc').value);
  const poss = sv ? [...new Set(sv.slots.map(x => x.pos))] : [];
  $('#kuPos').innerHTML = poss.map(p => `<option value="${p}">${p === 'STAGE2' ? 'STAGE 2' : p}</option>`).join('');
  if(vP && poss.includes(vP)) $('#kuPos').value = vP;
  const A = availability(), l = kunciList();
  $('#kunciList').innerHTML = l.length ? l.map((k,i) => {
    const d = +k.svc.split('|')[0], ada = svcs.some(s => svcUid(s) === k.svc);
    const warn = !ada ? ' <span style="color:var(--bad)">· ibadah ini tidak ada lagi di bulan ini</span>'
      : A[k.nama] && A[k.nama].off.has(d) ? ' <span style="color:var(--bad)">· orang ini izin tidak bisa di tanggal ini!</span>' : '';
    return `<div class="acara-item"><span>🔒 <b>${esc(k.nama)}</b> · ${esc(kunciLabel(k))}${warn}</span><button data-kdel="${i}">Lepas</button></div>`;
  }).join('') : '<p class="hint">Belum ada kunci.</p>';
}
['#kuTgl', '#kuSvc'].forEach(id => $(id).addEventListener('change', renderKunci));
function addKunci(nama, svcKey, pos){
  const l = kunciList();
  // satu slot hanya satu kunci: kunci lama di posisi yang sama diganti (kecuali posisinya ganda, mis. 2 FOH)
  const s = svcsBulanIni().find(x => svcUid(x) === svcKey), cap = s ? s.slots.filter(x => x.pos === pos).length : 1;
  if(l.some(k => k.svc === svcKey && k.nama === nama)) return 'sudah';
  const same = l.filter(k => k.svc === svcKey && k.pos === pos);
  if(same.length >= cap) l.splice(l.indexOf(same[0]), 1);
  l.push({nama, svc: svcKey, pos}); save(); return 'ok';
}
function removeKunci(svcKey, pos, nama){
  const l = kunciList(), i = l.findIndex(k => k.svc === svcKey && k.pos === pos && k.nama === nama);
  if(i >= 0) l.splice(i, 1); save();
}
$('#btnKunci').onclick = () => {
  const nama = $('#kuNama').value, svcKey = $('#kuSvc').value, pos = $('#kuPos').value;
  if(!nama || !svcKey || !pos){ msg('#kunciMsg', false, 'Lengkapi nama, tanggal, ibadah dan posisi.'); return; }
  const d = +svcKey.split('|')[0], A = availability();
  const r = addKunci(nama, svcKey, pos);
  if(r === 'sudah'){ msg('#kunciMsg', false, `${nama} sudah dikunci di ibadah ini.`); return; }
  // langsung pasang ke jadwal yang sudah ada
  const res = S.result[S.month];
  if(res){ const s = res.find(x => svcUid(x) === svcKey); if(s){ s.slots.forEach(x => { if(x.who === nama && !x.locked) x.who = null; }); const sl = s.slots.find(x => x.pos === pos && !x.locked) ; if(sl){ sl.who = nama; sl.locked = true; sl.opt = false; } } save(); }
  renderKunci();
  msg('#kunciMsg', !(A[nama] && A[nama].off.has(d)), `${nama} dikunci di ${kunciLabel({svc: svcKey, pos})}.` + (A[nama] && A[nama].off.has(d) ? ' Perhatian: ia izin tidak bisa di tanggal ini.' : '') + ' Tekan "Susun ulang" agar slot lain menyesuaikan.');
};
$('#kunciList').addEventListener('click', e => {
  const i = e.target.dataset.kdel; if(i === undefined) return;
  const k = kunciList()[+i]; kunciList().splice(+i, 1);
  const res = S.result[S.month]; if(res){ const s = res.find(x => svcUid(x) === k.svc); if(s) s.slots.forEach(x => { if(x.locked && x.who === k.nama && x.pos === k.pos) delete x.locked; }); }
  save(); renderKunci(); msg('#kunciMsg', true, `Kunci ${k.nama} dilepas (namanya tetap di jadwal sampai disusun ulang).`);
});

/* ===== Tab Berturut-turut ===== */
let btEditIdx = -1;
const BT_IB = [['VOL','VOLTAGE'],['AOG','ARMY OF GOD'],['SS12','SUNDAY SERVICE 1-2'],['SS34','SUNDAY SERVICE 3-4'],['U12','UMUM 1-2 (Utara)'],['U3','AOG-UMUM 3 (Utara)'],['SP','Acara khusus'],['*','Ibadah apa saja']];
const BT_POS = [['FOH','FOH'],['STAGE','Stage'],['BC','BC'],['*','posisi apa saja']];
const btLabel = t => `${(BT_IB.find(x => x[0] === t.ib)||[,t.ib])[1]} ${t.pos === '*' ? '(posisi apa saja)' : t.pos}`;
function renderBerturut(){
  const opt = (l, v) => l.map(([k, t]) => `<option value="${k}" ${k===v?'selected':''}>${t}</option>`).join('');
  const keep = ['#btNama','#btIb1','#btPos1','#btIb2','#btPos2'].map(id => $(id).value);
  $('#btNama').innerHTML = S.roster.map(r => `<option>${esc(r.name)}</option>`).join('');
  $('#btIb1').innerHTML = opt(BT_IB, keep[1] || 'VOL'); $('#btIb2').innerHTML = opt(BT_IB, keep[3] || 'AOG');
  $('#btPos1').innerHTML = opt(BT_POS, keep[2] || 'BC'); $('#btPos2').innerHTML = opt(BT_POS, keep[4] || 'BC');
  if(keep[0]) $('#btNama').value = keep[0];
  const l = berturut();
  const order = l.map((b,i) => [b,i]).sort((p,q) => p[0].nama.localeCompare(q[0].nama));
  $('#btList').innerHTML = l.length ? order.map(([b,i]) => `<div class="acara-item ${i===btEditIdx?'editing':''}"><span><b>${esc(b.nama)}</b>: ${esc(btLabel(b.a))} <b>lalu</b> ${esc(btLabel(b.b))}${b.utama ? ' · <b style="color:#1b7a3a">utamakan</b>' : ' · bila perlu'}</span>
    <span class="row"><button data-bedit="${i}">Ubah</button><button data-bdel="${i}">Hapus</button></span></div>`).join('')
    : '<p class="hint">Daftar kosong: tidak ada yang boleh rangkap di hari yang sama.</p>';
  $('#btFormTitle').textContent = btEditIdx >= 0 ? 'Ubah' : 'Tambah';
  $('#btnBt').textContent = btEditIdx >= 0 ? 'Simpan perubahan' : 'Tambah';
  $('#btnBtBatal').hidden = btEditIdx < 0;
}
$('#btList').addEventListener('click', e => {
  const d = e.target.dataset;
  if(d.bdel !== undefined){ berturut().splice(+d.bdel, 1); btEditIdx = -1; save(); renderBerturut(); msg('#btMsg', true, 'Dihapus. Tekan "Susun ulang" di tab Jadwal agar jadwal ikut berubah.'); }
  else if(d.bedit !== undefined){
    btEditIdx = +d.bedit; const b = berturut()[btEditIdx];
    $('#btNama').value = b.nama; $('#btIb1').value = b.a.ib; $('#btPos1').value = b.a.pos; $('#btIb2').value = b.b.ib; $('#btPos2').value = b.b.pos; $('#btUtama').checked = !!b.utama;
    renderBerturut();
  }
});
$('#btnBtBatal').onclick = () => { btEditIdx = -1; renderBerturut(); };
$('#btnBt').onclick = () => {
  const b = {nama: $('#btNama').value, a:{ib: $('#btIb1').value, pos: $('#btPos1').value}, b:{ib: $('#btIb2').value, pos: $('#btPos2').value}, utama: $('#btUtama').checked};
  if(b.a.ib === b.b.ib && b.a.ib !== '*' && b.a.ib !== 'SP'){ msg('#btMsg', false, 'Tugas 1 dan Tugas 2 harus di ibadah yang berbeda (satu orang tidak bertugas dua kali di ibadah yang sama).'); return; }
  const wasEdit = btEditIdx >= 0;
  if(wasEdit) berturut()[btEditIdx] = b; else berturut().push(b);
  btEditIdx = -1; save(); renderBerturut();
  msg('#btMsg', true, `${wasEdit ? 'Diubah' : 'Ditambahkan'}: ${b.nama} boleh ${btLabel(b.a)} lalu ${btLabel(b.b)}. Tekan "Susun ulang" di tab Jadwal agar jadwal ikut berubah.`);
};
$('#btnBtDefault').onclick = () => {
  const key = b => JSON.stringify([b.nama, b.a, b.b]), have = new Set(berturut().map(key));
  let n = 0; for(const b of DEFAULT_BERTURUT) if(!have.has(key(b))){ berturut().push(structuredClone(b)); n++; }
  save(); renderBerturut(); msg('#btMsg', true, n ? `${n} contoh ditambahkan.` : 'Semua contoh sudah ada di daftar.');
};

/* ===== Simpan / buka file progres ===== */
$('#btnSaveFile').onclick = () => {
  const now = new Date(), pad = n => String(n).padStart(2,'0');
  const stamp = `${now.getFullYear()}${pad(now.getMonth()+1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}`;
  const data = {app: 'jadwal-sound', versi: 2, disimpan: now.toISOString(), state: S};
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], {type: 'application/json'}));
  a.download = `jadwal-sound-progres_${S.month}_${stamp}.json`; a.click();
  S.terakhirDisimpan = now.toISOString(); save();
  msg('#saveMsg', true, `Progres disimpan ke file ${a.download} (folder Download). Buka file ini lewat "📂 Buka file progres" untuk melanjutkan.`);
};
$('#btnLoadFile').onclick = () => $('#fileLoad').click();
$('#fileLoad').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if(!f) return;
  try{
    const data = JSON.parse(await f.text());
    const st = data && data.state ? data.state : data; // juga menerima data mentah
    if(!st || !Array.isArray(st.roster) || !st.month) throw new Error('bukan file progres jadwal sound');
    const kapan = data.disimpan ? new Date(data.disimpan).toLocaleString('id-ID') : 'tidak diketahui';
    if(!confirm(`Buka progres dari file "${f.name}"?\nDisimpan: ${kapan}\nBulan: ${st.month}\n\nData yang sedang terbuka di aplikasi ini akan diganti isi file.`)) return;
    S = upgrade(st); delete S.dariV1; hapusRiwayat(); save();
    acEditIdx = btEditIdx = editIdx = trEditIdx = -1; refresh();
    tab(S.result[S.month] ? 'jadwal' : 'izin');
    msg('#saveMsg', true, `Progres dari "${f.name}" (disimpan ${kapan}) sudah dibuka.`);
  }catch(err){ msg('#saveMsg', false, 'Gagal membuka file: ' + err.message); }
};

function cellSelect(svcIdx, slotIdx, who, opt, flag, locked){
  const names = S.roster.map(r => r.name);
  if(who && !names.includes(who)) names.push(who);
  const lk = who ? `<button class="lk ${locked?'on':''}" data-lk="${svcIdx}.${slotIdx}" title="${locked?'Terkunci — klik untuk melepas':'Klik untuk mengunci orang ini di sini'}">${locked?'🔒':'🔓'}</button>` : '';
  const sb = `<button class="sb" data-ganti="${svcIdx}.${slotIdx}" title="${who ? 'Cari pengganti ' + esc(who) : 'Cari orang untuk tugas ini'}">⇄</button>`;
  return `<select data-s="${svcIdx}.${slotIdx}" class="${!who && !opt ? 'empty' : ''} ${flag?'flag':''} ${locked?'locked':''}"><option value="">${opt?'—':'KOSONG'}</option>${names.map(n => `<option ${n===who?'selected':''}>${esc(n)}</option>`).join('')}</select>${lk}${sb}`;
}
// tombol kunci di tabel jadwal
/* Tombol + / − di kolom Stage: tambah/kurangi baris (maks 3 orang, min 1) */
const STAGE_MAX = 3;
const stageRows = s => s.slots.filter(x => cat(x.pos) === 'STAGE').reduce((n, x) => n + 1 + (x.tandem ? 1 : 0), 0);
function stagePlusMinus(i, plus){
  const s = S.result[S.month][i], n = stageRows(s);
  if(plus){
    if(n >= STAGE_MAX) return;
    // baris baru diletakkan tepat setelah slot Stage terakhir, diisi manual
    let last = -1; s.slots.forEach((x, j) => { if(cat(x.pos) === 'STAGE') last = j; });
    s.slots.splice(last + 1, 0, {pos:'STAGE2', who:null, opt:true, manual:true});
  } else {
    if(n <= 1) return;
    // hapus baris paling bawah: tandem dulu (kalau ada), lalu slot Stage ke-2 terakhir
    const idx = s.slots.map((x, j) => j).filter(j => cat(s.slots[j].pos) === 'STAGE');
    const st2 = idx.filter(j => s.slots[j].pos === 'STAGE2'), j = st2.length ? st2[st2.length-1] : idx[idx.length-1], x = s.slots[j];
    if(x.tandem) delete x.tandem;
    else if(x.pos === 'STAGE2'){ if(x.locked) removeKunci(svcUid(s), x.pos, x.who); s.slots.splice(j, 1); }
    else return;
  }
  save(); renderJadwal(); renderKunci();
}
$('#jadwalOut').addEventListener('click', e => {
  const pm = e.target.dataset.pm; if(pm){ stagePlusMinus(+pm.slice(1), pm[0] === '+'); return; }
  const t = e.target.dataset.lk; if(!t) return;
  const [i,j] = t.split('.').map(Number), s = S.result[S.month][i], sl = s.slots[j];
  if(sl.locked){ removeKunci(svcUid(s), sl.pos, sl.who); delete sl.locked; }
  else { addKunci(sl.who, svcUid(s), sl.pos); sl.locked = true; sl.opt = false; }
  save(); renderJadwal(); renderKunci();
});
/* ===== Jadwal per orang (di bawah tabel jadwal) ===== */
const poCls = s => s.kind === 'sat' ? 'sat' : s.kind === 'sun' ? 'sun' : s.kind === 'utr' ? 'utr' : 'sp';
const poWil = s => `Mlg ${s.wil === 'U' ? 'Utara' : 'Barat'}`;
// per[nama] = [[ibadah, posisi], ...] urut tanggal, termasuk trainee yang tandem
function tugasPerOrang(svcs){
  const per = {};
  svcs.forEach(s => s.slots.forEach(x => {
    const pos = cat(x.pos) === 'STAGE' ? 'Stage' : x.pos;
    if(x.who) (per[x.who] = per[x.who] || []).push([s, pos]);
    if(x.tandem) (per[x.tandem] = per[x.tandem] || []).push([s, `${pos} (tandem${x.who ? ' ' + x.who : ''})`]);
  }));
  Object.values(per).forEach(l => l.sort((a, b) => a[0].date - b[0].date));
  return per;
}
function renderPerOrang(svcs){
  const per = tugasPerOrang(svcs), A = availability(), [, m] = ym(), bln = BULAN[m-1].slice(0,3);
  const nama = Object.keys(per).sort((a, b) => a.localeCompare(b)), kosong = S.roster.filter(r => !per[r.name] && A[r.name].aktif).map(r => r.name);
  $('#orangOut').innerHTML = `<h2>Jadwal per orang</h2><div class="row po-aksi"><button data-cetak="*">🖨️ Cetak semua (1 lembar 1 orang)</button><span class="hint">Untuk satu orang saja, tekan 🖨️ PDF di kartunya.</span></div><div class="po">${nama.map(n => `<div class="po-k"><div class="po-n"><b>${esc(n)}</b><span><span class="po-x">${per[n].length}x</span> <button data-cetak="${esc(n)}" title="Cetak / simpan PDF jadwal ${esc(n)}">🖨️ PDF</button></span></div>${
    per[n].map(([s, pos]) => `<div class="po-t ${poCls(s)}"><span>${HARI[s.dow]}, ${s.date} ${bln}</span><span>${esc(s.name)} <small>(${poWil(s)})</small></span><b>${esc(pos)}</b></div>`).join('')}</div>`).join('')}</div>${
    kosong.length ? `<p class="hint">Tidak bertugas bulan ini: ${kosong.map(esc).join(', ')}.</p>` : ''}`;
}
/* Cetak per orang: satu lembar A4 untuk tiap orang */
const JUDUL = document.title;
function siapkanCetakOrang(nama){
  const svcs = S.result[S.month]; if(!svcs) return false;
  const per = tugasPerOrang(svcs), [y, m] = ym(), l = nama === '*' ? Object.keys(per).sort((a, b) => a.localeCompare(b)) : per[nama] ? [nama] : [];
  if(!l.length) return false;
  $('#cetakOrang').innerHTML = l.map(n => `<section class="lembar"><table class="jd jo"><caption>JADWAL SOUND · ${BULAN[m-1].toUpperCase()} ${y}<div>${esc(n)}</div></caption>
    <thead><tr><th>HARI, TANGGAL</th><th>IBADAH</th><th>WILAYAH</th><th>TUGAS</th></tr></thead><tbody>${
    per[n].map(([s, pos]) => `<tr class="${poCls(s)}"><td>${HARI_PANJANG[s.dow]}, ${s.date} ${BULAN[m-1]}</td><td><b>${esc(s.name)}</b></td><td>${poWil(s)}</td><td><b>${esc(pos)}</b></td></tr>`).join('')
    }</tbody></table><p>Jumlah tugas: <b>${per[n].length}x</b></p></section>`).join('');
  document.body.classList.add('cetak-orang');
  document.title = `Jadwal Sound - ${nama === '*' ? 'Per Orang' : nama} - ${BULAN[m-1]} ${y}`; // jadi nama file PDF
  return true;
}
function selesaiCetakOrang(){
  if(!document.body.classList.contains('cetak-orang')) return;
  document.body.classList.remove('cetak-orang'); $('#cetakOrang').innerHTML = ''; document.title = JUDUL;
}
window.addEventListener('afterprint', selesaiCetakOrang);
$('#orangOut').addEventListener('click', e => {
  const n = e.target.dataset.cetak; if(n && siapkanCetakOrang(n)) window.print();
});
function renderJadwal(){
  renderRiwayat();
  const svcs = S.result[S.month], [y,m] = ym();
  if(!svcs){ $('#jadwalOut').innerHTML = '<div class="card">Belum ada jadwal. Tekan <b>Susun ulang</b>.</div>'; $('#orangOut').innerHTML=''; $('#cekOut').innerHTML=''; $('#bebanOut').innerHTML=''; return; }
  const {issues, jml, T, tandemCount} = check(svcs), TRS = traineeSet();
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
        [...new Set([...training().map(t => t.nama), x.tandem])].map(n => `<option ${n===x.tandem?'selected':''}>${esc(n)}</option>`).join('')}</select><span class="lk" style="visibility:hidden">🔓</span><span class="sb" style="visibility:hidden">⇄</span></span>`;
      const cell = p => sl(p).map(([x,j]) => cellSelect(i, j, x.who, x.opt, isFlag(s,x), x.locked) + tandemSel(x, j)).join('');
      let wilCell = '';
      if(k === 0 || svcs[idx[k-1]].wil !== s.wil){
        let span = 1; while(idx[k+span] !== undefined && svcs[idx[k+span]].wil === s.wil) span++;
        wilCell = `<td class="wil ${s.wil}" rowspan="${span}">${s.wil==='B'?'BARAT':'UTARA'}</td>`;
      }
      const dateCls = idx.some(j => svcs[j].kind === 'sp') ? 'sp' : (s.dow === 6 ? 'sat' : 'sun');
      html += `<tr class="${cls}">${wilCell}${k===0?`<td class="tgl ${dateCls}" rowspan="${idx.length}">${d}<br><small>${HARI[s.dow]}</small></td>`:''}
        <td class="ib ${s.id}">${esc(s.name)}</td><td class="p">${cell('FOH')}</td>
        <td class="p st">${cell('STAGE')}${sl('STAGE2').map(([x,j]) => '<span class="sel2">' + cellSelect(i, j, x.who, x.opt, isFlag(s,x), x.locked) + tandemSel(x, j) + '</span>').join('')}<span class="pm"><button data-pm="+${i}" title="Tambah baris Stage (maks ${STAGE_MAX})" ${stageRows(s)>=STAGE_MAX?'disabled':''}>+</button><button data-pm="-${i}" title="Kurangi baris Stage (min 1)" ${stageRows(s)<=1?'disabled':''}>−</button></span></td>
        <td class="p">${s.slots.some(x=>x.pos==='BC') ? cell('BC') : ''}</td></tr>`;
    });
    html += '</tbody>';
  }
  $('#jadwalOut').innerHTML = html + '</table></div>';
  renderPerOrang(svcs);
  const bad = issues.filter(x=>x[0]==='bad'), warn = issues.filter(x=>x[0]==='warn');
  $('#cekOut').innerHTML = `<h2>Pemeriksaan aturan</h2><ul class="cek">${
    !issues.length ? '<li class="ok">✓ Semua aturan terpenuhi.</li>' : ''}${
    bad.map(x=>`<li class="bad">❌ ${esc(x[1])}</li>`).join('')}${warn.map(x=>`<li class="warn">⚠️ ${esc(x[1])}</li>`).join('')}</ul>
    <p class="hint">Merah = melanggar aturan keras / slot kosong. Oranye = aturan lunak. Nama bisa diganti langsung lewat kotak pilihan di tabel. Trainee yang tandem tampil seperti nama lain, tepat di bawah pasangan Stage-nya. Tombol + / − di kolom Stage menambah atau mengurangi baris Stage (maks 3 orang, min 1); baris baru diisi manual. 🔒 = terkunci (tidak berubah saat Susun ulang), klik 🔓 untuk mengunci. ⇄ = cari pengganti yang tidak izin dan tidak bentrok.</p>`;
  const A = availability();
  const trLine = training().length ? `<div class="beban-tr"><b>Training (tandem):</b> ${training().map(t => `${esc(t.nama)} ${tandemCount[t.nama]||0}x di Stage${t.semua ? '' : ' dengan ' + t.mentor.map(esc).join('/')}`).join(' · ')}</div>` : '';
  $('#bebanOut').innerHTML = `<h2>Beban tugas (jumlah jadwal)</h2>${trLine}<div class="beban">${S.roster.filter(r=>A[r.name].aktif && !TRS.has(r.name))
    .slice().sort((a,b) => (jml[b.name]||0) - (jml[a.name]||0) || a.name.localeCompare(b.name)).map(r => {
    const n = jml[r.name]||0; return `<span class="${n<T.P[r.name].lo?'zero':n>T.P[r.name].hi?'hi':''}">${esc(r.name)}: ${n}${T.R.bulan.length ? ` <small>(total ${n + (T.R.total[r.name]||0)})</small>` : ''}</span>`; }).join('')}</div>
    <p class="hint">Dihitung per jadwal: dua tugas di hari yang sama = 2. Rata-rata ±${T.mean.toFixed(1)} tugas/orang · target pemerataan ${T.lo}–${T.hi} tugas${T.K.org ? ` (khusus Stage ke-2: ${T.K.lo}–${T.K.hi})` : ''}. Merah = di bawah target, oranye = di atas.${T.R.bulan.length ? ` Total = bulan ini + ${T.R.bulan.map(k => BULAN[+k.slice(5)-1] + ' ' + k.slice(0,4)).join(', ')}.` : cfg().rataAntarBulan ? ' Belum ada jadwal bulan sebelumnya yang tersimpan, jadi pemerataan antar bulan belum berpengaruh.' : ''}</p>`;
}
$('#jadwalOut').addEventListener('change', e => {
  const t = e.target.dataset.s || e.target.dataset.t; if(!t) return;
  const [i,j] = t.split('.').map(Number), sl = S.result[S.month][i].slots[j];
  if(e.target.dataset.t){ if(e.target.value) sl.tandem = e.target.value; else delete sl.tandem; }
  else gantiNama(i, j, e.target.value);
  rwLabel = 'ganti nama'; save(); renderJadwal(); renderKunci();
});
function gantiNama(i, j, nama){
  const s = S.result[S.month][i], sl = s.slots[j];
  if(sl.locked){ // ganti nama di slot terkunci → kunci ikut pindah ke nama baru (kosongkan = lepas kunci)
    removeKunci(svcUid(s), sl.pos, sl.who);
    if(nama) addKunci(nama, svcUid(s), sl.pos); else delete sl.locked;
  }
  sl.who = nama || null;
}

/* ===== Cari pengganti ===== */
// Siapa saja yang bisa mengisi satu slot, memakai aturan keras yang sama dengan mesin penyusun
function cariPengganti(i, j){
  const svcs = S.result[S.month], svc = svcs[i], slot = svc.slots[j], A = availability(), C = cfg(), TR = traineeSet(), ctx = {rot: rotAktif()};
  const bisa = [], tidak = [], hari = {}, jml = {}, on = {};
  svcs.forEach(s => s.slots.forEach(x => {
    if(!x.who || x === slot) return; // slot ini dianggap kosong
    (hari[x.who] = hari[x.who] || new Set()).add(s.date); jml[x.who] = (jml[x.who] || 0) + 1;
    if(s.date === svc.date) (on[x.who] = on[x.who] || []).push([s, x]);
  }));
  const R = riwayatBeban();
  for(const r of S.roster){
    const n = r.name, a = A[n]; if(n === slot.who || TR.has(n) || !a.aktif) continue;
    let w = weightOf(r, svc, slot, ctx);
    if(!w && slot.pos === 'STAGE2') w = weightOf(r, svc, {pos:'STAGE'}, ctx);
    const darurat = !w && r.wil.includes(svc.wil) && Object.keys(r.slots).some(k => cat(k.split('_')[1]) === cat(slot.pos));
    if(!w && !darurat) continue; // memang bukan bidangnya
    const today = on[n] || [], d = jml[n] || 0, baru = !today.length;
    const pisah = rulePisah(n).find(p => on[p]);
    const alasan = a.off.has(svc.date) ? 'izin tidak bisa tanggal ini'
      : a.only && a.only !== svc.id ? `hanya bisa ${IBADAH_LABEL[a.only] || a.only}`
      : ruleHits('larang', n, svc, slot) ? 'dilarang di tugas ini (tab Aturan)'
      : today.some(([s]) => s === svc) ? 'sudah bertugas di ibadah ini'
      : C.larangLintas && today.some(([s]) => s.wil !== svc.wil) ? `bertugas di ${svc.wil === 'B' ? 'Utara' : 'Barat'} hari ini`
      : today.length >= C.maxSlotHari ? `sudah pegang ${today.length} tugas hari ini`
      : today.some(([s, x]) => !rangkapOK(n, s, x, svc, slot)) ? `bertugas di ${today[0][0].name} ${cat(today[0][1].pos)} hari ini`
      : pisah ? `tidak boleh sehari dengan ${pisah}`
      : d + 1 > ruleMax(n) ? `sudah mencapai maksimal ${ruleMax(n)} tugas`
      : '';
    if(alasan){ tidak.push({n, alasan}); continue; }
    const cat1 = [], hati = [];
    if(!baru) cat1.push(`berturut-turut dengan ${today.map(([s, x]) => s.name + ' ' + cat(x.pos)).join(', ')}`);
    if(darurat) hati.push('di luar posisi biasanya'); else if(w < 2) cat1.push('cadangan');
    if(a.pagi && svc.pagi) hati.push('minta dihindarkan dari pagi');
    if(d + 1 > (r.max || 99)) hati.push(`melebihi batas ${r.max} tugas`);
    if(hari[n] && (hari[n].has(svc.date-1) || hari[n].has(svc.date+1))) cat1.push('bertugas juga di hari sebelah');
    bisa.push({n, d, w, cat: cat1, hati, lalu: R.selisih[n] || 0});
  }
  bisa.sort((a, b) => a.hati.length - b.hati.length || a.d - b.d || a.lalu - b.lalu || b.w - a.w || a.n.localeCompare(b.n));
  return {bisa, tidak};
}
let gantiPos = null;
function bukaPengganti(i, j){
  const svcs = S.result[S.month], s = svcs[i], sl = s.slots[j], {bisa, tidak} = cariPengganti(i, j), bln = BULAN[ym()[1]-1];
  gantiPos = [i, j];
  const lain = sl.who ? svcs.filter(x => x.date === s.date).flatMap(x => x.slots.filter(y => y.who === sl.who && y !== sl).map(y => `${x.name} ${cat(y.pos)}`)) : [];
  $('#gantiIsi').innerHTML = `<h2>${sl.who ? `Pengganti ${esc(sl.who)}` : 'Cari orang'}</h2>
    <p class="hint">${HARI_PANJANG[s.dow]}, ${s.date} ${bln} · ${esc(s.name)} · ${cat(sl.pos)}</p>
    ${lain.length ? `<p class="hint gw">Perhatian: hari ini ${esc(sl.who)} juga bertugas di ${esc(lain.join(', '))}. Cari penggantinya juga bila ia batal hadir.</p>` : ''}
    ${bisa.length ? bisa.map(b => `<div class="gitem"><span><b>${esc(b.n)}</b> · ${b.d} tugas bulan ini${b.cat.length ? `<br><small>${esc(b.cat.join(' · '))}</small>` : ''}${b.hati.length ? `<br><small class="gw">⚠️ ${esc(b.hati.join(' · '))}</small>` : ''}</span><button class="primary" data-pilih="${esc(b.n)}">Pilih</button></div>`).join('')
      : '<p class="gw">Tidak ada yang bisa mengisi tanpa melanggar aturan.</p>'}
    ${sl.who ? `<label class="gizin"><input type="checkbox" id="gantiIzin"> Catat juga ${esc(sl.who)} tidak bisa tanggal ${s.date} di tab Izin</label>` : ''}
    ${tidak.length ? `<details><summary>Tidak bisa (${tidak.length} orang)</summary><ul>${tidak.map(t => `<li>${esc(t.n)}: ${esc(t.alasan)}</li>`).join('')}</ul></details>` : ''}`;
  $('#dlgGanti').showModal(); $('#dlgGanti').scrollTop = 0;
}
$('#jadwalOut').addEventListener('click', e => {
  const g = e.target.dataset.ganti; if(g) bukaPengganti(...g.split('.').map(Number));
});
$('#dlgGanti').addEventListener('click', e => {
  if(e.target.id === 'gantiTutup' || e.target === $('#dlgGanti')){ $('#dlgGanti').close(); return; }
  const nama = e.target.dataset.pilih; if(!nama) return;
  const [i, j] = gantiPos, s = S.result[S.month][i], lama = s.slots[j].who;
  if($('#gantiIzin') && $('#gantiIzin').checked){
    const z = izinFor()[lama], [y, m] = ym();
    if(z && !parseDays(z.off, daysIn(y, m)).has(s.date)) z.off = (z.off ? z.off + ', ' : '') + s.date;
  }
  gantiNama(i, j, nama);
  rwLabel = 'ganti nama'; save(); $('#dlgGanti').close(); renderIzin(); renderJadwal(); renderKunci();
});

function runGenerate(){
  $('#jadwalOut').innerHTML = '<div class="card">Menyusun…</div>';
  setTimeout(() => { S.result[S.month] = generate(); rwLabel = 'susun ulang'; save(); renderJadwal(); }, 20);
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
$('#btnPrint').onclick = () => { selesaiCetakOrang(); window.print(); };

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
    <div class="desc">Setiap orang aktif ditarget mendapat jumlah tugas yang hampir sama. Dihitung per jadwal: dua tugas di hari yang sama = 2 (di sekitar rata-rata bulan itu). Lebih diutamakan daripada pemegang posisi tetap.</div>
    <div class="sub">Rentang target: <select id="cLonggar"><option value="0" ${+C.rataLonggar===0?'selected':''}>Ketat (mis. 3–4 tugas)</option><option value="1" ${+C.rataLonggar===1?'selected':''}>Longgar (mis. 2–5 tugas)</option></select></div>
    <div class="sub"><label>${chk('cAntar', C.rataAntarBulan)} Ratakan juga antar bulan</label></div>
    <div class="desc">Yang bulan lalu bertugas lebih banyak akan diusahakan mendapat jumlah terkecil dalam rentang target bulan ini, dan sebaliknya. Dihitung dari jadwal tersimpan paling banyak 3 bulan sebelumnya.</div></div>
  <div class="item"><label>Rotasi bergantian</label>
    <div class="desc">Dua orang bergantian tiap minggu di ibadah & posisi yang dipilih, bersambung antar bulan. Tanggal = hari orang pertama bertugas. Bisa lebih dari satu rotasi.</div>
    <div id="rotList"></div>
    <div class="sub"><button type="button" id="btnRotAdd">+ Tambah rotasi</button></div></div>
  <div class="item"><label>Ibadah pagi</label>
    <div class="desc">Orang dengan tanda "hindari pagi" dijauhkan dari ibadah ini (kecuali terpaksa).</div>
    <div class="sub">${SVC_LIST.map(id => `<label><input type="checkbox" class="cPagi" value="${id}" ${C.pagi.includes(id)?'checked':''}> ${SVC[id].name}</label>`).join('')}</div></div>
  <div class="item"><label>Batas slot per orang per hari</label>
    <div class="sub"><select id="cMaxSlot">${[1,2,3].map(n => `<option ${n===+C.maxSlotHari?'selected':''}>${n}</option>`).join('')}</select> slot</div></div>
  <div class="item"><label>Rangkap / tugas berturut-turut</label>
    <div class="desc">Diatur per orang di tab <b>Berturut-turut</b>: hanya pasangan tugas di daftar itu yang boleh dirangkap di hari yang sama.</div></div>
  <div class="item"><label>${chk('cLintas', C.larangLintas)} Tidak boleh Barat & Utara di hari yang sama</label></div>
  <div class="item"><label>${chk('cTrainee', C.trainee)} Isi slot Stage ke-2 (trainee)</label>
    <div class="desc">Trainee (Jonson, Miko, Tito, Marvel, dll.) dipasangkan dengan senior di SS 1-2 dan AOG-UMUM 3 bila jatahnya masih ada.</div></div>`;
  renderRot((C.rotasi || []).map(ro => ({...ro})));
  $('#btnRotAdd').onclick = () => {
    const l = readRot(), [y, m] = ym();
    l.push({aktif:true, ib:'SS34', pos:'FOH', a:S.roster[0].name, b:S.roster[1].name, mulai:`${y}-${String(m).padStart(2,'0')}-01`});
    renderRot(l);
  };
}
/* Daftar rotasi (draf di layar sampai "Simpan aturan dasar") */
const ROT_POS = ['FOH', 'STAGE', 'BC'];
function renderRot(list){
  const names = S.roster.map(r => r.name);
  const sel = (cls, v, opts) => `<select class="${cls}">${opts.map(o => `<option value="${esc(o[0])}" ${o[0]===v?'selected':''}>${esc(o[1])}</option>`).join('')}</select>`;
  const nm = names.map(n => [n, n]), ib = SVC_LIST.map(id => [id, SVC[id].name]), ps = ROT_POS.map(p => [p, p]);
  $('#rotList').innerHTML = list.length ? list.map((ro, i) => `<div class="sub rot" data-i="${i}">
    <label><input type="checkbox" class="rAktif" ${ro.aktif?'checked':''}> aktif</label>
    ${sel('rIb', ro.ib, ib)} ${sel('rPos', ro.pos, ps)} ·
    ${sel('rA', ro.a, nm)} ↔ ${sel('rB', ro.b, nm)} · <span>mulai</span><input type="date" class="rMulai" value="${esc(ro.mulai || '')}">
    <button type="button" class="rDel">Hapus</button></div>`).join('') : '<div class="desc">Belum ada rotasi.</div>';
  $('#rotList').querySelectorAll('.rDel').forEach(b => b.onclick = () => {
    const l = readRot(); l.splice(+b.closest('.rot').dataset.i, 1); renderRot(l);
  });
}
function readRot(){
  return [...document.querySelectorAll('#rotList .rot')].map(d => ({
    aktif: d.querySelector('.rAktif').checked, ib: d.querySelector('.rIb').value, pos: d.querySelector('.rPos').value,
    a: d.querySelector('.rA').value, b: d.querySelector('.rB').value, mulai: d.querySelector('.rMulai').value,
  }));
}
$('#btnCfgSave').onclick = () => {
  const rot = readRot(), seen = new Set();
  for(const ro of rot){
    const lbl = `Rotasi ${SVC[ro.ib].name} ${ro.pos}`;
    if(ro.a === ro.b){ msg('#cfgMsg', false, `${lbl}: pilih dua orang yang berbeda.`); return; }
    if(!ro.mulai){ msg('#cfgMsg', false, `${lbl}: isi tanggal mulai.`); return; }
    if(ro.aktif){ const k = ro.ib + ro.pos; if(seen.has(k)){ msg('#cfgMsg', false, `${lbl} ada dua kali. Hapus salah satu.`); return; } seen.add(k); }
  }
  S.cfg = {
    rataAktif: $('#cRata').checked, rataAntarBulan: $('#cAntar').checked, rataLonggar: +$('#cLonggar').value,
    rotasi: rot,
    pagi: [...document.querySelectorAll('.cPagi:checked')].map(x => x.value),
    maxSlotHari: +$('#cMaxSlot').value,
    larangLintas: $('#cLintas').checked, trainee: $('#cTrainee').checked,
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
  if(name === 'kunci') renderKunci();
  if(name === 'berturut') renderBerturut();
  if(name === 'acara') renderAcara();
}
document.querySelectorAll('nav button').forEach(b => b.onclick = () => tab(b.dataset.tab));
$('#btnGen1').onclick = () => { runGenerate(); tab('jadwal'); };
$('#btnGen').onclick = runGenerate;
$('#btnUndo').onclick = () => jalankanRiwayat('undo', 'redo');
$('#btnRedo').onclick = () => jalankanRiwayat('redo', 'undo');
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
      renameAll(S, lama, nama); hapusRiwayat(); // riwayat masih memakai nama lama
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
  renderIzin(); renderAcara(); renderRoster(); renderAturan(); renderTraining(); renderKunci(); renderBerturut();
  if(!$('#tab-jadwal').hidden) renderJadwal();
}
refresh();
if(S.dariV1){ delete S.dariV1; save(); msg('#saveMsg', true, 'Selamat datang di versi 2.0. Data dari versi 1 sudah disalin ke sini; versi 1 tetap utuh dan bisa dibuka lewat link "← buka versi 1".'); }
else if(S.terakhirDisimpan) $('#saveMsg').textContent = 'File progres terakhir disimpan: ' + new Date(S.terakhirDisimpan).toLocaleString('id-ID');
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
