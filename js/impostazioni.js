function avviaImpostazioni(zona) {
  const modulo = zona.querySelector('#preferenze'), ora = preferenze.leggi();
  if (!modulo) return;
  const aggiorna = () => {
    for (const o of modulo.querySelectorAll('output')) { const c = o.parentElement.querySelector('input'); o.textContent = c.value + c.dataset.unita; }
    for (const e of modulo.querySelectorAll('[data-se]')) e.hidden = !e.dataset.se.split(' ').every(c => { const [k, v] = c.split('='); return v.split(',').includes(modulo.elements[k].value); }); // condizioni separate da spazio: servono tutte
  };
  for (const k in preferenze.base) if (modulo.elements[k]) modulo.elements[k].value = ora[k];
  aggiorna();
  modulo.addEventListener('input', aggiorna);
  modulo.addEventListener('submit', e => e.preventDefault());
  modulo.addEventListener('change', ({ target: c }) => {
    zona.querySelector('#esito').textContent = preferenze.scrivi(c.name, c.type === 'range' ? +c.value : c.value) ? 'Salvato.' : 'Il browser non permette di salvare: la scelta vale solo per ora.';
  });
}
avviaImpostazioni(document);
