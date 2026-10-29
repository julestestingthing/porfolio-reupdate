const $ = (sel) => document.querySelector(sel);

// ---------- loading screen: once per visit, at least 1.8s, click to skip ----------
function runLoader() {
  const loader = $(".loader");

  let seen = false;
  try { seen = sessionStorage.getItem("loaderSeen") === "1"; } catch {}
  if (seen) {
    document.body.classList.add("no-loader");
    return;
  }

  document.body.classList.add("is-loading");
  const start = Date.now();
  const hide = () => {
    loader.classList.add("is-done");
    document.body.classList.remove("is-loading");
    try { sessionStorage.setItem("loaderSeen", "1"); } catch {}
  };
  loader.addEventListener("click", hide);
  window.addEventListener("load", () =>
    setTimeout(hide, Math.max(0, 1800 - (Date.now() - start))));
}

// ---------- home: folder cards placed around the circle ----------
function renderCards() {
  const nav = $(".toc__cards");
  const n = PROJECTS.length;

  nav.innerHTML = PROJECTS.map((p, i) => {
    // clockwise, last project at the top (as on page 3); tilt each card a little like the deck
    const angle = -90 + (360 / n) * (i + 1);
    const tilt = ((i * 37) % 30) - 15;
    return `
      <a class="folder" href="#${p.slug}"
         style="--a:${angle}deg; --tilt:${tilt}deg; --accent:${CATEGORIES[p.category].color}">
        <span>${p.short}</span>
      </a>`;
  }).join("");
}

// ---------- slide-in panel ----------
const panel = $(".panel");
const panelBody = $(".panel__body");

function projectHTML(p) {
  const i = PROJECTS.indexOf(p);
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const cat = CATEGORIES[p.category];
  return `
    <article class="project" style="--accent:${cat.color}">
      <header class="project__head">
        <p class="project__meta"><span class="tag">(${cat.label}</span> project/ &nbsp; /${p.type}/ ${p.year}</p>
        <h2>${p.title}</h2>
        <div class="project__intro">${p.intro.map((t) => `<p>${t}</p>`).join("")}</div>
      </header>
      <div class="project__images">
        ${p.images.map((src, n) =>
          `<img src="${src}" alt="${p.title} — image ${n + 1}" loading="${n < 2 ? "eager" : "lazy"}">`).join("")}
      </div>
      <a class="project__next" href="#${next.slug}">
        <span>next project →</span>
        <strong>${next.short}</strong>
      </a>
    </article>`;
}

function route() {
  const id = decodeURIComponent(location.hash.slice(1));
  const project = PROJECTS.find((p) => p.slug === id);

  if (id === "about") {
    panelBody.replaceChildren($("#about-tpl").content.cloneNode(true));
    document.title = "About — Jules";
  } else if (project) {
    panelBody.innerHTML = projectHTML(project);
    document.title = `${project.title} — Jules`;
  } else {
    panel.classList.remove("is-open");
    panel.setAttribute("aria-hidden", "true");
    document.body.classList.remove("panel-open");
    document.title = "Jules — Graphic Design Portfolio";
    return;
  }

  panel.scrollTop = 0;
  panel.classList.add("is-open");
  panel.setAttribute("aria-hidden", "false");
  document.body.classList.add("panel-open");
  panel.focus({ preventScroll: true });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && panel.classList.contains("is-open")) location.hash = "";
});

runLoader();
renderCards();
window.addEventListener("hashchange", route);
route();
