// Espera a que el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
  // ✨ PARTICULAS
  const container = document.querySelector(".particles");
  const TOTAL = 80; // cantidad de estrellas

  if (container) {
    for (let i = 0; i < TOTAL; i++) {
      const star = document.createElement("span");
      star.classList.add("particle");

      // Posición aleatoria en la pantalla
      star.style.left = Math.random() * 100 + "vw";
      star.style.top = Math.random() * 100 + "vh";

      // Tamaño aleatorio (2px a 4px)
      const size = 2 + Math.random() * 2;
      star.style.width = size + "px";
      star.style.height = size + "px";

      // Duración y delay distintos para cada estrella
      const dur = 3 + Math.random() * 5; // 3s a 8s
      const delay = Math.random() * -8;  // empieza en distintos momentos
      star.style.animationDuration = dur + "s";
      star.style.animationDelay = delay + "s";

      // Algunas estrellas se mueven suavemente
      if (Math.random() > 0.7) {
        star.classList.add("move");
      }

      container.appendChild(star);
    }
  }

  // ✨ ANIMACIONES FADE-IN (proyectos, secciones, etc.)
  const faders = document.querySelectorAll(".fade-in");

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  faders.forEach((el) => observer.observe(el));
});

// ✨ Spotlight que sigue al mouse
document.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth) * 100;
  const y = (e.clientY / window.innerHeight) * 100;
  document.body.style.setProperty("--x", x + "%");
  document.body.style.setProperty("--y", y + "%");
});

// Evita que el navegador recuerde el scroll anterior
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

// Asegura que al cargar siempre se quede arriba de todo
window.addEventListener("load", () => {
  window.scrollTo(0, 0);
});

// ================================
// i18n - Español / Inglés
// ================================
const translations = {
  es: {
    "nav.home": "Inicio",
    "nav.about": "Sobre mí",
    "nav.projects": "Proyectos",
    "nav.contact": "Contacto",

    "hero.title": "Desarrollo Web Full Stack Jr <span>Java • PHP • React</span>",
    "hero.desc": "Desarrollador Web Full Stack Jr con conocimientos en PHP (MVC), Java + Spring Boot, JavaScript/React, MySQL y SCSS. Experiencia en APIs, CRUD y buenas prácticas.",
    "hero.cta": "Contactar",

    "about.title": "Sobre mí",
    "about.p1": "Soy desarrollador de software orientado al desarrollo web full stack. Me gusta trabajar con buenas prácticas y metodologías ágiles.",
    "about.p2": "Disfruto crear aplicaciones completas, desde backend en PHP y Java hasta frontend con React y SCSS.",
    "about.p3": "Me motiva aprender, resolver problemas y crecer profesionalmente dentro del mundo IT.",

    "services.title" : "Lo que Hago",

    "projects.title": "Proyectos",
    "projects.barrio.desc" : "API REST para gestión de vecindarios (vecinos, accesos, quejas) en Spring Boot y frontend MVC en PHP.",
    "projects.appsalon.desc" : "Sistema de turnos para salón de belleza con autenticación, gestión de servicios, resumen de citas y validaciones.",
    "projects.bienesraices.desc" : "Aplicación web de bienes raíces con listado de propiedades, filtros de búsqueda y detalles de cada inmueble.",

    "contact.title": "Contacto",
    "contact.desc": "Podés comunicarte conmigo a través de cualquiera de los siguientes enlaces:",
    "contact.email": "Email",
    "contact.github": "GitHub",
    "contact.linkedin": "LinkedIn",
    "contact.qr": "Mi QR",

    "footer.role": "Desarrollador Web Full Stack Jr",
    "footer.copy": "© 2026 — Portafolio desarrollado por Matias Buenaventura."
  },

  en: {
    "nav.home": "Home",
    "nav.about": "About Me",
    "nav.projects": "Projects",
    "nav.contact": "Contact",

    "hero.title": "Junior Full Stack Web Developer <span>Java • PHP • React</span>",
    "hero.desc": "Junior Full Stack Web Developer with experience in PHP (MVC), Java + Spring Boot, React, MySQL and SCSS. APIs, CRUD and clean code practices.",
    "hero.cta": "Contact Me",

    "about.title": "About Me",
    "about.p1": "I am a software developer focused on full stack web development, following good practices and agile methodologies.",
    "about.p2": "I enjoy building complete applications, from backend with PHP and Java to frontend with React and SCSS.",
    "about.p3": "I am motivated by learning, problem solving and continuous professional growth in IT.",

    "services.title" : "What I Do",

    "services.backend": "Building RESTful APIs and server-side applications using Java with Spring Boot and PHP with MVC architecture. Experience with database integration and CRUD operations.",
    "services.frontend": "Creating web interfaces with JavaScript and React, responsive layouts, using Sass and tools like Vite for a fast development workflow.",
    "services.bestpractices": "Best Practices",
    "services.": "Implementing clean code principles, version control with Git, and agile methodologies to ensure maintainable and efficient codebases.",

    "projects.title": "Projects",
    "projects.barrio.desc" : "REST API for neighborhood administration (neighbors, access, complaints) in Spring Boot and MVC frontend in PHP.",
    "projects.appsalon.desc" : "Appointment system for beauty salon with authentication, service management, appointment summary and validations.",
    "projects.bienesraices.desc" : "Real estate web application with property listings, search filters and detailed information for each property.",

    "contact.title": "Contact",
    "contact.desc": "You can reach me through any of the following links:",
    "contact.email": "Email",
    "contact.github": "GitHub",
    "contact.linkedin": "LinkedIn",
    "contact.qr": "My QR",

    "footer.role": "Junior Full Stack Web Developer",
    "footer.copy": "© 2026 — Portfolio developed by Matias Buenaventura."
  }
};

function applyLanguage(lang) {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });

  localStorage.setItem("lang", lang);
  document.getElementById("langToggle").textContent = lang === "es" ? "ENGLISH" : "ESPAÑOL";
}

document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("lang") || "es";
  applyLanguage(savedLang);

  document.getElementById("langToggle").addEventListener("click", () => {
    const current = localStorage.getItem("lang") || "es";
    applyLanguage(current === "es" ? "en" : "es");
  });
});
