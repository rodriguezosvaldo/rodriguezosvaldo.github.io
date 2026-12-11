/* ============================================================
   Osvaldo Rodriguez Garcia · pixel portfolio
   Edit the three lists below to update the site:
     CONTACT  - your links
     PROJECTS - your main projects (empty for now)
     SKILLS   - your skills
   ============================================================ */

// ---------- 1. Contact links (leave "" to hide a button) ----------
const CONTACT = {
  github: "https://github.com/rodriguezosvaldo",
  linkedin: "", // e.g. "https://www.linkedin.com/in/your-name"
  email: "",    // e.g. "you@example.com"
  resume: "",   // e.g. "assets/resume.pdf"
};

// ---------- 2. Projects ----------
// Add one object per project. Example:
// {
//   title: { en: "Drone Dock Optimizer", es: "Optimizador de bases de drones" },
//   description: { en: "Short description...", es: "Descripción corta..." },
//   tags: ["Python", "Optimization"],
//   image: "assets/projects/drone.png",   // optional
//   repo: "https://github.com/rodriguezosvaldo/...", // optional
//   demo: "https://...",                   // optional
// },
const PROJECTS = [];
const EMPTY_SLOTS = 3; // placeholder cards shown while PROJECTS is empty

// ---------- 3. Skills ----------
const SKILLS = [
  { name: "Python", icon: "🐍", group: "lang" },
  { name: "JavaScript", icon: "{ }", group: "lang" },
  { name: "HTML & CSS", icon: "</>", group: "lang" },
  { name: "C / C++", icon: "⚙", group: "lang" },
  { name: "MATLAB", icon: "∑", group: "lang" },
  { name: "Computer Vision", icon: "◉", group: "ai" },
  { name: "Machine Learning", icon: "✦", group: "ai" },
  { name: "Data Cleaning", icon: "▤", group: "data" },
  { name: "Optimization", icon: "⌖", group: "data" },
  { name: "ESP32 / IoT", icon: "⚡", group: "hw" },
  { name: "3D Printing", icon: "▦", group: "hw" },
  { name: "Git & GitHub", icon: "⎇", group: "tools" },
  { name: "Project Management", icon: "⚑", group: "lead" },
  { name: "HVAC Systems", icon: "❄", group: "lead" },
];

