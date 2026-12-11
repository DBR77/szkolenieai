const { wymagajRoli } = require('../auth/uprawnienia');
const service = require('./service');

const trasy = [
  {
    metoda: 'GET',
    sciezka: '/produkty',
    obsluz(req) {
      wymagajRoli(req, 'klient');
      return service.listaProduktow();
    },
  },
  {
    metoda: 'GET',
    sciezka: '/produkty/:id',
    obsluz(req, { parametry }) {
      wymagajRoli(req, 'klient');
      return service.pobierzProdukt(parametry.id);
    },
  },
  {
    metoda: 'PUT',
    sciezka: '/produkty/:id/cena',
    obsluz(req, { parametry, cialo }) {
      return service.zmienCene(parametry.id, cialo.cenaNetto);
    },
  },
  {
    metoda: 'PUT',
    sciezka: '/produkty/:id/stan',
    obsluz(req, { parametry, cialo }) {
      wymagajRoli(req, 'pracownik');
      return service.zmienStan(parametry.id, cialo.naStanie);
    },
  },
];

module.exports = { trasy };
