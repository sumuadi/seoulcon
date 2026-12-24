/* ============================================================
   이미지 설정 — 이미지가 오면 여기만 고치면 된다
   ============================================================ */
const CONFIG = {
  hero: '',            // 모델 컷이 오면 'images/hero.jpg'
  slides: {            // 언어별 슬라이드 장수. 0이면 임시 문구를 표시
    ko: 0,
    en: 0,
    zh: 0,
    ja: 0
  },
  version: ''          // 이미지를 교체했는데 예전 것이 보이면 '2', '3'... 으로 올린다
};
// 장수가 5면 images/ko-1.jpg ~ images/ko-5.jpg를 순서대로 표시

/* ============================================================
   언어 정보
   ============================================================ */
const LANGS = {
  ko: { htmlLang: 'ko' },
  en: { htmlLang: 'en' },
  zh: { htmlLang: 'zh-CN' },
  ja: { htmlLang: 'ja' }
};

/* ============================================================
   임시 문구 (번역 슬라이드 이미지가 오기 전까지 표시)
   외국어는 초안 — 공개 전 검수 필요
   cls: 카드 배경 (intro/toner/serum/cream/all)
   ============================================================ */
const TEXT = {
  ko: [
    { cls: 'intro', title: '맑은 빛을 되찾는 안티칙칙 스킨케어',
      desc: '스무아디는 해양 유래 성분과 더마 기술로 칙칙해 보이는 피부를 케어합니다.',
      points: ['앰플 토너 300ml', '리커버리 세럼 30ml', '모이스쳐 크림 100ml'] },
    { cls: 'toner', title: '그린캐비어 모이스쳐 락인 앰플 토너', size: '300ml',
      num: '100,000 ppm+', label: '바다포도 유래 성분',
      points: ['속까지 촉촉한 고보습', '매일 넉넉하게 쓰는 대용량'] },
    { cls: 'serum', title: '마린-테카 B5 리커버리 세럼', size: '30ml',
      num: '15%', label: '덱스판테놀 고함량',
      points: ['속건조와 피부 장벽 케어', '끈적임 없는 발림성'] },
    { cls: 'cream', title: '그린캐비어 모이스쳐 락인 크림', size: '100ml',
      num: '100,000 ppm+', label: '바다포도 유래 성분',
      points: ['수분을 잠그는 마무리 보습', '넉넉한 100ml 대용량'] },
    { cls: 'all', title: '토너, 세럼, 크림 모두',
      num: '0.00', label: '피부 자극지수',
      points: ['미백·주름개선 이중 기능성', '무향, 무색소', '토너 → 세럼 → 크림 순서로 사용'] }
  ],
  en: [
    { cls: 'intro', title: 'Anti-dullness skincare that brings back clarity',
      desc: 'SUMUADI cares for dull-looking skin with marine-derived ingredients and derma technology.',
      points: ['Ampoule Toner 300 ml', 'Recovery Serum 30 ml', 'Moisture Cream 100 ml'] },
    { cls: 'toner', title: 'Green Caviar Moisture Lock In Ampoule Toner', size: '300 ml',
      num: '100,000 ppm+', label: 'sea grape-derived ingredient',
      points: ['Deep, lasting hydration', 'Generous size for everyday use'] },
    { cls: 'serum', title: 'Marine-Teca B5 Recovery Serum', size: '30 ml',
      num: '15%', label: 'dexpanthenol (provitamin B5)',
      points: ['Care for inner dryness and the skin barrier', 'Smooth, non-sticky finish'] },
    { cls: 'cream', title: 'Green Caviar Moisture Lock In Cream', size: '100 ml',
      num: '100,000 ppm+', label: 'sea grape-derived ingredient',
      points: ['Locks in moisture as the last step', 'Generous 100 ml size'] },
    { cls: 'all', title: 'Toner, serum and cream all share',
      num: '0.00', label: 'skin irritation index',
      points: ['Dual function: brightening and wrinkle care', 'No fragrance, no colorants', 'Use in order: toner → serum → cream'] }
  ],
  zh: [
    { cls: 'intro', title: '告别暗沉，找回清透光采',
      desc: 'SUMUADI 以海洋来源成分与皮肤科学技术，护理暗沉肌肤。',
      points: ['安瓶爽肤水 300ml', '修护精华 30ml', '保湿面霜 100ml'] },
    { cls: 'toner', title: '绿鱼子锁水保湿安瓶爽肤水', size: '300ml',
      num: '100,000 ppm+', label: '海葡萄来源成分',
      points: ['深层高效保湿', '大容量，每天安心用'] },
    { cls: 'serum', title: 'Marine-Teca B5 修护精华', size: '30ml',
      num: '15%', label: '高含量右泛醇（维生素原B5）',
      points: ['护理肌底干燥与皮肤屏障', '质地清爽不黏腻'] },
    { cls: 'cream', title: '绿鱼子锁水保湿面霜', size: '100ml',
      num: '100,000 ppm+', label: '海葡萄来源成分',
      points: ['护肤最后一步，牢牢锁住水分', '100ml 大容量'] },
    { cls: 'all', title: '爽肤水、精华、面霜共同特点',
      num: '0.00', label: '皮肤刺激指数',
      points: ['美白与改善皱纹双重功效', '无香料、无色素', '使用顺序：爽肤水 → 精华 → 面霜'] }
  ],
  ja: [
    { cls: 'intro', title: 'くすみに着目した、透明感スキンケア',
      desc: 'SUMUADIは海洋由来成分とダーマ技術で、くすみがちな肌をケアします。',
      points: ['アンプルトナー 300ml', 'リカバリーセラム 30ml', 'モイスチャークリーム 100ml'] },
    { cls: 'toner', title: 'グリーンキャビア モイスチャーロックイン アンプルトナー', size: '300ml',
      num: '100,000 ppm+', label: '海ぶどう由来成分',
      points: ['うるおい続く高保湿', '毎日たっぷり使える大容量'] },
    { cls: 'serum', title: 'マリンテカ B5 リカバリーセラム', size: '30ml',
      num: '15%', label: 'デクスパンテノール高配合',
      points: ['インナードライと肌バリアをケア', 'ベタつかない使い心地'] },
    { cls: 'cream', title: 'グリーンキャビア モイスチャーロックイン クリーム', size: '100ml',
      num: '100,000 ppm+', label: '海ぶどう由来成分',
      points: ['うるおいを閉じ込める仕上げの保湿', 'たっぷり100mlの大容量'] },
    { cls: 'all', title: 'トナー、セラム、クリーム共通',
      num: '0.00', label: '皮膚刺激指数',
      points: ['韓国の美白・シワ改善 二重機能性化粧品', '無香料・無着色', 'トナー → セラム → クリームの順に使用'] }
  ]
};