// ---------- Translations ----------
const I18N = {
  en: {
    "nav.about": "About", "nav.experience": "Experience", "nav.projects": "Projects",
    "nav.skills": "Skills", "nav.contact": "Contact",
    "hero.role": "Computer Science Student · AI & Automation Developer",
    "hero.tag": "From building hotels to building software.",
    "hero.cta1": "View projects", "hero.cta2": "Contact me",
    "about.title": "About me",
    "about.p1": "I'm a mechanical engineer turned software developer. I spent about five years working as a construction site manager and HVAC specialist in Cuba, leading projects such as the Iberostar Coral Esmeralda hotel.",
    "about.p2": "Today I'm pursuing a Bachelor of Arts in Computer Science at the University of Louisville. I build automation tools and AI models for industrial 3D printers, and I do research on drone deployment for emergency response.",
    "about.p3": "I'm most interested in computer science and artificial intelligence, and I bring the planning and leadership habits I learned on construction sites to every project.",
    "exp.title": "Experience", "exp.now": "Current",
    "exp.ge.role": "Digital Technology Intern", "exp.ge.when": "Starting Jan 2027",
    "exp.ge.desc": "Accepted into the Digital Technology internship program.",
    "exp.larri.role": "Student Assistant", "exp.larri.org": "LARRI · University of Louisville",
    "exp.larri.b1": "Build automation tools for industrial 3D printers that print parts for rapidly assembled shelters.",
    "exp.larri.b2": "Develop an AI model that detects print failures automatically.",
    "exp.daso.role": "Undergraduate Researcher", "exp.daso.org": "DASO Lab & MetroSafe · University of Louisville",
    "exp.daso.b1": "Drone deployment optimization for emergency response in Louisville.",
    "exp.daso.b2": "Processed and cleaned real EMS data for an out-of-hospital cardiac arrest (OHCA) study.",
    "exp.speech.role": "Research Assistant", "exp.speech.when": "Spring 2026",
    "exp.speech.org": "Child-directed speech study",
    "exp.speech.desc": "Analyzed LENA transcription files and adapted a MATLAB extraction script for a study of caregivers' speech to children with and without hearing loss.",
    "exp.cuba.role": "Construction Site Manager & HVAC Specialist", "exp.cuba.when": "~5 years",
    "exp.cuba.org": "Cuba",
    "exp.cuba.desc": "Managed construction sites and HVAC installations, including the Iberostar Coral Esmeralda hotel project.",
    "edu.title": "Education & Awards",
    "edu.uofl.deg": "B.A. in Computer Science", "edu.inprogress": "In progress",
    "edu.mech.deg": "Mechanical Engineering", "edu.mech.org": "University degree · Cuba",
    "edu.codeyou.deg": "Web Development",
    "edu.codeyou.desc": "Team project: LouCares, a web app that connects people experiencing homelessness with shelters and resources through NGO partners.",
    "edu.ford.deg": "Ford Philanthropy Scholarship", "edu.ford.desc": "STEM scholarship, 2026.",
    "proj.title": "Projects", "proj.sub": "My main projects will appear here soon.",
    "proj.empty.title": "Empty slot", "proj.empty.desc": "A new project is loading...",
    "proj.code": "Code", "proj.demo": "Demo",
    "skills.title": "Skills",
    "skills.group.lang": "language", "skills.group.ai": "AI", "skills.group.data": "data",
    "skills.group.hw": "hardware", "skills.group.tools": "tools", "skills.group.lead": "engineering",
    "contact.title": "Contact",
    "contact.p": "Want to work together or talk about a project? Find me here:",
    "contact.resume": "Resume",
    "footer.made": "Made with pixels in Louisville, KY",
  },
  es: {
    "nav.about": "Sobre mí", "nav.experience": "Experiencia", "nav.projects": "Proyectos",
    "nav.skills": "Habilidades", "nav.contact": "Contacto",
    "hero.role": "Estudiante de Ciencias de la Computación · Desarrollo de IA y automatización",
    "hero.tag": "De construir hoteles a construir software.",
    "hero.cta1": "Ver proyectos", "hero.cta2": "Contáctame",
    "about.title": "Sobre mí",
    "about.p1": "Soy ingeniero mecánico y ahora desarrollador de software. Trabajé cerca de cinco años como jefe de obra y especialista en climatización (HVAC) en Cuba, dirigiendo proyectos como el hotel Iberostar Coral Esmeralda.",
    "about.p2": "Hoy estudio una Licenciatura en Ciencias de la Computación en la Universidad de Louisville. Desarrollo herramientas de automatización y modelos de IA para impresoras 3D industriales, e investigo el despliegue de drones para emergencias.",
    "about.p3": "Lo que más me interesa es la computación y la inteligencia artificial, y aplico en cada proyecto la planificación y el liderazgo que aprendí en las obras.",
    "exp.title": "Experiencia", "exp.now": "Actual",
    "exp.ge.role": "Pasante de Tecnología Digital", "exp.ge.when": "Desde ene 2027",
    "exp.ge.desc": "Aceptado en el programa de pasantías de Tecnología Digital.",
    "exp.larri.role": "Asistente estudiantil", "exp.larri.org": "LARRI · Universidad de Louisville",
    "exp.larri.b1": "Desarrollo herramientas de automatización para impresoras 3D industriales que imprimen piezas para refugios de montaje rápido.",
    "exp.larri.b2": "Desarrollo un modelo de IA que detecta fallos de impresión automáticamente.",
    "exp.daso.role": "Investigador de pregrado", "exp.daso.org": "DASO Lab y MetroSafe · Universidad de Louisville",
    "exp.daso.b1": "Optimización del despliegue de drones para respuesta a emergencias en Louisville.",
    "exp.daso.b2": "Procesé y limpié datos reales de emergencias médicas (EMS) para un estudio de paro cardíaco extrahospitalario (OHCA).",
    "exp.speech.role": "Asistente de investigación", "exp.speech.when": "Primavera 2026",
    "exp.speech.org": "Estudio sobre el habla dirigida a niños",
    "exp.speech.desc": "Analicé archivos de transcripción LENA y adapté un script de extracción en MATLAB para un estudio del habla de cuidadores con niños con y sin pérdida auditiva.",
    "exp.cuba.role": "Jefe de obra y especialista en HVAC", "exp.cuba.when": "~5 años",
    "exp.cuba.org": "Cuba",
    "exp.cuba.desc": "Dirigí obras de construcción e instalaciones de climatización, incluido el proyecto del hotel Iberostar Coral Esmeralda.",
    "edu.title": "Educación y reconocimientos",
    "edu.uofl.deg": "Licenciatura en Ciencias de la Computación", "edu.inprogress": "En curso",
    "edu.mech.deg": "Ingeniería Mecánica", "edu.mech.org": "Título universitario · Cuba",
    "edu.codeyou.deg": "Desarrollo web",
    "edu.codeyou.desc": "Proyecto en equipo: LouCares, una app web que conecta a personas sin hogar con albergues y recursos a través de ONG aliadas.",
    "edu.ford.deg": "Beca Ford Philanthropy", "edu.ford.desc": "Beca STEM, 2026.",
    "proj.title": "Proyectos", "proj.sub": "Muy pronto aquí estarán mis proyectos principales.",
    "proj.empty.title": "Espacio libre", "proj.empty.desc": "Cargando un nuevo proyecto...",
    "proj.code": "Código", "proj.demo": "Demo",
    "skills.title": "Habilidades",
    "skills.group.lang": "lenguaje", "skills.group.ai": "IA", "skills.group.data": "datos",
    "skills.group.hw": "hardware", "skills.group.tools": "herramientas", "skills.group.lead": "ingeniería",
    "contact.title": "Contacto",
    "contact.p": "¿Quieres trabajar conmigo o hablar de un proyecto? Encuéntrame aquí:",
    "contact.resume": "Currículum",
    "footer.made": "Hecho con píxeles en Louisville, KY",
  },
};

