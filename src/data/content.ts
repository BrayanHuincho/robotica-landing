import type { BuildStep, Day, Faq, KitItem, Level, Plan, Project, Skill, Testimonial } from "@/types";

import arduino from "@/assets/images/arduino.jpg";
import aula from "@/assets/images/aula.jpg";
import bloques from "@/assets/images/bloques.jpg";
import herramientas from "@/assets/images/herramientas.jpg";
import kit from "@/assets/images/kit.jpg";
import mesaNinos from "@/assets/images/mesa-ninos.jpg";
import planos from "@/assets/images/planos.jpg";
import protoboard from "@/assets/images/protoboard.jpg";
import python from "@/assets/images/python.jpg";
import risas from "@/assets/images/risas.jpg";
import robotLab from "@/assets/images/robot-lab.jpg";

export const images = { bloques, kit };

export const heroFacts = [
  { icon: "group", text: "Grupos de 8 alumnos" },
  { icon: "box", text: "Kit que se llevan a casa" },
  { icon: "tag", text: "Desde S/ 190 al mes" },
] as const;

/** Pasos del robot que se arma en la sección fija. El orden es el orden de armado. */
export const buildSteps: BuildStep[] = [
  { part: "orugas", title: "Orugas y motores TT", text: "Dos motores de 6 V mueven las orugas. Es lo primero que se arma: sin base, no hay robot." },
  { part: "chasis", title: "Chasis de MDF", text: "Lo cortamos a láser en el taller. Encima va todo lo demás, sujeto con tornillos M3." },
  { part: "torso", title: "Cuerpo", text: "La caja donde viven la placa, la batería y el sensor. Se abre con dos tornillos para revisar el cableado." },
  { part: "placa", title: "Placa Arduino", text: "El cerebro. Aquí se carga el programa que escriben los alumnos, primero con bloques y luego en C++." },
  { part: "sensor", title: "Sensor ultrasónico", text: "Mide distancias con ondas de sonido, como un murciélago. Así el robot frena antes de chocar con la pared." },
  { part: "servos", title: "Servomotores", text: "Giran a un ángulo exacto, de 0 a 180°. Son los hombros del robot y la primera clase de mecánica." },
  { part: "brazos", title: "Brazos con pinza", text: "Piezas de MDF y una pinza que abre y cierra. Pueden levantar una tapa de botella." },
  { part: "cabeza", title: "Cabeza con pantalla", text: "Una matriz de LEDs que muestra los ojos. Cada alumno programa sus propias expresiones." },
  { part: "antena", title: "Antena con LED", text: "Se enciende en rojo cuando el robot está listo. Es el primer circuito que conectan solos." },
  { part: "cables", title: "Cables dupont", text: "Unen cada pieza con la placa. Rojo es positivo, negro es tierra: lo aprenden en la segunda clase." },
  { part: "tornillos", title: "Tornillos M3", text: "Ocho tornillos y una llave Allen. Los de 9 años aprenden a usarla en diez minutos." },
  { part: "encendido", title: "¡Encendido!", text: "Se carga el programa, se prenden los ojos y saluda. Esto lo arman tus hijos en el nivel Constructores." },
];

export const skills: Skill[] = [
  { id: "bloques", title: "Programación por bloques", text: "Arman secuencias, bucles y condiciones encajando piezas de colores. Sin teclear, sin frustrarse.", tools: ["ScratchJr", "mBlock"], from: "Desde 6 años", tone: "yellow" },
  { id: "electronica", title: "Electrónica", text: "Encienden su primer LED, entienden qué hace una resistencia y miden voltajes con un multímetro.", tools: ["Protoboard", "Multímetro"], from: "Desde 9 años", tone: "white" },
  { id: "mecanica", title: "Mecánica", text: "Engranajes, poleas y palancas. Por qué un auto con ruedas grandes sube mejor la rampa del aula.", tools: ["Engranajes", "MDF"], from: "Desde 6 años", tone: "blue" },
  { id: "arduino", title: "Arduino", text: "Conectan sensores y motores a una placa real y la programan para que reaccione al entorno.", tools: ["Arduino UNO", "Sensores"], from: "Desde 9 años", tone: "white" },
  { id: "python", title: "Python", text: "Su primer lenguaje de texto: juegos en consola, lectura de sensores y gráficos con sus propios datos.", tools: ["Python 3", "Thonny"], from: "Desde 13 años", tone: "ink" },
];

