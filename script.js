/* ============================================================
   Osvaldo Rodriguez Garcia · pixel portfolio
   Edit the lists below to update the site:
     CONTACT  - your links
     PROJECTS - your main projects (empty for now)
     SKILLS   - technical skills
     SOFT     - soft skills and languages
   ============================================================ */

// ---------- 1. Contact links (leave "" to hide a button) ----------
const CONTACT = {
  github: "https://github.com/rodriguezosvaldo",
  linkedin: "https://www.linkedin.com/in/rodriguezosvaldo/",
  email: "rodriguezosvaldo.jobs@gmail.com",
  resume: "", // e.g. "assets/resume.pdf"
};

// ---------- 2. Projects ----------
// Add one object per project. Example:
// {
//   title: { en: "Solvio", es: "Solvio" },
//   description: { en: "Personal finance app...", es: "App de finanzas personales..." },
//   tags: ["React", "Supabase"],
//   image: "assets/projects/solvio.png",            // optional
//   repo: "https://github.com/rodriguezosvaldo/...", // optional
//   demo: "https://...",                             // optional
// },
const PROJECTS = [];
const EMPTY_SLOTS = 3; // placeholder cards shown while PROJECTS is empty

// ---------- 3. Skills ----------
const SKILLS = [
  { name: "JavaScript", icon: "{ }", group: "lang" },
  { name: "HTML", icon: "</>", group: "lang" },
  { name: "CSS", icon: "#", group: "lang" },
  { name: "Tailwind CSS", icon: "~", group: "fw" },
  { name: "React", icon: "⚛", group: "fw" },
  { name: "Python", icon: "◆", group: "lang" },
  { name: "Pandas", icon: "▤", group: "data" },
  { name: "SQL", icon: "▦", group: "data" },
  { name: "Git", icon: "⎇", group: "tools" },
  { name: "GitHub", icon: "★", group: "tools" },
];
const SOFT = [
  { en: "Problem Solving", es: "Resolución de problemas" },
  { en: "Team Collaboration", es: "Trabajo en equipo" },
  { en: "Leadership", es: "Liderazgo" },
  { en: "Initiative", es: "Iniciativa" },
  { en: "Time Management", es: "Gestión del tiempo" },
  { en: "Spanish (native)", es: "Español (nativo)" },
  { en: "English", es: "Inglés" },
];

