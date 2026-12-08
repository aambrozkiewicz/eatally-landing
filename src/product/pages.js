const orders = "/rozwiazania/zamowienia-dla-firm/";
const billing = "/funkcje/rozliczenia-firmowe/";
const menu = "/funkcje/menu-online/";
export const articlePath =
  "/blog/efektywne-zbieranie-zamowien-dla-restauracji/";

export const productPages = [
  {
    path: orders,
    section: "rozwiazania",
    label: "Zamówienia dla firm",
    directoryCopy:
      "Daj każdej firmie własny link lub kod QR. Pracownicy wybiorą lunch, a kuchnia dostanie gotową listę porcji.",
    directoryPreview: true,
    title: "Zamówienia lunchu dla firm i zakładów pracy | Eatally",
    description:
      "Zbieraj zamówienia na lunch przez link lub kod QR dla każdej firmy. Eatally udostępnia menu pracownikom i przygotowuje zestawienie dla kuchni.",
    heading: "Zamówienia dla firm w jednym miejscu",
    showGroupOrdersPreview: true,
    intro:
      "Obsługujesz lunche dla biur lub zakładów pracy? Udostępnij każdej firmie jej link do zamawiania. Pracownicy wybiorą dania z Twojego menu, a kuchnia dostanie zestawienie porcji.",
    problem: [
      "Gdy zamówienia spływają z kilku miejsc",
      "Na chwilę przed zamknięciem listy ktoś dopisuje obiad na komunikatorze, a ktoś inny zmienia wybór przez telefon. Obsługa musi jeszcze przypisać zamówienia do odpowiedniej firmy i policzyć porcje. W Eatally pracownicy składają zamówienia bezpośrednio na stronie cateringu, z linku przypisanego do swojej grupy.",
    ],
    featureHeading: "Od linku dla firmy do listy dla kuchni",
    features: [
      [
        "Link i kod QR dla każdej grupy",
        "Utwórz grupę w panelu. Wyślij jej link osobie koordynującej lunche albo udostępnij kod QR w miejscu, w którym pracownicy zwykle sprawdzają ofertę.",
      ],
      [
        "Godziny przyjmowania zamówień",
        "Ustaw godziny zamawiania zgodnie z rytmem pracy kuchni. Możesz określić, kiedy klienci mogą składać zamówienia w poszczególne dni tygodnia.",
      ],
      [
        "Zestawienie dań i porcji",
        "Sprawdź zestawienie dla kuchni przed przygotowaniem posiłków. Zamówienia zebrane w systemie stanowią podstawę do policzenia porcji.",
      ],
    ],
    demo: [
      "Sprawdź, jak zamawia pracownik",
      "Otwórz stronę demonstracyjnego cateringu, wybierz dzień i dodaj danie do koszyka. Tak wygląda ścieżka zamawiania w Eatally.",
      "Otwórz catering demo",
      "https://demo.eatally.pl/",
    ],
    faq: [
      [
        "Czy każda firma może dostać osobny link?",
        "Tak. Możesz utworzyć osobne grupy dostawy, a następnie udostępnić każdej jej link lub kod QR.",
      ],
      [
        "Czy pracownicy grupy muszą składać jedno wspólne zamówienie?",
        "Każdy pracownik może złożyć własne zamówienie z linku grupy. Zamówienia zostaną przypisane do tej samej grupy dostawy.",
      ],
      [
        "Jak sprawdzić zamówienia jednej firmy po dostawie?",
        "W historii zamówień w panelu wybierz grupę dostawy i zakres dat. Na tej podstawie możesz sprawdzić zamówienia i przygotować zestawienie.",
      ],
    ],
    related: [menu, billing, articlePath],
    cta: [
      "Pokaż nam, jak dziś zbierasz zamówienia",
      "Na demo przejdziemy przez konfigurację grupy firmowej, publikację menu i zestawienie dla kuchni.",
    ],
  },
  {
    path: billing,
    section: "funkcjonalnosci",
    label: "Rozliczenia firmowe",
    directoryCopy:
      "Uproszczenie rozliczeń dla firm, które zamawiają lunche w Twoim cateringu. Włącz płatność odroczoną i przygotuj zestawienie dla wybranej grupy.",
    directoryIcon: "payment",
    title: "Rozliczenia firmowe w cateringu i płatność odroczona | Eatally",
    description:
      "Włącz płatność odroczoną i sprawdzaj historię zamówień cateringu według grupy, daty i metody płatności. Wydrukuj zestawienie z panelu Eatally.",
    heading: "Rozliczenia firmowe w cateringu",
    intro:
      "Gdy firma rozlicza dostawy po ustalonym okresie, potrzebujesz listy zamówień i sumy ich wartości. W Eatally możesz przyjmować zamówienia z płatnością odroczoną i przygotować zestawienie dla wybranej grupy.",
    problem: [
      "Co uwzględnić w zestawieniu dla firmy?",
      "Pod koniec okresu rozliczeniowego trzeba odszukać zamówienia danego klienta, sprawdzić metodę płatności i pominąć anulowane pozycje. Historia w Eatally pozwala zawęzić wyniki do zamówień, które chcesz uwzględnić.",
    ],
    featureHeading: "Od wyboru płatności do podsumowania zamówień",
    features: [
      [
        "Płatność odroczona",
        "Włącz tę metodę w ustawieniach cateringu, aby klient mógł wybrać ją podczas składania zamówienia. Termin i sposób rozliczenia ustalasz z firmą.",
      ],
      [
        "Filtry historii zamówień",
        "Wybierz zakres dat, grupę dostawy i sposób płatności. Opcja „Bez anulowanych” pozwala wykluczyć anulowane zamówienia.",
      ],
      [
        "Zestawienie do wydruku",
        "Sprawdź kwoty poszczególnych zamówień i ich sumę. Z poziomu wyników otworzysz widok wydruku zestawienia.",
      ],
    ],
    demo: [
      "Zobacz, jak przygotować zestawienie",
      "W panelu wybierz konto demonstracyjne i otwórz historię zamówień. Sprawdź dostępne filtry i sposób prezentowania wyników.",
      "Otwórz panel demo",
      "https://panel.eatally.pl/login",
    ],
    faq: [
      [
        "Czy mogę zestawić zamówienia z konkretnego miesiąca?",
        "Tak. Ustaw datę początkową i końcową, a następnie wybierz grupę dostawy odpowiadającą firmie.",
      ],
      [
        "Czy mogę sprawdzić tylko zamówienia z płatnością odroczoną?",
        "Tak. W historii ustaw „Płatność odroczona” w filtrze sposobu płatności. Możesz łączyć go z filtrem grupy i dat.",
      ],
      [
        "Jaki dokument przygotuję w historii zamówień?",
        "Możesz wydrukować zestawienie z listą zamówień i ich wartością. Dane możesz wykorzystać przy wystawianiu dokumentów w swoim systemie księgowym.",
      ],
    ],
    related: [orders, menu],
    cta: [
      "Omów z nami rozliczenia Twojego cateringu",
      "Pokażemy, jak włączyć płatność odroczoną i przygotować zestawienie dla grupy firmowej.",
    ],
  },
  {
    path: menu,
    section: "funkcjonalnosci",
    label: "Interaktywne menu online",
    directoryCopy:
      "Serwujesz dania dnia? Możesz je publikować na konkretne dni obok tych, które są dostępne codziennie. Klienci sprawdzą ofertę i złożą zamówienie w tym samym miejscu.",
    directoryIcon: "menu",
    title: "Menu online dla cateringu i restauracji | Eatally",
    description:
      "Publikuj menu cateringu na konkretne dni. Klienci sprawdzą dania i ceny oraz złożą zamówienie na stronie Twojego lokalu.",
    heading: "Menu online dla cateringu i restauracji",
    intro:
      "Opublikuj ofertę lunchową na stronie swojego lokalu. Klient wybiera dzień, widzi dostępne dania i ceny, a następnie składa zamówienie z tego samego miejsca.",
    problem: [
      "Stały adres dla menu, które zmienia się codziennie",
      "Przy rotującej ofercie łatwo udostępnić nieaktualny jadłospis. Z menu Eatally możesz kierować klientów pod ten sam adres i przypisywać dania do poszczególnych dni w panelu.",
    ],
    featureHeading: "Co możesz ustawić w menu Eatally?",
    features: [
      [
        "Oferta na konkretne dni",
        "Zaplanuj, które dania będzie można zamówić w danym dniu. Klient przełącza datę w menu, aby sprawdzić ofertę.",
      ],
      [
        "Opisy i ceny dań",
        "Dodaj nazwę, opis i cenę pozycji w panelu. Klient może zapoznać się z ofertą przed dodaniem dania do koszyka.",
      ],
      [
        "Zamówienia pod marką lokalu",
        "Udostępnij adres swojej strony w materiałach cateringu. Ten sam link może prowadzić klientów do menu i składania zamówień.",
      ],
    ],
    demo: [
      "Przejrzyj przykładowe menu",
      "Otwórz catering demo i przełącz dzień, aby zobaczyć, jak klient przegląda ofertę i przechodzi od menu do koszyka.",
      "Zobacz menu demo",
      "https://demo.eatally.pl/",
    ],
    faq: [
      [
        "Czy mogę zaplanować inne menu na każdy dzień?",
        "Tak. W panelu możesz przypisać dania do konkretnych dat, a klient może wybrać datę w menu.",
      ],
      [
        "Czy klient może zamówić bezpośrednio z menu?",
        "Tak. Klient dodaje dostępne dania do koszyka i przechodzi do formularza zamówienia na stronie cateringu.",
      ],
      [
        "Czy mogę udostępnić menu pracownikom firmy, z którymi współpracujemy?",
        "Tak. Udostępnij im link lub kod QR grupy dostawy, aby ich zamówienia trafiały do odpowiedniej grupy. Linki są prywatne, dostępne tylko dla osób, które je otrzymają.",
      ],
    ],
    related: [orders, billing, articlePath],
    cta: [
      "Pokaż nam swój tygodniowy jadłospis",
      "Na demo pokażemy, jak dodać dania, przypisać je do dat i opublikować menu z możliwością zamawiania.",
    ],
  },
].map((page) => ({ ...page, file: `${page.path.slice(1)}index.html` }));

export const productSections = {
  rozwiazania: "Rozwiązania",
  funkcjonalnosci: "Funkcjonalności",
};
