/* Header, menu, footer + fungsi bantu yang dipakai semua halaman.
   Biasanya tidak perlu diedit. */

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const formatDate = (d) => new Date(d + "T00:00:00").toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
const articleUrl = (n) => `article.html?p=${n.slug}`;
const categoryUrl = (c) => `index.html?k=${encodeURIComponent(c)}`;

/* Gambar dengan latar ungu otomatis jika file tidak ada */
const noImg = "this.parentNode.classList.add('no-img');this.remove()";
const cover = (n, src = n.image) =>
  `<div class="cover ${src ? "" : "no-img"}">${src ? `<img src="${esc(src)}" alt="${esc(n.title)}" loading="lazy" onerror="${noImg}">` : ""}</div>`;

function renderLayout(activeCategory = "") {
  const logo = `<b>${esc(SITE.name1)}</b><span>${esc(SITE.name2)}</span>`;
  const menu = SITE.categories
    .map((c) => `<a href="${categoryUrl(c)}" class="${c === activeCategory ? "on" : ""}">${esc(c)}</a>`)
    .join("");

  $("header").innerHTML = `
    <div class="top"><div class="wrap top-in">
      <a class="logo" href="index.html">${logo}</a>
      <div class="today">${new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</div>
    </div></div>
    <nav class="menu"><div class="wrap">
      <a href="index.html" class="${activeCategory ? "" : "on"}">Beranda</a>${menu}
    </div></nav>`;

  $("footer").innerHTML = `
    <div class="wrap foot">
      <div class="foot-cols">
        <div><div class="logo small">${logo}</div><p>${esc(SITE.description)}</p></div>
        <div><h5>Kategori</h5>${SITE.categories.map((c) => `<a href="${categoryUrl(c)}">${esc(c)}</a>`).join("")}</div>
        <div><h5>Tentang</h5>${SITE.footerLinks.map((l) => `<a href="#">${esc(l)}</a>`).join("")}</div>
      </div>
      <div class="copy">${esc(SITE.copyright)}</div>
    </div>`;
}
