import { shelfArt } from './bottle-art.js';

const API = 'https://nqnigdqkcvrziwcbgily.supabase.co/rest/v1/rpc/get_shared_shelf';
// The app's public key. It is meant to be seen; the database decides what it may read.
const KEY = 'sb_publishable_UpINaQssccF9gF-PNo0ZwA_Ult0KxoF';

const $ = (id) => document.getElementById(id);
let turn = 0;

function make(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

function say(title, note, canRetry) {
  $('title').textContent = title;
  $('note').textContent = note;
  $('retry').hidden = !canRetry;
  $('shelf').hidden = true;
  $('shelf').replaceChildren();
  $('credits').hidden = true;
  document.title = 'A shelf on Pour Picks';
}

function svg(markup) {
  const el = document.importNode(new DOMParser().parseFromString(markup, 'image/svg+xml').documentElement, true);
  el.setAttribute('aria-hidden', 'true');
  return el;
}

function stars(value) {
  const star = 'M7 0.8l1.9 4 4.3.6-3.1 3 .7 4.4L7 10.7l-3.8 2.1.7-4.4-3.1-3 4.3-.6z';
  let out = '';
  for (let i = 0; i < 5; i++) {
    const part = Math.max(0, Math.min(1, value - i));
    out += `<g transform="translate(${i * 16} 0)"><path d="${star}" fill="${part >= 0.75 ? '#C9A56C' : 'none'}" stroke="#C9A56C"/>`;
    if (part >= 0.25 && part < 0.75) out += `<path d="M7 0.8V10.7l-3.8 2.1.7-4.4-3.1-3 4.3-.6z" fill="#C9A56C"/>`;
    out += '</g>';
  }
  const el = svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 78 14">${out}</svg>`);
  el.setAttribute('class', 'stars');
  el.setAttribute('role', 'img');
  el.setAttribute('aria-label', `${value} out of 5 stars`);
  el.removeAttribute('aria-hidden');
  return el;
}

function tile(b, art) {
  const li = make('li');
  const wall = make('div', 'wall');
  const words = make('div', 'words');
  words.append(make('p', 'name', b.name));
  // The maker only when the name does not already say it.
  const maker = b.maker && !b.name.toLowerCase().includes(b.maker.toLowerCase()) ? b.maker : null;
  const line = [maker, b.proof ? `${Number(b.proof)}\u00a0proof` : null, b.age ? `${Number(b.age)}\u00a0years` : null]
    .filter(Boolean)
    .join(' · ');
  if (line) words.append(make('p', 'line', line));
  if (b.stars) words.append(stars(Number(b.stars)));
  const drawn = () => svg(art);
  if (b.photo) {
    const img = make('img');
    const credit = b.credit ? make('p', 'credit', `Photo: ${b.credit}`) : null;
    img.alt = '';
    img.loading = 'lazy';
    img.addEventListener('error', () => {
      img.replaceWith(drawn());
      credit?.remove();
    });
    img.src = b.photo;
    wall.append(img);
    if (credit) words.append(credit);
  } else {
    wall.append(drawn());
  }
  li.append(wall, words);
  return li;
}

function show(shelf) {
  const n = shelf.bottles.length;
  const title = shelf.name || 'A shelf on Pour Picks';
  $('title').textContent = title;
  document.title = shelf.name ? `${shelf.name} on Pour Picks` : title;
  $('note').textContent = n === 0 ? 'No bottles on this shelf yet.' : n === 1 ? '1 bottle' : `${n} bottles`;
  $('retry').hidden = true;
  const art = shelfArt(shelf.bottles, 'Baskerville, Georgia, serif');
  $('shelf').replaceChildren(...shelf.bottles.map((b, i) => tile(b, art[i])));
  $('shelf').hidden = n === 0;
  const drawn = shelf.bottles.some((b) => !b.photo);
  $('credits').textContent = drawn ? "Drawn bottles stand in where we don't have a photo. They aren't the real labels." : '';
  $('credits').hidden = !drawn;
}

async function load() {
  const mine = ++turn;
  const key = location.hash.slice(1);
  $('report').href =
    'mailto:support@pourpicks.app?subject=A%20shared%20shelf&body=' + encodeURIComponent(`\n\nThe page: ${location.href}`);
  let shelf = null;
  if (/^[0-9a-f]{32}$/.test(key)) {
    try {
      const res = await fetch(API, {
        method: 'POST',
        cache: 'no-store',
        credentials: 'omit',
        headers: { apikey: KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_key: key }),
      });
      if (!res.ok) throw new Error(String(res.status));
      shelf = await res.json();
    } catch {
      // Clears whatever was on screen too: we cannot tell if the page is still on.
      if (mine === turn) say('We could not load this shelf', 'Check your connection and try again.', true);
      return;
    }
  }
  if (mine !== turn) return;
  if (shelf) show(shelf);
  else say('This shelf is not available', 'It was turned off, or part of the link is missing. Ask the person who sent it.', false);
}

$('retry').addEventListener('click', load);
addEventListener('hashchange', load);
// Coming back to an old tab asks again, so a page that was turned off goes away.
addEventListener('pageshow', (e) => e.persisted && load());
document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && load());
load();
