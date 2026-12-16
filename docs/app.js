'use strict';

const find = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const english = new URL(location.href).searchParams.get('lang') === 'en';
const localize = (ru, en) => english ? en : ru;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const language = find('#language');
const header = find('header');
const menu = find('.menu');
const lightbox = find('#lightbox');
const lightboxImg = find('#lightbox-img');
const lightboxOpen = find('#lightbox-open');
const lightboxCaption = find('#lightbox-caption');
const demo = find('#demo');
const shotLink = find('#shot-link');
const tabs = all('[role="tab"]');
const profile = find('#profile');

if (english) {
  document.documentElement.lang = 'en';
  document.title = 'SlimeFPS — FPS optimizer for Slime Rancher 2';
  all('[data-en]').forEach(el => { el.textContent = el.dataset.en; });
  all('[data-label]').forEach(el => el.setAttribute('aria-label', el.dataset.label));
  all('[data-alt]').forEach(el => { el.alt = el.dataset.alt; });
  language.textContent = 'RU';
  language.lang = 'ru';
  language.setAttribute('aria-label', 'Русский');
}

function languageURL() {
  const url = new URL(location.href);
  if (english) url.searchParams.delete('lang');
  else url.searchParams.set('lang', 'en');
  language.href = url.href;
}
languageURL();
window.addEventListener('hashchange', languageURL);

function setMenu(open) {
  header.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(!header.classList.contains('open')));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && header.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
header.addEventListener('focusout', e => {
  if (!header.contains(e.relatedTarget)) setMenu(false);
});

const entries = {
  upscale: [
    'media/showcase-upscale.webp',
    localize('Окно F8 · вкладка «Апскейл»', 'F8 window · Upscale tab'),
    localize(
      'Выбирай NVIDIA DLSS / DLAA, AMD FSR 2 / Native AA, STP или TAAU с масштабом 50–100% и резкостью. Сжимается только 3D-камера — HUD и шрифты остаются на 100% нативно чёткими. Встроенный режим «Чистые кадры FG» убирает Motion Blur, DoF и зернистость для Smooth Motion / AFMF 2 / Lossless Scaling.',
      'Choose NVIDIA DLSS / DLAA, AMD FSR 2 / Native AA, STP or TAAU with 50–100% scaling and sharpness. Only the 3D camera scales — HUD and fonts stay 100% native sharp. Built-in FG Clean Frames disables Motion Blur, DoF and film grain for Smooth Motion, AFMF 2 and Lossless Scaling.'
    )
  ],
  hdrp: [
    localize('media/showcase-culling.webp', 'media/showcase-lang.webp'),
    localize('Окно F8 · вкладка «Сцена / HDRP»', 'F8 window · Scene / HDRP tab'),
    localize(
      'Отключай по отдельности 12 тяжёлых проходов Unity 6 HDRP RenderGraph FrameSettings (SSR, SSAO, SSGI, контакт-тени, светопропускание, объёмный свет и облака, декали, искажения, PostFX Lite, Bloom, пробы отражений), а также объёмный туман, каскады теней и тени дальних ламп и травы.',
      'Individually cull 12 heavy Unity 6 HDRP RenderGraph FrameSettings passes (SSR, SSAO, SSGI, contact shadows, light transmission, volumetrics, clouds, decals, distortion, PostFX Lite, Bloom and reflection probes), plus volumetric fog, shadow cascades and distant light/grass shadows.'
    )
  ],
  ranch: [
    'media/showcase-culling.webp',
    localize('Окно F8 · «Сцена / HDRP» → Ранчо и актёры', 'F8 window · Scene / HDRP → Ranch & Actors'),
    localize(
      'Снижай нагрузку на процессор в плотных загонах без пер-кадровых FindObjectsOfType: ступенчатое замедление дальних аниматоров (16–50 м), сон и снятие теней с дальних плортов и фильтр частиц с жёсткой защитой эффектов Варров, порталов и Classic Slimes.',
      'Relieve CPU load on packed ranches without per-frame FindObjectsOfType: stepped distance throttling for animators (16–50 m), sleep and shadow culling for loose distant plorts, and a particle filter that protects Tarr, portal, hazard and Classic Slimes effects.'
    )
  ],
  autofps: [
    'media/showcase-hud.webp',
    localize('Окно F8 · вкладка «Авто-FPS» и шапка окна', 'F8 window · Auto-FPS tab & window header'),
    localize(
      'Задай цель 60, 90, 120 или 144 FPS: контроллер с гистерезисом плавно переключает тиры T1–T4 без дёрганья и ставится на паузу в меню. Кольцевой буфер на 240 кадров без аллокаций выводит Avg FPS, честный 1% Low, P99/Max мс и активный тир в компактный HUD.',
      'Set a 60, 90, 120 or 144 FPS target: a hysteresis state machine steps smoothly across tiers T1–T4 without ping-ponging and pauses in menus. A zero-allocation 240-frame ring buffer displays Avg FPS, true 1% Low, P99/Max ms and active tier in a compact HUD pill.'
    )
  ],
  lang: [
    'media/showcase-lang.webp',
    localize('Шапка окна F8 · 9 языков и Lycoreia SDK v1', 'F8 window header · 9 languages & Lycoreia SDK v1'),
    localize(
      'Полный интерфейс на RU, EN, FR, DE, ES, ZH, JA, KO и PT с CJK-типографикой, автоопределением локали ОС/регионов (en-GB, zh-Hans; #1, спасибо @Akiba275) и кнопкой переключения языка в 1 клик прямо в шапке F8 (language.cfg). В коопе Lycoreia 2.2.0-rc1 мод держит не ниже 30 FPS в фоне и не перехватывает F8 поверх чата и меню.',
      'Full UI in RU, EN, FR, DE, ES, ZH, JA, KO and PT with CJK typography, hardened OS/regional locale auto-detection (en-GB, zh-Hans; #1, thanks @Akiba275) and a 1-click language switcher right in the F8 header (saved to language.cfg). In Lycoreia 2.2.0-rc1 co-op, it keeps at least 30 FPS when minimized and yields F8 to chat and co-op overlays.'
    )
  ]
};

