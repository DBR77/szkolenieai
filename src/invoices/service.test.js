const test = require('node:test');
const assert = require('node:assert');
const { sumaFaktury, sumaBrutto, wystawFakture } = require('./service');

test('sumaFaktury dodaje ceny pozycji', () => {
  const pozycje = [
    { produktId: 'p1', ilosc: 1, cenaNetto: 24.0 },
    { produktId: 'p2', ilosc: 1, cenaNetto: 12.5 },
  ];
  assert.strictEqual(sumaFaktury(pozycje), 36.5);
});

test('sumaBrutto dolicza VAT', () => {
  assert.strictEqual(sumaBrutto([{ produktId: 'p1', ilosc: 1, cenaNetto: 100 }]), 123);
});

test('wystawFakture zapisuje cenę z dnia wystawienia', () => {
  const faktura = wystawFakture({ klient: 'Test', data: '2026-12-01', pozycje: [{ produktId: 'p2', ilosc: 1 }] });
  assert.strictEqual(faktura.pozycje[0].cenaNetto, 12.5);
});
