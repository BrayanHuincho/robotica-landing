import { gsap } from "./gsap";
import { qs, qsa } from "@/lib/utils/dom";

/** Preloader (~1.3 s): la tuerca entra girando, las letras rebotan y el telón amarillo sube. */
export function runPreloader(reduce: boolean, onReveal?: () => void): Promise<void> {
  const loader = qs("[data-loader]");
  const icon = qs("[data-loader-icon]");
  const letters = qsa("[data-loader-letter]");

  const finish = () => {
    loader?.remove();
    document.body.classList.remove("is-loading");
  };

  if (!loader || !icon || reduce || window.matchMedia("(pointer: coarse)").matches) {
    finish();
    onReveal?.();
    return Promise.resolve();
  }

  // Espera a las fuentes (con tope) para que SplitText mida bien.
  const fonts = Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 900))]);

  return new Promise((resolve) => {
    const tl = gsap.timeline({ onComplete: () => { finish(); resolve(); } });
    tl.from(icon, { scale: 0, rotate: -240, duration: 0.6, ease: "back.out(1.8)" })
      .from(letters, { yPercent: 110, stagger: 0.045, duration: 0.45, ease: "back.out(2)" }, 0.12)
      .add(() => { tl.pause(); fonts.then(() => tl.resume()); })
      .to(icon, { rotate: 120, duration: 0.35, ease: "power2.in" }, "+=0.12")
      .to([icon, ...letters], { y: -24, opacity: 0, stagger: 0.025, duration: 0.25, ease: "power2.in" }, "<0.05")
      .to(loader, { yPercent: -100, duration: 0.65, ease: "power4.inOut" }, "-=0.05")
      .add(() => onReveal?.(), "<0.15");
  });
}