let current;
function select(tab) {
  const key = tab.dataset.feature;
  if (current === key) return;
  const initial = !current;
  current = key;
  tabs.forEach(other => {
    other.setAttribute('aria-selected', String(other === tab));
    other.tabIndex = other === tab ? 0 : -1;
  });
  profile.setAttribute('aria-labelledby', tab.id);
  const name = tab.getAttribute('aria-label');
  const [imgSrc, whereText, tipText] = entries[key];
  find('#name').textContent = name;
  find('#where').textContent = whereText;
  find('#tip').textContent = tipText;
  demo.src = imgSrc;
  demo.alt = name;
  shotLink.href = imgSrc;
  if (!initial && !reduceMotion.matches) {
    find('.entry').animate([{ opacity: .3, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 240 });
    demo.animate([{ opacity: .45, transform: 'scale(.99)' }, { opacity: 1, transform: 'none' }], { duration: 240 });
  }
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => select(tab));
  tab.addEventListener('keydown', e => {
    const dest = { ArrowLeft: (i + tabs.length - 1) % tabs.length, ArrowRight: (i + 1) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
    if (dest === undefined) return;
    e.preventDefault();
    tabs[dest].focus();
    select(tabs[dest]);
  });
});
select(tabs[0]);

if (lightbox && typeof lightbox.showModal === 'function') {
  all('[data-lightbox]').forEach(link => link.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const img = link.querySelector('img');
    lightboxImg.src = link.href;
    lightboxImg.alt = img ? img.alt : '';
    lightboxOpen.href = link.href;
    lightboxCaption.textContent = (img && img.alt) || localize('Внутриигровой кадр 1080p HDRP', 'In-game screenshot');
    lightbox.showModal();
  }));
  find('#close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) lightbox.close();
  });
}

const scene = find('.scenery img');
const desktop = matchMedia('(min-width: 1101px) and (prefers-reduced-motion: no-preference)');
let scheduled = false;
function depth() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    const fraction = Math.min(1, Math.max(0, scrollY / innerHeight));
    scene.style.transform = desktop.matches ? 'scale(' + (1 + .065 * fraction) + ')' : '';
    scheduled = false;
  });
}
window.addEventListener('scroll', depth, { passive: true });
desktop.addEventListener('change', depth);
