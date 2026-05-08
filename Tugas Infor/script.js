/* ══════════════════════════════════════════
   DATA & UTILITAS
══════════════════════════════════════════ */
const WARNA_NAFAS = {
  Star:'#5b9bd5', Plant:'#5a9e52', Mineral:'#b8974a',
  Beast:'#c95c40', Spirit:'#9b6ec8', Intellect:'#c8b240'
};
const NAMA_NAFAS = {
  Star:'Bintang', Plant:'Tanaman', Mineral:'Mineral',
  Beast:'Binatang', Spirit:'Roh', Intellect:'Intelek'
};
const LATAR_NAFAS = {
  Star:'latar-bintang', Plant:'latar-tanaman', Mineral:'latar-mineral',
  Beast:'latar-binatang', Spirit:'latar-roh', Intellect:'latar-intelek'
};

// Kategori peran untuk tier list
const KATEGORI_PERAN = {
  'dps': ['DPS','Burst DPS','Burst Sub-DPS'],
  'sub-dps': ['Sub-DPS','Sub-DPS/Burn','Sub-DPS/Debuffer','DPS/Follow-up','DPS/Poison','DPS/Burn/Support','DPS/Control','DPS/Debuffer','DPS/Support','DPS/Debuff Support'],
  'sustain': ['Healer/Debuffer','Poison/Healer','Healer/Support','Control/Heal','DPS/Healer','Heal/Shield/Immunity','Heal/DEF/Support','DEF/Healer','DPS/Tank','Shield/Counter','DPS/Self-Heal'],
  'support': ['Support','Buffer/DEF','Support/Control','Control/Debuffer','Support/Buff','Support/Poison','Shield Support','Taunt/Shield','Support/DPS','DPS/Dynamo','Support/Extra Action','Support/Burn','Support/Buffer']
};

function dapatKategori(peran) {
  for (const [kat, daftar] of Object.entries(KATEGORI_PERAN)) {
    if (daftar.some(p => peran.toLowerCase().includes(p.toLowerCase()) || p.toLowerCase().includes(peran.split('/')[0].toLowerCase()))) {
      return kat;
    }
  }
  // Fallback berdasarkan kata kunci
  const p = peran.toLowerCase();
  if (p.includes('heal') || p.includes('shield') || p.includes('tank') || p.includes('surviv')) return 'sustain';
  if (p.includes('support') || p.includes('buff') || p.includes('taunt') || p.includes('extra action')) return 'support';
  if (p.includes('sub-dps') || p.includes('sub dps') || p.includes('follow') || p.includes('poison') || p.includes('burn')) return 'sub-dps';
  return 'dps';
}

const TIER = {
  'Tooth Fairy':'S','Regulus':'S','An-an Lee':'S','Druvis III':'S',
  'Windsong':'S','Vila':'S','Sotheby':'S','Centurion':'S','A Knight':'S',
  'Voyager':'S','Medicine Pocket':'S','37':'S','Eternity':'S',
  'Kaalaa Baunaa':'S','Pickles':'S','Jiu Niangzi':'S','Lilya':'S',
  'Ms. NewBabel':'S','Spathodea':'S','Melania':'S','Kakania':'S',
  'Anjo Nala':'S','Charon':'S','John Titor':'S','6':'S',
  'Aleph':'S','Yangyue':'S',

  'Baby Blue':'A','Blonney':'A','Argus':'A','Avgust':'A','Bkornblume':'A',
  'Horropedia':'A','Necrologist':'A','Sonetto':'A','Dikke':'A','Shamane':'A',
  'J':'A','Isolde':'A','Lorelai':'A','Charlie':'A','Matilda':'A',
  'Kiperina':'A','Flutterpage':'A','Barcarola':'A','Liang Yue':'A',
  'Ezra Theodore':'A','Ezio Auditore':'A','Kassandra':'A','Fatutu':'A',
  'Marcus':'A','Recoleta':'A','Semmelweis':'A','Sentinel':'A','Tuesday':'A',
  'Mercuria':'A','Marsha':'A','Corvus':'A','Nautika':'A','Getian':'A',
  'Igor':'A','Lopera':'A','Willow':'A','Noire':'A','Ramona':'A',
  'Hissabeth':'A','Jessica':'A','Beryl':'A','Brume':'A','Moldir':'A',
  'Lorentz Butterfly':'A','Lucy':'A','Paper Heron':'A','Enigma':'A',
  'Rubuska':'A',

  'Buddy Fairchild':'B','Desert Flannel':'B','Sweetheart':'B','Tennant':'B',
  'Click':'B','Barbara':'B','Balloon Party':'B','Loggerhead':'B',
  'Name Day':'B','Diggers':'B','Kanjira':'B','Satsuki':'B','Ulu':'B',
  'Mr. Duncan':'B','Alexios':'B','Brimley':'B','Yenisei':'B','Bernadette':'B',
  'Pargitt':'B','Door':'B','Manus Menda':'B','Vertin':'B',

  'APPLe':'C','Erick':'C','Oliver Fog':'C','TTT':'C','Eagle':'C',
  'Rabies':'C','Зима (Zima)':'C','Mondlicht':'C','Cristallo':'C',
  'Ms. Moissan':'C','ONiON':'C','Bunny Bunny':'C','Nick Bottom':'C',
  'Pavia':'C','Poltergeist':'C','Sputnik':'C',

  'aliEn T':'D','The Fool':'D','La Source':'D','Bette':'D',
  'Darley Clatter':'D','Leilani':'D','Pioneer':'D','Twins Sleep':'D','Ms. Radio':'D'
};

