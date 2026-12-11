const { pobierzProdukt } = require('../products/service');

const zamowienia = [
  { id: 'z1', klient: 'Anna Nowak', data: '2026-11-03', pozycje: [{ produktId: 'p1', ilosc: 2 }], status: 'wysłane' },
  { id: 'z2', klient: 'Firma Żuraw', data: '2026-11-12', pozycje: [{ produktId: 'p4', ilosc: 1 }, { produktId: 'p3', ilosc: 10 }], status: 'nowe' },
  { id: 'z3', klient: 'Łukasz Zięba', data: '2026-11-20', pozycje: [{ produktId: 'p2', ilosc: 5 }], status: 'nowe' },
];

function listaZamowien() {
  return zamowienia;
}

function pobierzZamowienie(id) {
  const zamowienie = zamowienia.find((z) => z.id === id);
  if (!zamowienie) {
    const blad = new Error(`Nie ma zamówienia ${id}`);
    blad.status = 404;
    throw blad;
  }
  return zamowienie;
}

function wartoscZamowienia(zamowienie) {
  return zamowienie.pozycje.reduce(
    (suma, pozycja) => suma + pobierzProdukt(pozycja.produktId).cenaNetto * pozycja.ilosc,
    0,
  );
}

function dodajZamowienie(dane) {
  const zamowienie = { id: `z${zamowienia.length + 1}`, status: 'nowe', ...dane };
  zamowienia.push(zamowienie);
  return zamowienie;
}

function usunZamowienie(id) {
  const indeks = zamowienia.indexOf(pobierzZamowienie(id));
  zamowienia.splice(indeks, 1);
  return { usuniete: id };
}

module.exports = { listaZamowien, pobierzZamowienie, wartoscZamowienia, dodajZamowienie, usunZamowienie };
