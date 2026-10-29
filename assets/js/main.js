const $ = (sel) => document.querySelector(sel);

function card(p) {
  const cat = CATEGORIES[p.category];
  return `
    <a class="card" href="project.html?p=${p.slug}" style="--accent:${cat.color}" data-cat="${p.category}">
      <div class="card__img"><img src="${p.cover}" alt="${p.title}" loading="lazy"></div>
      <div class="card__meta">
        <span class="tag">(${cat.label}</span>
        <span>/${p.type}/ ${p.year}</span>
      </div>
      <h3>${p.short}</h3>
    </a>`;
}

function renderGrid() {
  const grid = $(".grid");
  const filters = $(".filters");
  if (!grid) return;

  const cats = ["all", ...Object.keys(CATEGORIES)];
  filters.innerHTML = cats
    .map((c, i) => `<button role="tab" aria-selected="${i === 0}" data-cat="${c}">(${c})</button>`)
    .join("");

  const show = (cat) => {
    const list = cat === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === cat);
    grid.innerHTML = list.map(card).join("");
    filters.querySelectorAll("button").forEach((b) =>
      b.setAttribute("aria-selected", b.dataset.cat === cat));
  };

  filters.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) show(b.dataset.cat);
  });
  show("all");
}

function renderProject() {
  const root = $(".project");
  if (!root) return;

  const slug = new URLSearchParams(location.search).get("p");
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  if (i === -1) {
    root.innerHTML = `<p class="project__missing">Project not found. <a href="index.html#work">Back to all work</a></p>`;
    return;
  }

  const p = PROJECTS[i];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const cat = CATEGORIES[p.category];
  document.title = `${p.title} — Jules`;
  root.style.setProperty("--accent", cat.color);

  root.innerHTML = `
    <section class="project__head">
      <p class="project__meta"><span class="tag">(${cat.label}</span> project/ &nbsp; /${p.type}/ ${p.year}</p>
      <h1>${p.title}</h1>
      <div class="project__intro">${p.intro.map((t) => `<p>${t}</p>`).join("")}</div>
    </section>
    <section class="project__images">
      ${p.images.map((src, n) =>
        `<img src="${src}" alt="${p.title} — image ${n + 1}" loading="${n < 2 ? "eager" : "lazy"}">`).join("")}
    </section>
    <a class="project__next" href="project.html?p=${next.slug}">
      <span>next project →</span>
      <strong>${next.short}</strong>
    </a>`;
}

// Loading screen: shown once per visit, stays at least 1.8s, click to skip.
function runLoader() {
  const loader = $(".loader");
  if (!loader) return;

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

runLoader();
renderGrid();
renderProject();