const KEAHLIAN_DB = {
  default: [
    { nama:'Pengaruh Massal', tipe:'Mantra', ikon:'⚡', desc:'Berikan DMG Mental kepada semua musuh. Mendapat efek bonus berdasarkan Moxie.' },
    { nama:'Resonansi Agung', tipe:'Ultimate', ikon:'✦', desc:'Serangan AoE kuat yang menghapus buff musuh dan memberikan kerusakan besar.' },
    { nama:'Warisan Waktu', tipe:'Pasif', ikon:'◆', desc:'Di awal setiap ronde, pulihkan HP sebesar 10% dari HP maksimal.' }
  ]
};

const karakter = [
  {nama:"37",nafas:"Star",kejarangan:6,tipeDMG:"Mental",peran:"DPS/Debuffer",versi:"2.0"},
  {nama:"aliEn T",nafas:"Star",kejarangan:3,tipeDMG:"Reality",peran:"DPS/Taunt",versi:"1.0"},
  {nama:"APPLe",nafas:"Star",kejarangan:4,tipeDMG:"Mental",peran:"DPS",versi:"1.0"},
  {nama:"Baby Blue",nafas:"Star",kejarangan:5,tipeDMG:"Mental",peran:"DPS/Debuffer",versi:"1.4"},
  {nama:"Barcarola",nafas:"Star",kejarangan:6,tipeDMG:"Mental",peran:"DPS/Inspiration",versi:"3.2"},
  {nama:"Blonney",nafas:"Star",kejarangan:5,tipeDMG:"Reality",peran:"Burst DPS",versi:"1.6"},
  {nama:"Charlie",nafas:"Star",kejarangan:5,tipeDMG:"Mental",peran:"DPS/Dispeller",versi:"1.0"},
  {nama:"Erick",nafas:"Star",kejarangan:4,tipeDMG:"Reality",peran:"DPS/Dispeller",versi:"1.0"},
  {nama:"Ezio Auditore",nafas:"Star",kejarangan:6,tipeDMG:"Reality",peran:"DPS",versi:"2.4"},
  {nama:"Ezra Theodore",nafas:"Star",kejarangan:6,tipeDMG:"Reality",peran:"Shield Support",versi:"2.6"},
  {nama:"Flutterpage",nafas:"Star",kejarangan:6,tipeDMG:"Reality",peran:"Sub-DPS",versi:"3.1"},
  {nama:"Kiperina",nafas:"Star",kejarangan:6,tipeDMG:"Mental",peran:"DPS/Shield",versi:"3.0"},
  {nama:"Liang Yue",nafas:"Star",kejarangan:6,tipeDMG:"Reality",peran:"Sub-DPS/Immunity",versi:"2.7"},
  {nama:"Lilya",nafas:"Star",kejarangan:6,tipeDMG:"Reality",peran:"Burst DPS",versi:"1.2"},
  {nama:"Lorelai",nafas:"Star",kejarangan:5,tipeDMG:"Mental",peran:"Support/Buff",versi:"2.3"},
  {nama:"Matilda",nafas:"Star",kejarangan:5,tipeDMG:"Mental",peran:"DPS/Debuffer",versi:"2.5"},
  {nama:"Oliver Fog",nafas:"Star",kejarangan:4,tipeDMG:"Reality",peran:"Buffer/DEF",versi:"1.0"},
  {nama:"Regulus",nafas:"Star",kejarangan:6,tipeDMG:"Mental",peran:"DPS",versi:"1.0"},
  {nama:"Sputnik",nafas:"Star",kejarangan:3,tipeDMG:"Mental",peran:"Counter/DPS",versi:"1.0"},
  {nama:"The Fool",nafas:"Star",kejarangan:3,tipeDMG:"Mental",peran:"DPS/DEF",versi:"1.0"},
  {nama:"Tooth Fairy",nafas:"Star",kejarangan:6,tipeDMG:"Mental",peran:"Healer/Debuffer",versi:"1.1"},
  {nama:"TTT",nafas:"Star",kejarangan:4,tipeDMG:"Mental",peran:"Dispeller/DEF",versi:"1.0"},
  {nama:"Voyager",nafas:"Star",kejarangan:6,tipeDMG:"Mental",peran:"DPS/Control",versi:"1.8"},
  {nama:"Windsong",nafas:"Star",kejarangan:6,tipeDMG:"Mental",peran:"Burst DPS",versi:"2.2"},
  {nama:"Yenisei",nafas:"Star",kejarangan:5,tipeDMG:"Mental",peran:"Heal/Shield/Immunity",versi:"1.9"},
  {nama:"An-an Lee",nafas:"Plant",kejarangan:6,tipeDMG:"Reality",peran:"DPS/Buffer",versi:"1.0"},
  {nama:"Argus",nafas:"Plant",kejarangan:6,tipeDMG:"Mental",peran:"Sub-DPS/Debuffer",versi:"2.1"},
  {nama:"Avgust",nafas:"Plant",kejarangan:5,tipeDMG:"Mental",peran:"DPS/Healer",versi:"1.7"},
  {nama:"Bkornblume",nafas:"Plant",kejarangan:5,tipeDMG:"Reality",peran:"Control/Debuffer",versi:"1.0"},
  {nama:"Buddy Fairchild",nafas:"Plant",kejarangan:5,tipeDMG:"Reality",peran:"Burst DPS",versi:"1.1"},
  {nama:"Diggers",nafas:"Plant",kejarangan:5,tipeDMG:"Reality",peran:"Debuff/Shield/Control",versi:"2.3"},
  {nama:"Druvis III",nafas:"Plant",kejarangan:6,tipeDMG:"Mental",peran:"Support/Control",versi:"1.0"},
  {nama:"Eagle",nafas:"Plant",kejarangan:4,tipeDMG:"Reality",peran:"Burst DPS",versi:"1.0"},
  {nama:"Hissabeth",nafas:"Plant",kejarangan:6,tipeDMG:"Mental",peran:"Sub-DPS",versi:"3.3"},
  {nama:"Jessica",nafas:"Plant",kejarangan:6,tipeDMG:"Reality",peran:"DPS/Poison",versi:"2.8"},
  {nama:"Kakania",nafas:"Plant",kejarangan:6,tipeDMG:"Mental",peran:"DPS/Tank",versi:"2.5"},
  {nama:"Kanjira",nafas:"Plant",kejarangan:5,tipeDMG:"Mental",peran:"DPS/Poison",versi:"1.5"},
  {nama:"La Source",nafas:"Plant",kejarangan:3,tipeDMG:"Mental",peran:"Healer",versi:"1.0"},
  {nama:"Loggerhead",nafas:"Plant",kejarangan:5,tipeDMG:"Mental",peran:"Heal/DEF/Support",versi:"2.0"},
  {nama:"Marcus",nafas:"Plant",kejarangan:6,tipeDMG:"Mental",peran:"Burst DPS",versi:"3.0"},
  {nama:"Noire",nafas:"Plant",kejarangan:6,tipeDMG:"Mental",peran:"Burst DPS",versi:"3.4"},
  {nama:"Rabies",nafas:"Plant",kejarangan:4,tipeDMG:"Reality",peran:"DPS/Poison",versi:"1.0"},
  {nama:"Ramona",nafas:"Plant",kejarangan:6,tipeDMG:"Mental",peran:"Support/Poison",versi:"3.5"},
  {nama:"Satsuki",nafas:"Plant",kejarangan:5,tipeDMG:"Mental",peran:"DPS/Control",versi:"1.3"},
  {nama:"Sotheby",nafas:"Plant",kejarangan:6,tipeDMG:"Mental",peran:"Poison/Healer",versi:"1.0"},
  {nama:"Vila",nafas:"Plant",kejarangan:6,tipeDMG:"Mental",peran:"Healer/Support",versi:"2.4"},
  {nama:"Willow",nafas:"Plant",kejarangan:6,tipeDMG:"Mental",peran:"Poison DPS",versi:"3.1"},
  {nama:"Зима (Zima)",nafas:"Plant",kejarangan:4,tipeDMG:"Reality",peran:"Control/Buffer",versi:"1.0"},
  {nama:"Balloon Party",nafas:"Mineral",kejarangan:5,tipeDMG:"Reality",peran:"DEF/Healer",versi:"1.4"},
  {nama:"Beryl",nafas:"Mineral",kejarangan:6,tipeDMG:"Mental",peran:"DPS/Lingering Glow",versi:"3.5"},
  {nama:"Bette",nafas:"Mineral",kejarangan:3,tipeDMG:"Reality",peran:"Shield Support",versi:"1.0"},
  {nama:"Brimley",nafas:"Mineral",kejarangan:5,tipeDMG:"Mental",peran:"Sub-DPS/Dispeller",versi:"2.7"},
  {nama:"Cristallo",nafas:"Mineral",kejarangan:4,tipeDMG:"Reality",peran:"Debuffer/Support",versi:"1.0"},
  {nama:"Eternity",nafas:"Mineral",kejarangan:6,tipeDMG:"Reality",peran:"DPS/Debuffer",versi:"1.0"},
  {nama:"Fatutu",nafas:"Mineral",kejarangan:6,tipeDMG:"Mental",peran:"DPS/Healer",versi:"3.2"},
  {nama:"Horropedia",nafas:"Mineral",kejarangan:5,tipeDMG:"Mental",peran:"DPS/Debuffer",versi:"1.6"},
  {nama:"Jiu Niangzi",nafas:"Mineral",kejarangan:6,tipeDMG:"Reality",peran:"DPS/Follow-up",versi:"2.1"},
  {nama:"Kaalaa Baunaa",nafas:"Mineral",kejarangan:6,tipeDMG:"Mental",peran:"Burst/Follow-up",versi:"2.2"},
  {nama:"Kassandra",nafas:"Mineral",kejarangan:6,tipeDMG:"Reality",peran:"Sub-DPS",versi:"2.6"},
  {nama:"Mondlicht",nafas:"Mineral",kejarangan:4,tipeDMG:"Reality",peran:"DPS",versi:"1.0"},
  {nama:"Ms. Moissan",nafas:"Mineral",kejarangan:4,tipeDMG:"Reality",peran:"Shield/Control",versi:"1.0"},
  {nama:"Ms. NewBabel",nafas:"Mineral",kejarangan:6,tipeDMG:"Reality",peran:"Taunt/Shield",versi:"1.9"},
  {nama:"Name Day",nafas:"Mineral",kejarangan:5,tipeDMG:"Mental",peran:"Support",versi:"2.0"},
  {nama:"Necrologist",nafas:"Mineral",kejarangan:5,tipeDMG:"Mental",peran:"DPS/Support",versi:"1.3"},
  {nama:"ONiON",nafas:"Mineral",kejarangan:3,tipeDMG:"Reality",peran:"DPS/Debuffer",versi:"1.0"},
  {nama:"Pickles",nafas:"Mineral",kejarangan:6,tipeDMG:"Mental",peran:"DPS/Support",versi:"1.5"},
  {nama:"Recoleta",nafas:"Mineral",kejarangan:6,tipeDMG:"Reality",peran:"Burst DPS",versi:"3.0"},
  {nama:"Rubuska",nafas:"Mineral",kejarangan:6,tipeDMG:"Reality",peran:"Survival/DPS",versi:"3.3"},
  {nama:"Semmelweis",nafas:"Mineral",kejarangan:6,tipeDMG:"Reality",peran:"Support/DPS",versi:"2.9"},
  {nama:"Sentinel",nafas:"Mineral",kejarangan:6,tipeDMG:"Reality",peran:"Sub-DPS",versi:"2.8"},
  {nama:"Sonetto",nafas:"Mineral",kejarangan:5,tipeDMG:"Reality",peran:"DPS/Control",versi:"1.0"},
  {nama:"Ulu",nafas:"Mineral",kejarangan:5,tipeDMG:"Mental",peran:"DPS/Burn/Support",versi:"1.7"},
  {nama:"Alexios",nafas:"Beast",kejarangan:5,tipeDMG:"Reality",peran:"DPS",versi:"2.4"},
  {nama:"Anjo Nala",nafas:"Beast",kejarangan:6,tipeDMG:"Mental",peran:"Burst Sub-DPS",versi:"2.0"},
  {nama:"Brume",nafas:"Beast",kejarangan:6,tipeDMG:"Mental",peran:"Sub-DPS/Burn",versi:"3.5"},
  {nama:"Bunny Bunny",nafas:"Beast",kejarangan:4,tipeDMG:"Reality",peran:"DPS/Healer",versi:"1.0"},
  {nama:"Centurion",nafas:"Beast",kejarangan:6,tipeDMG:"Reality",peran:"Burst DPS",versi:"1.0"},
  {nama:"Darley Clatter",nafas:"Beast",kejarangan:3,tipeDMG:"Reality",peran:"Healer/Buffer",versi:"1.0"},
  {nama:"Desert Flannel",nafas:"Beast",kejarangan:5,tipeDMG:"Reality",peran:"DPS/Support",versi:"1.4"},
  {nama:"Dikke",nafas:"Beast",kejarangan:5,tipeDMG:"Mental",peran:"DPS/Healer",versi:"1.2"},
  {nama:"Getian",nafas:"Beast",kejarangan:6,tipeDMG:"Reality",peran:"DPS/Debuff Support",versi:"2.9"},
  {nama:"Igor",nafas:"Beast",kejarangan:6,tipeDMG:"Reality",peran:"DPS/Dynamo",versi:"3.3"},
  {nama:"J",nafas:"Beast",kejarangan:6,tipeDMG:"Reality",peran:"Shield/Counter",versi:"1.9"},
  {nama:"Leilani",nafas:"Beast",kejarangan:3,tipeDMG:"Reality",peran:"DPS/Moxie Support",versi:"1.0"},
  {nama:"Lopera",nafas:"Beast",kejarangan:6,tipeDMG:"Reality",peran:"Support/Burn",versi:"2.9"},
  {nama:"Medicine Pocket",nafas:"Beast",kejarangan:6,tipeDMG:"Reality",peran:"Control/Heal",versi:"1.6"},
  {nama:"Melania",nafas:"Beast",kejarangan:6,tipeDMG:"Mental",peran:"Burst DPS",versi:"2.3"},
  {nama:"Moldir",nafas:"Beast",kejarangan:6,tipeDMG:"Reality",peran:"Sub-DPS",versi:"3.1"},
  {nama:"Mr. Duncan",nafas:"Beast",kejarangan:5,tipeDMG:"Reality",peran:"DPS/Riposte",versi:"1.8"},
  {nama:"Nick Bottom",nafas:"Beast",kejarangan:4,tipeDMG:"Reality",peran:"Healer/Buffer",versi:"1.0"},
  {nama:"Pavia",nafas:"Beast",kejarangan:4,tipeDMG:"Mental",peran:"DPS/Self-Heal",versi:"1.0"},
  {nama:"Shamane",nafas:"Beast",kejarangan:6,tipeDMG:"Reality",peran:"Burst DPS/Debuffer",versi:"1.8"},
  {nama:"Spathodea",nafas:"Beast",kejarangan:6,tipeDMG:"Reality",peran:"Burst DPS/Burn",versi:"2.2"},
  {nama:"Sweetheart",nafas:"Beast",kejarangan:5,tipeDMG:"Reality",peran:"DPS/Control",versi:"1.5"},
  {nama:"Tennant",nafas:"Beast",kejarangan:5,tipeDMG:"Reality",peran:"Shield/Debuffer",versi:"2.0"},
  {nama:"A Knight",nafas:"Spirit",kejarangan:6,tipeDMG:"Reality",peran:"DPS",versi:"1.0"},
  {nama:"Barbara",nafas:"Spirit",kejarangan:5,tipeDMG:"Reality",peran:"Healer/Support",versi:"1.3"},
  {nama:"Charon",nafas:"Spirit",kejarangan:6,tipeDMG:"Mental",peran:"Sub-DPS",versi:"1.7"},
  {nama:"Click",nafas:"Spirit",kejarangan:5,tipeDMG:"Mental",peran:"DPS/Debuffer",versi:"1.6"},
  {nama:"Isolde",nafas:"Spirit",kejarangan:6,tipeDMG:"Reality",peran:"Burn DPS",versi:"2.6"},
  {nama:"Marsha",nafas:"Spirit",kejarangan:6,tipeDMG:"Reality",peran:"DPS/Support",versi:"3.3"},
  {nama:"Mercuria",nafas:"Spirit",kejarangan:6,tipeDMG:"Mental",peran:"DPS/Support",versi:"3.2"},
  {nama:"Ms. Radio",nafas:"Spirit",kejarangan:2,tipeDMG:"Mental",peran:"Debuffer",versi:"1.0"},
  {nama:"Nautika",nafas:"Spirit",kejarangan:6,tipeDMG:"Reality",peran:"DPS/Bloodtithe",versi:"2.7"},
  {nama:"Pioneer",nafas:"Spirit",kejarangan:3,tipeDMG:"Mental",peran:"Support",versi:"1.0"},
  {nama:"Poltergeist",nafas:"Spirit",kejarangan:4,tipeDMG:"Reality",peran:"DEF/Debuffer",versi:"1.0"},
  {nama:"Tuesday",nafas:"Spirit",kejarangan:6,tipeDMG:"Mental",peran:"Poison Sub-DPS",versi:"3.0"},
  {nama:"Twins Sleep",nafas:"Spirit",kejarangan:3,tipeDMG:"Reality",peran:"Control/Debuffer",versi:"1.0"},
  {nama:"6",nafas:"Intellect",kejarangan:6,tipeDMG:"Mental",peran:"DPS/Genesis DMG",versi:"2.6"},
  {nama:"Aleph",nafas:"Intellect",kejarangan:6,tipeDMG:"Mental",peran:"DPS",versi:"3.7"},
  {nama:"Bernadette",nafas:"Intellect",kejarangan:5,tipeDMG:"Reality",peran:"Support",versi:"1.5"},
  {nama:"Corvus",nafas:"Intellect",kejarangan:6,tipeDMG:"Reality",peran:"DPS/Nasty Wound",versi:"3.1"},
  {nama:"Door",nafas:"Intellect",kejarangan:5,tipeDMG:"Reality",peran:"Healer/Support",versi:"3.6"},
  {nama:"Enigma",nafas:"Intellect",kejarangan:6,tipeDMG:"Mental",peran:"DPS/Control",versi:"3.6"},
  {nama:"John Titor",nafas:"Intellect",kejarangan:6,tipeDMG:"Reality",peran:"DPS/Support",versi:"2.5"},
  {nama:"Lorentz Butterfly",nafas:"Intellect",kejarangan:6,tipeDMG:"Mental",peran:"DPS/Follow-up",versi:"3.5"},
  {nama:"Lucy",nafas:"Intellect",kejarangan:6,tipeDMG:"Reality",peran:"Support/Extra Action",versi:"3.4"},
  {nama:"Manus Menda",nafas:"Intellect",kejarangan:5,tipeDMG:"Reality",peran:"Support",versi:"3.7"},
  {nama:"Paper Heron",nafas:"Intellect",kejarangan:6,tipeDMG:"Reality",peran:"Support/DPS",versi:"3.4"},
  {nama:"Pargitt",nafas:"Intellect",kejarangan:5,tipeDMG:"Mental",peran:"DPS/Debuffer",versi:"1.1"},
  {nama:"Vertin",nafas:"Intellect",kejarangan:5,tipeDMG:"Reality",peran:"Timekeeper (Cerita)",versi:"1.0"},
  {nama:"Yangyue",nafas:"Intellect",kejarangan:6,tipeDMG:"Mental",peran:"DPS/Control",versi:"3.7"}
];

