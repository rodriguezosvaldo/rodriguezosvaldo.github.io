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
  resume: "assets/Osvaldo-Rodriguez-Resume.pdf",
};

// ---------- 2. Projects ----------
// Add one object per project. Example:
// {
//   title: "Solvio",
//   description: "Personal finance app...",
//   tags: ["React", "Supabase"],
//   image: "assets/projects/solvio.png",            // optional
//   repo: "https://github.com/rodriguezosvaldo/...", // optional
//   demo: "https://...",                             // optional
// },
const PROJECTS = [
  {
    title: "LARRI BlackBelt Printer Monitoring System",
    description: "Most of my LARRI work (89+ commits): ESP32 firmware, alerting, watchdog, calibration, a digital twin, a SQLite database and printer macros.",
    tags: ["C++/ESP32-S3", "Python", "HX711", "Duet 3"],
    repo: "https://github.com/rodriguezosvaldo/LARRI_BlackbeltPrinter",
  },
  {
    title: "Spaghetti Failure Detection Model",
    description: "Training and evaluation pipeline for an ML model that detects spaghetti printing on industrial 3D printers.",
    tags: ["Python", "TensorFlow/Keras", "EfficientNet-B0"],
    repo: "https://github.com/rodriguezosvaldo/EfficientNet_model",
  },
  {
    title: "DroneDockOptimizer",
    description: "Open-source tool from my MetroSafe research, in active development for wider use by the optimization community.",
    tags: ["Python", "PuLP/HiGHS", "FastAPI", "JavaScript"],
    repo: "https://github.com/rodriguezosvaldo/DroneDockOptimizer",
  },
  {
    title: "Debh Nails",
    description: "Website for a nail salon.",
    tags: ["HTML", "Tailwind CSS", "JavaScript"],
    repo: "https://github.com/rodriguezosvaldo/DebhNails",
    demo: "https://debhnails.com/",
  },
  {
    title: "Solvio",
    description: "Personal finance app.",
    tags: ["React", "Supabase", "Gemini API"],
    repo: "https://github.com/rodriguezosvaldo/Solvio",
  },
  {
    title: "Movies Game",
    description: "Interactive game.",
    tags: ["Python", "Tkinter"],
    repo: "https://github.com/rodriguezosvaldo/MoviesGame",
  },
];
const EMPTY_SLOTS = 3; // placeholder cards shown while PROJECTS is empty

// ---------- 3. Skills ----------
const SKILLS = [
  { name: "Python", icon: "◆", group: "lang" },
  { name: "C++", icon: "++", group: "lang" },
  { name: "JavaScript", icon: "{ }", group: "lang" },
  { name: "SQL", icon: "▦", group: "lang" },
  { name: "HTML/CSS", icon: "</>", group: "lang" },
  { name: "ESP32", icon: "▣", group: "embedded" },
  { name: "PlatformIO", icon: "⚙", group: "embedded" },
  { name: "Sensors & calibration", icon: "≋", group: "embedded" },
  { name: "G-code", icon: "G1", group: "embedded" },
  { name: "REST/JSON APIs", icon: "⇄", group: "backend" },
  { name: "FastAPI", icon: "⚡", group: "backend" },
  { name: "Alerting pipelines", icon: "!", group: "backend" },
  { name: "Watchdog/failover", icon: "◉", group: "backend" },
  { name: "Docker", icon: "▤", group: "backend" },
  { name: "Git/GitHub", icon: "⎇", group: "backend" },
  { name: "TensorFlow/Keras", icon: "◈", group: "ai" },
  { name: "PyTorch", icon: "✸", group: "ai" },
  { name: "Computer vision", icon: "◎", group: "ai" },
  { name: "Pandas", icon: "▥", group: "ai" },
  { name: "MIP optimization", icon: "∑", group: "ai" },
  { name: "React", icon: "⚛", group: "web" },
  { name: "Vue.js", icon: "V", group: "web" },
  { name: "Tailwind CSS", icon: "~", group: "web" },
  { name: "Supabase", icon: "▲", group: "web" },
];
const SOFT = [
  "Problem Solving",
  "Team Collaboration",
  "Leadership",
  "Initiative",
  "Time Management",
  "Spanish (native)",
  "English",
];

// ---------- Labels used by the lists above ----------
const TEXT = {
  "proj.empty.title": "Empty slot",
  "proj.empty.desc": "A new project is loading...",
  "proj.code": "Code",
  "proj.demo": "Live site",
  "skills.group.lang": "language",
  "skills.group.embedded": "embedded",
  "skills.group.backend": "backend",
  "skills.group.ai": "AI / data",
  "skills.group.web": "web",
  "contact.resume": "Resume",
};
const t = (key) => TEXT[key] || key;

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
        <h3>${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.description)}</p>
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
  box.innerHTML = SOFT.map((x) => `<span class="pixel-box chip">${escapeHtml(x)}</span>`).join("");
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

document.getElementById("year").textContent = new Date().getFullYear();
renderProjects();
renderSkills();
renderSoft();
renderContact();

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
    // cactus in white pot
    r(53, 110, 12, 10, "#f2f0f5"); r(52, 109, 14, 2, "#ffffff");
    r(55, 98, 8, 11, "#7fae6a"); r(56, 96, 6, 2, "#7fae6a"); r(57, 95, 4, 1, "#f0a050");
    for (let y = 97; y < 108; y += 2) { px(55, y, "#e9f2d8"); px(62, y + 1, "#e9f2d8"); px(58, y, "#5d8a4c"); }
    // black bar with three figures stacked on it: Naruto, Luffy and Cartman
    r(76, 85, 3, 35, "#0e0c14");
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
    ], 72, 86);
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
    ], 72, 97);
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
    ], 72, 108);
    // mac mini
    r(88, 114, 14, 6, "#c9ccd8"); r(88, 114, 14, 1, "#e6e8f0"); r(89, 118, 2, 1, "#7d8096");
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

/* Mobile menu: open and close the nav from the MENU button */
(function navMenu() {
  const btn = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");
  if (!btn || !nav) return;
  const bar = btn.closest(".topbar");
  const setOpen = open => {
    bar.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
  };
  btn.addEventListener("click", () => setOpen(!bar.classList.contains("open")));
  nav.addEventListener("click", e => { if (e.target.closest("a")) setOpen(false); });
})();
