/**
 * Punto único de registro de GSAP y sus plugins.
 * Todos los módulos importan desde aquí para no registrar dos veces.
 */
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Flip } from "gsap/Flip";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText, Flip, Draggable, InertiaPlugin, DrawSVGPlugin);
gsap.defaults({ ease: "power3.out", duration: 0.9 });
gsap.config({ nullTargetWarn: false });

export { Draggable, DrawSVGPlugin, Flip, gsap, InertiaPlugin, ScrollTrigger, SplitText };
