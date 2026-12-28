// Un clic su un disegno lo apre grande. Si torna alla pagina con "Indietro", con la freccia del browser o con Esc.
// Un altro clic sul disegno grande mostra i dettagli da vicino
(async () => {
  await window.lavoriPronti; // prima sito.js mette i lavori nella pagina
  const disegni = [...document.querySelectorAll("main img")];
  if (!disegni.length) return;
  const vista = document.createElement("dialog");
  vista.className = "grande";
  vista.innerHTML = '<button type="button">← Indietro</button><img alt=""><p></p>';
  document.body.append(vista);
  const [tasto, img, titolo] = vista.children;
  const mostra = n => {
    const d = disegni[n];
    vista.classList.remove("vicino"); vista.scrollTo(0, 0);
    img.src = d.src; img.alt = d.alt;
    titolo.textContent = d.closest("figure")?.querySelector("figcaption")?.firstChild.textContent || "";
    vista.setAttribute("aria-label", d.alt);
    if (!vista.open) vista.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  const chiudi = () => { if (vista.open) vista.close(); document.documentElement.style.overflow = ""; };
  const indietro = () => history.back();
  if (history.state?.disegno !== undefined) history.replaceState(null, "");
  disegni.forEach((d, n) => {
    const apri = () => { history.pushState({ disegno: n }, ""); mostra(n); };
    d.classList.add("apribile"); d.tabIndex = 0;
    d.setAttribute("role", "button"); d.setAttribute("aria-label", "Ingrandisci: " + d.alt);
    d.addEventListener("click", apri);
    d.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); apri(); } });
  });
  addEventListener("popstate", e => e.state?.disegno !== undefined ? mostra(e.state.disegno) : chiudi());
  tasto.addEventListener("click", indietro);
  img.addEventListener("click", () => { vista.classList.toggle("vicino"); vista.scrollTo((vista.scrollWidth - vista.clientWidth) / 2, 0); });
  vista.addEventListener("cancel", e => { e.preventDefault(); indietro(); });
})();