/* ============================================================
   화면 제어
   ============================================================ */
const $ = (id) => document.getElementById(id);
const home = $('home');
const viewer = $('viewer');
const track = $('track');
const counter = $('counter');
const prevBtn = $('prevBtn');
const nextBtn = $('nextBtn');

let currentLang = null;
let currentIndex = 0;   // 언어를 바꿔도 유지되는 장 번호 (0부터)
let slideCount = 0;
let cameFromHome = false; // 이 페이지 안에서 첫 화면 → 슬라이드로 들어왔는지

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

function cardHTML(s, i, total) {
  let h = '<div class="card-no">' + String(i + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0') + '</div>';
  h += '<h2>' + esc(s.title) + (s.size ? '<span class="card-size">' + esc(s.size) + '</span>' : '') + '</h2>';
  if (s.desc) h += '<p>' + esc(s.desc) + '</p>';
  if (s.num) {
    h += '<div class="figure"><span class="figure-num">' + esc(s.num) + '</span>' +
         '<span class="figure-label">' + esc(s.label) + '</span></div>';
  }
  if (s.points && s.points.length) {
    h += '<ul>' + s.points.map((p) => '<li>' + esc(p) + '</li>').join('') + '</ul>';
  }
  return h;
}

function buildSlides(lang) {
  const n = CONFIG.slides[lang] || 0;
  track.innerHTML = '';
  const frag = document.createDocumentFragment();

  if (n > 0) {
    for (let i = 1; i <= n; i++) {
      const slide = document.createElement('div');
      slide.className = 'slide';
      slide.setAttribute('role', 'group');
      slide.setAttribute('aria-label', i + ' / ' + n);
      const img = document.createElement('img');
      img.className = 'slide-img';
      img.alt = 'SUMUADI ' + i + ' / ' + n;
      img.width = 1080;
      img.height = 1350;
      img.decoding = 'async';
      if (i > 2) img.loading = 'lazy';
      img.src = withVersion('images/' + lang + '-' + i + '.jpg');
      slide.appendChild(img);
      frag.appendChild(slide);
    }
    slideCount = n;
  } else {
    const list = TEXT[lang];
    list.forEach((s, i) => {
      const slide = document.createElement('div');
      slide.className = 'slide';
      slide.setAttribute('role', 'group');
      slide.setAttribute('aria-label', (i + 1) + ' / ' + list.length);
      const card = document.createElement('article');
      card.className = 'card ' + s.cls;
      card.innerHTML = cardHTML(s, i, list.length);
      slide.appendChild(card);
      frag.appendChild(slide);
    });
    slideCount = list.length;
  }
  track.appendChild(frag);
}

function updateNav() {
  counter.textContent = (currentIndex + 1) + ' / ' + slideCount;
  prevBtn.disabled = currentIndex <= 0;
  nextBtn.disabled = currentIndex >= slideCount - 1;
}

/* 버튼으로 이동 중일 때는 스크롤 중간 위치로 장 번호를 덮어쓰지 않는다 */
let pendingTarget = null;
let pendingTimer = null;
function clearPending() {
  pendingTarget = null;
  if (pendingTimer) { clearTimeout(pendingTimer); pendingTimer = null; }
}

function goTo(i, smooth) {
  i = Math.max(0, Math.min(slideCount - 1, i));
  currentIndex = i;
  const left = i * track.clientWidth;
  if (smooth && 'scrollBehavior' in document.documentElement.style) {
    clearPending();
    pendingTarget = i;
    pendingTimer = setTimeout(clearPending, 900);
    track.scrollTo({ left, behavior: 'smooth' });
  } else {
    clearPending();
    track.scrollLeft = left;
  }
  updateNav();
}

/* 손가락이 닿으면 버튼 이동 대기 해제 */
track.addEventListener('touchstart', clearPending, { passive: true });
track.addEventListener('pointerdown', clearPending, { passive: true });

/* 손가락으로 넘겼을 때 현재 장 번호 갱신 */
let scrollTimer = null;
track.addEventListener('scroll', () => {
  if (scrollTimer) cancelAnimationFrame(scrollTimer);
  scrollTimer = requestAnimationFrame(() => {
    const w = track.clientWidth || 1;
    if (pendingTarget !== null) {
      if (Math.abs(track.scrollLeft - pendingTarget * w) < 2) clearPending();
      return;
    }
    const i = Math.round(track.scrollLeft / w);
    if (i !== currentIndex && i >= 0 && i < slideCount) {
      currentIndex = i;
      updateNav();
    }
  });
}, { passive: true });

prevBtn.addEventListener('click', () => goTo(currentIndex - 1, true));
nextBtn.addEventListener('click', () => goTo(currentIndex + 1, true));

track.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(currentIndex - 1, true); }
  if (e.key === 'ArrowRight') { e.preventDefault(); goTo(currentIndex + 1, true); }
});