export const levels: Level[] = [
  {
    id: "exploradores", name: "Exploradores", ages: "6 a 8 años", tone: "yellow",
    summary: "Bloques, engranajes y su primer robot con sensores. Aprenden a seguir un plano y a trabajar en pareja.",
    builds: "Un auto que esquiva obstáculos",
    learns: ["ScratchJr y tarjetas de programación", "Engranajes y poleas", "Sensores de luz y de toque"],
    duration: "4 meses · clases de 1 h 30",
  },
  {
    id: "constructores", name: "Constructores", ages: "9 a 12 años", tone: "blue",
    summary: "Arduino programado con bloques, circuitos en protoboard y servomotores. Arman a Tornillo, el robot de esta página.",
    builds: "Un robot con brazos y pinza",
    learns: ["mBlock y primeras líneas de C++", "Circuitos, LEDs y resistencias", "Servos, motores y sensores"],
    duration: "5 meses · clases de 1 h 30",
  },
  {
    id: "ingenieros", name: "Ingenieros", ages: "13 a 17 años", tone: "red",
    summary: "Arduino en C++, Python, diseño en 3D y preparación para torneos como la WRO Perú.",
    builds: "Un seguidor de línea de competencia",
    learns: ["C++ y Python", "Diseño e impresión 3D", "Control PID y estrategia de torneo"],
    duration: "6 meses · clases de 1 h 30",
  },
];

export const projectFilters = [
  { id: "all", label: "Todos" },
  { id: "exploradores", label: "6–8 años" },
  { id: "constructores", label: "9–12 años" },
  { id: "ingenieros", label: "13–17 años" },
] as const;

export const projects: Project[] = [
  { title: "Grúa con engranajes", student: "Luciana, 7 años", level: "exploradores", ages: "6–8", text: "Levanta un vaso con monedas usando una manivela y tres engranajes.", image: mesaNinos, alt: "Niños trabajando juntos en una mesa del aula" },
  { title: "Brazo con pinza y dos servos", student: "Valentina, 11 años", level: "constructores", ages: "9–12", text: "Lo controla con dos potenciómetros. Recoge tapas y las ordena por color.", image: herramientas, alt: "Manos con herramientas y planos sobre una mesa de trabajo" },
  { title: "Seguidor de línea para la WRO", student: "Sebastián, 15 años", level: "ingenieros", ages: "13–17", text: "Control PID afinado en 40 pruebas. Llegó a la final nacional 2026.", image: protoboard, alt: "Protoboard con cables y un multímetro" },
  { title: "Semáforo programado en ScratchJr", student: "Mateo, 8 años", level: "exploradores", ages: "6–8", text: "Tres LEDs que cambian solos y un botón para el cruce peatonal.", image: aula, alt: "Niños en el aula levantando la mano" },
  { title: "Alarma con sensor de movimiento", student: "Diego, 10 años", level: "constructores", ages: "9–12", text: "Suena un zumbador cuando alguien entra a su cuarto. Su hermana no está contenta.", image: arduino, alt: "Placa Arduino UNO en primer plano" },
  { title: "Estación del clima en Python", student: "Andrea, 14 años", level: "ingenieros", ages: "13–17", text: "Mide temperatura y humedad cada 10 minutos y grafica la semana.", image: python, alt: "Adolescente con audífonos programando en una laptop" },
  { title: "Feria de fin de nivel", student: "Grupo sábados", level: "exploradores", ages: "6–8", text: "Cada alumno presenta su robot a las familias en cinco minutos.", image: risas, alt: "Tres niños riéndose juntos" },
  { title: "Planos de un robot barredor", student: "Camila, 12 años", level: "constructores", ages: "9–12", text: "Primero en papel, con medidas, antes de cortar una sola pieza.", image: planos, alt: "Vista desde arriba de una alumna dibujando planos con herramientas" },
  { title: "Robot asistente con brazo", student: "Joaquín, 16 años", level: "ingenieros", ages: "13–17", text: "Piezas impresas en 3D y una cámara que reconoce colores.", image: robotLab, alt: "Dos personas probando un robot blanco en un laboratorio" },
];

export const kitItems: KitItem[] = [
  { qty: "1", name: "Placa compatible Arduino UNO + cable USB" },
  { qty: "1", name: "Protoboard de 830 puntos" },
  { qty: "2", name: "Servomotores SG90" },
  { qty: "1", name: "Sensor ultrasónico HC-SR04" },
  { qty: "2", name: "Motores TT con ruedas" },
  { qty: "40", name: "Cables dupont macho y hembra" },
  { qty: "50", name: "LEDs, resistencias y pulsadores" },
  { qty: "1", name: "Chasis de MDF y tornillería M3" },
  { qty: "1", name: "Destornillador y llave Allen" },
  { qty: "1", name: "Caja organizadora con divisiones" },
];

export const levelLabels = { exploradores: "6–8", constructores: "9–12", ingenieros: "13–17" } as const;

