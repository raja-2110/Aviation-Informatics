'use strict';
const find = selector => document.querySelector(selector);
const menu = find('#menu');
function showMenu(open) {
  find('nav').classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? '×' : '☰';
}
menu.onclick = () => showMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    showMenu(false);
    menu.focus();
  }
});
const photos = ['plane_sky_flying_83781_1366x768.jpg','pexels-pixabay-358220.jpg','plane_taking_off_night_88980_1366x768.jpg'];
let current = 0;
document.querySelectorAll('.slider button').forEach((button, index) => {
  button.onclick = () => {
    current = (current + (index ? 1 : -1) + photos.length) % photos.length;
    find('#photo').style.backgroundImage = 'url("img/' + photos[current] + '")';
    find('#slide').textContent = '0' + (current + 1) + ' / 03';
  };
});
const search = find('#search');
if (search) search.oninput = () => {
  let count = 0;
  document.querySelectorAll('.list li').forEach(item => {
    item.hidden = !item.textContent.toLowerCase().includes(search.value.trim().toLowerCase());
    if (!item.hidden) count++;
  });
  document.querySelectorAll(".region").forEach(region => { region.hidden = !region.querySelector("li:not([hidden])"); });
  find('#count').textContent = count ? 'Results found: ' + count : 'No matches. Try a shorter name.';
};
const form = find('#contact');
if (form) form.onsubmit = event => {
  event.preventDefault();
  const data = new FormData(form);
  const body = data.get('question') + '\n\n' + data.get('sender');
  location.href = 'mailto:aviationinformatics@gmail.com?subject=' + encodeURIComponent(data.get('topic')) + '&body=' + encodeURIComponent(body);
};
const filters = document.querySelectorAll('.filters button');
filters.forEach((button, i) => {
  button.onclick = () => {
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    document.querySelectorAll('[data-maker]').forEach(card => {
      card.hidden = i !== 0 && card.dataset.maker !== button.textContent;
    });
  };
});
