import type Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";
import { qs, qsa } from "@/lib/utils/dom";

/** Nav que se oculta al bajar, reaparece al subir y gana fondo tras el hero. */
export function initNav(lenis: Lenis | null) {
  const nav = qs("[data-nav]");
  if (!nav) return;

  let hidden = false;
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
      const y = self.scroll();
      nav.classList.toggle("is-solid", y > 40);
      const shouldHide = self.direction === 1 && y > 300;
      if (shouldHide !== hidden) {
        hidden = shouldHide;
        gsap.to(nav, { yPercent: hidden ? -100 : 0, duration: 0.5, ease: "power3.out" });
      }
    },
  });

  initMobileMenu(lenis);
}

function initMobileMenu(lenis: Lenis | null) {
  const burger = qs<HTMLButtonElement>("[data-burger]");
  const menu = qs("[data-mobile-menu]");
  if (!burger || !menu) return;

  const tl = gsap.timeline({ paused: true })
    .set(menu, { visibility: "visible" })
    .to(menu, { clipPath: "circle(150% at calc(100% - 40px) 36px)", duration: 0.9, ease: "expo.inOut" })
    .from(menu.children, { y: 50, opacity: 0, stagger: 0.05, duration: 0.6 }, "-=0.4");

  const setOpen = (open: boolean) => {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    menu.setAttribute("aria-hidden", String(!open));
    if (open) { tl.timeScale(1).play(); lenis?.stop(); }
    else { tl.timeScale(1.6).reverse(); lenis?.start(); }
  };

  burger.addEventListener("click", () => setOpen(burger.getAttribute("aria-expanded") !== "true"));
  qsa("a", menu).forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
}
