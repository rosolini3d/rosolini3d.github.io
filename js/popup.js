// I pulsanti aprono la loro pagina in un popup. Senza JavaScript, o se il caricamento fallisce, si apre la pagina intera.
// L'indirizzo diventa /#storia: si può condividere, e il tasto Indietro chiude il popup.
{
  const popup = document.getElementById('popup'), corpo = popup.querySelector('.corpo'), titolo = document.getElementById('popup-titolo');
  const dischi = new Map([...document.querySelectorAll('[data-popup]')].map(a => [a.pathname.split('/').pop().replace(/\.html$/, ''), a])), pagine = new Map();
  let richiesta = 0, ultimo, inChiusura = false, premutoFuori = false;
  const segui = async () => {
    inChiusura = false;
    const nome = location.hash.slice(1), disco = dischi.get(nome), n = ++richiesta;
    if (!disco) { if (popup.open) { popup.close(); ultimo?.focus({ preventScroll: true }); } return; }
    ultimo = disco; titolo.textContent = disco.dataset.popup;
    if (!pagine.has(nome)) corpo.innerHTML = '<p role="status">Carico…</p>';
    if (!popup.open) popup.showModal();
    try {
      if (!pagine.has(nome)) {
        const r = await fetch(disco.href);
        if (!r.ok) throw new Error(r.status);
        pagine.set(nome, new DOMParser().parseFromString(await r.text(), 'text/html').querySelector('main').innerHTML);
      }
    } catch { if (n === richiesta) location.replace(disco.href); return; }
    if (n !== richiesta) return; // nel frattempo ne è stato aperto un altro
    corpo.innerHTML = pagine.get(nome);
    avviaImpostazioni(corpo);
    corpo.scrollTop = 0; corpo.focus({ preventScroll: true });
  };
  const chiudi = () => {
    if (inChiusura) return; // un secondo Esc non deve uscire dal sito
    if (history.state?.popup) { inChiusura = true; history.back(); } else { history.replaceState(null, '', './'); segui(); } };
  for (const a of document.querySelectorAll('[data-popup]')) a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return; // nuova scheda: si apre la pagina
    e.preventDefault(); history.pushState({ popup: true }, '', '#' + a.pathname.split('/').pop().replace(/\.html$/, '')); segui();
  });
  popup.querySelector('.chiudi').addEventListener('click', chiudi);
  popup.addEventListener('cancel', e => { e.preventDefault(); chiudi(); });
  popup.addEventListener('close', () => { if (dischi.has(location.hash.slice(1))) history.replaceState(null, '', './'); });
  popup.addEventListener('pointerdown', e => { premutoFuori = e.target === popup; });
  popup.addEventListener('click', e => { if (e.target === popup && premutoFuori) chiudi(); }); // fuori dal riquadro, non trascinando una selezione
  corpo.addEventListener('click', e => { // indice: scorre dentro il popup
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    e.preventDefault(); const h = corpo.querySelector('#' + CSS.escape(a.hash.slice(1))); h.tabIndex = -1; h.focus({ preventScroll: true });
    h.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  addEventListener('popstate', segui); addEventListener('hashchange', segui);
  segui();
}
