const { wymagajRoli } = require('../auth/uprawnienia');
const service = require('./service');
const { eksportZamowienCsv } = require('./export');

const trasy = [
  {
    metoda: 'GET',
    sciezka: '/zamowienia',
    obsluz(req) {
      wymagajRoli(req, 'pracownik');
      return service.listaZamowien();
    },
  },
  {
    metoda: 'GET',
    sciezka: '/zamowienia/eksport',
    obsluz(req) {
      wymagajRoli(req, 'pracownik');
      return { csv: eksportZamowienCsv(service.listaZamowien()) };
    },
  },
  {
    metoda: 'POST',
    sciezka: '/zamowienia',
    obsluz(req, { cialo }) {
      wymagajRoli(req, 'klient');
      return service.dodajZamowienie(cialo);
    },
  },
  {
    metoda: 'DELETE',
    sciezka: '/zamowienia/:id',
    obsluz(req, { parametry }) {
      return service.usunZamowienie(parametry.id);
    },
  },
];

module.exports = { trasy };
