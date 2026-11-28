// De centrale pagina: vier seizoenen in één kustbeeld. Wijs een seizoen aan en de baan schuift open.
import { ORDER, SEASONS } from "./seasons.js";
import { loadSite, seasonNow, pretActive, fillIcons } from "./site.js";

const pano = document.getElementById("pano");
const panels = ORDER.map((k) => pano.querySelector(`.panel[data-season="${k}"]`));
const wide = matchMedia("(min-width: 861px)");
const calm = matchMedia("(prefers-reduced-motion: reduce)");

fillIcons();
document.getElementById("year").textContent = new Date().getFullYear();

// ---------- Welk seizoen loopt nu? ----------
const site = await loadSite();
const now = seasonNow(site);
const nowIdx = ORDER.indexOf(now);
panels[nowIdx].classList.add("is-now");
document.querySelectorAll("[data-go]").forEach((a) => {
  const go = a.dataset.go;
  a.href = `${now}/${go.startsWith("#") ? go : go}`;
});
document.getElementById("now-note").textContent = `Je komt terecht in Seafox ${SEASONS[now].edition}, de editie van het seizoen dat nu loopt.`;
if (pretActive(site)) panels[3].querySelector(".line").textContent = SEASONS.winter.taglinePret;

// ---------- De banen ----------
// Elke baan heeft een linker- en rechterrand in procent. De randen staan licht schuin (SLANT) en
// tussen twee banen blijft een smalle lichte naad (GAP).
const SLANT = 1.6, GAP = 0.09;
let active = null;
const edges = panels.map((_, i) => ({ l: i * 25, r: (i + 1) * 25 }));  // huidige stand
let target = edges.map((e) => ({ ...e }));

function aim() {
  const weights = panels.map((_, i) => (active === null ? (i === nowIdx ? 1.3 : 1) : i === active ? 2.7 : 1));
  const total = weights.reduce((a, b) => a + b, 0);
  let x = 0;
  target = weights.map((w) => { const l = x; x += (w / total) * 100; return { l, r: x }; });
  panels.forEach((p, i) => p.classList.toggle("on", i === active));
}

function paint() {
  panels.forEach((p, i) => {
    const { l, r } = edges[i];
    const L = i === 0 ? -8 : l + GAP, R = i === panels.length - 1 ? 108 : r - GAP;
    p.style.clipPath = `polygon(${(L + SLANT).toFixed(3)}% 0, ${(R + SLANT).toFixed(3)}% 0, ${(R - SLANT).toFixed(3)}% 100%, ${(L - SLANT).toFixed(3)}% 100%)`;
    p.style.setProperty("--c", `${((l + r) / 2).toFixed(3)}%`);
  });
}

function step() {
  let moving = false;
  edges.forEach((e, i) => {
    for (const k of ["l", "r"]) {
      const d = target[i][k] - e[k];
      if (Math.abs(d) > 0.02) { e[k] += calm.matches ? d : d * 0.11; moving = true; } else e[k] = target[i][k];
    }
  });
  paint();
  return moving;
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
pano.addEventListener("pointerleave", () => setActive(null));

// ---------- Leven in het beeld: bloesem, glinstering, blaadjes en sneeuw, elk in zijn eigen baan ----------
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
  // het beeld is "cover" geschaald: zo vinden we de zee terug
  const scale = Math.max(W / 1600, H / 1000), oy = (H - 1000 * scale) / 2;
  bits.forEach((list, i) => {
    for (const b of list) {
      if (i !== 1) {
        b.y += b.v * (i === 3 ? 1.6 : 1);
        b.u += Math.sin(t / 1500 + b.p) * 0.0009 + (i === 2 ? 0.0011 : i === 0 ? 0.0004 : 0);
        if (b.y > 1.03) { b.y = -0.03; b.u = Math.random(); }
        if (b.u > 1) b.u -= 1;
        if (b.u < 0) b.u += 1;
      }
      const edge = Math.min(b.u, 1 - b.u) < 0.04 ? Math.min(b.u, 1 - b.u) / 0.04 : 1;  // zacht uitdoven aan de naad
      if (i === 1) {
        const y = oy + b.y * 1000 * scale, x = xAt(1, b.u, y / H), s = b.r * (0.4 + 0.6 * Math.abs(Math.sin(t * b.sp + b.p)));
        ctx.globalAlpha = (0.35 + 0.65 * Math.abs(Math.sin(t * b.sp + b.p))) * edge;
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.moveTo(x, y - s * 1.8); ctx.quadraticCurveTo(x, y, x + s * 1.8, y); ctx.quadraticCurveTo(x, y, x, y + s * 1.8); ctx.quadraticCurveTo(x, y, x - s * 1.8, y); ctx.quadraticCurveTo(x, y, x, y - s * 1.8);
        ctx.fill();
        continue;
      }
      const y = b.y * H, x = xAt(i, b.u, b.y);
      ctx.globalAlpha = b.o * edge;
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
// Begin vanuit vier gelijke banen en schuif dan zacht naar de startverdeling.
paint();
requestAnimationFrame(frame);
