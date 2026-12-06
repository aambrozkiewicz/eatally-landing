export const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

export function header() {
  return `<a class="skip" href="#main">Przejdź do treści</a>
    <header class="header"><div class="wrap nav">
      <a class="logo" href="/" aria-label="Eatally — strona główna">eatally</a>
      <nav aria-label="Główna nawigacja"><a href="/#jak-dziala">Jak to działa</a><a href="/#cennik">Cennik</a><a href="/blog/" aria-current="true">Blog</a></nav>
      <div class="nav-actions"><a class="button secondary small" href="/#start">Poznaj Eatally</a></div>
    </div></header>`;
}

export function footer() {
  return `<footer class="blog-footer"><div class="wrap"><a class="logo" href="/">eatally</a><span>Więcej czasu na dobrą kuchnię.</span><a href="/blog/">Blog</a><a href="mailto:eatally@ambrozkiewicz.com">eatally@ambrozkiewicz.com</a><span>© 2026</span></div></footer>`;
}

export function cta() {
  return `<aside class="blog-cta" aria-labelledby="blog-cta-title"><p class="blog-kicker">Twoja kuchnia. Twoja marka.</p><h2 id="blog-cta-title">Daj klientom prosty sposób<br>na kolejne zamówienie.</h2><p>Zobacz, jak wygląda menu, zamówienie i płatność w Eatally. Potem sprawdź, jak ten proces może działać w Twoim lokalu.</p><div class="blog-actions"><a class="button primary" href="https://demo.eatally.pl/" target="_blank" rel="noopener">Sprawdź demo</a><a class="button secondary" href="#kontakt" data-contact-modal>Porozmawiajmy o Twoim lokalu</a></div></aside>`;
}

export function salesCalculator() {
  return `<section class="sales-calculator" data-sales-calculator aria-labelledby="calculator-title">
    <p class="blog-kicker">Policz własny scenariusz</p><h3 id="calculator-title">Co zmienia kilka zamówień dziennie?</h3>
    <p>Ustaw suwakami założenia dla swojego lokalu. Liczymy wyłącznie wartość dodatkowej sprzedaży.</p>
    <div class="calculator-fields">
      <div class="calculator-field"><label for="sales-orders">Dodatkowe zamówienia dziennie</label><span class="calculator-value" data-value-for="orders" aria-hidden="true">5</span><input id="sales-orders" name="orders" type="range" min="0" max="50" step="1" value="5"><div class="calculator-range" aria-hidden="true"><span>0</span><span>50</span></div></div>
      <div class="calculator-field"><label for="sales-basket">Średnia wartość zamówienia</label><span class="calculator-value" data-value-for="basket" aria-hidden="true">35 zł</span><input id="sales-basket" name="basket" type="range" min="10" max="150" step="1" value="35"><div class="calculator-range" aria-hidden="true"><span>10 zł</span><span>150 zł</span></div></div>
      <div class="calculator-field"><label for="sales-days">Dni sprzedaży w miesiącu</label><span class="calculator-value" data-value-for="days" aria-hidden="true">22 dni</span><input id="sales-days" name="days" type="range" min="1" max="31" step="1" value="22"><div class="calculator-range" aria-hidden="true"><span>1 dzień</span><span>31 dni</span></div></div>
    </div>
    <div class="calculator-result" role="status" aria-live="polite" aria-atomic="true"><span>Dodatkowa sprzedaż w miesiącu</span><strong data-sales-total>3 850 zł</strong><span data-sales-formula>5 zamówień × 35 zł × 22 dni</span></div>
    <p class="calculator-note">To przykład matematyczny, a nie prognoza wyników Eatally. Wynik nie jest zyskiem: nie odejmuje kosztów składników, pracy, dostaw, systemu ani płatności. Nie uwzględnia też zamówień przeniesionych z innych kanałów — te nie zwiększają łącznej sprzedaży.</p>
    <noscript><p>Przykład: 5 dodatkowych zamówień × 35 zł × 22 dni = 3 850 zł sprzedaży miesięcznie. Zmiana założeń wymaga włączonego JavaScript.</p></noscript>
  </section>`;
}

export function dishSalesExample() {
  const dishes = [
    { name: "Kurczak teriyaki", quantity: 86, price: 32 },
    { name: "Schabowy z ziemniakami", quantity: 64, price: 29 },
    { name: "Makaron z pesto", quantity: 48, price: 27 },
    { name: "Curry z ciecierzycą", quantity: 32, price: 30 },
  ];
  const money = value => `${new Intl.NumberFormat("pl-PL").format(value)} zł`;
  const totalQuantity = dishes.reduce((sum, dish) => sum + dish.quantity, 0);
  const totalSales = dishes.reduce((sum, dish) => sum + dish.quantity * dish.price, 0);
  const maxSales = Math.max(...dishes.map(dish => dish.quantity * dish.price));

  return `<figure class="dish-sales" aria-labelledby="dish-sales-title" aria-describedby="dish-sales-caption">
    <div class="dish-sales-heading"><div><p class="blog-kicker">Przykładowe dane · 5 dni sprzedaży</p><h3 id="dish-sales-title">Co klienci wybierają z menu?</h3></div><span class="dish-sales-badge">Dane fikcyjne</span></div>
    <dl class="dish-sales-summary"><div><dt>Sprzedane porcje</dt><dd>${totalQuantity}</dd></div><div><dt>Wartość sprzedaży</dt><dd>${money(totalSales)}</dd></div></dl>
    <p class="dish-sales-legend">Długość paska pokazuje wartość sprzedaży dania.</p>
    <ul class="dish-sales-list">${dishes.map(dish => {
      const sales = dish.quantity * dish.price;
      return `<li><div class="dish-sales-row"><div><strong>${escapeHtml(dish.name)}</strong><span>${dish.quantity} porcji × ${money(dish.price)}</span></div><b>${money(sales)}</b></div><div class="dish-sales-track" aria-hidden="true"><span style="width: ${(sales / maxSales * 100).toFixed(2)}%"></span></div></li>`;
    }).join("")}</ul>
    <figcaption id="dish-sales-caption">Ilustracyjny przykład dla wymyślonej restauracji, a nie wyniki klientów Eatally. Wartości pokazują sprzedaż, bez odliczania kosztów.</figcaption>
  </figure>`;
}

export function groupOrderCard() {
  return `<aside class="group-order-card" aria-labelledby="techpol-group-title">
    <div class="group-order-qr"><img src="/images/blog/techpol-demo-qr.svg" width="164" height="164" alt="Kod QR prowadzący do demo zamawiania w Eatally" loading="lazy"></div>
    <div class="group-order-copy"><p class="blog-kicker">Zamówienia dla Twojej grupy</p><h3 id="techpol-group-title">Głodni z firmy Techpol</h3><p>Jeden link do zamawiania dla całej grupy. Zeskanuj kod QR, wybierz coś dobrego z menu i zamów swój lunch.</p><a class="button secondary" href="https://demo.eatally.pl/" target="_blank" rel="noopener">Otwórz menu demo</a><small>Przykładowa karta grupy. Kod QR i przycisk otwierają demo Eatally.</small></div>
  </aside>`;
}
