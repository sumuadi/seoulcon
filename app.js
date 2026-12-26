/* ============================================================
   이미지 설정 — 이미지가 오면 여기만 고치면 된다
   ============================================================ */
const CONFIG = {
  hero: 'images/hero.jpg', // 모델 컷 (비우면 그라데이션 배경)
  version: ''          // 이미지를 교체했는데 예전 것이 보이면 '2', '3'... 으로 올린다
};
// 제품 설명 문구는 data.js, 제품 사진은 images/toner-hero.jpg, images/toner-1.jpg ... 를 바꾸면 된다

/* ============================================================
   언어 정보
   ============================================================ */
const LANGS = {
  ko: { htmlLang: 'ko', pick: '제품을 선택하세요', toner: '토너', serum: '세럼', cream: '크림' },
  en: { htmlLang: 'en', pick: 'Choose a product', toner: 'Toner', serum: 'Serum', cream: 'Cream' },
  zh: { htmlLang: 'zh-CN', pick: '请选择产品', toner: '爽肤水', serum: '精华', cream: '面霜' },
  ja: { htmlLang: 'ja', pick: '製品を選んでください', toner: 'トナー', serum: 'セラム', cream: 'クリーム' }
};
const PRODUCTS = ['toner', 'serum', 'cream'];

/* ============================================================
   화면 제어
   ============================================================ */
const $ = (id) => document.getElementById(id);
const home = $('home');
const menu = $('menu');
const viewer = $('viewer');
const detail = $('detail');

let currentLang = null;
let currentProduct = null;

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function withVersion(src) {
  return CONFIG.version ? src + '?v=' + encodeURIComponent(CONFIG.version) : src;
}

/* 로고 이미지가 없으면 글자로 대체 */
document.querySelectorAll('.logo-img').forEach((img) => {
  const fail = () => img.parentElement.classList.add('no-logo');
  if (img.complete && img.naturalWidth === 0) fail();
  else img.addEventListener('error', fail);
});

/* 첫 화면 모델 컷 */
function setupHero() {
  if (!CONFIG.hero) return;
  const img = new Image();
  img.alt = '';
  img.decoding = 'async';
  img.fetchPriority = 'high';
  img.onerror = () => img.remove(); // 실패하면 그라데이션 배경이 보인다
  img.src = withVersion(CONFIG.hero);
  $('homeBg').appendChild(img);
}

/* 긴 제품명(중국어·일본어)의 줄바꿈 위치 */
const breakable = (t) => esc(t).replace(/(チャー|锁水保湿|润锁水)(?=ロ|安|面)/g, '$1\u200b');

function buildDetail(lang, k) {
  const L = DATA[lang];
  const d = L[k];
  const badges = L.badges.slice(0, 3).concat([d.badge4 || L.badges[3]]);
  const next = PRODUCTS[(PRODUCTS.indexOf(k) + 1) % PRODUCTS.length];
  const img = (n, cls) => '<img class="' + cls + '" src="' + withVersion('images/' + k + '-' + n + '.jpg') + '" alt="">';
  let photos = '';
  for (let i = 1; i <= PHOTOS[k]; i++) photos += img(i, '');

  detail.innerHTML =
    '<section class="hero">' + img('hero', 'hero-img') + '</section>' +
      '<div class="hero-text"><h2>' + breakable(d.name) + '</h2><span>' + esc(d.size) + '</span></div>' +
    '<section class="intro"><p class="tag">' + esc(d.tag) + '</p><h3>' + breakable(d.line) + '</h3><p>' + esc(d.lead) + '</p></section>' +
    '<section class="figs">' + (d.clinical ? '<h3>' + esc(d.clinical) + '</h3>' : '') +
      '<div>' + d.figs.map((f) => '<p><b>' + esc(f[0]) + '</b>' + esc(f[1]) + '</p>').join('') + '</div></section>' +
    '<div class="photos">' + photos + '</div>' +
    '<ul class="feats">' + d.feats.map((f, i) =>
      '<li>' + (f[2] ? '<span class="ppm' + (k === 'serum' && i === 0 ? ' serum-b5' : '') + '">' + esc(f[2]) + '</span>' : '') +
      '<h3>' + esc(f[0]) + '</h3><p>' + esc(f[1]) + '</p></li>').join('') + '</ul>' +
    '<ul class="badges">' + badges.map((b) => '<li><b>' + esc(b[0]) + '</b>' + esc(b[1]) + '</li>').join('') + '</ul>' +
    '<a class="next" href="#' + lang + '-' + next + '"><img src="images/' + next + '.png" alt="">' +
      '<span>' + breakable(L[next].name) + '</span>' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a>';

  detail.querySelector('.next').addEventListener('click', (e) => {
    e.preventDefault();
    swap(lang + '-' + next);
  });
}