/* ══ HELPER ══ */
function dapatAwal(nama) {
  const w = nama.replace(/[^a-zA-Z\s]/g,' ').trim().split(/\s+/).filter(Boolean);
  if(!w.length) return nama[0].toUpperCase();
  if(w.length===1) return w[0].slice(0,2).toUpperCase();
  return (w[0][0]+w[w.length-1][0]).toUpperCase();
}
function dapatTier(nama) { return TIER[nama] || 'C'; }
function warnaT(t) {
  return {S:'var(--tier-s)',A:'var(--tier-a)',B:'var(--tier-b)',C:'var(--tier-c)',D:'var(--tier-d)'}[t]||'var(--redup)';
}
function latarT(t) {
  return {
    S:'rgba(232,184,75,0.12)',A:'rgba(224,122,58,0.12)',
    B:'rgba(122,176,216,0.10)',C:'rgba(122,154,106,0.10)',D:'rgba(122,112,112,0.10)'
  }[t]||'transparent';
}

/* ══ TIER LIST ══ */
let tabAktif = 'dps';

function bangunTierList() {
  const tiers = ['S','A','B','C','D'];
  const tabel = document.getElementById('tabelTier');
  if (!tabel) return;
  tabel.innerHTML = '';
  tiers.forEach(t => {
    const daftar = karakter.filter(c => {
      const cocokTier = dapatTier(c.nama) === t;
      const cocokKat  = dapatKategori(c.peran) === tabAktif;
      return cocokTier && cocokKat;
    });
    if(!daftar.length) return;
    const baris = document.createElement('div');
    baris.className = 'tier-baris';
    const lbl = `<div class="tier-label ${t.toLowerCase()}">${t}</div>`;
    const chip = daftar.map(c => {
      const col = WARNA_NAFAS[c.nafas];
      const ini = dapatAwal(c.nama);
      // Cek apakah ada gambar
      const imgPath = `assets/img/${c.nama.replace(/[^a-z0-9]/gi,'_').toLowerCase()}.webp`;
      return `<div class="chip-karakter" onclick="bukaModal('${c.nama.replace(/'/g,"\\'")}')">
        <div class="chip-avatar" style="background:${col}22;color:${col};">${ini}</div>
        <div>
          <div class="chip-nama">${c.nama}</div>
          <div class="chip-nafas">${NAMA_NAFAS[c.nafas]||c.nafas}</div>
        </div>
      </div>`;
    }).join('');
    baris.innerHTML = lbl + `<div class="tier-karakter">${chip}</div>`;
    tabel.appendChild(baris);
  });
}

