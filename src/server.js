const http = require('node:http');
const config = require('./config');

const trasy = [
  ...require('./products/routes').trasy,
  ...require('./orders/routes').trasy,
  ...require('./invoices/routes').trasy,
];

function dopasuj(metoda, sciezka) {
  for (const trasa of trasy) {
    if (trasa.metoda !== metoda) continue;
    const wzor = trasa.sciezka.split('/');
    const czesci = sciezka.split('/');
    if (wzor.length !== czesci.length) continue;
    const parametry = {};
    const pasuje = wzor.every((kawalek, i) => {
      if (kawalek.startsWith(':')) {
        parametry[kawalek.slice(1)] = czesci[i];
        return true;
      }
      return kawalek === czesci[i];
    });
    if (pasuje) return { trasa, parametry };
  }
  return null;
}

function czytajCialo(req) {
  return new Promise((resolve) => {
    let dane = '';
    req.on('data', (kawalek) => (dane += kawalek));
    req.on('end', () => resolve(dane ? JSON.parse(dane) : {}));
  });
}

const serwer = http.createServer(async (req, res) => {
  const sciezka = new URL(req.url, 'http://localhost').pathname;
  const wynik = dopasuj(req.method, sciezka);
  if (!wynik) {
    res.writeHead(404, { 'content-type': 'application/json' });
    return res.end(JSON.stringify({ blad: 'Nie ma takiej trasy' }));
  }
  try {
    const cialo = await czytajCialo(req);
    const odpowiedz = await wynik.trasa.obsluz(req, { parametry: wynik.parametry, cialo });
    if (odpowiedz && odpowiedz.csv) {
      res.writeHead(200, { 'content-type': 'text/csv; charset=utf-8' });
      return res.end(odpowiedz.csv);
    }
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify(odpowiedz));
  } catch (blad) {
    res.writeHead(blad.status || 500, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ blad: blad.message }));
  }
});

if (require.main === module) {
  serwer.listen(config.port, () => {
    console.log(`${config.nazwaSklepu} działa na porcie ${config.port}`);
  });
}

module.exports = { serwer, dopasuj };