/* 화면 회전·창 크기 변경 시 보던 장 유지 */
window.addEventListener('resize', () => {
  if (currentLang) goTo(currentIndex, false);
});

/* 첫 화면 국기 버튼 */
document.querySelectorAll('.flag-btn').forEach((a) => {
  a.addEventListener('click', () => { cameFromHome = true; currentIndex = 0; });
});

/* 상단 언어 전환 — 기록을 쌓지 않아서 뒤로 가기는 바로 첫 화면 */
document.querySelectorAll('.lang-nav button').forEach((b) => {
  b.addEventListener('click', () => {
    const lang = b.dataset.lang;
    if (lang === currentLang) return;
    location.replace('#' + lang);
  });
});

/* 로고 → 첫 화면 */
$('logoBtn').addEventListener('click', (e) => {
  e.preventDefault();
  if (cameFromHome) {
    history.back();               // 첫 화면 기록으로 돌아감 (hashchange 발생)
  } else {
    history.replaceState(null, '', location.pathname + location.search);
    render();
  }
});

function showHome() {
  currentLang = null;
  cameFromHome = false;
  viewer.hidden = true;
  home.hidden = false;
  document.documentElement.lang = 'ko';
}

function showLang(lang) {
  const keep = currentIndex;
  currentLang = lang;
  document.documentElement.lang = LANGS[lang].htmlLang;
  home.hidden = true;
  viewer.hidden = false;

  document.querySelectorAll('.lang-nav button').forEach((b) => {
    b.setAttribute('aria-current', b.dataset.lang === lang ? 'true' : 'false');
  });

  buildSlides(lang);
  goTo(keep, false);
  // 레이아웃이 잡힌 뒤 한 번 더 맞춤 (일부 인앱 브라우저 대응)
  requestAnimationFrame(() => goTo(currentIndex, false));
}

function render() {
  const lang = location.hash.replace('#', '').toLowerCase();
  if (LANGS[lang]) showLang(lang);
  else showHome();
}

window.addEventListener('hashchange', render);
setupHero();
render();