/* ══ SETUP TAB ══ */
function setupTab() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('aktif'));
      btn.classList.add('aktif');
      tabAktif = btn.dataset.tab;
      bangunTierList();
    });
  });
}

/* ══ GRID KARAKTER ══ */
let filterAfl = 'semua', filterRar = 'semua', filterCari = '';

function bangunGrid() {
  const grid = document.getElementById('gridKarakter');
  if (!grid) return;
  grid.innerHTML = '';
  const q = filterCari.toLowerCase();
  const terfilter = karakter.filter(c => {
    const aflOk  = filterAfl === 'semua' || c.nafas === filterAfl;
    const rarOk  = filterRar === 'semua' || c.kejarangan.toString() === filterRar;
    const cariOk = !q || c.nama.toLowerCase().includes(q) || c.peran.toLowerCase().includes(q);
    return aflOk && rarOk && cariOk;
  });

  const el = document.getElementById('jumlahKarakter');
  if(el) el.textContent = `${terfilter.length} arcanist ditemukan`;

  if(!terfilter.length){
    grid.innerHTML = '<div class="tiada-hasil">Tidak ada arcanist yang ditemukan…</div>';
    return;
  }

  terfilter.forEach(c => {
    const col = WARNA_NAFAS[c.nafas];
    const ini = dapatAwal(c.nama);
    const tier = dapatTier(c.nama);
    const bintang = '◆'.repeat(c.kejarangan);
    const kelasLatar = LATAR_NAFAS[c.nafas] || '';
    const kelaDMG = c.tipeDMG === 'Mental' ? 'dmg-mental' : 'dmg-realitas';

    // Cek apakah file gambar ada (gunakan nama file yang dinormalisasi)
    const namaFile = c.nama.replace(/[^a-z0-9]/gi,'_').toLowerCase();
    const imgPath = `assets/img/${namaFile}.webp`;

    const kartu = document.createElement('div');
    kartu.className = `kartu-karakter kejarangan-${c.kejarangan}`;
    kartu.onclick = () => bukaModal(c.nama);
    kartu.innerHTML = `
      <div class="kartu-seni ${kelasLatar}">
        <img class="kartu-gambar" src="${imgPath}"
          onerror="this.style.display='none'"
          alt="${c.nama}">
        <div class="kartu-awal" style="color:${col};">${ini}</div>
        <div class="tag-tier tag-${tier}">${tier}</div>
        <div class="titik-kejarangan">${bintang}</div>
      </div>
      <div class="kartu-tubuh">
        <div class="kartu-nama">${c.nama}</div>
        <div class="kartu-meta">
          <div class="kartu-nafas">
            <div class="titik-nafas" style="background:${col};"></div>
            ${NAMA_NAFAS[c.nafas]||c.nafas}
          </div>
          <div class="kartu-dmg ${kelaDMG}">${c.tipeDMG==='Mental'?'Mental':'Realitas'}</div>
        </div>
      </div>
    `;
    grid.appendChild(kartu);
  });
}

