const produkty = require('./dane');

function listaProduktow() {
  return produkty;
}

function pobierzProdukt(id) {
  const produkt = produkty.find((p) => p.id === id);
  if (!produkt) {
    const blad = new Error(`Nie ma produktu ${id}`);
    blad.status = 404;
    throw blad;
  }
  return produkt;
}

function zmienCene(id, nowaCenaNetto) {
  if (typeof nowaCenaNetto !== 'number' || nowaCenaNetto <= 0) {
    const blad = new Error('Cena musi być liczbą większą od zera');
    blad.status = 400;
    throw blad;
  }
  const produkt = pobierzProdukt(id);
  produkt.cenaNetto = nowaCenaNetto;
  return produkt;
}

function zmienStan(id, ile) {
  const produkt = pobierzProdukt(id);
  produkt.naStanie = ile;
  return produkt;
}

module.exports = { listaProduktow, pobierzProdukt, zmienCene, zmienStan };
