// Patch Dispatch agent log: reads /log.json (written by the coordinator) and renders it as text, never as HTML.
(() => {
  const A = {
    prioritizer: { n: "Prioritizer", c: "#7a5cb8" }, researcher: { n: "Researcher", c: "#3a78b5" },
    writer: { n: "Writer", c: "#c06a1e" }, factchecker: { n: "Fact-checker", c: "#c4372c" },
    social: { n: "Social editor", c: "#2f8f88" }, person: { n: "Editor (a person)", c: "#5b6b7a" },
    publisher: { n: "Publisher", c: "#3d8b5a" } };
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const safeUrl = u => /^https:\/\/patchdispatch\.dev\//.test(u || "") ? u : "";
  const hm = t => new Date(t).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  const day = t => new Date(t).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  const keys = ["all", ...Object.keys(A), "sent back"];
  const label = k => k === "all" ? "All" : k === "sent back" ? "Sent back" : A[k].n;
  let E = [], f = "all", q = "", page = 1;
  const PER = 10;                                       // posts per page

  function status(steps) {
    const last = steps[steps.length - 1];
    if (steps.some(s => s.action === "published")) return ["Published", "ok"];
    if (last.action === "updated") return ["Published · updated", "ok"];
    if (steps.some(s => s.action === "re-checked")) return ["Published · update in progress", "wait"];
    if (last.action === "declined") return ["Declined by a person", "no"];
    if (last.action === "escalated") return ["Needs a person", "no"];
    if (last.action === "approved" && last.agent === "factchecker") return ["Waiting for a person", "wait"];
    if (last.action === "ranked") return ["In line", "wait"];
    if (last.action === "skipped") return ["Skipped", "muted"];
    return ["Being worked on", "wait"];
  }
  function step(e) {
    const ag = A[e.agent] || { n: e.agent, c: "#56636f" };
    return `<li style="--c:${ag.c}"><time datetime="${esc(e.t)}">${esc(hm(e.t))}</time>
      <div><span class="who">${esc(ag.n)}</span> <span class="act ${esc(e.action.replace(/\s/g, "-"))}">${esc(e.action)}</span>
      <p>${esc(e.text)}</p>${e.reason ? `<blockquote>${esc(e.reason)}</blockquote>` : ""}
      ${e.draft ? `<details><summary>Show this draft</summary><pre>${esc(e.draft)}</pre></details>` : ""}</div></li>`;
  }
  function card(c) {
    const [st, cls] = status(c.all), post = safeUrl(c.post), shown = c.steps;
    const head = shown.slice(0, Math.max(0, shown.length - 4)), tail = shown.slice(-4);
    return `<article class="lc"><div class="lc-head"><div>
      <h3>${post ? `<a href="${esc(post)}">${esc(c.title || c.card)}</a>` : esc(c.title || c.card)}</h3>
      <p class="lc-meta"><span class="id">${esc(c.card)}</span> · ${esc(shown.length)} step${shown.length === 1 ? "" : "s"} · last ${esc(hm(c.last))}</p></div>
      <span class="st ${cls}">${esc(st)}</span></div>
      ${head.length ? `<details class="more"><summary>Show ${head.length} earlier step${head.length === 1 ? "" : "s"}</summary><ol class="steps">${head.map(step).join("")}</ol></details>` : ""}
      <ol class="steps">${tail.map(step).join("")}</ol></article>`;
  }
  function render() {
    const match = e => (f === "all" || (f === "sent back" ? e.action === "sent back" : e.agent === f));
    const byCard = new Map();
    for (const e of E) {                                 // events arrive newest first
      if (!byCard.has(e.card)) byCard.set(e.card, { card: e.card, title: "", post: "", all: [], steps: [], last: e.t });
      const c = byCard.get(e.card);
      c.all.unshift(e); if (match(e)) c.steps.unshift(e);
      if (e.title && !c.title) c.title = e.title;
      if (e.post && !c.post) c.post = e.post;
    }
    const cards = [...byCard.values()].filter(c => c.steps.length &&
      (!q || `${c.card} ${c.title}`.toLowerCase().includes(q)));
    if (!cards.length) { $("log-feed").innerHTML = `<p class="empty">Nothing matches. Try another agent or search.</p>`; pager(0); return; }
    const pages = Math.ceil(cards.length / PER); page = Math.min(Math.max(1, page), pages);
    let lastDay = "", html = "";
    for (const c of cards.slice((page - 1) * PER, page * PER)) { const d = day(c.last); if (d !== lastDay) { html += `<h2 class="day">${esc(d)}</h2>`; lastDay = d; } html += card(c); }
    $("log-feed").innerHTML = html;
    pager(pages);
  }
  function pager(pages) {
    const el = $("log-pager");
    el.hidden = pages < 2;
    if (pages < 2) { el.innerHTML = ""; return; }
    const btn = (n, txt, cur) => `<button type="button" data-p="${n}"${cur ? ' class="current" aria-current="page"' : ""}${n < 1 || n > pages ? " disabled" : ""}>${txt}</button>`;
    let html = btn(page - 1, "Newer", false);
    for (let n = 1; n <= pages; n++) {
      if (n === 1 || n === pages || Math.abs(n - page) <= 1) html += btn(n, n, n === page);
      else if (Math.abs(n - page) === 2) html += `<span class="gap">…</span>`;
    }
    el.innerHTML = html + btn(page + 1, "Older", false) + `<span class="pager-info">Page ${page} of ${pages}</span>`;
  }
  function filters() {
    $("log-filters").innerHTML = keys.map(k => `<button type="button" data-k="${esc(k)}" aria-pressed="${k === f}">${
      k in A ? `<i style="background:${A[k].c}"></i>` : ""}${esc(label(k))}</button>`).join("");
  }
  function stats(s, gen) {
    const mins = Math.max(0, Math.round((Date.now() - new Date(gen)) / 60000));
    $("log-updated").innerHTML = `<i></i>Live · updated ${mins < 1 ? "just now" : mins + " min ago"}`;
    $("log-stats").innerHTML = [["picked", "picked"], ["sent_back", "drafts sent back"], ["published", "published"],
      ["grouped", "flaws grouped"], ["waiting", "waiting in line"]].map(([k, l]) =>
      `<div class="${k}"><b>${esc(s[k] ?? 0)}</b><span>${esc(l)}</span></div>`).join("");
  }
  async function load() {
    try {
      const r = await fetch("/log.json", { cache: "no-store" });
      if (!r.ok) throw new Error(r.status);
      const d = await r.json();
      E = Array.isArray(d.events) ? d.events : [];
      stats(d.stats || {}, d.generated); render();
    } catch (err) {
      $("log-updated").textContent = "The log is not available right now. Please try again later.";
    }
  }
  $("log-filters").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { f = b.dataset.k; page = 1; filters(); render(); } });
  $("log-q").addEventListener("input", e => { q = e.target.value.trim().toLowerCase(); page = 1; render(); });
  $("log-pager").addEventListener("click", e => {
    const b = e.target.closest("button[data-p]"); if (!b || b.disabled) return;
    page = +b.dataset.p; render(); $("log-feed").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  filters(); load(); setInterval(load, 5 * 60 * 1000);
})();