/* ══ SETUP FILTER ══ */
function setupFilter() {
  document.querySelectorAll('[data-afl]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-afl]').forEach(b => b.classList.remove('aktif'));
      btn.classList.add('aktif');
      filterAfl = btn.dataset.afl;
      bangunGrid();
    });
  });
  document.querySelectorAll('[data-rar]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-rar]').forEach(b => b.classList.remove('aktif'));
      btn.classList.add('aktif');
      filterRar = btn.dataset.rar;
      bangunGrid();
    });
  });

  const gridC  = document.getElementById('gridCari');
  const heroC  = document.getElementById('heroCari');
  const navC   = document.getElementById('navCari');

  function lakukanCari(q) {
    filterCari = q;
    bangunGrid();
    if(q) document.getElementById('chars-section')?.scrollIntoView({behavior:'smooth'});
  }
  if(gridC) gridC.addEventListener('input', e => lakukanCari(e.target.value));
  if(heroC) heroC.addEventListener('input', e => { if(gridC) gridC.value=e.target.value; lakukanCari(e.target.value); });
  if(navC)  navC.addEventListener('input',  e => { if(gridC) gridC.value=e.target.value; lakukanCari(e.target.value); });
}

/* ══ PIL NAFAS HERO ══ */
function bangunPilNafas() {
  const wrap = document.getElementById('heroNafas');
  if(!wrap) return;
  ['Semua','Star','Plant','Mineral','Beast','Spirit','Intellect'].forEach(n => {
    const p = document.createElement('div');
    p.className = 'pil-nafas' + (n==='Semua'?' aktif':'');
    const col = n==='Semua' ? '#8a7a6a' : WARNA_NAFAS[n];
    const tampil = n==='Semua' ? 'Semua' : (NAMA_NAFAS[n]||n);
    p.innerHTML = `<div class="titik" style="background:${col};"></div>${tampil}`;
    p.addEventListener('click', () => {
      document.querySelectorAll('.pil-nafas').forEach(x => x.classList.remove('aktif'));
      p.classList.add('aktif');
      const v = n==='Semua' ? 'semua' : n;
      document.querySelectorAll('[data-afl]').forEach(b => b.classList.toggle('aktif', b.dataset.afl===v));
      filterAfl = v; bangunGrid();
      document.getElementById('chars-section')?.scrollIntoView({behavior:'smooth'});
    });
    wrap.appendChild(p);
  });
}

