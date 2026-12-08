import { posts } from "../blog/render.js";
import { contactDialog } from "../contact-dialog.js";
import { escapeHtml as e, footer, header, pageMetadata } from "../site.js";
import { productPages, productSections } from "./pages.js";

const contactButton = (label = "Umów demo") =>
  `<a class="button primary" href="#kontakt" data-contact-modal>${e(label)}</a>`;

function groupOrdersPreview(inDirectory = false) {
  return `<figure class="group-orders-preview${inDirectory ? " group-orders-preview--directory" : ""}" ${inDirectory ? 'aria-hidden="true"' : 'aria-label="Przykładowy wydruk zamówień w Eatally"'}>
    <div class="group-orders-printer" aria-hidden="true">
      <span class="logo">eatally</span>
      <span class="group-orders-printer-slot"></span>
    </div>
    <ul class="group-orders-receipt">
      <li><span>Ania</span><strong>Schabowy</strong></li>
      <li><span>Marek</span><strong>Kurczak teriyaki</strong></li>
      <li><span>Kasia</span><strong>Makaron wege</strong></li>
      <li><span>Ola</span><strong>Burger wołowy</strong></li>
    </ul>
  </figure>`;
}

function hero(page) {
  return `<header class="blog-index-heading product-hero${page.showGroupOrdersPreview ? " product-hero--group-orders" : ""}">
    <div class="product-hero-copy">
      <h1>${e(page.heading)}</h1>
      <p>${e(page.intro)}</p>
      <div class="blog-actions">${contactButton()}<a class="button secondary" href="#prezentacja">Zobacz, jak działa</a></div>
    </div>
    ${page.showGroupOrdersPreview ? groupOrdersPreview() : ""}
  </header>`;
}

function problem([heading, copy]) {
  return `<section class="product-section product-copy" aria-labelledby="problem-title">
    <h2 id="problem-title">${e(heading)}</h2><p>${e(copy)}</p>
  </section>`;
}

function features(heading, items) {
  return `<section class="product-section" aria-labelledby="features-title">
    <h2 id="features-title">${e(heading)}</h2>
    <div class="product-card-grid">${items.map(([title, copy]) => `<article class="product-card">
      <h3>${e(title)}</h3><p>${e(copy)}</p>
    </article>`).join("")}</div>
  </section>`;
}

function demo([heading, copy, label, url]) {
  return `<section class="product-section product-demo-preview" id="prezentacja" aria-labelledby="demo-title">
    <h2 id="demo-title">${e(heading)}</h2><p>${e(copy)}</p>
    <a class="button secondary" href="${e(url)}" target="_blank" rel="noopener">${e(label)} <span aria-hidden="true">↗</span></a>
  </section>`;
}

function faq(questions) {
  return `<section class="product-section product-faq-section" aria-labelledby="faq-title">
    <h2 id="faq-title">Częste pytania</h2>
    ${questions.map(([question, answer]) => `<details class="product-faq">
      <summary>${e(question)}</summary><p>${e(answer)}</p>
    </details>`).join("")}
  </section>`;
}

function linkCards(items) {
  return `<ul class="product-card-grid product-link-list">${items.map(({ path, label, description }) => `<li class="product-card">
    <h3><a href="${e(path)}">${e(label)}</a></h3><p>${e(description)}</p>
  </li>`).join("")}</ul>`;
}

function relatedContent(paths) {
  const links = paths.map(path => {
    const product = productPages.find(page => page.path === path);
    if (product) return product;
    const post = posts.find(post => path === `/blog/${post.slug}/`);
    return { path, label: post.title, description: post.excerpt };
  });
  return `<section class="product-section" aria-labelledby="related-title">
    <h2 id="related-title">Powiązane treści</h2>${linkCards(links)}
  </section>`;
}

function closingCta([heading, copy]) {
  return `<section class="blog-cta product-cta" aria-labelledby="product-cta-title">
    <h2 id="product-cta-title">${e(heading)}</h2><p>${e(copy)}</p>
    <div class="blog-actions">${contactButton()}</div>
  </section>`;
}

export function renderProduct(page) {
  return {
    head: pageMetadata(page),
    body: `${header(page.path)}
      <main class="wrap blog-article" id="main">
        <nav class="breadcrumbs" aria-label="Ścieżka nawigacji">
          <a href="/">Eatally</a><span aria-hidden="true">/</span>
          <a href="/#${page.section}">${productSections[page.section]}</a><span aria-hidden="true">/</span>
          <span aria-current="page">${e(page.label)}</span>
        </nav>
        ${hero(page)}
        ${problem(page.problem)}
        ${features(page.featureHeading, page.features)}
        <div class="product-section product-support">
          ${faq(page.faq)}
          ${demo(page.demo)}
        </div>
        ${relatedContent(page.related)}
        ${closingCta(page.cta)}
      </main>${footer(page.path)}${contactDialog()}`,
  };
}

const directoryIcons = {
  payment: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z M9 7h6 M9 11h6 M12 15h3"/>',
  menu: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4 M17 3v4 M3 10h18 M7 14h3 M14 14h3 M7 17h3"/>',
};

function directoryCard({ path, label, description, directoryCopy, directoryIcon, directoryPreview }) {
  const icon = directoryIcons[directoryIcon];
  return `<li>
    <a class="directory-card${directoryPreview ? " directory-card--featured" : ""}" href="${e(path)}">
      <div class="directory-card-copy">
        ${icon ? `<svg class="directory-card-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon}</svg>` : ""}
        <h3>${e(label)}</h3>
        <p>${e(directoryCopy ?? description)}</p>
        <span class="directory-card-link" aria-hidden="true">Zobacz, jak działa <span>→</span></span>
      </div>
      ${directoryPreview ? groupOrdersPreview(true) : ""}
    </a>
  </li>`;
}

export function productDirectory() {
  return `<div class="product-directory"><div class="wrap">${Object.entries(productSections).map(([id, label]) => `<section class="directory-section" id="${id}" aria-label="${e(label)}">
    <ul class="directory-grid">${productPages.filter(page => page.section === id).map(directoryCard).join("")}</ul>
  </section>`).join("")}</div></div>`;
}
