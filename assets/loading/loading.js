/* Loading / intro scene.
 *
 * Phase 1: preload, fade in, slow zoom, mouse parallax.
 * Phase 2: click, wheel or swipe slides the scene up and the table of contents in.
 *
 * Positions are measured from the reference artboard "loading pace ab1.png" (16001 x 9001 px).
 * x, y, w, h are in those reference pixels. Each layer is an @2x asset shown at about
 * 4.17 reference px per asset px, so the layer is 1/2 of its pixel size on a 1x screen.
 */

const CONFIG = {
  // Reference artboard size (px). Everything below is in these units.
  ref: { w: 16001, h: 9001 },

  // Idle zoom: scene scales from `from` to `to` over `duration` seconds, ease-out.
  // Paused: from and to are both 1.0, so the scene stays at the reference scale. Set to: 1.07 to turn it back on.
  zoom: { from: 1.0, to: 1.0, duration: 26 },

  // Mouse parallax.
  parallax: {
    lerp: 0.04,         // how much of the gap to close each frame (0.03–0.05 is smooth)
    maxOffset: 0.015,   // max shift for depth 1.0, as a fraction of scene width (~24px at 1600px wide)
    direction: -1,      // -1 = layers move against the cursor (looks deeper); 1 = with the cursor
  },

  // Transition to the table of contents.
  leaveMs: 1050,
  swipeMinPx: 30,

  // Layers, back to front. depth: 0.3 back, 0.6 middle, 1.0 front.
  layers: [
    { id: "asset3", src: "assets/loading/layers/asset3.png", x: -1420,  y: -1260, w: 18556, h: 11894, rot: -7.4, depth: 0.3, clip: true }, // background photo (tilted)
    { id: "asset5", src: "assets/loading/layers/asset5.png", x: -2970,  y: -3640, w: 20925, h: 20921, depth: 1.0 },             // blue field with the blob cut out and starburst
    { id: "rao",    src: "assets/loading/layers/rao.png",    x: -4987,  y: -7090, w: 25973, h: 23181, depth: 1.0 },             // net, 12% overscan about the centre so no edge shows (PLACED BY EYE)
    { id: "bigc",   src: "assets/loading/layers/bigc.png",   x: -315,   y: 3895,  w: 5040,  h: 5040,  depth: 0.6 },             // big dotted ring (outer circle)
    { id: "smallc", src: "assets/loading/layers/smallc.png", x: 40,     y: 4250,  w: 4330,  h: 4330,  depth: 0.6 },             // small dotted ring (inner circle, inside BIG C)
    { id: "typo",   src: "assets/loading/layers/typo.png",   x: 3705,   y: 2927,  w: 8475,  h: 4992,  depth: 1.0 },             // text block
  ],
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const zoomFrom = reduceMotion ? 1 : CONFIG.zoom.from;
const zoomTo = reduceMotion ? 1 : CONFIG.zoom.to;
const maxOffset = reduceMotion ? 0 : CONFIG.parallax.maxOffset;

const loading = document.getElementById("loading");
const stage = document.getElementById("stage");
const toc = document.getElementById("toc");

// ---------- build layers as % of the reference artboard ----------
const pct = (v, total) => (v / total) * 100 + "%";
const items = CONFIG.layers.map((L) => {
  const img = document.createElement("img");
  img.className = "layer";
  img.alt = "";
  img.draggable = false;
  img.src = L.src;
  img.style.left = pct(L.x, CONFIG.ref.w);
  img.style.top = pct(L.y, CONFIG.ref.h);
  img.style.width = pct(L.w, CONFIG.ref.w);
  img.style.height = pct(L.h, CONFIG.ref.h);
  if (L.clip) {
    const clip = document.createElement("div");
    clip.className = "clip";
    clip.appendChild(img);
    stage.appendChild(clip);
  } else {
    stage.appendChild(img);
  }
  return { el: img, depth: L.depth, rot: L.rot || 0 };
});

// ---------- phase 1 ----------
const cur = { x: 0, y: 0 };   // smoothed pointer, -1..1
const tgt = { x: 0, y: 0 };   // raw pointer target, -1..1
let raf = 0;
let t0 = 0;
let armed = false;            // true once the scene is visible
let leaving = false;          // true once the transition has started

function frame(now) {
  // idle zoom, ease-out
  const p = Math.min((now - t0) / 1000 / CONFIG.zoom.duration, 1);
  const eased = 1 - Math.pow(1 - p, 3);
  const z = zoomFrom + (zoomTo - zoomFrom) * eased;
  stage.style.transform = `scale(${z.toFixed(5)})`;

  // parallax: lerp toward the pointer, then offset each layer by its depth
  cur.x += (tgt.x - cur.x) * CONFIG.parallax.lerp;
  cur.y += (tgt.y - cur.y) * CONFIG.parallax.lerp;
  const W = stage.offsetWidth;
  for (const it of items) {
    const k = maxOffset * it.depth * W * CONFIG.parallax.direction;
    const tx = (cur.x * k).toFixed(2);
    const ty = (cur.y * k).toFixed(2);
    it.el.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${it.rot}deg)`;
  }

  raf = requestAnimationFrame(frame);
}

// Preload every layer, then fade the scene in.
// Waits for every layer to load, but never longer than 4s, so a slow connection cannot leave the scene hidden.
const loaded = (el) => new Promise((resolve) => {
  if (el.complete && el.naturalWidth > 0) return resolve();
  el.onload = resolve;
  el.onerror = resolve;
});
const timeout = new Promise((resolve) => setTimeout(resolve, 4000));
Promise.race([Promise.all(items.map((it) => loaded(it.el))), timeout]).then(() => {
  stage.classList.add("is-ready");
  t0 = performance.now();
  armed = true;
  raf = requestAnimationFrame(frame);
});

// Mouse only. Touch devices get the idle zoom alone.
if (!reduceMotion) {
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    tgt.x = (e.clientX / window.innerWidth) * 2 - 1;
    tgt.y = (e.clientY / window.innerHeight) * 2 - 1;
  });
}

// ---------- phase 2: transition to the table of contents ----------
function go() {
  if (!armed || leaving) return;
  leaving = true;
  cancelAnimationFrame(raf);
  document.body.classList.add("is-locked");
  loading.classList.add("is-leaving");
  toc.classList.add("is-entering");
  setTimeout(finish, CONFIG.leaveMs + 60);
}

function finish() {
  loading.hidden = true;           // scene is removed from view and its loop has stopped
  document.body.classList.remove("is-locked");
  window.removeEventListener("click", go);
  window.removeEventListener("wheel", go);
  window.removeEventListener("touchstart", onTouchStart);
  window.removeEventListener("touchend", onTouchEnd);
  window.removeEventListener("keydown", onKey);
}

let touchY = null;
function onTouchStart(e) { touchY = e.touches[0].clientY; }
function onTouchEnd(e) {
  if (touchY === null) return;
  const dy = Math.abs(e.changedTouches[0].clientY - touchY);
  touchY = null;
  if (dy > CONFIG.swipeMinPx) go();
}
function onKey(e) {
  if (e.key === "Enter" || e.key === " ") go();
}

window.addEventListener("click", go);
window.addEventListener("wheel", go, { passive: true });
window.addEventListener("touchstart", onTouchStart, { passive: true });
window.addEventListener("touchend", onTouchEnd, { passive: true });
window.addEventListener("keydown", onKey);
