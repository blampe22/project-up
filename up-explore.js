'use strict';
const grid = document.querySelector('#explore-grid');
const detail = document.querySelector('#explore-detail');
const statusById = new Map();
let selection;
function showPanel(id) {
  selection?.setAttribute('aria-pressed', 'false');
  selection = document.getElementById(id);
  selection.setAttribute('aria-pressed', 'true');
  const artwork = panelArt[id] || {};
  const status = statusById.get(id);
  const heading = document.createElement('h3');
  heading.textContent = id;
  const facts = document.createElement('ul');
  for (const fact of [
    'Artwork · ' + (artwork.artwork || 'Approved composition crop'),
    'Fabrication · ' + (artwork.fabrication || 'Awaiting confirmation'),
    'Availability · ' + ({open:'Open',assigned:'Assigned',completed:'Completed'}[status] || 'Awaiting confirmation')
  ]) {
    const item = document.createElement('li');
    item.textContent = fact;
    facts.append(item);
  }
  detail.replaceChildren(heading, facts);
  if (artwork.note) {
    const note = document.createElement('p');
    note.textContent = 'Field Notes from the Mural · ' + artwork.note;
    detail.append(note);
  }
  if (artwork.page && !document.documentElement.hasAttribute('data-static-showcase') && id !== 'R01C01') {
    const link = document.createElement('a');
    link.href = artwork.page;
    link.textContent = 'Explore ' + id;
    detail.append(link);
  }
  const choose = document.querySelector('#choose-panel');
  if (choose) {
    choose.href = 'register.html';
    if (status === 'assigned' || status === 'completed') choose.href = 'register.html';
  }
}
for (let index = 0; index < 40; index++) {
  const id = 'R0' + (1 + Math.floor(index / 8)) + 'C0' + (1 + index % 8);
  const button = document.createElement('button');
  button.type = 'button';
  button.id = id;
  button.setAttribute('aria-label', id);
  button.setAttribute('aria-pressed', 'false');
  const image = document.createElement('img');
  image.src = 'up-' + (panelArt[id]?.image || id.toLowerCase() + '-perimeter.png');
  image.alt = '';
  const label = document.createElement('span');
  label.textContent = id;
  button.append(image, label);
  button.addEventListener('click', () => showPanel(id));
  button.addEventListener('keydown', event => {
    const step = {ArrowLeft:-1, ArrowRight:1, ArrowUp:-8, ArrowDown:8}[event.key];
    if (step === undefined) return;
    event.preventDefault();
    if ((step === -1 && index % 8 === 0) || (step === 1 && index % 8 === 7)) return;
    grid.children[index + step]?.focus();
  });
  grid.append(button);
}
if (!document.documentElement.hasAttribute('data-static-showcase')) fetch('api/public-status').then(response => response.ok ? response.json() : null).then(data => {
  for (const panel of data?.panels || []) statusById.set(panel.id.slice(2).replace('_', ''), panel.state);
  if (selection) showPanel(selection.id);
}).catch(() => {});