/* ══ MODAL ══ */
function bukaModal(nama) {
  const c = karakter.find(x => x.nama === nama);
  if(!c) return;
  const col = WARNA_NAFAS[c.nafas];
  const ini = dapatAwal(c.nama);
  const tier = dapatTier(nama);
  const tc = warnaT(tier);
  const tbg = latarT(tier);

  const seni = document.getElementById('modalSeni');
  if(seni) seni.style.background = `linear-gradient(135deg, var(--bg), ${col}18)`;
  const awal = document.getElementById('modalAwal');
  if(awal) { awal.textContent = ini; awal.style.color = col; }

  const th = document.getElementById('modalTierHuruf');
  if(th) { th.textContent = tier; th.style.color = tc; th.style.background = tbg; th.style.border = `1px solid ${tc}44`; }

  const alis = document.getElementById('modalAlis');
  if(alis) alis.textContent = `${NAMA_NAFAS[c.nafas]||c.nafas} · ${c.kejarangan}★ Arcanist`;
  const nm = document.getElementById('modalNama');
  if(nm) nm.textContent = c.nama;

  const lencana = document.getElementById('modalLencana');
  if(lencana) lencana.innerHTML = `
    <div class="lencana" style="color:${col};border-color:${col}44;background:${col}11;">${NAMA_NAFAS[c.nafas]||c.nafas}</div>
    <div class="lencana" style="color:var(--redup);border-color:var(--batas);">${c.tipeDMG==='Mental'?'Mental':'Realitas'} DMG</div>
    <div class="lencana" style="color:var(--redup);border-color:var(--batas);">${c.peran}</div>
    <div class="lencana" style="color:var(--redup);border-color:var(--batas);">v${c.versi}</div>
  `;
  const desc = document.getElementById('modalDesc');
  if(desc) desc.textContent = `Arcanist ${c.kejarangan}★ nafas ${NAMA_NAFAS[c.nafas]||c.nafas} yang ahli dalam ${c.peran.toLowerCase()}. Pertama kali hadir pada versi ${c.versi}.`;

  // Statistik
  const benih = c.nama.split('').reduce((a,ch)=>a+ch.charCodeAt(0),0);
  const acak  = (s,min,max)=>min+((benih*s*7919)%1000)/1000*(max-min);
  const defStat = [
    {k:'ATK',l:'Serangan',min:1200,max:3600,warna:col},
    {k:'HP',l:'Nyawa',min:8000,max:20000,warna:'#7b9ed0'},
    {k:'DEF',l:'Pertahanan',min:300,max:900,warna:'#9e7b9e'},
    {k:'KECEPATAN',l:'Kecepatan',min:80,max:140,warna:'#5a9e52'},
    {k:'KRITIS',l:'Peluang Kritis',min:0,max:50,warna:'#c8b240',akhiran:'%'},
    {k:'TAHAN',l:'Ketahanan',min:10,max:40,warna:'#b8974a',akhiran:'%'},
  ];
  const sg = document.getElementById('modalStat');
  if(sg) sg.innerHTML = defStat.map((s,i)=>{
    const raw = acak(i+1,s.min,s.max);
    const val = Math.round(raw);
    const pct = Math.round((raw-s.min)/(s.max-s.min)*100);
    return `<div class="stat-item">
      <div class="s-val">${val}${s.akhiran||''}</div>
      <div class="s-lbl">${s.l}</div>
      <div class="s-bar"><div class="s-isi" style="width:${pct}%;background:${s.warna};"></div></div>
    </div>`;
  }).join('');

  // Keahlian
  const keahlian = KEAHLIAN_DB[nama] || KEAHLIAN_DB.default;
  const dkDaftar = document.getElementById('modalKeahlian');
  if(dkDaftar) dkDaftar.innerHTML = keahlian.map(sk=>`
    <div class="item-keahlian">
      <div class="ikon-keahlian">${sk.ikon}</div>
      <div>
        <div class="tipe-keahlian">${sk.tipe}</div>
        <div class="nama-keahlian">${sk.nama}</div>
        <div class="desc-keahlian">${sk.desc}</div>
      </div>
    </div>
  `).join('');

  const overlay = document.getElementById('modalOverlay');
  if(overlay) overlay.classList.add('buka');
  document.body.style.overflow = 'hidden';
}

