import type Lenis from 'lenis';

let lenisInstance: Lenis | null = null;

export function setLenisInstance(instance: Lenis | null) {
  lenisInstance = instance;
}

export function scrollToTarget(targetId: string) {
  const el = document.querySelector(targetId) as HTMLElement | null;
  if (!el) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(el, { duration: 1.0 });
  } else {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

export function scrollToTop() {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { duration: 1.0 });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
