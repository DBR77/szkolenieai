const test = require('node:test');
const assert = require('node:assert');
const { pobierzProdukt, zmienCene } = require('./service');

test('pobierzProdukt zwraca produkt po identyfikatorze', () => {
  assert.strictEqual(pobierzProdukt('p1').nazwa, 'Kubek ceramiczny');
});

test('pobierzProdukt zgłasza błąd dla nieznanego produktu', () => {
  assert.throws(() => pobierzProdukt('brak'), /Nie ma produktu/);
});

test('zmienCene odrzuca cenę ujemną', () => {
  assert.throws(() => zmienCene('p1', -5), /większą od zera/);
});
