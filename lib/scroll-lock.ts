/**
 * Freeze the page behind an overlay (menu, cart drawer). Works with or without
 * Lenis: it stops the smooth-scroll loop and pins the body.
 */
let locks = 0;

export function lockScroll() {
  locks += 1;
  if (locks > 1) return;
  window.__lenis?.stop();
  document.documentElement.style.setProperty("--scrollbar-gap", `${window.innerWidth - document.documentElement.clientWidth}px`);
  document.body.dataset.scrollLocked = "true";
  document.body.style.overflow = "hidden";
  document.body.style.paddingRight = "var(--scrollbar-gap)";
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks > 0) return;
  window.__lenis?.start();
  delete document.body.dataset.scrollLocked;
  document.body.style.overflow = "";
  document.body.style.paddingRight = "";
}
