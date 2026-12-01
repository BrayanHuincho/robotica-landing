/** Formulario de clase de prueba: validación en vivo y confirmación animada. */
import { gsap } from "./gsap";
import { qs, qsa } from "@/lib/utils/dom";

export function initForm() {
  const form = qs<HTMLFormElement>("[data-form]");
  if (!form) return;
  const bodyEl = qs("[data-form-body]", form);
  const done = qs("[data-form-done]", form);
  const nameOut = qs("[data-done-name]", form);
  // Un control por campo: de cada grupo de radios basta con el primero.
  const seen = new Set<string>();
  const controls = qsa<HTMLInputElement>("input[required]", form).filter((el) => {
    if (el.type !== "radio") return true;
    if (seen.has(el.name)) return false;
    seen.add(el.name);
    return true;
  });

  const check = (el: HTMLInputElement) => {
    const field = el.closest(".field, .check");
    const ok = el.type === "checkbox" ? el.checked
      : el.type === "radio" ? !!form.querySelector(`input[name="${el.name}"]:checked`)
      : el.checkValidity() && el.value.trim() !== "";
    field?.classList.toggle("is-invalid", !ok);
    return ok;
  };

  controls.forEach((el) => {
    if (el.type === "radio") return;
    el.addEventListener("blur", () => { if (el.value) check(el); });
    el.addEventListener("input", () => { if (el.closest(".is-invalid")) check(el); });
    el.addEventListener("change", () => { if (el.closest(".is-invalid")) check(el); });
  });

  // Edad: al elegir, se limpia el error y se indica el nivel que le toca.
  const ageGroup = qs("[data-age-group]", form);
  const ageLevel = qs("[data-age-level]", form);
  const ageText = ageLevel?.textContent ?? "";
  const levelFor = (age: number) => (age <= 8 ? "Exploradores" : age <= 12 ? "Constructores" : "Ingenieros");
  qsa<HTMLInputElement>("input[name=\"age\"]", form).forEach((r) => r.addEventListener("change", () => {
    ageGroup?.classList.remove("is-invalid");
    if (ageLevel) ageLevel.innerHTML = `Le corresponde el nivel <b>${levelFor(Number(r.value))}</b>`;
    gsap.fromTo(r.nextElementSibling, { scale: 0.85 }, { scale: 1, duration: 0.5, ease: "back.out(3)" });
  }));

  // Los botones de precio preseleccionan un horario coherente.
  qsa<HTMLAnchorElement>("[data-plan-pick]").forEach((a) => a.addEventListener("click", () => {
    const wanted = a.dataset.planPick === "Sábados" ? "Sábado en la mañana" : "Tardes entre semana";
    const radio = form.querySelector<HTMLInputElement>(`input[name="slot"][value="${wanted}"]`);
    if (radio) radio.checked = true;
  }));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const bad = controls.filter((el) => !check(el));
    if (bad.length) {
      bad[0].focus();
      gsap.fromTo(form, { x: -8 }, { x: 0, duration: 0.6, ease: "elastic.out(1.2, 0.3)" });
      return;
    }
    const child = (form.elements.namedItem("child") as HTMLInputElement | null)?.value.trim();
    if (nameOut) nameOut.textContent = child ? `te esperamos con ${child}` : "gracias";

    gsap.timeline()
      .to(bodyEl, { opacity: 0, y: -16, duration: 0.3, ease: "power2.in" })
      .add(() => { bodyEl!.hidden = true; done!.hidden = false; })
      .from(done!.children, { y: 24, opacity: 0, stagger: 0.08, duration: 0.6, ease: "back.out(1.8)" })
      .fromTo(qs("[data-done-check]", form), { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.5, ease: "power2.out" }, "-=0.5");
  });

  qs("[data-form-reset]", form)?.addEventListener("click", () => {
    form.reset();
    if (ageLevel) ageLevel.textContent = ageText;
    done!.hidden = true;
    bodyEl!.hidden = false;
    gsap.fromTo(bodyEl, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5 });
  });
}
