import type { ImageMetadata } from "astro";

export interface NavLink { label: string; href: string }

export type LevelId = "exploradores" | "constructores" | "ingenieros";
export type Tone = "yellow" | "blue" | "red" | "ink" | "white";

export interface Skill {
  id: "bloques" | "electronica" | "mecanica" | "arduino" | "python";
  title: string;
  text: string;
  tools: string[];
  from: string;
  tone: Tone;
}

export interface Level {
  id: LevelId;
  name: string;
  ages: string;
  tone: Tone;
  summary: string;
  builds: string;
  learns: string[];
  duration: string;
}

export interface Project {
  title: string;
  student: string;
  level: LevelId;
  ages: string;
  text: string;
  image: ImageMetadata;
  alt: string;
}

export interface Slot { time: string; level: LevelId; seats: number }
export interface Day { day: string; short: string; slots: Slot[] }

export interface KitItem { qty: string; name: string }

export interface Testimonial { quote: string; author: string; child: string; level: string; tone: Tone }

export interface Plan {
  name: string;
  price: number;
  period: string;
  note: string;
  features: string[];
  featured?: boolean;
  cta: string;
}

export interface Faq { question: string; answer: string }

/** Una pieza del robot que se arma con el scroll. */
export interface BuildStep { part: string; title: string; text: string }
