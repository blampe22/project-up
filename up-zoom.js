'use strict';
const zoom = document.querySelector('#art-viewer');
const image = zoom.querySelector('img');
const viewport = zoom.querySelector('.art-viewport');
const scales = ['fit', 'detail', 'close'];
let level = 0;
function updateZoom() {
  viewport.dataset.zoom = scales[level];
  zoom.querySelector('#zoom-in').disabled = level === scales.length - 1;
  zoom.querySelector('#zoom-out').disabled = level === 0;
}
document.querySelectorAll('a.art-zoom').forEach(link => {
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', event => {
    if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    level = 0;
    updateZoom();
    zoom.showModal();
    viewport.scrollTo(0, 0);
  });
});
zoom.querySelector('#zoom-in').addEventListener('click', () => { level++; updateZoom(); });
zoom.querySelector('#zoom-out').addEventListener('click', () => { level--; updateZoom(); });
zoom.querySelector('#zoom-close').addEventListener('click', () => zoom.close());
