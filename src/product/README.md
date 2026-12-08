# Strony produktowe Eatally

Vite buduje strony produktowe jako osobne pliki HTML. Treść, linki, FAQ i metadane są dostępne bez JavaScript. Skrypt kontaktowy obsługuje wspólny formularz.

1. Dodaj wpis w `pages.js`. Użyj ścieżki z końcowym ukośnikiem i przypisz stronę do sekcji `rozwiazania` lub `funkcjonalnosci`. Strona główna automatycznie pokaże nowy wpis w odpowiedniej sekcji.
2. Skopiuj szablon z `funkcje/menu-online/index.html` do katalogu odpowiadającego nowej ścieżce. Vite odczyta ścieżkę pliku z rejestru stron.
3. Wskaż strony lub artykuły w `related` i dodaj linki zwrotne z pasujących treści. Nowy artykuł dodasz zgodnie z [instrukcją bloga](../blog/README.md).
4. Dodaj adres kanoniczny do `public/sitemap.xml`, uruchom `npm run build` i sprawdź wygenerowany HTML.

Hosting statyczny powinien serwować pliki `index.html` pod adresami katalogów i przekierowywać warianty bez końcowego ukośnika na adres kanoniczny. Serwery deweloperski i podglądu Vite wykonują to przekierowanie dla tras z rejestru.