function tutupModal() {
  const overlay = document.getElementById('modalOverlay');
  if(overlay) overlay.classList.remove('buka');
  document.body.style.overflow = '';
}
function tutupModalLuar(e) {
  if(e.target === document.getElementById('modalOverlay')) tutupModal();
}
document.addEventListener('keydown', e => { if(e.key==='Escape') tutupModal(); });

/* ══ HITUNG MUNDUR ══ */
function mulaiHitungMundur() {
  const target = Date.now() + (30*24*60*60*1000);
  setInterval(() => {
    const d = target - Date.now();
    if(d<=0){ const el=document.getElementById('hitungMundur'); if(el) el.textContent='Selesai'; return; }
    const hari = Math.floor(d/86400000);
    const jam  = Math.floor((d%86400000)/3600000);
    const mnt  = Math.floor((d%3600000)/60000);
    const dtk  = Math.floor((d%60000)/1000);
    const el = document.getElementById('hitungMundur');
    if(el) el.textContent = `${String(hari).padStart(2,'0')}:${String(jam).padStart(2,'0')}:${String(mnt).padStart(2,'0')}:${String(dtk).padStart(2,'0')}`;
  }, 1000);
}

/* ══ STATUS LOGIN ══ */
function periksaLogin() {
  const pengguna = localStorage.getItem('penggunaMasuk');
  const divAuth = document.getElementById('tombolAuth');
  if(!divAuth) return;
  if(pengguna) {
    divAuth.innerHTML = `
      <span class="salam-pengguna">Halo, ${pengguna}</span>
      <button class="tombol-logout" onclick="keluar()">Keluar</button>
    `;
  } else {
    divAuth.innerHTML = `<a href="login/index.html" class="tombol-login">Masuk</a>`;
  }
}
function keluar() {
  localStorage.removeItem('penggunaMasuk');
  periksaLogin();
}

