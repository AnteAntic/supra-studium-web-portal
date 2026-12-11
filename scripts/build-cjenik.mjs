// Strojno čitljiv cjenik usluga (Pravilnik o načinu objave cjenika proizvoda, NN 132/2026, čl. 3 i 6).
// Izvor: src/data/cjenik.json. Piše public/cjenici/<naziv po čl. 6 st. 3–4>.csv i stalni public/cjenici/aktualni.csv.
// Pokreće se automatski prije `npm run build` (prebuild). Stare datoteke se NE brišu (arhiva 15 dana, čl. 3 st. 6).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';

const data = JSON.parse(readFileSync(new URL('../src/data/cjenik.json', import.meta.url), 'utf8'));
if (!/^\d{11}$/.test(data.oib)) throw new Error('cjenik: OIB mora imati 11 znamenki');
if (!/^\d{8}_\d{4}$/.test(data.objavljeno)) throw new Error('cjenik: objavljeno mora biti GGGGMMDD_SSMM');
// Datum u Hrvatskoj (Europe/Zagreb), GGGG-MM-DD.
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Zagreb' }).format(new Date());
const eur = (n) => n.toFixed(2).replace('.', ',');
const cell = (s) => (/[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
const rows = [
  'naziv_usluge;maloprodajna_cijena;posebni_oblik_prodaje;bazna_cijena',
  ...data.stavke.map((s) => {
    if (!(s.cijena > 0 && s.bazna > 0)) throw new Error(`cjenik: neispravan iznos za ${s.naziv}`);
    if (s.posebno && /Early Bird/.test(s.naziv) && !s.vrijediDo) throw new Error(`cjenik: Early Bird bez vrijediDo: ${s.naziv}`);
    if (s.vrijediDo && today > s.vrijediDo)
      throw new Error(`cjenik: "${s.naziv}" vrijedio je do ${s.vrijediDo}. Ažuriraj src/data/cjenik.json (makni ili produlji stavku, novi brojPohrane i objavljeno) i cijenu na stranici tečaja.`);
    return [cell(s.naziv), eur(s.cijena), s.posebno ? 'DA' : 'NE', eur(s.bazna)].join(';');
  }),
];
const csv = rows.join('\r\n') + '\r\n';
const name = `${data.oib}_ZA_SVA_PRODAJNA_MJESTA_USLUGE_${data.brojPohrane}_${data.objavljeno}.csv`;
const dir = new URL('../public/cjenici/', import.meta.url);
mkdirSync(dir, { recursive: true });
// Arhivska datoteka se nikad ne prepisuje drugim sadržajem (čl. 3 st. 6): promjena traži novi brojPohrane i objavljeno.
const named = new URL(name, dir);
if (existsSync(named) && readFileSync(named, 'utf8') !== csv)
  throw new Error(`cjenik: ${name} već postoji s drugim sadržajem. Povećaj brojPohrane i postavi novo vrijeme objave.`);
writeFileSync(named, csv, 'utf8');
writeFileSync(new URL('aktualni.csv', dir), csv, 'utf8');
console.log(`cjenik: ${data.stavke.length} usluga → public/cjenici/${name} + aktualni.csv`);
