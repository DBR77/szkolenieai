const { wymagajRoli } = require('../auth/uprawnienia');
const service = require('./service');

const trasy = [
  {
    metoda: 'GET',
    sciezka: '/faktury',
    obsluz(req) {
      wymagajRoli(req, 'pracownik');
      return service.listaFaktur().map((f) => ({ ...f, sumaNetto: service.sumaFaktury(f.pozycje) }));
    },
  },
  {
    metoda: 'POST',
    sciezka: '/faktury',
    obsluz(req, { cialo }) {
      wymagajRoli(req, 'pracownik');
      return service.wystawFakture(cialo);
    },
  },
  {
    metoda: 'POST',
    sciezka: '/faktury/anuluj',
    obsluz(req, { cialo }) {
      return service.anulujFakture(cialo.numer);
    },
  },
];

module.exports = { trasy };
