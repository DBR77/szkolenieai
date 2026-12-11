// Wzór eksportu CSV dla całego projektu (docs/adr/0002):
// średnik jako separator, znacznik UTF-8 na początku, przecinek dziesiętny w kwotach.
const { wartoscZamowienia } = require('./service');

const BOM = '\uFEFF';

function kwota(liczba) {
  return liczba.toFixed(2).replace('.', ',');
}

function pole(tekst) {
  const wartosc = String(tekst);
  return /[;"\n]/.test(wartosc) ? `"${wartosc.replace(/"/g, '""')}"` : wartosc;
}

function eksportZamowienCsv(zamowienia) {
  const naglowek = ['Numer', 'Klient', 'Data', 'Status', 'Wartość netto'];
  const wiersze = zamowienia.map((z) => [z.id, z.klient, z.data, z.status, kwota(wartoscZamowienia(z))]);
  return BOM + [naglowek, ...wiersze].map((w) => w.map(pole).join(';')).join('\n') + '\n';
}

module.exports = { eksportZamowienCsv, kwota, pole };
