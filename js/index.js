/* Merender beranda & halaman kategori (index.html). Biasanya tidak perlu diedit. */

const newsCard = (n) => `
  <a class="card" href="${articleUrl(n)}">
    ${cover(n)}
    <div class="tag">${esc(n.category)}</div>
    <h3>${esc(n.title)}</h3>
    <p>${esc(n.subtitle)}</p>
    <div class="meta">${formatDate(n.date)}</div>
  </a>`;

function renderindex() {
  const [top, ...rest] = NEWS;
  const side = rest.slice(0, 3);
  const more = rest.slice(3);

  const sections = SITE.categories.map((c) => {
    const list = NEWS.filter((n) => n.category === c).slice(0, 3);
    return list.length ? `<h2 class="sec">${esc(c)}</h2><div class="grid">${list.map(newsCard).join("")}</div>` : "";
  }).join("");

  return `
    <div class="hero">
      <a class="big" href="${articleUrl(top)}">
        ${cover(top)}
        <div class="tag">${esc(top.category)}</div>
        <h1>${esc(top.title)}</h1>
        <p>${esc(top.subtitle)}</p>
        <div class="meta">${esc(top.author)} · ${formatDate(top.date)}</div>
      </a>
      <div class="side">${side.map((n) => `
        <a class="item" href="${articleUrl(n)}">
          <div class="tag">${esc(n.category)}</div><h3>${esc(n.title)}</h3>
          <div class="meta">${formatDate(n.date)}</div>
        </a>`).join("")}</div>
    </div>
    ${more.length ? `
      <h2 class="sec">Berita Lainnya</h2>
      <div class="two">
        <div class="grid grid-2">${more.map(newsCard).join("")}</div>
        <aside class="pop"><h4>Terpopuler</h4>${NEWS.slice(0, 5).map((n) => `<a href="${articleUrl(n)}">${esc(n.title)}</a>`).join("")}</aside>
      </div>` : ""}
    ${sections}`;
}

function renderCategory(name) {
  const list = NEWS.filter((n) => n.category === name);
  return `<h2 class="sec big-title">${esc(name)}</h2>` +
    (list.length ? `<div class="grid">${list.map(newsCard).join("")}</div>` : `<p class="meta">Belum ada berita di kategori ini.</p>`);
}

const k = new URLSearchParams(location.search).get("k");
const valid = SITE.categories.includes(k) ? k : "";
renderLayout(valid);
$("app").innerHTML = valid ? renderCategory(valid) : renderindex();
if (valid) document.title = `${valid} — Lynx News`;
