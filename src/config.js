// Ustawienia serwera. Wartości można nadpisać zmiennymi środowiskowymi.
module.exports = {
  port: Number(process.env.PORT) || 3000,
  nazwaSklepu: process.env.NAZWA_SKLEPU || 'Sklep pokazowy',
  stawkaVat: 0.23,
};
