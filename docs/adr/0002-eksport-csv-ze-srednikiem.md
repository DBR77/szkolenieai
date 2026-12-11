# 0002: Eksport CSV ze średnikiem i znacznikiem UTF-8

Status: przyjęta · 2026-04-02

## Kontekst

Księgowość otwiera eksporty w polskiej wersji Excela.

## Decyzja

Każdy eksport CSV używa średnika jako separatora i zaczyna się od znacznika UTF-8 (BOM).
Wzorem jest `src/orders/export.js`.

## Odrzucone

- Przecinek jako separator. Odrzucone: polski Excel wkleja wtedy cały wiersz do jednej komórki.
- Plik XLSX. Odrzucone: wymaga zewnętrznej biblioteki.

## Skutki

Kwoty zapisujemy z przecinkiem dziesiętnym.
