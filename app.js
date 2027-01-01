(() => {
  const grid = document.getElementById("guideGrid");
  const filters = document.getElementById("filters");
  const search = document.getElementById("searchInput");
  const count = document.getElementById("resultCount");
  const empty = document.getElementById("emptyState");
  const guides = window.GUIDES || [];
  const characterGrid = document.getElementById("characterGrid");
  const characterSearch = document.getElementById("characterSearch");
  const characterCount = document.getElementById("characterCount");
  const characterEmpty = document.getElementById("characterEmpty");
  const characters = [
    {
      name: "The Traveler",
      aliases: "Aether Lumine protagonist",
      description: "Seven elements, one journey.",
      image: "https://act-upload.hoyoverse.com/event-ugc-hoyowiki/2024/12/31/142453215/77d14c83c68cc40c55134c5082fa71ad_4761541532867260597.png?x-oss-process=image%2Fformat%2Cwebp",
      href: "traveler.html"
    }
  ];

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
  function renderCharacters() {
    if (!characterGrid) return;
    const term = characterSearch.value.trim().toLowerCase();
    const visible = characters.filter(character =>
      [character.name, character.aliases, character.description].join(" ").toLowerCase().includes(term)
    );
    characterGrid.innerHTML = visible.map(character => `
      <a class="character-card" href="${escapeHtml(character.href)}" aria-label="Open ${escapeHtml(character.name)} guide">
        <div class="character-card-portrait">
          <img src="${escapeHtml(character.image)}" alt="${escapeHtml(character.name)}" loading="lazy">
        </div>
        <div class="character-card-name">${escapeHtml(character.name)}</div>
      </a>`).join("");
    characterCount.textContent = visible.length + (visible.length === 1 ? " CHARACTER CATALOGUED" : " CHARACTERS CATALOGUED");
    characterEmpty.hidden = visible.length !== 0;
    characterGrid.hidden = visible.length === 0;
    if (visible.length === 0 && term) {
      characterEmpty.querySelector("h3").textContent = "No characters found.";
      characterEmpty.querySelector("p").textContent = "Try another name or search term.";
    } else {
      characterEmpty.querySelector("h3").textContent = "The archive is awaiting its first entry.";
      characterEmpty.querySelector("p").textContent = "Character portraits and dedicated guides will appear here as they are catalogued.";
    }
  }
  characterSearch.addEventListener("input", renderCharacters);
  renderCharacters();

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