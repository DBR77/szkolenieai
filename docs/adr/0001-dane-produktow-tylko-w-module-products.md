# 0001: Dane produktów ma tylko moduł products

Status: przyjęta · 2026-03-10

## Kontekst

Zamówienia i faktury potrzebują nazw i cen produktów. Najprościej byłoby trzymać w każdym module własną kopię listy produktów.

## Decyzja

Nazwy i ceny produktów przechowuje wyłącznie moduł `src/products`.
Pozostałe moduły pobierają je przez `pobierzProdukt` z `src/products/service.js`.
Żaden inny moduł nie ma własnej listy ani tabeli produktów.

## Odrzucone

- Kopia listy produktów w module faktur. Odrzucone: po zmianie ceny faktury i zamówienia pokazywały różne kwoty.
- Wspólny plik z danymi, do którego pisze każdy moduł. Odrzucone: nie wiadomo, kto odpowiada za poprawność danych.

## Skutki

Moduł faktur zależy od modułu produktów. Na fakturze zapisujemy cenę z dnia wystawienia, żeby późniejsza zmiana ceny nie zmieniała starych faktur.