/* ============================================================
   화면 이동
   주소: (없음) 첫 화면 / #ko 제품 선택 / #ko-toner 슬라이드
   언어와 제품을 바꿔도 기록을 쌓지 않아서, 뒤로 가기는 항상
   슬라이드 → 제품 선택 → 첫 화면 순서로 움직인다
   ============================================================ */
function parse(hash) {
  const [lang, product] = hash.replace('#', '').toLowerCase().split('-');
  if (!LANGS[lang]) return { level: 0, lang: null, product: null };
  if (!PRODUCTS.includes(product)) return { level: 1, lang, product: null };
  return { level: 2, lang, product };
}
function trail() {
  return (history.state && history.state.trail) || [parse(location.hash).level];
}
function urlOf(hash) {
  return hash ? '#' + hash : location.pathname + location.search;
}
function open(hash) {           // 다음 화면으로
  history.pushState({ trail: trail().concat(parse(hash).level) }, '', urlOf(hash));
  render();
}
function swap(hash) {           // 같은 자리에서 교체
  const t = trail().slice(0, -1).concat(parse(hash).level);
  history.replaceState({ trail: t }, '', urlOf(hash));
  render();
}
function backTo(level, hash) {  // 이전 화면으로
  const t = trail();
  const at = t.lastIndexOf(level);
  if (at >= 0 && at < t.length - 1) history.go(at - (t.length - 1));
  else swap(hash);
}

document.querySelectorAll('.flag-btn').forEach((a) => {
  a.addEventListener('click', (e) => { e.preventDefault(); open(a.dataset.lang); });
});
document.querySelectorAll('.pick-btn').forEach((a) => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    open(currentLang + '-' + a.dataset.product);
  });
});
document.querySelectorAll('.tab').forEach((b) => {
  b.addEventListener('click', () => {
    if (b.dataset.product === currentProduct) return;
    swap(currentLang + '-' + b.dataset.product);
  });
});
document.querySelectorAll('.lang-nav button').forEach((b) => {
  b.addEventListener('click', () => {
    if (b.dataset.lang === currentLang) return;
    swap(b.dataset.lang + (currentProduct ? '-' + currentProduct : ''));
  });
});
document.querySelectorAll('.top-logo').forEach((a) => {
  a.addEventListener('click', (e) => { e.preventDefault(); backTo(0, ''); });
});
$('backBtn').addEventListener('click', () => backTo(1, currentLang));

function render() {
  const { level, lang, product } = parse(location.hash);
  currentLang = lang;
  currentProduct = product;
  const wasHidden = viewer.hidden;
  home.hidden = level !== 0;
  menu.hidden = level !== 1;
  viewer.hidden = level !== 2;
  document.documentElement.lang = lang ? LANGS[lang].htmlLang : 'ko';
  if (!lang) return;

  const L = LANGS[lang];
  document.querySelectorAll('.lang-nav button').forEach((b) => {
    b.setAttribute('aria-current', b.dataset.lang === lang ? 'true' : 'false');
  });

  if (level === 1) {
    $('pickTitle').textContent = L.pick;
    document.querySelectorAll('.pick-btn').forEach((a) => {
      const k = a.dataset.product;
      a.href = '#' + lang + '-' + k;
      a.querySelector('.pick-name').textContent = breakable(DATA[lang][k].name);
    });
    return;
  }

  document.querySelectorAll('.tab').forEach((b) => {
    b.textContent = L[b.dataset.product];
    b.setAttribute('aria-current', b.dataset.product === product ? 'true' : 'false');
  });
  // 같은 제품에서 언어만 바꾸면 보던 위치 유지, 제품이 바뀌면 맨 위로
  const same = viewer.dataset.product === product && !wasHidden;
  const ratio = same ? detail.scrollTop / Math.max(1, detail.scrollHeight - detail.clientHeight) : 0;
  viewer.dataset.product = product;
  buildDetail(lang, product);
  const shop = SHOP[lang];
  $('buy').hidden = !(shop && shop[product]);
  if (shop && shop[product]) {
    $('buyLink').href = shop[product];
    $('buyLabel').textContent = shop.label;
  }
  detail.scrollTop = ratio * (detail.scrollHeight - detail.clientHeight);
}

/* 뒤로 가기: 그사이 언어를 바꿨으면 바꾼 언어로 제품 선택 화면을 보여준다 */
window.addEventListener('popstate', () => {
  const before = currentLang;
  const now = parse(location.hash);
  if (before && now.lang && now.lang !== before) {
    swap(before + (now.product ? '-' + now.product : ''));
  } else {
    render();
  }
});

setupHero();
render();
