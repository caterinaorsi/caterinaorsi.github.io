// Mette in ogni sezione i lavori elencati in lavori.js
const el = (tag, testo, classe) => { const e = document.createElement(tag); if (testo) e.textContent = testo; if (classe) e.className = classe; return e; };
document.querySelectorAll("[data-sezione]").forEach(box => {
  const lavori = LAVORI.filter(l => l.sezione === box.dataset.sezione);
  if (!lavori.length) box.append(el("p", "[ Lavori in arrivo ]", "vuoto"));
  let gruppo = "";
  for (const l of lavori) {
    if (l.gruppo && l.gruppo !== gruppo) { gruppo = l.gruppo; box.append(el("h3", gruppo)); }
    const f = el("figure", "", "lavoro"), d = el("figcaption", l.titolo);
    const id = (String(l.youtube || "").match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/) || [])[1];
    if (l.immagine) { const i = el("img"); i.src = l.immagine; i.alt = l.titolo; f.append(i); }
    if (id) { const v = el("iframe"); v.src = "https://www.youtube-nocookie.com/embed/" + id; v.title = l.titolo; v.allowFullscreen = true; f.classList.add("largo"); f.append(v); }
    if (l.video) { const v = el("video"); v.src = l.video; v.controls = true; v.playsInline = true; v.preload = "metadata"; if (l.copertina) v.poster = l.copertina; v.setAttribute("aria-label", l.titolo); v.onloadedmetadata = () => { f.classList.toggle("orizzontale", v.videoWidth > v.videoHeight * 1.2); f.classList.toggle("verticale", v.videoHeight > v.videoWidth * 1.2); }; f.classList.add("largo", "filmato"); f.append(v); }
    if (l.largo) f.classList.add("largo", "intera");
    if (l.descrizione) d.append(el("span", l.descrizione));
    if (l.pdf) { const a = el("a", "Leggi il PDF"); a.href = l.pdf; d.append(" ", a); }
    if (l.pagina) { const a = el("a", l.link || "Leggi il soggetto"); a.href = l.pagina; d.append(a); f.classList.add("largo", "testo"); }
    f.append(d); box.append(f);
  }
});
// Se il collegamento porta a un punto della pagina, ci torna quando le immagini sono caricate
if (location.hash) addEventListener("load", () => document.getElementById(location.hash.slice(1))?.scrollIntoView());
