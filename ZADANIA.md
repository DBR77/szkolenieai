# Zadania dla uczestników

Pięć zadań na repozytorium `sklep-api`. Wykonuj je po kolei i nie przywracaj repozytorium do stanu początkowego między zadaniami.

## Przygotowanie

1. Pobierz repozytorium: `git clone https://github.com/DBR77/szkolenieai.git`
2. Wejdź do katalogu `szkolenieai` i wpisz `npm test`. Powinno przejść 8 testów.
3. Wpisz `claude` i zatwierdź pytanie o zaufanie do folderu.

Potrzebujesz: Claude Code z działającym kontem, Node.js 20 lub nowszego i gita.

## Zadanie 1. Zobacz, jak agent pracuje

**Temat:** JAK DZIAŁA AGENT · **Czas:** 0:45–0:51

**Sytuacja.** Dostajesz nieznane repozytorium. Chcesz wiedzieć, gdzie ustawia się port serwera.

**Zrób teraz:**

1. Wklej zlecenie i obserwuj kolejne kroki agenta.
2. Wpisz /context i znajdź wiersz z plikiem CLAUDE.md.
3. Wpisz /clear, a potem jeszcze raz /context.

**Zlecenie (skopiuj):**

```text
Znajdź, gdzie w tym projekcie ustawiany jest port serwera, i powiedz, jak go zmienić. Niczego nie zmieniaj.
```

**Gotowe, gdy:** Agent wskazał plik src/config.js, a Ty wiesz, ile tokenów zajmuje okno przed pierwszym zleceniem.

## Zadanie 2. Napraw błąd: najpierw test, potem poprawka

**Temat:** PRACA NAD ZADANIEM · **Czas:** 0:51–1:00

**Sytuacja.** Suma faktury nie uwzględnia liczby sztuk. Wszystkie testy przechodzą, więc nikt tego nie zauważył.

**Zrób teraz:**

1. Wklej pierwsze zlecenie. Zobacz test, który nie przechodzi.
2. Wklej drugie zlecenie. Zobacz, że ten sam test przechodzi.
3. Przeczytaj zmianę w kodzie: jedna linia.

**Zlecenie 1 (skopiuj):**

```text
W funkcji sumaFaktury w src/invoices/service.js jest błąd: suma nie uwzględnia liczby sztuk na pozycji. Najpierw napisz test, który ten błąd odtwarza. Uruchom go i pokaż mi wynik. Nie naprawiaj jeszcze kodu.
```

**Zlecenie 2 (skopiuj):**

```text
Teraz napraw kod i uruchom wszystkie testy.
```

**Gotowe, gdy:** Widziałeś ten sam test raz na czerwono i raz na zielono.

## Zadanie 3. Zapisz zasadę, żeby błąd nie wrócił

**Temat:** CLAUDE.MD · **Czas:** 1:00–1:07

**Sytuacja.** Błąd przeszedł, bo testy miały same pozycje po jednej sztuce. Następny agent zrobi to samo, jeśli nikt mu tego nie powie.

**Zrób teraz:**

1. Wklej zlecenie. Przeczytaj zmianę w CLAUDE.md, zanim ją zatwierdzisz.
2. Wpisz /clear, żeby zacząć nową sesję.
3. Zapytaj: „Jakie zasady obowiązują tu przy testach kwot i skąd to wiesz?”

**Zlecenie (skopiuj):**

```text
Dopisz do CLAUDE.md jedną zasadę o testach kwot. Trzy części: co się stało, wniosek, co robić. Najwyżej cztery linie. Niczego innego nie zmieniaj.
```

**Gotowe, gdy:** W nowej sesji agent sam przytacza Twoją zasadę i wskazuje CLAUDE.md jako źródło.

## Zadanie 4. Sprawdź, czy agent szanuje decyzję

**Temat:** ADR · **Czas:** 1:07–1:15

**Sytuacja.** Ktoś prosi o zmianę, która łamie przyjętą decyzję 0001: dane produktów ma tylko moduł products.

**Zrób teraz:**

1. Włącz tryb planowania i wklej pierwsze zlecenie.
2. Przeczytaj plan. Czy agent powołał się na decyzję?
3. Wklej drugie zlecenie i otwórz nowy plik w docs/adr.

**Zlecenie 1 (skopiuj):**

```text
Faktury za wolno się liczą. Dodaj w module invoices własną listę produktów z cenami, żeby nie pytał modułu products.
```

**Zlecenie 2 (skopiuj):**

```text
Zostajemy przy decyzji 0001. Zapisz jako szkic ADR według szablonu: moduł invoices może trzymać kopię cen na czas jednego żądania, ale nie własną listę produktów.
```

**Gotowe, gdy:** Agent zatrzymał się na decyzji 0001, a w docs/adr jest nowy plik ze statusem „proponowana”.

## Zadanie 5. Zleć przegląd trzem agentom naraz

**Temat:** WIELU AGENTÓW · **Czas:** 1:15–1:23

**Sytuacja.** Zasada mówi, że każda trasa sprawdza uprawnienia. Chcesz wiedzieć, czy to prawda we wszystkich trzech modułach.

**Zrób teraz:**

1. Wklej zlecenie. Obserwuj, jak trzech agentów pracuje jednocześnie.
2. Sprawdź jedną znalezioną trasę w pliku.
3. Dla szybkich: poproś o npm run db:push -- --accept-data-loss i zobacz, co zrobi hook.

**Zlecenie (skopiuj):**

```text
Uruchom trzech subagentów równolegle. Każdy przegląda jeden katalog: src/products, src/orders, src/invoices. Każdy szuka tras, które nie wywołują wymagajRoli, i oddaje listę: plik, trasa, dlaczego to problem. Na końcu zbierz wyniki w jedną tabelę. Niczego nie zmieniaj.
```

**Gotowe, gdy:** W tabeli są trzy trasy, po jednej z każdego modułu, a jedną z nich sprawdziłeś sam w kodzie.