// ---------- Translations ----------
const I18N = {
  en: {
    "nav.about": "About", "nav.experience": "Experience", "nav.projects": "Projects",
    "nav.skills": "Skills", "nav.contact": "Contact",
    "hero.role": "Computer Science Student · Software Developer",
    "hero.tag": "From building hotels to building software.",
    "hero.cta1": "View projects", "hero.cta2": "Contact me",
    "about.title": "About me",
    "about.p1": "I'm a detail-oriented professional with a background in mechanical engineering, construction management and HVAC, now moving into software development.",
    "about.p2": "In Cuba I spent about five years managing construction sites and HVAC work, including the Iberostar Coral Esmeralda hotel and the Havana Cruise Terminal. Today I study Computer Science at the University of Louisville, build automation systems for industrial 3D printers at LARRI, and research drone deployment for emergency response.",
    "about.p3": "I have experience in web development, data analytics and research, and I bring the planning and leadership I learned on construction sites to every project.",
    "exp.title": "Experience", "exp.inprogress": "In progress",
    "exp.ge.role": "Digital Technology Intern", "exp.ge.when": "Starting Jan 2027",
    "exp.ge.desc": "Accepted into the Digital Technology internship program.",
    "exp.larri.role": "Student Assistant", "exp.larri.when": "May 2026 – Present",
    "exp.larri.b1": "Developing algorithms and automation systems to optimize the performance and reliability of industrial 3D printing processes.",
    "exp.larri.b2": "Building an AI model that detects print failures automatically.",
    "exp.daso.role": "Undergraduate Researcher", "exp.daso.org": "DASO Lab & MetroSafe · University of Louisville",
    "exp.daso.b1": "Drones as first responders for EMS.",
    "exp.daso.b2": "Optimization of drone deployment for emergency response.",
    "exp.geop.role": "Manufacturing Operator", "exp.geop.when": "Nov 2023 – Jul 2025",
    "exp.hvac.role": "HVAC Specialist", "exp.hvac.when": "Sep 2020 – Jul 2022",
    "exp.hvac.b1": "Repaired the main A/C system at Camagüey's principal hospital, restoring capacity from 70% to 95% after a 3-month outage.",
    "exp.hvac.b2": "Built an Excel-based system for accountability, client tracking and resource allocation, improving efficiency by 20%.",
    "exp.site.role": "Construction Site Manager", "exp.site.when": "May 2017 – Sep 2020",
    "exp.site.b1": "Led on-site updates to HVAC design drawings during construction of the Iberostar Coral Esmeralda hotel in Cayo Cruz, cutting execution time by two months and saving an estimated $200,000.",
    "exp.site.b2": "Led the execution of Terminal 2 at the Havana Cruise Terminal, delivering the foundation phase four months ahead of schedule.",
    "exp.site.b3": "Worked with French company Bouygues Construction on a study of the terminal's foundation piles, helping finish the structural assessment in record time.",
    "edu.title": "Education",
    "edu.uofl.deg": "Bachelor of Arts in Computer Science", "edu.uofl.when": "Jan 2025 – Present",
    "edu.jctc.deg": "Associate of Science, Computer and Information Technology", "edu.jctc.when": "Jun 2023 – Dec 2025",
    "edu.mech.deg": "Bachelor of Applied Science, Mechanical Engineering", "edu.mech.when": "Sep 2010 – May 2016",
    "edu.ford.deg": "Ford Philanthropy Scholarship", "edu.ford.desc": "STEM scholarship, 2026.",
    "cert.title": "Certifications", "cert.web": "Web Development",
    "cert.web.desc": "Team project LouCares: a website that helps people in need find shelters, food banks and other essential resources.",
    "proj.title": "Projects", "proj.sub": "My main projects will appear here soon.",
    "proj.empty.title": "Empty slot", "proj.empty.desc": "A new project is loading...",
    "proj.code": "Code", "proj.demo": "Demo",
    "skills.title": "Skills", "skills.soft": "Soft skills & languages",
    "skills.group.lang": "language", "skills.group.fw": "framework", "skills.group.data": "data",
    "skills.group.tools": "tools",
    "contact.title": "Contact",
    "contact.p": "Want to work together or talk about a project? Find me here:",
    "contact.resume": "Resume",
    "footer.made": "Made with pixels in Louisville, KY",
  },
  es: {
    "nav.about": "Sobre mí", "nav.experience": "Experiencia", "nav.projects": "Proyectos",
    "nav.skills": "Habilidades", "nav.contact": "Contacto",
    "hero.role": "Estudiante de Ciencias de la Computación · Desarrollador de software",
    "hero.tag": "De construir hoteles a construir software.",
    "hero.cta1": "Ver proyectos", "hero.cta2": "Contáctame",
    "about.title": "Sobre mí",
    "about.p1": "Soy un profesional detallista con formación en ingeniería mecánica, dirección de obras y climatización (HVAC), y ahora me dedico al desarrollo de software.",
    "about.p2": "En Cuba trabajé cerca de cinco años dirigiendo obras y proyectos de climatización, entre ellos el hotel Iberostar Coral Esmeralda y la Terminal de Cruceros de La Habana. Hoy estudio Ciencias de la Computación en la Universidad de Louisville, desarrollo sistemas de automatización para impresoras 3D industriales en LARRI e investigo el despliegue de drones para emergencias.",
    "about.p3": "Tengo experiencia en desarrollo web, análisis de datos e investigación, y aplico en cada proyecto la planificación y el liderazgo que aprendí en las obras.",
    "exp.title": "Experiencia", "exp.inprogress": "En curso",
    "exp.ge.role": "Pasante de Tecnología Digital", "exp.ge.when": "Desde ene 2027",
    "exp.ge.desc": "Aceptado en el programa de pasantías de Tecnología Digital.",
    "exp.larri.role": "Asistente estudiantil", "exp.larri.when": "May 2026 – Actual",
    "exp.larri.b1": "Desarrollo algoritmos y sistemas de automatización para mejorar el rendimiento y la fiabilidad de procesos de impresión 3D industrial.",
    "exp.larri.b2": "Desarrollo un modelo de IA que detecta fallos de impresión automáticamente.",
    "exp.daso.role": "Investigador de pregrado", "exp.daso.org": "DASO Lab y MetroSafe · Universidad de Louisville",
    "exp.daso.b1": "Drones como primera respuesta para emergencias médicas (EMS).",
    "exp.daso.b2": "Optimización del despliegue de drones para respuesta a emergencias.",
    "exp.geop.role": "Operador de manufactura", "exp.geop.when": "Nov 2023 – Jul 2025",
    "exp.hvac.role": "Especialista en HVAC", "exp.hvac.when": "Sep 2020 – Jul 2022",
    "exp.hvac.b1": "Reparé el sistema principal de aire acondicionado del hospital provincial de Camagüey y llevé su capacidad del 70% al 95% tras 3 meses fuera de servicio.",
    "exp.hvac.b2": "Creé un sistema en Excel para control, seguimiento de clientes y asignación de recursos, que mejoró la eficiencia un 20%.",
    "exp.site.role": "Jefe de obra", "exp.site.when": "May 2017 – Sep 2020",
    "exp.site.b1": "Dirigí en obra los cambios a los planos de climatización durante la construcción del hotel Iberostar Coral Esmeralda en Cayo Cruz, reduciendo la ejecución en dos meses y ahorrando unos $200,000.",
    "exp.site.b2": "Dirigí la ejecución de la Terminal 2 de la Terminal de Cruceros de La Habana y entregué la fase de cimentación cuatro meses antes de lo previsto.",
    "exp.site.b3": "Colaboré con la empresa francesa Bouygues Construction en un estudio de los pilotes de cimentación de la terminal, y terminamos la evaluación estructural en tiempo récord.",
    "edu.title": "Educación",
    "edu.uofl.deg": "Licenciatura en Ciencias de la Computación (B.A.)", "edu.uofl.when": "Ene 2025 – Actual",
    "edu.jctc.deg": "Asociado en Ciencias, Tecnología Informática", "edu.jctc.when": "Jun 2023 – Dic 2025",
    "edu.mech.deg": "Ingeniería Mecánica", "edu.mech.when": "Sep 2010 – May 2016",
    "edu.ford.deg": "Beca Ford Philanthropy", "edu.ford.desc": "Beca STEM, 2026.",
    "cert.title": "Certificaciones", "cert.web": "Desarrollo web",
    "cert.web.desc": "Proyecto en equipo LouCares: un sitio que ayuda a personas necesitadas a encontrar albergues, bancos de alimentos y otros recursos esenciales.",
    "proj.title": "Proyectos", "proj.sub": "Muy pronto aquí estarán mis proyectos principales.",
    "proj.empty.title": "Espacio libre", "proj.empty.desc": "Cargando un nuevo proyecto...",
    "proj.code": "Código", "proj.demo": "Demo",
    "skills.title": "Habilidades", "skills.soft": "Habilidades blandas e idiomas",
    "skills.group.lang": "lenguaje", "skills.group.fw": "framework", "skills.group.data": "datos",
    "skills.group.tools": "herramientas",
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

function renderSoft() {
  const box = document.getElementById("softGrid");
  if (!box) return;
  box.innerHTML = SOFT.map((x) => `<span class="pixel-box chip">${escapeHtml(pick(x))}</span>`).join("");
}

function renderContact() {
  const box = document.getElementById("contactLinks");
  if (!box) return;
  const links = [];
  if (CONTACT.github) links.push(`<a class="btn btn-primary" href="${escapeHtml(CONTACT.github)}" target="_blank" rel="noopener">GitHub</a>`);
  if (CONTACT.linkedin) links.push(`<a class="btn" href="${escapeHtml(CONTACT.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`);
  if (CONTACT.email) links.push(`<a class="btn" href="mailto:${escapeHtml(CONTACT.email)}">Email</a>`);
  if (CONTACT.email) links.push(`<p class="contact-mail">${escapeHtml(CONTACT.email)}</p>`);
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
  renderSoft();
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
   Pixel scene: Osvaldo's desk at night, drawn at 320x180
   and scaled up with crisp pixels.
   ============================================================ */
(function scene() {
  const canvas = document.getElementById("scene");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const W = 320, H = 180;
  const r = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x | 0, y | 0, w | 0, h | 0); };
  const px = (x, y, c) => r(x, y, 1, 1, c);

  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  // fixed random details
  const grain = Array.from({ length: 26 }, () => ({ x: 34 + rnd() * 280, y: 124 + rnd() * 24, w: 6 + rnd() * 26 }));
  const blobs = [{ x: 87, y: 74, s: 3, p: 0 }, { x: 89, y: 64, s: 2, p: 2.1 }, { x: 86, y: 68, s: 2, p: 4.2 }];

  function wall() {
    r(0, 0, W, H, "#1d1730"); r(0, 156, W, 24, "#18132a"); // floor and shadow under the desk
    // back wall, banded from dark corners to the lit middle
    const bands = ["#2b2340", "#342a4c", "#3d3156", "#463860", "#4f3f68"];
    for (let x = 0; x < W; x += 8) {
      const d = Math.abs(x + 4 - 168) / 168; // distance from the lamp
      const i = Math.max(0, Math.min(4, 4 - Math.floor(d * 5)));
      r(x, 0, 8, 124, bands[i]);
    }
    // side wall on the left, a bit darker, with the corner line
    r(0, 0, 70, 124, "rgba(20,14,34,0.35)");
    r(70, 0, 2, 124, "#241d36");
    // sloped ceiling
    ctx.fillStyle = "#211a33";
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(150, 0); ctx.lineTo(72, 14); ctx.lineTo(0, 10); ctx.closePath(); ctx.fill();
    r(0, 0, W, 2, "#1a1429");
  }

  function painting() {
    r(12, 16, 42, 38, "#15111f");          // shadow
    r(14, 14, 40, 36, "#efe9f2");          // canvas
    r(14, 14, 40, 1, "#ffffff");
    // orange sun, one dark brush stroke, a few drips
    r(26, 22, 14, 12, "#ff8a3d"); r(28, 20, 10, 16, "#ff8a3d"); r(30, 24, 6, 6, "#ffb057");
    r(18, 38, 30, 2, "#1b1b22"); r(42, 19, 2, 12, "#1b1b22");
    [[20, "#2f6fd6"], [27, "#ff4f8b"], [34, "#2f6fd6"], [45, "#ffd23f"]].forEach(([x, c], k) => r(x, 40, 1, 4 + (k % 3) * 2, c));
  }

  function shelf(f) {
    const blk = "#14111c", blk2 = "#221d2e";
    // frame posts and top board
    r(42, 84, 4, 36, blk); r(108, 84, 4, 36, blk);
    r(40, 78, 74, 4, blk2); r(40, 82, 74, 2, blk);
    // pothos in a white pot, with a few vines hanging over the edge
    r(50, 70, 11, 8, "#f2f0f5"); r(49, 69, 13, 2, "#ffffff"); r(50, 76, 11, 2, "#d6d3e0");
    const leafAt = (x, y, k) => {
      const sway = k % 2 ? Math.round(Math.sin(f * 0.3 + k) * 0.6) : 0;
      x += sway;
      r(x, y, 3, 2, "#4fae6a"); px(x + 1, y - 1, "#4fae6a"); px(x + 1, y + 2, "#2f7d4c"); px(x, y, "#8fd88f");
    };
    [[48, 64], [52, 60], [56, 57], [60, 61], [55, 65], [50, 67], [59, 66], [62, 64], [53, 63]].forEach(([x, y], k) => leafAt(x, y, k));
    [[49, 72], [48, 77], [47, 82], [61, 72], [62, 77]].forEach(([x, y], k) => { r(x + 1, y - 3, 1, 3, "#2f7d4c"); leafAt(x, y, k + 3); });
    // snake plant in a dark pot
    r(66, 71, 10, 7, "#3a3546"); r(65, 70, 12, 2, "#4a4458");
    [[67, 58], [69, 54], [71, 57], [73, 60]].forEach(([x, top]) => {
      r(x, top, 2, 70 - top, "#3f8f5c"); r(x, top + 2, 1, 68 - top, "#a8c66c"); px(x, top - 1, "#3f8f5c");
      for (let y = top + 3; y < 69; y += 3) px(x + 1, y, "#2b6b44");
    });
    // lava lamp: silver base, purple glass, moving blobs
    r(82, 74, 14, 4, "#b8bccd"); r(83, 70, 12, 4, "#d6d9e6");
    r(84, 52, 10, 18, "#b04fd6"); r(85, 50, 8, 2, "#c46be2"); r(86, 48, 6, 2, "#d6d9e6"); r(87, 46, 4, 2, "#b8bccd");
    r(84, 52, 2, 18, "#c46be2");
    blobs.forEach((b) => {
      const y = 52 + ((Math.sin(f * 0.18 + b.p) + 1) / 2) * (16 - b.s);
      r(b.x, y, b.s + 1, b.s, "#ff8a3d"); px(b.x, y, "#ffb057");
    });
    ctx.fillStyle = "rgba(196,107,226,0.10)"; ctx.fillRect(74, 40, 30, 40);
    // headphones hanging from a hook on the wall
    r(105, 48, 3, 2, "#121019"); px(106, 50, "#121019");
    const band = "#2a2633";
    [[101, 60], [101, 57], [102, 55], [103, 53], [104, 52], [105, 51], [106, 51], [107, 51], [108, 52], [109, 53], [110, 55], [111, 57], [111, 60]].forEach(([x, y]) => r(x, y, 2, 2, band));
    px(104, 51, "#4a4458"); px(105, 50, "#4a4458");
    r(99, 60, 5, 9, band); r(110, 60, 5, 9, band);
    r(103, 61, 1, 7, "#4a4458"); r(110, 61, 1, 7, "#4a4458");
    r(100, 62, 2, 4, "#ff6f91"); r(112, 62, 2, 4, "#ff6f91");
  }

  function desk(f) {
    // desk top seen from above, black wood with grain
    r(30, 120, 290, 30, "#1c1825");
    grain.forEach((g) => r(g.x, g.y, g.w, 1, "#262033"));
    r(30, 120, 290, 1, "#2e2840");
    r(30, 150, 290, 4, "#100d17"); r(34, 154, 6, 26, "#100d17"); r(306, 154, 6, 26, "#100d17");
    // lower shelf glow from the led strip under the top shelf
    ctx.fillStyle = "rgba(255,226,170,0.20)"; ctx.fillRect(46, 84, 62, 36);
    r(46, 84, 62, 1, "#ffe2aa");
    // city skyline figurine
    r(47, 116, 12, 3, "#9ea3b8");
    [[48, 108, 2], [50, 103, 2], [53, 110, 2], [56, 106, 2]].forEach(([x, y, w]) => r(x, y, w, 116 - y, "#c9cde0"));
    px(50, 102, "#c9cde0");
    // cactus in white pot
    r(60, 110, 12, 10, "#f2f0f5"); r(59, 109, 14, 2, "#ffffff");
    r(62, 98, 8, 11, "#7fae6a"); r(63, 96, 6, 2, "#7fae6a"); r(64, 95, 4, 1, "#f0a050");
    for (let y = 97; y < 108; y += 2) { px(62, y, "#e9f2d8"); px(69, y + 1, "#e9f2d8"); px(65, y, "#5d8a4c"); }
    // black bar with three figures stacked on it: Naruto, Luffy and Cartman
    r(81, 85, 3, 35, "#0e0c14");
    const figs = {
      Y: "#ffd23f", G: "#9aa0ae", g: "#5d6272", S: "#f6d0a0", b: "#3a8ee6", O: "#ff8a2a", K: "#26222e",
      T: "#e2c27a", R: "#e0403a", W: "#ffffff", B: "#3a62c8", C: "#3ac0e6", y: "#ffe066", k: "#111111",
    };
    const sprite = (rows, x, y) => rows.forEach((row, dy) => [...row].forEach((ch, dx) => { if (figs[ch]) px(x + dx, y + dy, figs[ch]); }));
    sprite([
      ".Y.Y..Y.Y.",
      "YYYYYYYYYY",
      "YGGGgGGGGY",
      "YSSSSSSSSY",
      ".SbSSSSbS.",
      ".SSSSSSSS.",
      "..OKKKKO..",
      "GSOKKKKOS.",
      "..OOOOOO..",
      "..OO..OO..",
      "..KK..KK..",
    ], 77, 86);
    sprite([
      "...TTTT...",
      "..TRRRRT..",
      "TTTTTTTTTT",
      ".KSSSSSSK.",
      ".SkSSSSkS.",
      ".SSWWWWSS.",
      "..RRSSRR..",
      ".SRRSSRRS.",
      "..yyyyyy..",
      "..BBBBBB..",
      "..SS..SS..",
    ], 77, 97);
    sprite([
      "....yy....",
      "..CCCCCC..",
      ".CCCCCCCC.",
      ".yyyyyyyy.",
      ".SWWSSWWS.",
      ".SWkSSkWS.",
      ".SSSSSSSS.",
      "RRRRRRRRRR",
      "RRRRkRRRRR",
      "RRRRRRRRRR",
      ".RRRRRRRR.",
    ], 77, 108);
    // mac mini
    r(94, 114, 14, 6, "#c9ccd8"); r(94, 114, 14, 1, "#e6e8f0"); r(95, 118, 2, 1, "#7d8096");
    // light bar above the monitor and its warm light
    const glow = ctx.createRadialGradient(166, 62, 4, 166, 100, 120);
    glow.addColorStop(0, "rgba(255,226,180,0.28)"); glow.addColorStop(1, "rgba(255,226,180,0)");
    ctx.fillStyle = glow; ctx.fillRect(40, 40, 260, 120);
    r(118, 56, 96, 3, "#121019"); r(120, 59, 92, 1, "#fff1d6");
    r(160, 52, 2, 4, "#121019"); r(160, 50, 52, 2, "#121019"); r(210, 50, 2, 70, "#121019"); // arm and clamp
    r(208, 118, 6, 3, "#121019");
    // monitor
    r(122, 64, 86, 50, "#0f0d15");
    screen(f);
    // white stand
    r(161, 114, 8, 8, "#e8e8ef"); r(150, 121, 30, 4, "#f2f2f7"); r(150, 124, 30, 1, "#b9b9c6");
    // keyboard
    r(128, 131, 72, 10, "#141119"); r(129, 132, 70, 8, "#1c1824");
    for (let y = 133; y < 140; y += 2) for (let x = 131; x < 197; x += 3) px(x, y, "#3a3448");
    r(150, 139, 24, 1, "#3a3448");
    // mouse pad and mouse
    r(214, 132, 34, 16, "#25212f"); r(228, 135, 9, 12, "#3a3546"); r(229, 136, 7, 4, "#4a4458"); px(232, 137, "#5aa9e6");
    // glass mug with tea and steam
    r(232, 112, 12, 11, "rgba(220,230,255,0.25)"); r(233, 116, 10, 7, "#c98d3a"); r(244, 114, 2, 6, "rgba(220,230,255,0.35)");
    r(232, 112, 12, 1, "rgba(255,255,255,0.5)");
    const st = f % 6 < 3 ? 0 : 1;
    px(236 + st, 108, "#cfc8e6"); px(237 - st, 105, "#cfc8e6"); px(239 + st, 106, "#cfc8e6");
    // pen holder with highlighters
    r(280, 108, 22, 14, "#eeeef4"); r(280, 108, 22, 1, "#ffffff");
    [["#ff4f8b", 282, 96], ["#ffd23f", 285, 98], ["#ff8a3d", 288, 94], ["#3ac0e6", 291, 99], ["#7dff9a", 294, 97], ["#f2f2f7", 297, 92]].forEach(([c, x, y]) => {
      r(x, y, 2, 108 - y, c); px(x, y - 1, "#1b1b22");
    });
  }

  function screen(f) {
    const x0 = 124, y0 = 66, w = 82, h = 46;
    r(x0, y0, w, h, "#0b0a12");
    // editor window
    r(x0 + 3, y0 + 3, w - 6, h - 6, "#15121f");
    r(x0 + 3, y0 + 3, w - 6, 4, "#221d33");
    px(x0 + 5, y0 + 4, "#ff6f91"); px(x0 + 7, y0 + 4, "#ffd38a"); px(x0 + 9, y0 + 4, "#7dff9a");
    r(x0 + 14, y0 + 4, 16, 3, "#15121f"); r(x0 + 16, y0 + 5, 10, 1, "#8f86b0");
    const col = { k: "#ff6f91", f: "#5aa9e6", s: "#ffd38a", p: "#8f86b0", v: "#e8e2ff", c: "#5f5880", n: "#b48cff" };
    const code = [
      [[0, "c", 22]],
      [[0, "k", 5], [6, "v", 7], [14, "p", 1], [16, "s", 14]],
      [[0, "k", 8], [9, "f", 9], [19, "p", 3]],
      [[4, "k", 5], [10, "v", 6], [17, "p", 1], [19, "f", 8], [28, "p", 2]],
      [[4, "v", 6], [11, "p", 1], [12, "f", 5], [18, "p", 1], [19, "s", 10], [30, "p", 2]],
      [[4, "k", 2], [7, "p", 1], [8, "v", 5], [14, "p", 1], [16, "n", 2], [18, "p", 2]],
      [[8, "f", 7], [15, "p", 1], [16, "v", 8], [25, "p", 2]],
      [[4, "p", 1]],
      [[0, "p", 1]],
      [[0, "f", 9], [9, "p", 3]],
    ];
    const total = code.reduce((a, l) => a + l.reduce((b, t) => b + t[2], 0), 0);
    let left = reduce ? total : (f * 3) % (total + 36);
    let cx = x0 + 10, cy = y0 + 10;
    code.forEach((line, i) => {
      const y = y0 + 10 + i * 3;
      r(x0 + 5, y, 2, 1, "#3a3352");            // line number
      line.forEach(([dx, c, len]) => {
        if (left <= 0) return;
        const n = Math.min(len, left);
        r(x0 + 10 + dx, y, n, 1, col[c]);
        left -= n;
        cx = x0 + 10 + dx + n + 1; cy = y;
      });
    });
    if (f % 4 < 2) r(cx, cy - 1, 1, 3, "#ece6ff");  // blinking cursor
    // status bar
    r(x0 + 3, y0 + h - 5, w - 6, 2, "#2a2240"); r(x0 + 5, y0 + h - 5, 8, 2, "#5aa9e6");
  }

  function draw(f) {
    wall();
    painting();
    shelf(f);
    desk(f);
    // soft vignette
    const g = ctx.createRadialGradient(W / 2, H / 2, 70, W / 2, H / 2, 210);
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(1, "rgba(10,6,24,0.5)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let frame = 0;
  draw(frame);
  if (!reduce) setInterval(() => { frame++; draw(frame); }, 250);
})();
