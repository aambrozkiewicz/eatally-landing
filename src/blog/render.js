import post from "./posts/efektywne-zbieranie-zamowien.js";
import { escapeHtml as e, header, footer, cta } from "./components.js";
import { contactDialog } from "../contact-dialog.js";

export const posts = [post].sort((a, b) => b.date.localeCompare(a.date));
export const blogPages = [
  { file: "blog/index.html", path: "/blog/" },
  ...posts.map(post => ({ file: `blog/${post.slug}/index.html`, path: `/blog/${post.slug}/`, post })),
];

const dateLabel = date => new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));

export function renderBlog(page) {
  const article = page.post;
  const title = article ? `${article.title} | Eatally` : "Blog Eatally — zamówienia i sprzedaż w gastronomii";
  const description = article?.description ?? "Praktyczne artykuły o zamówieniach online, sprzedaży i budowaniu własnej marki dla restauracji oraz cateringów.";
  const url = `https://eatally.pl${page.path}`;
  const schema = article ? {
    "@context": "https://schema.org", "@type": "BlogPosting", headline: article.title,
    description, datePublished: article.date, dateModified: article.date, inLanguage: "pl-PL",
    mainEntityOfPage: url, author: { "@type": "Organization", name: "Zespół Eatally", url: "https://eatally.pl/" },
    publisher: { "@type": "Organization", name: "Eatally", url: "https://eatally.pl/" },
  } : {
    "@context": "https://schema.org", "@type": "Blog", name: "Blog Eatally", description, url, inLanguage: "pl-PL",
  };
  const head = `<title>${e(title)}</title><meta name="description" content="${e(description)}"><link rel="canonical" href="${url}">
    <meta property="og:type" content="${article ? "article" : "website"}"><meta property="og:locale" content="pl_PL"><meta property="og:site_name" content="Eatally"><meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(description)}"><meta property="og:url" content="${url}">
    ${article ? `<meta property="article:published_time" content="${article.date}">` : ""}
    <script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`;
  const body = article ? renderArticle(article) : renderIndex();
  return { head, body: `${header()}<main id="main">${body}</main>${footer()}${contactDialog()}` };
}

function renderIndex() {
  return `<div class="wrap blog-index"><header class="blog-index-heading"><p class="blog-kicker">Blog Eatally</p><h1>Dobra kuchnia.<br><em>Sprawna sprzedaż.</em></h1><p>O zamówieniach, codziennej pracy i budowaniu marki w gastronomii. Praktycznie, z perspektywy Twojego lokalu.</p></header>
    <section aria-labelledby="latest-posts"><h2 class="blog-section-label" id="latest-posts">Wszystkie wpisy · ${posts.length}</h2>${posts.map(article => `<article class="post-card"><div class="post-card-art" aria-hidden="true"><span class="order-slip"><span>TWOJA RESTAURACJA</span><b>Lunch?<br>Zamówiony.</b><span>Menu · Zamówienie · Płatność</span><span class="slip-bottom">Dobra kuchnia, prosty wybór.</span></span></div><div class="post-card-copy"><p class="blog-kicker">${e(article.category)}</p><h2><a href="/blog/${article.slug}/">${e(article.title)}</a></h2><p>${e(article.excerpt)}</p><div class="post-meta"><time datetime="${article.date}">${dateLabel(article.date)}</time><span>Zespół Eatally</span></div><a class="button secondary" href="/blog/${article.slug}/">Czytaj artykuł</a></div></article>`).join("")}</section>${cta()}</div>`;
}

function renderArticle(article) {
  return `<article class="wrap blog-article"><nav class="breadcrumbs" aria-label="Ścieżka nawigacji"><a href="/">Eatally</a><span aria-hidden="true">/</span><a href="/blog/">Blog</a><span aria-hidden="true">/</span><span>${e(article.category)}</span></nav>
    <header class="article-heading"><p class="blog-kicker">${e(article.category)}</p><h1>${e(article.title)}</h1><div class="post-meta"><span>Zespół Eatally</span><time datetime="${article.date}">${dateLabel(article.date)}</time></div></header>
    <div class="article-layout"><aside class="article-sidebar"><nav aria-label="Spis treści"><h2>W tym artykule</h2><ol>${article.sections.map(([id, title]) => `<li><a href="#${id}">${e(title)}</a></li>`).join("")}</ol></nav><p>Poradnik dla restauracji<br>i cateringów obsługujących firmy.</p></aside><div class="article-content">${article.render()}</div></div>${cta()}<a class="back-to-blog" href="/blog/">Wszystkie artykuły</a></article>`;
}
