'use strict';
const tablist = document.querySelector('.letter-tabs');
const tabs = [...tablist.querySelectorAll('a')];
const panels = tabs.map(tab => document.getElementById(tab.hash.slice(1)));

function showLetter(active) {
  for (const [index, tab] of tabs.entries()) {
    const selected = active === index;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[index].hidden = !selected;
  }
}
function followHash() {
  const selected = tabs.findIndex(tab => tab.hash === location.hash);
  showLetter(Math.max(0, selected));
}
tablist.setAttribute('role', 'tablist');
for (const [index, tab] of tabs.entries()) {
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panels[index].id);
  panels[index].setAttribute('role', 'tabpanel');
  panels[index].setAttribute('aria-labelledby', tab.id);
  panels[index].tabIndex = 0;
  tab.addEventListener('click', event => {
    event.preventDefault();
    history.replaceState(null, '', tab.hash);
    showLetter(index);
  });
  tab.addEventListener('keydown', event => {
    const next = {ArrowLeft:(index+tabs.length-1)%tabs.length,ArrowRight:(index+1)%tabs.length,Home:0,End:tabs.length-1}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    tabs[next].click();
    tabs[next].focus();
  });
}
addEventListener('hashchange', followHash);
followHash();