/* ══ INIT ══ */
const elJumlah = document.getElementById('totalJumlah');
if(elJumlah) elJumlah.textContent = karakter.length;

bangunPilNafas();
bangunTierList();
setupTab();
bangunGrid();
setupFilter();
mulaiHitungMundur();
periksaLogin();

// Rotasi karakter unggulan
const daftarUnggulan = ['Regulus','Tooth Fairy','Centurion','Voyager','Windsong','Druvis III'];
let idxUnggulan = 0;
setInterval(() => {
  idxUnggulan = (idxUnggulan+1) % daftarUnggulan.length;
  const c = karakter.find(x => x.nama===daftarUnggulan[idxUnggulan]);
  if(!c) return;
  const el1 = document.getElementById('featuredNama');
  const el2 = document.getElementById('featuredAwal');
  if(el1) el1.textContent = c.nama;
  if(el2) {
    el2.textContent = dapatAwal(c.nama);
    el2.style.color = WARNA_NAFAS[c.nafas]+'44';
  }
}, 4000);
function getInitials(name) {
  return name
    .split(' ')
    .map(part => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function renderCharacters(data) {
  charGrid.innerHTML = data.map(char => `
    <div class="card afflatus-${char.afflatus} rarity-${char.rarity}">
      <div class="card-inner">
        <div class="card-front">
          <div class="char-art">
            <span class="char-initial">${getInitials(char.name)}</span>
          </div>
          <div class="char-afflatus">${char.afflatus}</div>
          <h3>${char.name}</h3>
          <div class="dmg-type">${char.damageType} DMG</div>
          <div class="char-stars">${'♦'.repeat(char.rarity)}</div>
        </div>
        <div class="card-back">
          <h4>${char.name}</h4>
          <p class="role">${char.role}</p>
          <p>${char.damageType} DMG</p>
          <p>${char.afflatus}</p>
          <div class="version">Released: v${char.version}</div>
        </div>
      </div>
    </div>
  `).join('');
}