(function () {
  const { drinks } = window.BAR;
  const root = document.getElementById("app");

  const CATEGORIES = ["All", "Tequila", "Bourbon", "Gin", "Rum", "Other"];

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));
  }

  function bySlug(slug) {
    return drinks.find((d) => d.slug === slug);
  }

  function parseHash() {
    const raw = location.hash || "#/";
    const [path, query = ""] = raw.split("?");
    const params = new URLSearchParams(query);
    return { path, params };
  }

  function setFilter(key, value) {
    const { path, params } = parseHash();
    if (value == null || value === "" || value === "All") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    const qs = params.toString();
    location.hash = path + (qs ? "?" + qs : "");
  }

  // ---------- List view ----------

  function renderList() {
    const { params } = parseHash();
    const cat = params.get("cat") || "All";

    let visible = drinks.slice();
    if (cat !== "All") visible = visible.filter((d) => d.category === cat);

    const chips = CATEGORIES.map((c) => {
      const active = c === cat ? " active" : "";
      return `<button class="chip${active}" data-cat="${c}">${c}</button>`;
    }).join("");

    const cards = visible.length
      ? visible.map(renderCard).join("")
      : `<div class="empty">No drinks match.</div>`;

    root.innerHTML = `
      <header class="site-header">
        <h1 class="site-title">Home Bar</h1>
        <span class="site-sub">${drinks.length} recipes</span>
      </header>

      <div class="filters">
        <div class="chip-row" id="cat-chips">${chips}</div>
      </div>

      <div class="grid">${cards}</div>
    `;

    document.getElementById("cat-chips").addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      setFilter("cat", btn.dataset.cat);
    });
  }

  function renderCard(drink) {
    const ingredientList = drink.ingredients
      .map((i) => escapeHtml(i.name.replace(/^Fresh /, "")))
      .join(" · ");
    return `
      <a class="card" href="#/drink/${drink.slug}">
        <div class="card-name">${escapeHtml(drink.name)}</div>
        <div class="card-cat">${escapeHtml(drink.category)}</div>
        <div class="card-ings">${ingredientList}</div>
      </a>
    `;
  }

  // ---------- Detail view ----------

  function renderDetail(slug) {
    const drink = bySlug(slug);
    if (!drink) {
      root.innerHTML = `
        <div class="notfound">
          <p>Couldn't find that drink.</p>
          <p><a href="#/">← Back to list</a></p>
        </div>
      `;
      return;
    }

    const ings = drink.ingredients.map((i) => `
      <li>
        <span class="amt">${escapeHtml(i.amount)}</span>
        <span class="ing">${escapeHtml(i.name)}</span>
      </li>
    `).join("");

    const steps = drink.instructions
      .map((s) => `<li>${escapeHtml(s)}</li>`)
      .join("");

    root.innerHTML = `
      <a class="back" href="#/" id="back-link">← Back to list</a>
      <h1 class="detail-name">${escapeHtml(drink.name)}</h1>
      <div class="detail-meta">
        ${escapeHtml(drink.category)}
        <span class="dot">·</span>
        ${escapeHtml(drink.glass)}
      </div>

      <div class="section-label">Ingredients</div>
      <ul class="ingredients">${ings}</ul>

      <div class="section-label">Method</div>
      <ol class="steps">${steps}</ol>

      <div class="section-label">Garnish</div>
      <div class="garnish">${escapeHtml(drink.garnish)}</div>
    `;

    document.getElementById("back-link").addEventListener("click", (e) => {
      if (history.length > 1) {
        e.preventDefault();
        history.back();
      }
    });
    window.scrollTo(0, 0);
  }

  // ---------- Router ----------

  function route() {
    const { path } = parseHash();
    if (path.startsWith("#/drink/")) renderDetail(path.slice(8));
    else renderList();
  }

  window.addEventListener("hashchange", route);
  window.addEventListener("DOMContentLoaded", route);
})();
