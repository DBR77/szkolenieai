const test = require('node:test');
const assert = require('node:assert');
const { eksportZamowienCsv } = require('./export');

const zamowienie = { id: 'z9', klient: 'Jan; Kowalski', data: '2026-12-01', status: 'nowe', pozycje: [{ produktId: 'p3', ilosc: 10 }] };

test('eksport zaczyna się od znacznika UTF-8 i nagłówka', () => {
  const csv = eksportZamowienCsv([zamowienie]);
  assert.ok(csv.startsWith('\uFEFFNumer;Klient;Data;Status;Wartość netto'));
});

test('eksport bierze w cudzysłów pole ze średnikiem i liczy wartość', () => {
  const wiersz = eksportZamowienCsv([zamowienie]).split('\n')[1];
  assert.strictEqual(wiersz, 'z9;"Jan; Kowalski";2026-12-01;nowe;42,00');
});
