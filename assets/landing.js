// De centrale pagina: vier seizoenen in één kustbeeld. Wijs een seizoen aan en de baan schuift open.
// Hier kies je alleen het seizoen; alle verdere links staan in de editie van dat seizoen.
import { ORDER, SEASONS } from "./seasons.js";
import { loadSite, seasonNow } from "./site.js";
import { U, setMeta, langSwitch, wireLangSwitch } from "./i18n.js";

const pano = document.getElementById("pano");
const panels = ORDER.map((k) => pano.querySelector(`.panel[data-season="${k}"]`));
const wide = matchMedia("(min-width: 861px)");
const calm = matchMedia("(prefers-reduced-motion: reduce)");

document.getElementById("year").textContent = new Date().getFullYear();

// ---------- De teksten in de taal van de bezoeker ----------
// In index.html staan ze in het Nederlands; hier komen ze in de gekozen taal, nog voor het beeld opkomt.
const L = U.landing;
setMeta(L.title, L.desc);
document.querySelector("#intro .eyebrow").textContent = L.eyebrow;
document.querySelector("#intro h1").innerHTML = L.h1;
panels.forEach((p, i) => {
  const S = SEASONS[ORDER[i]];
  p.setAttribute("aria-label", L.panelAria(S.edition, S.name));
  p.querySelector(".now").lastChild.textContent = L.now;
  p.querySelector("b").textContent = S.name;
  p.querySelector(".months").textContent = S.months;
});
// Lange seizoensnamen (Printemps, Frühling) krijgen een iets kleinere letter, zodat ze in hun baan passen.
pano.classList.toggle("long-names", ORDER.some((k) => SEASONS[k].name.length > 7));
document.getElementById("lang-slot").outerHTML = langSwitch();
wireLangSwitch();
document.documentElement.classList.remove("vertalen");

// ---------- Welk seizoen loopt nu? ----------
const now = seasonNow(await loadSite());
const nowIdx = ORDER.indexOf(now);
panels[nowIdx].classList.add("is-now");

// ---------- De banen ----------
// Elke baan heeft een linker- en rechterrand in procent. De randen staan licht schuin (SLANT) en
// tussen twee banen blijft een smalle lichte naad (GAP).
const SLANT = 1.6, GAP = 0.09;
let active = null;
const edges = panels.map((_, i) => ({ l: i * 25, r: (i + 1) * 25 }));  // huidige stand
let target = edges.map((e) => ({ ...e }));
const outerL = (i) => (i === 0 ? -8 : edges[i].l + GAP);
const outerR = (i) => (i === panels.length - 1 ? 108 : edges[i].r - GAP);

function aim() {
  const weights = panels.map((_, i) => (active === null ? (i === nowIdx ? 1.3 : 1) : i === active ? 2.7 : 1));
  const total = weights.reduce((a, b) => a + b, 0);
  let x = 0;
  target = weights.map((w) => { const l = x; x += (w / total) * 100; return { l, r: x }; });
  panels.forEach((p, i) => p.classList.toggle("on", i === active));
  pano.classList.toggle("choosing", active !== null);
}

function paint() {
  panels.forEach((p, i) => {
    const L = outerL(i), R = outerR(i);
    p.style.clipPath = `polygon(${(L + SLANT).toFixed(3)}% 0, ${(R + SLANT).toFixed(3)}% 0, ${(R - SLANT).toFixed(3)}% 100%, ${(L - SLANT).toFixed(3)}% 100%)`;
    p.style.setProperty("--c", `${((edges[i].l + edges[i].r) / 2).toFixed(3)}%`);
  });
}

function step() {
  edges.forEach((e, i) => {
    for (const k of ["l", "r"]) {
      const d = target[i][k] - e[k];
      e[k] = Math.abs(d) > 0.02 && !calm.matches ? e[k] + d * 0.11 : target[i][k];
    }
  });
  paint();
}

