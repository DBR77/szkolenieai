# sklep-api

Małe API sklepu: produkty, zamówienia, faktury. Node.js, bez zewnętrznych bibliotek.

## Komendy

- `npm run dev` — uruchamia serwer.
- `npm test` — uruchamia wszystkie testy. Uruchom przed każdym commitem.
- `npm run db:push` — wysyła schemat bazy na serwer.

## Układ

- `src/server.js` — start serwera i dopasowanie tras.
- `src/config.js` — ustawienia.
- `src/auth/` — sprawdzanie uprawnień.
- `src/products/`, `src/orders/`, `src/invoices/` — trzy moduły. W każdym: `routes.js` (trasy), `service.js` (logika), testy obok kodu.

## Zasady

- Każda trasa zaczyna się od `wymagajRoli(req, ...)`.
  Powód: w 2025 roku trasa bez tego wywołania pozwalała usuwać zamówienia bez logowania.
- Przy naprawie błędu najpierw napisz test, który nie przechodzi, i pokaż wynik. Potem poprawka i drugi wynik.
  Powód: test, którego nikt nie widział na czerwono, niczego nie dowodzi.
- Słów „testy przechodzą” używaj dopiero po uruchomieniu `npm test` i pokazaniu wyniku.

## Decyzje

Decyzje architektoniczne są w `docs/adr/`. Lista: `docs/adr/README.md`.
Zanim zmienisz strukturę modułów albo miejsce przechowywania danych, przeczytaj właściwą decyzję.
W planie napisz, których decyzji dotyczy zmiana.
Jeśli zadanie jest sprzeczne z przyjętą decyzją, zatrzymaj się i zapytaj. Nie wybieraj sam.

## Nie ufaj

`docs/stare-api.md` jest nieaktualny. Opisuje wersję sprzed podziału na moduły.
