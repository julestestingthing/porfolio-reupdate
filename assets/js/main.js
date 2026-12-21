const $ = (sel) => document.querySelector(sel);

// ---------- intro: click slide 1 and slide 3 pulls in ----------
function runIntro() {
  const intro = $(".intro");
  const enter = () => intro.classList.add("is-entered");
  $(".slide--1").addEventListener("click", enter, { once: true });
  // arriving on a direct link (e.g. #about) skips the intro
  if (location.hash.length > 1) intro.classList.add("is-entered", "no-anim");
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

runIntro();
window.addEventListener("hashchange", route);
route();
