# Blog Eatally

Wpisy są komponentami JavaScript, bez CMS-a i Markdown. Vite generuje pełny HTML podczas budowania, a moduł `interactions.js` dodaje zachowanie interaktywnych elementów w przeglądarce.

## Dodawanie wpisu

1. Utwórz plik w `posts/`, wzorując się na `efektywne-zbieranie-zamowien.js`. Eksport zawiera metadane, spis sekcji oraz funkcję `render()` zwracającą treść HTML. Możesz używać wspólnych komponentów z `components.js`.
2. Zaimportuj wpis w `render.js` i dodaj go do tablicy `posts`. Indeks pokazuje wszystkie wpisy, od najnowszego.
3. Skopiuj `blog/index.html` do `blog/<slug>/index.html`. Pozostaw znaczniki `blog:head` i `blog:page`: wypełnia je wspólny renderer. Konfiguracja Vite automatycznie dodaje trasę wpisu do builda.
4. Dodaj publiczny adres wpisu do `public/sitemap.xml`.
5. Jeśli wpis ma własny interaktywny element, dodaj jego inicjalizację w `interactions.js`. Treść powinna pozostać czytelna również bez JavaScript.
6. Uruchom `npm run build` i sprawdź `/blog/` oraz stronę wpisu przez `npm run dev`.

Metadane i teksty renderowane przez szablon są escapowane. HTML z `render()` jest zaufanym kodem autora wpisu — nie należy wstawiać do niego niesprawdzonych danych z zewnętrznych źródeł.