export const schedule: Day[] = [
  { day: "Lunes", short: "Lun", slots: [{ time: "4:00–5:30 pm", level: "constructores", seats: 2 }, { time: "6:00–7:30 pm", level: "ingenieros", seats: 4 }] },
  { day: "Martes", short: "Mar", slots: [{ time: "4:00–5:30 pm", level: "exploradores", seats: 3 }, { time: "6:00–7:30 pm", level: "ingenieros", seats: 1 }] },
  { day: "Miércoles", short: "Mié", slots: [{ time: "4:00–5:30 pm", level: "constructores", seats: 2 }, { time: "6:00–7:30 pm", level: "ingenieros", seats: 4 }] },
  { day: "Jueves", short: "Jue", slots: [{ time: "4:00–5:30 pm", level: "exploradores", seats: 3 }, { time: "6:00–7:30 pm", level: "ingenieros", seats: 1 }] },
  { day: "Viernes", short: "Vie", slots: [{ time: "4:00–6:00 pm", level: "constructores", seats: 8 }] },
  { day: "Sábado", short: "Sáb", slots: [{ time: "9:00–10:30 am", level: "exploradores", seats: 0 }, { time: "11:00 am–12:30 pm", level: "constructores", seats: 3 }, { time: "2:00–3:30 pm", level: "ingenieros", seats: 5 }] },
];

export const testimonials: Testimonial[] = [
  { quote: "Mi hija tenía miedo de equivocarse. A la tercera clase ya desarmaba el robot para ver por qué no giraba. Eso no lo aprendió en el colegio.", author: "Patricia Valdivia", child: "mamá de Alessia, 10 años", level: "Constructores", tone: "yellow" },
  { quote: "Probamos cursos online y no duraban dos semanas. Aquí va contento cada sábado y el kit está en su escritorio, no en un cajón.", author: "Jorge Ccori", child: "papá de Matías, 8 años", level: "Exploradores", tone: "white" },
  { quote: "Lo que más valoro son los grupos chicos. La profesora sabe exactamente en qué se traba Rafa y le deja tarea a su medida.", author: "Lucía Ramos", child: "mamá de Rafael, 13 años", level: "Ingenieros", tone: "blue" },
  { quote: "Llegó a la final de la WRO Perú con su seguidor de línea. Hace un año no sabía qué era un sensor.", author: "Carlos Mendoza", child: "papá de Sebastián, 15 años", level: "Ingenieros", tone: "white" },
  { quote: "Muy ordenados: cada viernes nos mandan por WhatsApp lo que hicieron en clase, con fotos y el código.", author: "Rosa Huamán", child: "mamá de Luciana, 7 años", level: "Exploradores", tone: "red" },
];

export const plans: Plan[] = [
  {
    name: "Sábados", price: 190, period: "al mes", note: "4 clases al mes",
    features: ["1 clase semanal de 1 h 30", "Kit del nivel incluido", "Reporte mensual con fotos", "Recuperación de 1 clase al mes"],
    cta: "Elegir Sábados",
  },
  {
    name: "Regular", price: 290, period: "al mes", note: "8 clases al mes", featured: true,
    features: ["2 clases semanales de 1 h 30", "Kit del nivel incluido", "Taller libre los viernes", "Reporte quincenal con fotos y código", "Recuperaciones sin límite en el mes"],
    cta: "Elegir Regular",
  },
  {
    name: "Trimestre", price: 780, period: "por 3 meses", note: "S/ 260 al mes",
    features: ["Todo lo del plan Regular", "Polo y credencial Tuerca", "Inscripción a un torneo interno", "Precio congelado por 3 meses"],
    cta: "Elegir Trimestre",
  },
];

export const faqs: Faq[] = [
  { question: "¿Mi hijo necesita saber programar o armar algo antes?", answer: "No. Cada nivel empieza desde cero para su edad. En la clase de prueba vemos en qué punto está y le recomendamos el grupo adecuado." },
  { question: "¿Cuántos alumnos hay por grupo?", answer: "Máximo 8. En Exploradores (6 a 8 años) hay además una asistente, así que son 2 adultos por cada 8 niños." },
  { question: "¿Qué pasa si falta a una clase?", answer: "La recupera en otro horario del mismo nivel dentro del mes. Nos escribes por WhatsApp y te confirmamos el cupo el mismo día." },
  { question: "¿El kit es del alumno?", answer: "Sí. Se entrega en la primera clase y se lo lleva a casa al terminar el nivel. Si una pieza se malogra en clase, la reponemos sin costo." },
  { question: "¿Quiénes son los profesores?", answer: "Ingenieros electrónicos y mecatrónicos de la UNI y la PUCP, con al menos dos años enseñando a niños. Todos pasan por nuestro curso interno de pedagogía." },
  { question: "¿Cómo es la clase de prueba?", answer: "Dura 60 minutos y es gratis. Arman un mini robot con un sensor, lo programan y los padres pueden entrar los últimos 10 minutos a verlo funcionar." },
  { question: "¿Hay estacionamiento?", answer: "Sí, tenemos 6 espacios en la puerta y la zona de recojo está techada. También llegan buses por la Av. Caminos del Inca." },
];

export const trialPerks = [
  "60 minutos, gratis y sin compromiso",
  "Arman y programan un mini robot con sensor",
  "Los padres entran los últimos 10 minutos",
];
