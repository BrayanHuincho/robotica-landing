import { gsap, SplitText } from "./gsap";
import { bringToLife, wave } from "./robot";
import { qs, qsa } from "@/lib/utils/dom";

/** Entrada del hero: arranca mientras sube el telón del preloader. */
export function playHeroIntro() {
  const title = qs("[data-hero-title]");
  const photo = qs("[data-hero-photo]");
  const img = qs("[data-hero-img]");
  const robotWrap = qs("[data-hero-robot]");
  const robot = robotWrap?.querySelector<SVGSVGElement>("svg") ?? null;
  const bubble = qs("[data-hero-bubble]");

  if (robot) bringToLife(robot);

  const tl = gsap.timeline();
  if (title) {
    // autoSplit: si cambia el ancho, vuelve a partir las líneas sin romper el título.
    let first = true;
    SplitText.create(title, {
      type: "lines,words", mask: "lines", linesClass: "split-line", autoSplit: true,
      onSplit: (self) => {
        if (!first) return;
        first = false;
        return gsap.from(self.words, { yPercent: 115, stagger: 0.055, duration: 0.9, ease: "back.out(1.3)" });
      },
    });
  }
  tl.from(qsa("[data-hero-fade]"), { y: 24, opacity: 0, stagger: 0.08, duration: 0.8 }, 0.25)
    .from(qsa("[data-hero-fact]"), { y: 16, opacity: 0, scale: 0.85, stagger: 0.08, duration: 0.6, ease: "back.out(2)" }, 0.55);

  if (photo) tl.fromTo(photo, { clipPath: "inset(12% 8% 12% 8% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.2, ease: "expo.inOut", clearProps: "clipPath" }, 0);
  if (img) tl.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 1.6, ease: "expo.out" }, 0.1);

  tl.from(qsa("[data-hero-card]"), { scale: 0.6, opacity: 0, stagger: 0.12, duration: 0.7, ease: "back.out(2.2)" }, 0.7);

  if (robotWrap) {
    tl.from(robotWrap, { y: 110, rotation: -10, opacity: 0, duration: 0.9, ease: "back.out(1.7)" }, 0.55);
    if (bubble) tl.from(bubble, { scale: 0, opacity: 0, duration: 0.55, ease: "back.out(2.6)" }, 1.15);
    if (robot) tl.add(() => { wave(robot, 2); }, 1.05);
  }

  // Al pasar el mouse por Tornillo en el hero, saluda otra vez.
  robotWrap?.addEventListener("pointerenter", () => { if (robot && !gsap.isTweening(robot.querySelector("[data-wave]"))) wave(robot, 1); });
  return tl;
}

/** Títulos de sección: las líneas suben desde una máscara al entrar en pantalla. */
export function initTitleReveals() {
  qsa("[data-split]").forEach((el) => {
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 110,
          stagger: 0.1,
          duration: 0.9,
          ease: "back.out(1.2)",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }),
    });
  });
}