const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } },
};
let lang = store.get("lang") ||
  ((navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en");

const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
const pick = (v) => (v && typeof v === "object" ? v[lang] || v.en : v || "");

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// ---------- Rendering ----------
function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;
  if (PROJECTS.length === 0) {
    grid.innerHTML = Array.from({ length: EMPTY_SLOTS }, (_, i) => `
      <article class="pixel-box project is-empty">
        <div class="project-cover"><span class="empty-icon">?</span></div>
        <div class="project-body">
          <h3>${t("proj.empty.title")} ${i + 1}</h3>
          <p>${t("proj.empty.desc")}</p>
        </div>
      </article>`).join("");
    return;
  }
  grid.innerHTML = PROJECTS.map((p) => `
    <article class="pixel-box project">
      <div class="project-cover">${p.image ? `<img src="${escapeHtml(p.image)}" alt="" />` : `<span class="empty-icon">▣</span>`}</div>
      <div class="project-body">
        <h3>${escapeHtml(pick(p.title))}</h3>
        <p>${escapeHtml(pick(p.description))}</p>
        <div class="tags">${(p.tags || []).map((tg) => `<span class="tag">${escapeHtml(tg)}</span>`).join("")}</div>
      </div>
      <div class="project-links">
        ${p.repo ? `<a class="btn" href="${escapeHtml(p.repo)}" target="_blank" rel="noopener">${t("proj.code")}</a>` : ""}
        ${p.demo ? `<a class="btn btn-primary" href="${escapeHtml(p.demo)}" target="_blank" rel="noopener">${t("proj.demo")}</a>` : ""}
      </div>
    </article>`).join("");
}

function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  if (!grid) return;
  grid.innerHTML = SKILLS.map((s) => `
    <div class="pixel-box slot">
      <span class="slot-icon">${escapeHtml(s.icon)}</span>
      ${escapeHtml(s.name)}
      <span class="slot-group">${t("skills.group." + s.group)}</span>
    </div>`).join("");
}

