export const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

export const siteUrl = "https://eatally.pl";
export const pricingPath = "/cennik/";

export function pageMetadata({ path, title, description, type = "website" }) {
  const url = siteUrl + path;
  return `<title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}">
    <link rel="canonical" href="${escapeHtml(url)}">
    <meta property="og:type" content="${type}">
    <meta property="og:locale" content="pl_PL">
    <meta property="og:site_name" content="Eatally">
    <meta property="og:title" content="${escapeHtml(title)}">
    <meta property="og:description" content="${escapeHtml(description)}">
    <meta property="og:url" content="${escapeHtml(url)}">
    <meta property="og:image" content="${siteUrl}/images/eatally-social-card.png">
    <meta property="og:image:alt" content="Eatally. Od menu do kuchni.">
    <meta name="twitter:card" content="summary_large_image">`;
}

function blogLink(path) {
  return `<a href="/blog/"${path === "/blog/" ? ' aria-current="page"' : ""}>Blog</a>`;
}

function pricingLink(path) {
  return `<a href="${pricingPath}"${path === pricingPath ? ' aria-current="page"' : ""}>Cennik</a>`;
}

export function header(path) {
  return `<a class="skip" href="#main">Przejdź do treści</a>
    <header class="header"><div class="wrap nav">
      <a class="logo" href="/" aria-label="Eatally — strona główna"${path === "/" ? " data-scroll-top" : ""}>eatally</a>
      <nav class="site-nav" aria-label="Główna nawigacja">
        ${pricingLink(path)}
        ${blogLink(path)}
      </nav>
      <div class="nav-actions">
        <a class="login" href="https://panel.eatally.pl/" target="_blank" rel="noopener">
          Zaloguj się
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M15 3h6v6" />
            <path d="m10 14 11-11" />
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          </svg>
        </a>
        <a class="button secondary small" href="#kontakt" data-contact-modal>Umów demo</a>
      </div>
    </div></header>`;
}

export function footer(path) {
  const home = path === "/";
  return `<footer class="site-footer">
    <div class="wrap">
      <div class="site-footer-main">
        <nav class="site-footer-nav" aria-label="Nawigacja w stopce">
          <a href="${home ? "" : "/"}#rozwiazania">Rozwiązania</a>
          <a href="${home ? "" : "/"}#funkcjonalnosci">Funkcjonalności</a>
          ${blogLink(path)}
          ${pricingLink(path)}
        </nav>
        <div class="site-footer-brand">
          <a class="logo" href="/" aria-label="Eatally — strona główna"${home ? " data-scroll-top" : ""}>eatally</a>
          <p>System zamówień online dla cateringów i restauracji.</p>
          <a class="site-footer-contact" href="mailto:eatally@ambrozkiewicz.com">
            eatally@ambrozkiewicz.com
          </a>
        </div>
      </div>
    </div>
  </footer>`;
}
