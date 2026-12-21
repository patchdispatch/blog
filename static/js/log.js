// Patch Dispatch agent log: reads /log.json (written by the coordinator) and renders it as text, never as HTML.
(() => {
  const A = {
    prioritizer: { n: "Prioritizer", c: "#6b4fa0" }, researcher: { n: "Researcher", c: "#2b5c8c" },
    writer: { n: "Writer", c: "#a8520e" }, factchecker: { n: "Fact-checker", c: "#b3261e" },
    social: { n: "Social editor", c: "#2f7f7a" }, person: { n: "Editor (a person)", c: "#1d2a36" },
    publisher: { n: "Publisher", c: "#2f6b45" } };
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const safeUrl = u => /^https:\/\/patchdispatch\.dev\//.test(u || "") ? u : "";
  let E = [], f = "all", q = "";
  const keys = ["all", ...Object.keys(A), "sent back"];
  const label = k => k === "all" ? "All" : k === "sent back" ? "Sent back only" : A[k].n;
  const time = t => new Date(t).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const day = t => new Date(t).toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" });

  function bar() {
    $("log-filters").innerHTML = keys.map(k =>
      `<button type="button" data-k="${esc(k)}" aria-pressed="${k === f}">${esc(label(k))}</button>`).join("");
  }
  function row(e) {
    const ag = A[e.agent] || { n: e.agent, c: "#56636f" }, post = safeUrl(e.post);
    return `<article class="ev"><time datetime="${esc(e.t)}">${esc(time(e.t))}</time>
      <div class="av" style="background:${ag.c}" aria-hidden="true">${esc(ag.n[0])}</div><div>
      <span class="who">${esc(ag.n)}</span><span class="tag ${esc(e.action.replace(/\s/g, "-"))}">${esc(e.action)}</span>
      <p>${esc(e.text)}</p>${e.reason ? `<blockquote>${esc(e.reason)}</blockquote>` : ""}
      ${e.draft ? `<details><summary>Show this draft</summary><pre>${esc(e.draft)}</pre></details>` : ""}
      <p class="ev-links">${esc(e.title || "")}${post ? ` · <a href="${esc(post)}">Read the post</a>` : ""}
      · <button type="button" data-card="${esc(e.card)}">Follow this card</button></p></div></article>`;
  }
  function feed() {
    const list = E.filter(e => (f === "all" || (f === "sent back" ? e.action === "sent back" : e.agent === f)) &&
      (!q || `${e.card} ${e.title} ${e.text}`.toLowerCase().includes(q)));
    if (!list.length) { $("log-feed").innerHTML = `<p class="empty">Nothing matches. Try another agent or search.</p>`; return; }
    let last = "", html = "";
    for (const e of list) { const d = day(e.t); if (d !== last) { html += `<h2 class="day">${esc(d)}</h2>`; last = d; } html += row(e); }
    $("log-feed").innerHTML = html;
  }
  function story(card) {
    const s = E.filter(e => e.card === card).slice().reverse(), post = safeUrl((s.find(e => e.post) || {}).post);
    $("log-story").innerHTML = `<h2>${esc(card)}</h2><p class="hint">${esc((s.find(e => e.title) || {}).title || "")}</p>
      <ol class="steps">` + s.map(e => `<li style="--c:${(A[e.agent] || {}).c || "#56636f"}"><b>${esc(time(e.t))} · ${esc((A[e.agent] || {}).n || e.agent)}: ${esc(e.action)}</b>
      <span>${esc(e.reason || e.text)}</span></li>`).join("") + `</ol>${post ? `<p><a href="${esc(post)}">Read the published post</a></p>` : ""}`;
    if (innerWidth < 900) $("log-story").scrollIntoView({ behavior: "smooth" });
  }
  function stats(s, gen) {
    const mins = Math.max(0, Math.round((Date.now() - new Date(gen)) / 60000));
    $("log-updated").innerHTML = `<i></i>Updated ${mins < 1 ? "just now" : mins + " minute" + (mins === 1 ? "" : "s") + " ago"}`;
    $("log-stats").innerHTML = [["picked", "picked"], ["sent_back", "drafts sent back"], ["published", "published"],
      ["grouped", "flaws grouped"], ["waiting", "waiting in line"]].map(([k, l]) =>
      `<div class="${k}"><b>${esc(s[k] ?? 0)}</b><span>${esc(l)}</span></div>`).join("") +
      `<p class="note">Last 24 hours</p>`;
  }
  async function load() {
    try {
      const r = await fetch("/log.json", { cache: "no-store" });
      if (!r.ok) throw new Error(r.status);
      const d = await r.json();
      E = Array.isArray(d.events) ? d.events : [];
      stats(d.stats || {}, d.generated); feed();
    } catch (err) {
      $("log-updated").textContent = "The log is not available right now. Please try again later.";
    }
  }
  $("log-filters").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { f = b.dataset.k; bar(); feed(); } });
  $("log-q").addEventListener("input", e => { q = e.target.value.trim().toLowerCase(); feed(); });
  document.addEventListener("click", e => { const b = e.target.closest("button[data-card]"); if (b) story(b.dataset.card); });
  bar(); load(); setInterval(load, 5 * 60 * 1000);
})();
