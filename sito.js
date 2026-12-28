// Mette in ogni sezione i lavori elencati nel file indicato in data-lavori (cartella "lavori", si modifica da Pages CMS)
const el = (tag, testo, classe) => { const e = document.createElement(tag); if (testo) e.textContent = testo; if (classe) e.className = classe; return e; };
const scheda = l => {
  const f = el("figure", "", "lavoro"), d = el("figcaption", l.titolo);
  const id = (String(l.youtube || "").match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/) || [])[1];
  if (l.immagine) { const i = el("img"); i.src = l.immagine; i.alt = l.titolo; f.append(i); }
  if (id) { const v = el("iframe"); v.src = "https://www.youtube-nocookie.com/embed/" + id; v.title = l.titolo; v.allowFullscreen = true; f.classList.add("largo"); f.append(v); }
  if (l.video) { const v = el("video"); v.src = l.video; v.controls = true; v.playsInline = true; v.preload = "metadata"; if (l.copertina) v.poster = l.copertina; v.setAttribute("aria-label", l.titolo); v.onloadedmetadata = () => { f.classList.toggle("orizzontale", v.videoWidth > v.videoHeight * 1.2); f.classList.toggle("verticale", v.videoHeight > v.videoWidth * 1.2); }; f.classList.add("largo", "filmato"); f.append(v); }
  if (l.largo) f.classList.add("largo", "intera");
  if (l.descrizione) d.append(el("span", l.descrizione));
  if (l.pdf) { const a = el("a", "Leggi il PDF"); a.href = l.pdf; d.append(" ", a); }
  if (l.pagina) { const a = el("a", l.link || "Leggi il soggetto"); a.href = l.pagina; d.append(a); }
  if ((l.pagina || l.pdf) && !l.immagine) f.classList.add("largo", "testo");
  f.append(d);
  return f;
};
// ingrandisci.js aspetta questa promessa
window.lavoriPronti = (async file => {
  const sezioni = [...document.querySelectorAll("[data-sezione]")];
  let lavori;
  try {
    const r = await fetch(file, { cache: "no-cache" });
    if (!r.ok) throw new Error(r.status);
    lavori = await r.json();
  } catch {
    sezioni.forEach(box => box.append(el("p", location.protocol === "file:" ? "Per vedere i lavori apri caterinaorsi.github.io" : "I lavori non si sono caricati. Prova a ricaricare la pagina.", "vuoto")));
    return;
  }
  for (const box of sezioni) {
    // Senza sezione, il lavoro va nella prima della pagina. I gruppi restano uniti anche se il lavoro è stato aggiunto in fondo
    const gruppi = new Map([["", { nome: "", lavori: [] }]]);
    for (const l of lavori) {
      if (!l?.titolo || (l.sezione || sezioni[0].dataset.sezione) !== box.dataset.sezione) continue;
      const nome = (l.gruppo || "").trim(), chiave = nome.toLowerCase();
      if (!gruppi.has(chiave)) gruppi.set(chiave, { nome, lavori: [] });
      gruppi.get(chiave).lavori.push(l);
    }
    for (const g of gruppi.values()) {
      if (g.nome) box.append(el("h3", g.nome));
      box.append(...g.lavori.map(scheda));
    }
    if (!box.children.length) box.append(el("p", "[ Lavori in arrivo ]", "vuoto"));
  }
  // Se il collegamento porta a un punto della pagina, ci va subito e di nuovo quando le immagini sono caricate
  const punto = location.hash && document.getElementById(location.hash.slice(1));
  if (punto) {
    punto.scrollIntoView();
    const y = scrollY;
    Promise.all([...document.images].map(i => i.complete || new Promise(r => { i.onload = i.onerror = r; }))).then(() => { if (scrollY === y) punto.scrollIntoView(); });
  }
// Se il browser ha in memoria una pagina di prima, senza data-lavori, il file si ricava dal nome della pagina
})(document.currentScript.dataset.lavori || "lavori/" + location.pathname.split("/").pop().replace(".html", "") + ".json");