function renderContact() {
  const box = document.getElementById("contactLinks");
  if (!box) return;
  const links = [];
  if (CONTACT.github) links.push(`<a class="btn btn-primary" href="${escapeHtml(CONTACT.github)}" target="_blank" rel="noopener">GitHub</a>`);
  if (CONTACT.linkedin) links.push(`<a class="btn" href="${escapeHtml(CONTACT.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`);
  if (CONTACT.email) links.push(`<a class="btn" href="mailto:${escapeHtml(CONTACT.email)}">Email</a>`);
  if (CONTACT.resume) links.push(`<a class="btn" href="${escapeHtml(CONTACT.resume)}" target="_blank" rel="noopener">${t("contact.resume")}</a>`);
  box.innerHTML = links.join("");
}

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll(".lang-toggle [data-lang]").forEach((el) => {
    el.classList.toggle("active", el.dataset.lang === lang);
  });
  renderProjects();
  renderSkills();
  renderContact();
}

document.getElementById("langToggle").addEventListener("click", () => {
  lang = lang === "en" ? "es" : "en";
  store.set("lang", lang);
  applyLang();
});
document.getElementById("year").textContent = new Date().getFullYear();
applyLang();

/* ============================================================
   Pixel scene: a night-time study room, drawn at 320x180
   and scaled up with crisp pixels.
   ============================================================ */
