// Sfondo: subito l'immagine; il filmato arriva dopo, se è acceso. Musica: solo dopo un tocco.
const video = document.querySelector('.sfondo video'), alto = matchMedia('(max-aspect-ratio: 4/5)');
const muovi = () => {
  if (preferenze.leggi().sfondo !== 'si') { video.pause(); return; }
  const f = `./assets/video/piazza-${alto.matches ? 'alto' : 'largo'}.mp4`;
  if (!video.src.endsWith(f)) { video.classList.remove('pronto'); video.src = f; }
  video.play().catch(() => {}); // se il telefono non lo permette resta l'immagine
};
video.addEventListener('playing', () => video.classList.add('pronto'));
alto.addEventListener('change', muovi);
if (document.readyState === 'complete') muovi(); else addEventListener('load', muovi);

let musica;
const suona = () => {
  const p = preferenze.leggi();
  if (p.musica !== 'si' || document.hidden) { musica?.pause(); return; }
  musica ??= Object.assign(new Audio('./assets/audio/musica.m4a'), { loop: true });
  musica.volume = p.volumeMusica / 100;
  musica.play().catch(() => {});
};
document.addEventListener('click', () => { if (!musica || musica.paused) suona(); });
addEventListener('preferenza', ({ detail: [k] }) => { if (k === 'sfondo') muovi(); if (k === 'musica' || k === 'volumeMusica') suona(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) muovi(); if (musica) suona(); });
addEventListener('pagehide', () => musica?.pause());

// Mentre si guarda la home, la citta' comincia a scaricarsi: chi preme Esplora aspetta molto meno. Mai con il risparmio dati o una rete lenta, uno alla volta e solo a pagina ferma.
const rete = navigator.connection, esplora = document.querySelector('a.esplora');
if (esplora && !rete?.saveData && !/2g|3g/.test(rete?.effectiveType ?? '')) {
  const parti = async () => { try { const base = new URL('./citta/', location.href), r = await fetch(new URL('prima.json', base)); if (r.ok) for (const n of await r.json()) await (await fetch(new URL(n, base), { priority: 'low' })).arrayBuffer(); } catch { /* si scarichera' entrando */ } };
  addEventListener('load', () => setTimeout(parti, 2500), { once: true });
}
