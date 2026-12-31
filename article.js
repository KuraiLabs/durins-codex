(() => {
  const root = document.getElementById("articleRoot");
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const article = (window.ARTICLES || {})[id];

  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  if (!article) {
    root.innerHTML = '<div class="article-not-found"><p class="eyebrow">ARCHIVE RECORD NOT FOUND</p><h1>This page is not in the archive.</h1><a class="button button-primary" href="index.html#archive">Return to the archive ↗</a></div>';
    document.title = "Entry not found — Durin's Codex";
    return;
  }

  document.title = article.title + " — Durin's Codex";
  const sections = article.sections.map(section => {
    let body = "";
    if (section.paragraphs) body += section.paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join("");
    if (section.callout) body += `<aside class="article-callout">${escapeHtml(section.callout)}</aside>`;
    if (section.type === "table") body += `<div class="article-table-wrap"><table class="article-table"><thead><tr>${section.headers.map(h => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead><tbody>${section.rows.map(row => `<tr>${row.map(cell => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    return `<section class="article-section"><h2>${escapeHtml(section.heading)}</h2>${body}</section>`;
  }).join("");

  const previous = article.previous ? `<a class="lesson-card" href="article.html?id=${encodeURIComponent(article.previous.id)}"><small>← PREVIOUS LESSON</small><strong>${escapeHtml(article.previous.title)}</strong></a>` : '<div class="lesson-placeholder"><small>YOUR JOURNEY BEGINS HERE</small><strong>Start with the foundations.</strong></div>';
  const next = (article.next || []).map(item => `<a class="lesson-card" href="${item.published ? `article.html?id=${encodeURIComponent(item.id)}` : 'index.html#archive'}"><small>NEXT LESSON · ${escapeHtml(item.level || "UP NEXT")}</small><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.description || "Continue your learning journey.")} →</span></a>`).join("");
  root.innerHTML = `
    <div class="article-breadcrumb"><a href="index.html">Home</a><span>/</span><a href="index.html#archive">The Archive</a><span>/</span><span>${escapeHtml(article.category)}</span></div>
    <header class="article-header"><div class="eyebrow"><span></span> ${escapeHtml(article.level)} · ${escapeHtml(article.category)}</div><h1>${escapeHtml(article.title)}</h1><p class="article-intro">${escapeHtml(article.intro)}</p><div class="article-meta">${escapeHtml(article.readTime)} <span>✦</span> DURIN'S CODEX</div></header>
    <nav class="article-toc" aria-label="On this page"><strong>IN THIS LESSON</strong>${article.sections.map((s,i) => `<a href="#section-${i}">${escapeHtml(s.heading)}</a>`).join("")}</nav>
    <div class="article-content">${sections}</div>
    <section class="learning-path"><div class="eyebrow"><span></span> CONTINUE YOUR JOURNEY</div><h2>Knowledge builds upon itself.</h2><div class="lesson-grid">${previous}${next}</div></section>
    <div class="article-end"><a href="index.html#archive">← Back to all entries</a></div>`;
  root.querySelectorAll(".article-section").forEach((section, i) => section.id = "section-" + i);
})();