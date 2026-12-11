const config = require('../config');
const { pobierzProdukt } = require('../products/service');

const faktury = [
  { numer: 'FV/2026/11/001', klient: 'Anna Nowak', data: '2026-11-04', status: 'opłacona', pozycje: [{ produktId: 'p1', ilosc: 2, cenaNetto: 24.0 }] },
  { numer: 'FV/2026/11/002', klient: 'Firma Żuraw', data: '2026-11-13', status: 'wystawiona', pozycje: [{ produktId: 'p4', ilosc: 1, cenaNetto: 149.0 }, { produktId: 'p3', ilosc: 10, cenaNetto: 4.2 }] },
];

function listaFaktur() {
  return faktury;
}

function pobierzFakture(numer) {
  const faktura = faktury.find((f) => f.numer === numer);
  if (!faktura) {
    const blad = new Error(`Nie ma faktury ${numer}`);
    blad.status = 404;
    throw blad;
  }
  return faktura;
}

// Suma netto faktury. Cena na pozycji to cena z dnia wystawienia (docs/adr/0001).
function sumaFaktury(pozycje) {
  return pozycje.reduce((suma, pozycja) => suma + pozycja.cenaNetto, 0);
}

function sumaBrutto(pozycje) {
  return Math.round(sumaFaktury(pozycje) * (1 + config.stawkaVat) * 100) / 100;
}

function wystawFakture({ klient, data, pozycje }) {
  const numer = `FV/${data.slice(0, 4)}/${data.slice(5, 7)}/${String(faktury.length + 1).padStart(3, '0')}`;
  const faktura = {
    numer,
    klient,
    data,
    status: 'wystawiona',
    pozycje: pozycje.map((p) => ({ ...p, cenaNetto: pobierzProdukt(p.produktId).cenaNetto })),
  };
  faktury.push(faktura);
  return faktura;
}

function anulujFakture(numer) {
  const faktura = pobierzFakture(numer);
  faktura.status = 'anulowana';
  return faktura;
}

module.exports = { listaFaktur, pobierzFakture, sumaFaktury, sumaBrutto, wystawFakture, anulujFakture };
