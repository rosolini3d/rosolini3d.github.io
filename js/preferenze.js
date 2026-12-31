// Preferenze salvate sul dispositivo, in comune con il 3D: localStorage 'rosolini', un solo oggetto JSON.
window.preferenze = {
  base: { sfondo: matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData ? 'no' : 'si', testo: 'normale',
    vista: 'terza', personaggio: 'uomo', altezza: 175, altezzaCane: 55, altezzaCavallo: 155, occhi: 165, vistaVolo: 'uccello', mezzo: 'piedi',
    musica: 'no', volumeMusica: 30, effetti: 'no', volumeEffetti: 60, grafica: 'auto' },
  salvate() { try { return JSON.parse(localStorage.getItem('rosolini')) || {}; } catch { return {}; } },
  leggi() { return { ...this.base, ...this.salvate() }; },
  scrivi(k, v) { // si rilegge ogni volta: il 3D può avere cambiato altre chiavi
    let ok = true;
    try { localStorage.setItem('rosolini', JSON.stringify({ ...this.salvate(), [k]: v })); } catch { ok = false; }
    if (k === 'testo') document.documentElement.dataset.testo = v;
    dispatchEvent(new CustomEvent('preferenza', { detail: [k, v] }));
    return ok;
  },
};
document.documentElement.dataset.testo = preferenze.leggi().testo;
if (/netlify\.app$/.test(location.hostname)) document.documentElement.classList.add('etichetta'); // la targhetta di chi ospita il sito sta in basso a destra: le si lascia posto
