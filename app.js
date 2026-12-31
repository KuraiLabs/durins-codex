(() => {
  const grid = document.getElementById("guideGrid");
  const filters = document.getElementById("filters");
  const search = document.getElementById("searchInput");
  const count = document.getElementById("resultCount");
  const empty = document.getElementById("emptyState");
  const guides = window.GUIDES || [];

  // Keep archive navigation on the same page without adding #archive to the URL.
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href").slice(1);
      event.preventDefault();
      if (!targetId) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const target = document.getElementById(targetId);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  let activeCategory = "All";
  const categories = ["All", ...new Set(guides.map(g => g.category))];

  categories.forEach(category => {
    const button = document.createElement("button");
    button.className = "filter-btn" + (category === "All" ? " selected" : "");
    button.textContent = category;
    button.type = "button";
    button.addEventListener("click", () => {
      activeCategory = category;
      filters.querySelectorAll("button").forEach(b => b.classList.toggle("selected", b.textContent === category));
      render();
    });
    filters.appendChild(button);
  });

  function render() {
    const term = search.value.trim().toLowerCase();
    const visible = guides.filter(g => (activeCategory === "All" || g.category === activeCategory) &&
      [g.title, g.category, g.description].join(" ").toLowerCase().includes(term));
    grid.innerHTML = visible.map(g => {
      const tag = g.href ? "a" : "article";
      const href = g.href ? ` href="${escapeHtml(g.href)}"` : "";
      return `<${tag} class="guide-card"${href}>
        <div class="card-top"><span class="card-category">${escapeHtml(g.category)}</span><span class="card-icon">${escapeHtml(g.icon || "✦")}</span></div>
        <h3>${escapeHtml(g.title)}</h3>
        <p>${escapeHtml(g.description)}</p>
        <div class="card-bottom"><span>${escapeHtml(g.readTime || "Guide")}</span><span class="read-link">${escapeHtml(g.href ? "Read guide" : (g.status || "In the archive"))} ↗</span></div>
      </${tag}>`;
    }).join("");
    count.textContent = visible.length + (visible.length === 1 ? " ENTRY" : " ENTRIES");
    empty.hidden = visible.length !== 0;
    grid.hidden = visible.length === 0;
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  }
  search.addEventListener("input", render);
  document.addEventListener("keydown", event => {
    if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      event.preventDefault(); search.focus();
    }
    if (event.key === "Escape") search.blur();
  });
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false");
  }));
  render();
})();