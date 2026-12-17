"use client";
export const loop = (i, count) => (i + count) % count;
export const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)");

export function animate(el, cls = "swap") {
  if (!el) return;
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}

export function swipe(el, change) {
  if (!el) return;
  let start;
  el.addEventListener(
    "touchstart",
    (e) => (start = e.touches[0]),
    { passive: true }
  );
  el.addEventListener(
    "touchend",
    (e) => {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) change(dx < 0 ? 1 : -1);
      start = null;
    },
    { passive: true }
  );
}

export function openPanel(id) {
  const dialog = document.getElementById(id);
  if (!dialog || typeof dialog.showModal !== "function") return;
  if (!dialog.open) dialog.showModal();
  document.dispatchEvent(new CustomEvent("fw:opened", { detail: id }));
}
