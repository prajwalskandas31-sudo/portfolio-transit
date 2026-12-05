// Colour theme switcher: a floating button that lists palettes and remembers the choice per browser.
window.PSPalette = function(list, def){
  const root = document.documentElement, esc = window.PS.esc;
  let saved = null; try { saved = localStorage.getItem('ps-pal'); } catch(e){}
  const set = id => { root.setAttribute('data-pal', id); try { localStorage.setItem('ps-pal', id); } catch(e){}
    box.querySelectorAll('button[data-p]').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === id)); };
  const box = document.createElement('div'); box.className = 'palbox';
  box.innerHTML = `<button class="paltog" type="button" aria-expanded="false" aria-controls="palmenu">Colours</button>
    <div class="palmenu" id="palmenu" hidden>${list.map(p => `<button type="button" data-p="${esc(p.id)}"><i style="background:${esc(p.sw[0])}"></i><i style="background:${esc(p.sw[1])}"></i><span>${esc(p.name)}</span></button>`).join('')}</div>`;
  document.body.appendChild(box);
  const tog = box.querySelector('.paltog'), menu = box.querySelector('.palmenu');
  tog.addEventListener('click', () => { const o = menu.hidden; menu.hidden = !o; tog.setAttribute('aria-expanded', o); });
  menu.addEventListener('click', e => { const b = e.target.closest('button[data-p]'); if (b) set(b.dataset.p); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { menu.hidden = true; tog.setAttribute('aria-expanded', false); } });
  set(list.some(p => p.id === saved) ? saved : def);
};
