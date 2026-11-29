/* Merender halaman detail berita (article.html?p=<slug>). Biasanya tidak perlu diedit. */

const blocks = {
  string: (b) => `<p>${esc(b)}</p>`,
  h: (b) => `<h2>${esc(b.h)}</h2>`,
  quote: (b) => `<blockquote>${esc(b.quote)}</blockquote>`,
  list: (b) => `<ul>${b.list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`,
  image: (b) => `<figure>${cover({ title: b.caption || "" }, b.image)}${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ""}</figure>`
};

function renderBlock(b) {
  if (typeof b === "string") return blocks.string(b);
  const type = ["h", "quote", "list", "image"].find((t) => t in b);
  return type ? blocks[type](b) : "";
}

const slug = new URLSearchParams(location.search).get("p");
const n = NEWS.find((x) => x.slug === slug);

renderLayout(n ? n.category : "");

if (!n) {
  $("app").innerHTML = `<p class="notfound">Berita tidak ditemukan. <a href="index.html">Kembali ke beranda</a></p>`;
} else {
  document.title = `${n.title} — Lynx News`;
  const related = NEWS.filter((x) => x.category === n.category && x.slug !== n.slug).slice(0, 3);
  $("app").innerHTML = `
    <article class="art">
      <a class="back" href="index.html">← Kembali</a>
      <div class="tag">${esc(n.category)}</div>
      <h1>${esc(n.title)}</h1>
      <p class="sub">${esc(n.subtitle)}</p>
      <div class="meta">Oleh ${esc(n.author)} · ${formatDate(n.date)}</div>
      <figure>${cover(n)}${n.caption ? `<figcaption>${esc(n.caption)}</figcaption>` : ""}</figure>
      <div class="body">${n.content.map(renderBlock).join("")}</div>
    </article>
    ${related.length ? `<h2 class="sec">Berita Terkait</h2><div class="grid">${related.map((r) => `
      <a class="card" href="${articleUrl(r)}">${cover(r)}<div class="tag">${esc(r.category)}</div><h3>${esc(r.title)}</h3><div class="meta">${formatDate(r.date)}</div></a>`).join("")}</div>` : ""}`;
}
