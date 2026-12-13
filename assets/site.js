'use strict';
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
if (menu && navigation) {
 menu.addEventListener('click', () => {
 const open = menu.getAttribute('aria-expanded') !== 'true';
 menu.setAttribute('aria-expanded', String(open));
 navigation.classList.toggle('is-open', open);
});
navigation.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
 menu.setAttribute('aria-expanded', 'false'); navigation.classList.remove('is-open');
}));
document.addEventListener('keydown', e => {
 if (e.key === 'Escape' && navigation.classList.contains('is-open')) {
  menu.setAttribute('aria-expanded', 'false'); navigation.classList.remove('is-open'); menu.focus();
 }
});
}

document.querySelectorAll('.mobile-menu').forEach(details => {
 const summary = details.querySelector('summary');
 details.addEventListener('toggle', () => {
  summary.setAttribute('aria-expanded', String(details.open));
  summary.setAttribute('aria-label', details.open ? '메뉴 닫기' : '메뉴 열기');
 });
 details.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  details.open = false;
 }));
 document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && details.open) { details.open = false; summary.focus(); }
 });
 document.addEventListener('click', e => {
  if (details.open && !details.contains(e.target)) details.open = false;
 });
});
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
 const filter = button.dataset.filter;
 document.querySelectorAll('[data-filter]').forEach(b => {
  const active = b === button; b.classList.toggle('selected', active); b.setAttribute('aria-pressed', String(active));
 });
 let count = 0;
 document.querySelectorAll('#lineup .game-card').forEach(card => {
  card.hidden = filter !== 'all' && card.dataset.category !== filter;
  if (!card.hidden) count++;
 });
 document.querySelector('#filter-result').textContent = `${button.textContent.trim()} 게임 ${count}개 표시`;
}));
const dialog = document.querySelector('.lightbox');
if (dialog) {
 const shots = Array.from(document.querySelectorAll('.gallery-open'));
 const picture = dialog.querySelector('img');
 const caption = dialog.querySelector('p');
 const close = dialog.querySelector('.lightbox-close');
 let active = 0;
 const controls = document.createElement('div');
 controls.className = 'ek-view-nav';
 controls.innerHTML = '<button type="button" aria-label="이전 사진">‹</button><span></span><button type="button" aria-label="다음 사진">›</button>';
 dialog.classList.add('ek-view');
 dialog.setAttribute('aria-label', '게임 화면 확대');
 caption.setAttribute('aria-live', 'polite');
 dialog.append(controls);
 const count = controls.querySelector('span');
 function show(index) {
  active = (index + shots.length) % shots.length;
  const button = shots[active];
  picture.alt = button.dataset.caption || button.querySelector('img').alt;
  picture.src = button.dataset.image;
  caption.textContent = picture.alt;
  count.textContent = (active + 1) + ' / ' + shots.length;
 }
 shots.forEach((button,index) => button.addEventListener('click', () => {
  show(index);
  dialog.showModal();
  document.body.classList.add('lightbox-open');
 }));
 controls.firstElementChild.addEventListener('click', () => show(active - 1));
 controls.lastElementChild.addEventListener('click', () => show(active + 1));
 dialog.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
   e.preventDefault();
   show(active + (e.key === 'ArrowRight' ? 1 : -1));
  }
 });
 let touch;
 picture.addEventListener('touchstart', e => {
  touch = e.touches.length === 1 ? e.touches[0] : null;
 }, {passive:true});
 picture.addEventListener('touchend', e => {
  if (!touch || e.touches.length || window.visualViewport?.scale > 1) return;
  const dx = touch.clientX - e.changedTouches[0].clientX;
  const dy = touch.clientY - e.changedTouches[0].clientY;
  if (Math.abs(dx) > Math.max(45,Math.abs(dy)*1.4)) show(active + Math.sign(dx));
  touch = null;
 }, {passive:true});
 close.addEventListener('click', () => dialog.close());
 dialog.addEventListener('click', e => {
  if (e.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
 });
 dialog.addEventListener('close', () => document.body.classList.remove('lightbox-open'));
}

document.querySelectorAll('.ek-album').forEach(album => {
 const track = album.querySelector('.ek-track');
 const pager = album.querySelector('.ek-pager');
 function update() {
  const max = track.scrollWidth - track.clientWidth;
  pager.hidden = max <= 2;
  pager.firstElementChild.disabled = track.scrollLeft <= 2;
  pager.lastElementChild.disabled = track.scrollLeft >= max - 2;
 }
 pager.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
  const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
  track.scrollBy({left: Number(button.dataset.step) * step});
 }));
 track.addEventListener('scroll',update,{passive:true});
 new ResizeObserver(update).observe(track);
 update();
});