(function scene() {
  const canvas = document.getElementById("scene");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const W = 320, H = 180;

  const C = {
    wallTop: "#2a2348", wallBot: "#3a2c58", wallLine: "#33295200",
    floor: "#241d3d", floorLine: "#2d2549", rug: "#3b2d57", rug2: "#4a3768",
    frame: "#55689c", frameDark: "#33406a",
    skyBands: ["#22305e", "#2b3a6b", "#3a4479", "#4e4f88", "#655897", "#7c5f9e"],
    moon: "#ffe9c7", star: "#e8e2ff", star2: "#8fd3ff",
    city1: "#1c2447", city2: "#232d55", city3: "#2c3763",
    winOn: "#ffd38a", winPink: "#f7a8c4", winBlue: "#8fd3ff",
    desk: "#4b3557", deskTop: "#6b4a70", deskDark: "#35253f",
    monFrame: "#251f38", screen: "#f0a3b8", screen2: "#e48aa5", code: "#8a4d76", code2: "#5a3a7a",
    lamp: "#ff6f91", lampDark: "#c94a6c", light: "rgba(255,190,210,0.10)",
    shelf: "#5a4170", shelfDark: "#3d2c50",
    book: ["#ff6f91", "#5aa9e6", "#ffd38a", "#8fd3ff", "#b07ad8", "#f0a3b8"],
    plant: "#4fae8b", plant2: "#2f7d6a", pot: "#c56b5b",
    chair: "#1d1730", chair2: "#2a2142",
    printer: "#8b8fb5", printerDark: "#545779", filament: "#ff6f91",
    drone: "#9aa4c8", droneDark: "#5c6488", led: "#7dff9a", ledOff: "#2d6b3c",
    robot: "#ffc46b", robotDark: "#b5803a",
    poster: "#2f3f73", posterAccent: "#ff6f91",
  };

  // deterministic random so the scene is the same every load
  let seed = 42;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  const r = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x | 0, y | 0, w | 0, h | 0); };

  // precompute stars and city
  const stars = Array.from({ length: 26 }, () => ({ x: 24 + rnd() * 122, y: 21 + rnd() * 50, p: rnd() * 6, c: rnd() < 0.4 ? C.star2 : C.star }));
  const buildings = [];
  for (let x = 23; x < 147;) {
    const w = 8 + ((rnd() * 12) | 0);
    const h = 18 + ((rnd() * 30) | 0);
    const layer = rnd() < 0.5 ? 1 : 2;
    const wins = [];
    for (let wy = 118 - h + 3; wy < 114; wy += 4) {
      for (let wx = x + 2; wx < x + w - 2; wx += 3) {
        if (rnd() < 0.32) wins.push({ x: wx, y: wy, c: rnd() < 0.7 ? C.winOn : (rnd() < 0.5 ? C.winPink : C.winBlue), t: rnd() < 0.15 });
      }
    }
    buildings.push({ x, w, h, layer, wins });
    x += w - ((rnd() * 3) | 0);
  }
  const books1 = Array.from({ length: 7 }, () => ({ w: 3 + ((rnd() * 2) | 0), h: 8 + ((rnd() * 5) | 0), c: C.book[(rnd() * C.book.length) | 0] }));
  const books2 = Array.from({ length: 5 }, () => ({ w: 3 + ((rnd() * 2) | 0), h: 7 + ((rnd() * 5) | 0), c: C.book[(rnd() * C.book.length) | 0] }));
  const codeLines = Array.from({ length: 7 }, () => ({ indent: ((rnd() * 3) | 0) * 3, w: 10 + ((rnd() * 26) | 0), c: rnd() < 0.3 ? C.code2 : C.code }));

  function drawRoom(f) {
    // wall with horizontal banding
    for (let y = 0; y < 140; y += 10) {
      const t = y / 140;
      r(0, y, W, 10, t < 0.5 ? C.wallTop : C.wallBot);
    }
    r(0, 0, W, 4, "#1f1a36"); // ceiling edge
    // floor
    r(0, 140, W, 40, C.floor);
    for (let y = 146; y < H; y += 8) r(0, y, W, 1, C.floorLine);
    r(0, 139, W, 2, "#1a1530");
    // rug
    r(70, 158, 150, 14, C.rug); r(78, 155, 134, 3, C.rug); r(78, 172, 134, 3, C.rug);
    for (let x = 84; x < 206; x += 10) r(x, 163, 6, 4, C.rug2);
  }

  function drawWindow(f) {
    // sky
    const bands = C.skyBands;
    const bh = 97 / bands.length;
    bands.forEach((c, i) => r(23, 21 + i * bh, 124, bh + 1, c));
    // moon
    r(122, 28, 8, 8, C.moon); r(121, 30, 10, 4, C.moon); r(124, 27, 4, 10, C.moon);
    r(125, 30, 2, 2, "#f3d6b0");
    // stars twinkle
    stars.forEach((s) => {
      const on = Math.sin(f * 0.6 + s.p * 3) > -0.3;
      if (on) r(s.x, s.y, 1, 1, s.c);
      if (on && s.p > 5.2) { r(s.x - 1, s.y, 3, 1, s.c); r(s.x, s.y - 1, 1, 3, s.c); }
    });
    // city, back layer then front
    [2, 1].forEach((layer) => {
      buildings.filter((b) => b.layer === layer).forEach((b) => {
        const off = layer === 2 ? -6 : 0;
        r(b.x, 118 - b.h + off, b.w, b.h - off, layer === 2 ? C.city2 : C.city1);
        b.wins.forEach((w) => {
          const flick = w.t && Math.floor(f / 3 + w.x) % 4 === 0;
          if (!flick) r(w.x, w.y + off, 1, 2, w.c);
        });
      });
    });
    // antenna on tallest building with blinking light
    const tall = buildings.reduce((a, b) => (b.h > a.h ? b : a));
    r(tall.x + (tall.w >> 1), 118 - tall.h - 8, 1, 8, C.city1);
    if (f % 4 < 2) r(tall.x + (tall.w >> 1), 118 - tall.h - 9, 1, 1, "#ff6f91");
    // frame
    r(19, 17, 132, 4, C.frame); r(19, 118, 132, 4, C.frame);
    r(19, 17, 4, 105, C.frame); r(147, 17, 4, 105, C.frame);
    r(83, 21, 3, 97, C.frame); r(23, 66, 124, 3, C.frame);
    r(19, 121, 132, 1, C.frameDark);
    // sill
    r(14, 122, 142, 4, "#6c7cab"); r(14, 126, 142, 2, C.frameDark);
    // plant on sill
    r(30, 112, 10, 10, C.pot); r(29, 111, 12, 2, "#d88070"); r(31, 120, 8, 2, "#9e5246");
    r(34, 100, 2, 11, C.plant2);
    r(28, 102, 6, 3, C.plant); r(36, 98, 6, 3, C.plant); r(30, 96, 5, 3, C.plant2); r(37, 105, 5, 3, C.plant);
    // moonlight on the floor
    ctx.fillStyle = "rgba(160,180,255,0.07)";
    ctx.beginPath(); ctx.moveTo(23, 128); ctx.lineTo(147, 128); ctx.lineTo(190, 180); ctx.lineTo(40, 180); ctx.closePath(); ctx.fill();
  }

  function drawPoster() {
    r(166, 24, 34, 44, "#1d1733");
    r(168, 26, 30, 40, C.poster);
    // pixel "</>" on the poster
    const p = C.posterAccent;
    r(173, 40, 2, 2, p); r(171, 42, 2, 2, p); r(173, 44, 2, 2, p);
    r(181, 38, 2, 2, "#8fd3ff"); r(182, 41, 2, 2, "#8fd3ff"); r(183, 44, 2, 2, "#8fd3ff"); r(184, 47, 2, 2, "#8fd3ff");
    r(191, 40, 2, 2, p); r(193, 42, 2, 2, p); r(191, 44, 2, 2, p);
    r(171, 56, 24, 2, "#ffd38a"); r(171, 60, 16, 2, "#b3a8d6");
  }

  function drawShelves(f) {
    // top shelf
    r(240, 40, 70, 4, C.shelf); r(240, 44, 70, 2, C.shelfDark);
    r(244, 46, 2, 5, C.shelfDark); r(304, 46, 2, 5, C.shelfDark);
    // 3D printer on top shelf
    r(246, 18, 26, 22, C.printerDark); r(248, 20, 22, 18, "#2a2540");
    r(246, 18, 26, 2, C.printer); r(246, 18, 2, 22, C.printer); r(270, 18, 2, 22, C.printer);
    r(249, 35, 20, 2, C.printer); // bed
    const headX = 250 + Math.abs(((f * 2) % 32) - 16);
    r(headX, 24, 4, 3, "#ffd38a"); r(headX + 1, 27, 2, 2, C.filament);
    r(255, 31, 8, 4, C.filament); r(256, 29, 6, 2, C.filament); // printed part
    r(274, 22, 6, 6, C.filament); r(275, 23, 4, 4, "#c94a6c"); // spool
    // books top shelf
    let bx = 284;
    books1.slice(0, 5).forEach((b) => { r(bx, 40 - b.h, b.w, b.h, b.c); bx += b.w + 1; });

    // lower shelf
    r(240, 76, 70, 4, C.shelf); r(240, 80, 70, 2, C.shelfDark);
    r(244, 82, 2, 5, C.shelfDark); r(304, 82, 2, 5, C.shelfDark);
    bx = 244;
    books2.forEach((b) => { r(bx, 76 - b.h, b.w, b.h, b.c); bx += b.w + 1; });
    // tiny robot (blinking eyes)
    const rx = 276;
    r(rx, 66, 14, 10, C.robot); r(rx, 74, 14, 2, C.robotDark);
    r(rx + 3, 58, 4, 6, "#7d7fa6"); r(rx + 8, 58, 4, 6, "#7d7fa6");
    r(rx + 6, 63, 2, 3, "#7d7fa6");
    const blink = f % 12 === 0;
    r(rx + 4, 60, 2, blink ? 1 : 2, "#1a1530"); r(rx + 9, 60, 2, blink ? 1 : 2, "#1a1530");
    r(rx - 1, 72, 2, 4, "#3a3550"); r(rx + 13, 72, 2, 4, "#3a3550");
  }

  function drawDesk(f) {
    // lamp light cone
    ctx.fillStyle = C.light;
    ctx.beginPath(); ctx.moveTo(176, 86); ctx.lineTo(160, 120); ctx.lineTo(206, 120); ctx.closePath(); ctx.fill();
    // desk
    r(160, 118, 150, 5, C.deskTop); r(160, 123, 150, 3, C.desk);
    r(164, 126, 6, 30, C.deskDark); r(300, 126, 6, 30, C.deskDark);
    r(250, 126, 50, 22, C.desk); r(252, 128, 46, 8, C.deskDark); r(252, 138, 46, 8, C.deskDark);
    r(272, 131, 6, 2, C.deskTop); r(272, 141, 6, 2, C.deskTop);
    // lamp
    r(170, 114, 12, 4, C.lampDark); r(175, 92, 2, 22, "#7d7fa6");
    r(171, 84, 12, 6, C.lamp); r(173, 82, 8, 2, C.lamp); r(172, 90, 10, 1, "#ffd1dc");
    // monitor
    r(194, 78, 56, 36, C.monFrame);
    r(197, 81, 50, 29, C.screen);
    for (let y = 82; y < 110; y += 2) r(197, y, 50, 1, C.screen2); // scanlines
    codeLines.forEach((l, i) => r(200 + l.indent, 84 + i * 3.6, l.w, 2, l.c));
    if (f % 4 < 2) r(200, 84 + 7 * 3.6, 4, 2, "#5a2c4f"); // blinking cursor
    r(219, 114, 6, 4, "#3a3550"); r(212, 117, 20, 2, "#3a3550");
    // mug with steam
    r(253, 111, 7, 7, "#8fd3ff"); r(260, 113, 2, 3, "#8fd3ff"); r(254, 112, 5, 1, "#5a3a2a");
    if (f % 6 < 3) { r(255, 106, 1, 2, "#c9c3e6"); r(257, 103, 1, 2, "#c9c3e6"); }
    else { r(256, 105, 1, 2, "#c9c3e6"); r(255, 102, 1, 2, "#c9c3e6"); }
    // drone on the desk with spinning props
    const dx = 272, dy = 108;
    r(dx + 6, dy + 3, 12, 5, C.drone); r(dx + 7, dy + 8, 10, 2, C.droneDark);
    r(dx, dy + 2, 24, 2, C.droneDark);
    const spin = f % 2 === 0;
    r(dx - 2, dy, spin ? 7 : 3, 1, "#c9c3e6"); r(dx + (spin ? 19 : 21), dy, spin ? 7 : 3, 1, "#c9c3e6");
    r(dx + 1, dy + 1, 1, 1, C.droneDark); r(dx + 22, dy + 1, 1, 1, C.droneDark);
    r(dx + 11, dy + 5, 2, 1, f % 3 === 0 ? C.ledOff : C.led);
    r(dx + 8, dy + 10, 1, 4, C.droneDark); r(dx + 15, dy + 10, 1, 4, C.droneDark);
    // chair (in front of desk)
    r(208, 121, 30, 21, C.chair); r(210, 123, 26, 17, C.chair2);
    r(204, 140, 38, 6, C.chair); r(221, 146, 4, 14, "#141026");
    r(208, 160, 30, 2, "#141026"); r(207, 162, 3, 2, "#141026"); r(236, 162, 3, 2, "#141026");
  }

  function draw(f) {
    drawRoom(f);
    drawWindow(f);
    drawPoster();
    drawShelves(f);
    drawDesk(f);
    // soft vignette
    const g = ctx.createRadialGradient(W / 2, H / 2, 60, W / 2, H / 2, 200);
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(1, "rgba(10,6,24,0.45)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let frame = 0;
  draw(frame);
  if (!reduce) setInterval(() => { frame++; draw(frame); }, 250);
})();
