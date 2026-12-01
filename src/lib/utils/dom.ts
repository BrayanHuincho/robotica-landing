export const qs = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector<T>(sel);

export const qsa = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

export const BREAKPOINT = 1000;
export const MQ = {
  desktop: `(min-width: ${BREAKPOINT + 1}px)`,
  mobile: `(max-width: ${BREAKPOINT}px)`,
  reduce: "(prefers-reduced-motion: reduce)",
  finePointer: "(hover: hover) and (pointer: fine)",
} as const;

export const matches = (query: string) => window.matchMedia(query).matches;
