// Proste sprawdzanie uprawnień na potrzeby pokazu.
// Rola przychodzi w nagłówku x-rola. W prawdziwym projekcie byłby tu token.

const POZIOMY = { klient: 1, pracownik: 2, admin: 3 };

class BrakUprawnien extends Error {
  constructor(wymagana) {
    super(`Wymagana rola: ${wymagana}`);
    this.status = 403;
  }
}

function wymagajRoli(req, wymagana) {
  const rola = req.headers['x-rola'];
  if (!rola || (POZIOMY[rola] || 0) < POZIOMY[wymagana]) {
    throw new BrakUprawnien(wymagana);
  }
  return rola;
}

module.exports = { wymagajRoli, BrakUprawnien };
