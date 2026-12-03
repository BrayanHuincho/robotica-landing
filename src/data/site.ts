import type { NavLink } from "@/types";

export const site = {
  name: "Tuerca",
  tagline: "Robótica para niños",
  title: "Tuerca · Academia de robótica para niños y adolescentes en Surco",
  description:
    "Clases de robótica, electrónica y programación para niños de 6 a 17 años en Santiago de Surco. Grupos de 8, kit incluido. Agenda una clase de prueba gratis.",
  url: "https://robotica-landing.vercel.app",
  phone: "(01) 271 4480",
  whatsapp: "+51 954 318 207",
  whatsappHref: "https://wa.me/51954318207",
  email: "hola@tuerca.pe",
  address: "Av. Caminos del Inca 1450, Santiago de Surco",
  reference: "Frente al parque Las Gardenias",
  hours: "Lun–Vie 3:30–8:00 pm · Sáb 8:30 am–4:00 pm",
  rating: { score: "4.9", count: 384 },
  company: { legalName: "Tuerca Educación S.A.C.", ruc: "20614872031" },
  social: [
    { label: "Instagram", href: "#" },
    { label: "TikTok", href: "#" },
    { label: "YouTube", href: "#" },
  ],
} as const;

export const navLinks: NavLink[] = [
  { label: "Qué aprenden", href: "#aprenden" },
  { label: "Niveles", href: "#niveles" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Horarios", href: "#horarios" },
  { label: "Precios", href: "#precios" },
  { label: "Preguntas", href: "#faq" },
];
