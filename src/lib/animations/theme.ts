import { qs } from "@/lib/utils/dom";

type Theme = "light" | "dark";
type ThemeListener = (theme: Theme) => void;
const listeners = new Set<ThemeListener>();

export const getTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
export const onThemeChange = (fn: ThemeListener) => listeners.add(fn);

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem("theme", theme); } catch { /* modo privado */ }
  qs('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#111217" : "#f4f3ee");
  listeners.forEach((fn) => fn(theme));
}

/** Cambio de tema con un círculo que crece desde el botón (View Transitions API). */
export function initTheme() {
  const btn = qs<HTMLButtonElement>("[data-theme-toggle]");
  if (!btn) return;

  const sync = () => btn.setAttribute("aria-label", getTheme() === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
  sync();

  btn.addEventListener("click", () => {
    const next: Theme = getTheme() === "dark" ? "light" : "dark";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!document.startViewTransition || reduce) { apply(next); sync(); return; }

    const r = btn.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const transition = document.startViewTransition(() => { apply(next); sync(); });
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 700, easing: "cubic-bezier(.22,1,.36,1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  });
}
