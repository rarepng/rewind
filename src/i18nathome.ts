import { de } from './de';

type Lang = 'en' | 'de';

const root = document.documentElement;
let english = new Map<HTMLElement, string>();

function apply(lang: Lang) {
  for (const [el, en] of english) {
    el.innerHTML = lang === 'de' ? (de[el.dataset.i18n ?? ''] ?? en) : en;
  }
  root.lang = lang;
  for (const btn of document.querySelectorAll<HTMLElement>('[data-lang]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
  }
  document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
}

function setLang(lang: Lang) {
  if (lang === root.lang) return;
  try {
    localStorage.setItem('lang', lang);
  } catch {
  }
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (document.startViewTransition && !reduceMotion) {
    document.startViewTransition(() => apply(lang));
  } else {
    apply(lang);
  }
}

export function initI18n() {
  english = new Map(
    [...document.querySelectorAll<HTMLElement>('[data-i18n]')].map(
      (el): [HTMLElement, string] => [el, el.innerHTML],
    ),
  );
  for (const btn of document.querySelectorAll<HTMLElement>('[data-lang]')) {
    btn.addEventListener('click', () => setLang(btn.dataset.lang === 'de' ? 'de' : 'en'));
  }
  apply(root.lang === 'de' ? 'de' : 'en');
}