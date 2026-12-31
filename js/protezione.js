// Freni leggeri agli screenshot, dalla protezione del 3D. Un sito non può impedirli davvero: vedi docs/LANCIO.md.
// Niente velo quando si cambia finestra: qui ci sono moduli e collegamenti. Testi ed email si possono copiare.
const velo = Object.assign(document.createElement('div'), { id: 'velo', textContent: 'Rosolini 3D' });
velo.popover = 'manual'; document.body.append(velo);
for (const e of ['contextmenu', 'dragstart']) document.addEventListener(e, x => { if (x.target.closest?.('img,video,.sfondo,.home main')) x.preventDefault(); });
let conto;
const copri = () => { try { velo.showPopover(); } catch { /* già aperto o non disponibile */ } clearTimeout(conto); conto = setTimeout(() => velo.hidePopover?.(), 2500); };
addEventListener('keydown', e => { if (e.metaKey && e.shiftKey && !/^(Tab|Arrow.*)$/.test(e.key) || e.key === 'PrintScreen') copri(); }, true);
addEventListener('keyup', e => { if (e.key === 'PrintScreen') copri(); }, true);