function setActive(i) {
  if (!wide.matches) return;
  active = i;
  aim();
}
panels.forEach((p, i) => {
  p.addEventListener("pointerenter", (e) => { if (e.pointerType !== "touch") setActive(i); });
  p.addEventListener("focus", () => setActive(i));
  p.addEventListener("blur", () => setActive(null));
});
pano.addEventListener("pointerleave", () => { setActive(null); pano.style.setProperty("--px", 0); pano.style.setProperty("--py", 0); });
// Het beeld beweegt heel licht mee met de muis, voor wat diepte.
pano.addEventListener("pointermove", (e) => {
  if (!wide.matches || calm.matches || e.pointerType === "touch") return;
  pano.style.setProperty("--px", ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
  pano.style.setProperty("--py", ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
});

// ---------- Leven in het beeld ----------
// Elke baan krijgt zijn eigen licht en beweging: bloesem en ochtendzon, glinsterende zee,
// blaadjes en een gloeiende avondzon, sneeuw, sterren en lichtjes op de pier.
const fx = document.getElementById("fx");
const ctx = fx.getContext("2d");
let W = 0, H = 0;
const rnd = (a, b) => a + Math.random() * (b - a);
const make = (n, f) => Array.from({ length: n }, f);
const bits = [
  make(14, () => ({ u: Math.random(), y: Math.random(), r: rnd(3, 6), v: rnd(0.00035, 0.0009), a: rnd(0, 6.3), va: rnd(-0.02, 0.02), p: rnd(0, 6.3), col: ["#ffc4d6", "#ffffff", "#ff9fbe"][Math.floor(Math.random() * 3)], o: rnd(0.5, 0.9) })),
  make(22, () => ({ u: Math.random(), y: rnd(0.555, 0.66), r: rnd(2, 4.5), p: rnd(0, 6.3), sp: rnd(0.0012, 0.003) })),
  make(11, () => ({ u: Math.random(), y: Math.random(), r: rnd(5, 9), v: rnd(0.0005, 0.0011), a: rnd(0, 6.3), va: rnd(-0.03, 0.03), p: rnd(0, 6.3), col: ["#ffab57", "#e2703a", "#f5c451"][Math.floor(Math.random() * 3)], o: rnd(0.6, 0.95) })),
  make(46, () => ({ u: Math.random(), y: Math.random(), r: rnd(1, 3), v: rnd(0.0005, 0.0016), p: rnd(0, 6.3), o: rnd(0.35, 0.9) })),
];
// Lichtpunten in de tekening (coördinaten van het beeld van 1600 bij 1000): [x, y, straal, kleur, sterkte, tempo]
const LAMPS = [[1335, 456], [1431, 456], [1527, 456]].map(([x, y], i) => [x, y, 46, "255,214,138", 0.5, 0.0019 + i * 0.0004]);
const glows = [
  [[330, 500, 250, "255,236,196", 0.34, 0.0007]],
  [[640, 385, 300, "255,250,214", 0.3, 0.0006]],
  [[1010, 526, 380, "255,176,96", 0.34, 0.0007], [205, 436, 60, "255,240,200", 0.6, 0.0016], ...LAMPS],
  [[1380, 195, 210, "214,232,255", 0.3, 0.0006], [205, 436, 70, "255,240,200", 0.65, 0.0016], ...LAMPS],
];
const stars = make(34, () => ({ x: rnd(1150, 1600), y: rnd(20, 430), r: rnd(0.8, 1.8), p: rnd(0, 6.3), sp: rnd(0.001, 0.003) }));

function sizeFx() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  W = pano.clientWidth; H = pano.clientHeight;
  fx.width = W * dpr; fx.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
// x op het scherm voor een deeltje op relatieve plek u in baan i, ter hoogte van y (0 tot 1).
const xAt = (i, u, y) => {
  const tilt = SLANT * (1 - 2 * y);
  const l = (i === 0 ? -2 : edges[i].l) + tilt, r = (i === 3 ? 102 : edges[i].r) + tilt;
  return ((l + u * (r - l)) / 100) * W;
};
function drawFx(t) {
  ctx.clearRect(0, 0, W, H);
  // het beeld is "cover" geschaald: zo vinden we plekken uit de tekening terug op het scherm
  const scale = Math.max(W / 1600, H / 1000), ox = (W - 1600 * scale) / 2, oy = (H - 1000 * scale) / 2;
  bits.forEach((list, i) => {
    // alles van deze baan blijft binnen haar schuine randen
    const L = outerL(i), R = outerR(i);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(((L + SLANT) / 100) * W, 0); ctx.lineTo(((R + SLANT) / 100) * W, 0); ctx.lineTo(((R - SLANT) / 100) * W, H); ctx.lineTo(((L - SLANT) / 100) * W, H);
    ctx.closePath();
    ctx.clip();

    // ademend licht van zon, maan, vuurtoren en lantaarns
    ctx.globalCompositeOperation = "lighter";
    for (const [gx, gy, gr, col, strength, speed] of glows[i]) {
      const x = ox + gx * scale, y = oy + gy * scale, r = gr * scale;
      const a = strength * (0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * speed + gx)));
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${col},${a.toFixed(3)})`);
      g.addColorStop(1, `rgba(${col},0)`);
      ctx.globalAlpha = 1;
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    if (i === 3) {
      ctx.fillStyle = "#fff";
      for (const s of stars) {
        ctx.globalAlpha = 0.25 + 0.75 * Math.abs(Math.sin(t * s.sp + s.p));
        ctx.beginPath(); ctx.arc(ox + s.x * scale, oy + s.y * scale, s.r, 0, 6.3); ctx.fill();
      }
    }
    ctx.globalCompositeOperation = "source-over";

    for (const b of list) {
      if (i === 1) {
        // glinstering op zee
        const y = oy + b.y * 1000 * scale, x = xAt(1, b.u, y / H), k = Math.abs(Math.sin(t * b.sp + b.p)), s = b.r * (0.4 + 0.6 * k);
        ctx.globalAlpha = 0.35 + 0.65 * k;
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.moveTo(x, y - s * 1.8); ctx.quadraticCurveTo(x, y, x + s * 1.8, y); ctx.quadraticCurveTo(x, y, x, y + s * 1.8); ctx.quadraticCurveTo(x, y, x - s * 1.8, y); ctx.quadraticCurveTo(x, y, x, y - s * 1.8);
        ctx.fill();
        continue;
      }
      b.y += b.v * (i === 3 ? 1.6 : 1);
      b.u += Math.sin(t / 1500 + b.p) * 0.0009 + (i === 2 ? 0.0011 : i === 0 ? 0.0004 : 0);
      if (b.y > 1.03) { b.y = -0.03; b.u = Math.random(); }
      if (b.u > 1) b.u -= 1;
      if (b.u < 0) b.u += 1;
      const y = b.y * H, x = xAt(i, b.u, b.y);
      ctx.globalAlpha = b.o;
      ctx.fillStyle = b.col ?? "#fff";
      ctx.beginPath();
      if (i === 3) ctx.arc(x, y, b.r, 0, 6.3);
      else if (i === 0) { b.a += b.va; ctx.ellipse(x, y, b.r, b.r * 0.55, b.a, 0, 6.3); }
      else {
        b.a += b.va;
        const cs = Math.cos(b.a), sn = Math.sin(b.a), pt = (px, py) => [x + px * cs - py * sn, y + px * sn + py * cs];
        const [x0, y0] = pt(-b.r, 0), [x1, y1] = pt(b.r, 0), [ax, ay] = pt(0, -b.r * 0.9), [bx, by] = pt(0, b.r * 0.9);
        ctx.moveTo(x0, y0); ctx.quadraticCurveTo(ax, ay, x1, y1); ctx.quadraticCurveTo(bx, by, x0, y0);
      }
      ctx.fill();
    }
    ctx.restore();
  });
}

// ---------- Lus ----------
function frame(t) {
  if (wide.matches && !document.hidden) {
    step();
    if (!calm.matches) drawFx(t);
  }
  requestAnimationFrame(frame);
}
function reset() {
  if (wide.matches) { sizeFx(); aim(); if (calm.matches) step(); }
  else { active = null; panels.forEach((p) => { p.style.clipPath = ""; p.style.removeProperty("--c"); p.classList.remove("on"); }); }
}
addEventListener("resize", reset);
wide.addEventListener("change", reset);
reset();
paint();
requestAnimationFrame(frame);
// Het beeld komt zacht op zodra alles klaarstaat.
requestAnimationFrame(() => requestAnimationFrame(() => pano.classList.add("ready")));
