// "One hour" post: draws the chat timeline from data.js and ticks the measures as you scroll.
(function () {
  const S = window.SPRINT, M = S.metrics;
  const T0 = Date.parse(M.t0);
  const END = M.tend;
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const sec = hms => (Date.parse(M.t0.slice(0, 11) + hms + "Z") - T0) / 1000;

  // Settings (the panel changes these)
  const opt = { view: "all", credit: "counter", time: "hours", tz: "local" };

  // ---- Measures at time t (seconds after the first prompt) ----
  const frac = (t, s, e) => e <= s ? (t >= e ? 1 : 0) : Math.min(1, Math.max(0, (t - s) / (e - s)));
  const sumTurns = (t, key) => M.turns.reduce((a, x) => a + x[key] * frac(t, x.s, x.e), 0);
  const meterEnd = sumTurns(M.credit.end_t, "cost");
  const measures = t => {
    const threads = M.threads.filter(x => x.t <= t).length;
    const helpers = sumTurns(t, "subagents");
    const meter = sumTurns(t, "cost");
    const credit = (M.credit.end - M.credit.start) * sumTurns(Math.min(t, M.credit.end_t), "cost") / meterEnd;
    const hours = sumTurns(t, "model_min") / 60;
    return {
      agents: threads + helpers,
      commits: M.commits.filter(x => x.t <= t).length,
      hours,
      speed: t > 60 ? hours / (t / 3600) : 0,
      money: opt.credit === "counter" ? credit : meter,
      artifacts: M.artifacts.filter(x => x.t <= t).length,
      pushes: M.pushes.filter(x => x.t <= t).length,
      threads, helpers
    };
  };

  // ---- Formatting ----
  const clock = t => {
    const d = new Date(T0 + t * 1000 + (opt.tz === "local" ? 13 * 3600e3 : 0));
    let h = d.getUTCHours(), m = d.getUTCMinutes();
    if (opt.tz === "utc") return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0") + " UTC";
    const ap = h >= 12 ? "pm" : "am"; h = h % 12 || 12;
    return h + ":" + String(m).padStart(2, "0") + " " + ap;
  };
  const money = v => "$" + Math.round(v);
  const fmtTime = v => opt.time === "hours" ? v.hours.toFixed(1) : "×" + v.speed.toFixed(1);

  // ---- Build the feed ----
  const feed = $("#feed");
  const anchors = [];
  for (const item of S.story) {
    if (item.action) {
      const [a, b] = item.action.split("-").map(sec);
      const li = el("li", "act");
      li.dataset.t = b;
      li.append(el("span", "span", clock(a) + " – " + clock(b)), el("span", "", item.text));
      const chips = el("div", "chips"); li.append(chips);
      li._range = [a, b]; li._chips = chips;
      feed.append(li); anchors.push(li);
      continue;
    }
    const t = sec(item.t), me = item.who === "me";
    const li = el("li", "msg " + (me ? "me" : "ai") + (item.turn ? " turn" : ""));
    li.dataset.t = t;
    li.append(el("span", "when", (me ? "Me" : "Claude") + " · " + clock(t)));
    const b = el("div", me ? "bubble-me" : "bubble-ai", item.text);
    li.append(b);
    if (item.turn) li.append(el("p", "note", "The turning point: from building things to running teams."));
    if (me && item.text.length > 260) {
      b.classList.add("clamp");
      const more = el("button", "more", "Show all");
      more.type = "button";
      more.setAttribute("aria-expanded", "false");
      more.onclick = () => { const open = b.classList.toggle("clamp"); more.textContent = open ? "Show all" : "Show less"; more.setAttribute("aria-expanded", String(!open)); requestAnimationFrame(update); };
      li.append(more);
    }
    feed.append(li); anchors.push(li);
  }

  const drawChips = () => {
    for (const li of anchors) if (li._chips) {
      const [a, b] = li._range, A = measures(a), B = measures(b);
      const d = [
        [Math.round(B.agents) - Math.round(A.agents), n => "+" + n + " agent" + (n === 1 ? "" : "s")],
        [B.commits - A.commits, n => "+" + n + " commit" + (n === 1 ? "" : "s")],
        [B.hours - A.hours, n => "+" + n.toFixed(1) + " agent h"],
        [B.money - A.money, n => "+" + money(n) + (opt.credit === "counter" ? " credit" : " metered")],
        [B.artifacts - A.artifacts, n => "+" + n + " published"],
        [B.pushes - A.pushes, n => "+" + n + " pushed"]
      ];
      li._chips.replaceChildren(...d.filter(([n], i) => i < 4 || n > 0).map(([n, f]) => el("span", "chip" + (n < 0.05 ? " zero" : ""), f(Math.max(0, n)))));
    }
  };

  // ---- End card ----
  const F = measures(END);
  const tot = $("#totals");
  [[Math.round(F.agents), "agents: " + M.totals.threads + " threads and " + M.totals.subagents + " helpers"],
   [F.commits, "git commits"],
   [F.hours.toFixed(1), "agent hours of model time"],
   ["≈" + money(M.credit.end - M.credit.start), "credit used"],
   [M.totals.artifacts, "pages and widgets published"],
   [M.totals.pushes, "private repos pushed"]].forEach(([n, l]) => { const d = el("div"); d.append(el("b", "", String(n)), el("span", "", l)); tot.append(d); });

  // ---- Sparkline (desktop rail) ----
  const spark = $("#spark");
  const drawSpark = () => {
    if (!spark) return;
    const W = 172, H = 34, pts = [];
    for (let t = 0; t <= END; t += 30) pts.push([t, measures(t).money]);
    const max = Math.max(...pts.map(p => p[1])) || 1;
    const X = t => (t / END) * W, Y = v => H - 3 - (v / max) * (H - 6);
    const path = pts.map((p, i) => (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1)).join(" ");
    spark.innerHTML = `<path d="${path}" fill="none" stroke="var(--link)" stroke-width="1.5" stroke-dasharray="3 2"/>` +
      `<circle cx="${X(M.credit.start_t)}" cy="${Y(measures(M.credit.start_t).money)}" r="2.5" fill="var(--link)"/>` +
      (opt.credit === "counter" ? `<circle cx="${X(M.credit.end_t)}" cy="${Y(measures(M.credit.end_t).money)}" r="2.5" fill="var(--link)"/>` : "") +
      `<line id="spark-now" x1="0" x2="0" y1="0" y2="${H}" stroke="var(--soft)" stroke-width="1"/>`;
  };

  // ---- Scroll → time ----
  let tops = [];
  const measure = () => { tops = anchors.filter(a => a.offsetParent).map(a => [a.getBoundingClientRect().top + scrollY + a.offsetHeight / 2, +a.dataset.t]); };
  const timeAtScroll = () => {
    const y = scrollY + innerHeight * 0.4;
    if (!tops.length || y <= tops[0][0]) return 0;
    for (let i = 1; i < tops.length; i++) if (y < tops[i][0]) {
      const [y0, t0] = tops[i - 1], [y1, t1] = tops[i];
      return t0 + (t1 - t0) * (y - y0) / (y1 - y0);
    }
    return END;
  };

  const outs = [...document.querySelectorAll("[data-m]")];
  let lastKey = "";
  function update() {
    const t = Math.max(0, Math.min(END, timeAtScroll()));
    const v = measures(t);
    const vals = { agents: String(Math.floor(v.agents)), commits: String(v.commits), time: fmtTime(v), money: money(v.money), clock: clock(t), timeLabel: opt.time === "hours" ? "Agent hours" : "Speed-up", moneyLabel: opt.credit === "counter" ? "Credit used" : "Metered" };
    const key = JSON.stringify(vals);
    if (key !== lastKey) {
      lastKey = key;
      for (const o of outs) o.textContent = vals[o.dataset.m];
    }
    const p = (t / END * 100).toFixed(2) + "%";
    document.querySelectorAll(".progress i").forEach(i => (i.style.width = p));
    const n = $("#spark-now"); if (n) { const x = (t / END * 172).toFixed(1); n.setAttribute("x1", x); n.setAttribute("x2", x); }
  }
  let raf = 0;
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; update(); }); };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", () => { measure(); update(); });

  // ---- Settings sheet ----
  const sheet = $("#sheet"), scrim = $("#scrim");
  let opener = null;
  const openSheet = btn => { opener = btn; sheet.classList.add("open"); scrim.classList.add("open"); sheet.setAttribute("aria-hidden", "false"); $(".close", sheet).focus(); };
  const closeSheet = () => { sheet.classList.remove("open"); scrim.classList.remove("open"); sheet.setAttribute("aria-hidden", "true"); if (opener) opener.focus(); };
  document.querySelectorAll(".gear").forEach(b => (b.onclick = () => openSheet(b)));
  $(".close", sheet).onclick = closeSheet; scrim.onclick = closeSheet;
  addEventListener("keydown", e => { if (e.key === "Escape" && sheet.classList.contains("open")) closeSheet(); });
  const helps = {
    view: { all: "Everything that happened between my messages.", prompts: "Only what I typed: 22 messages, most of them a sentence or two." },
    credit: { counter: "Anchored to my usage page: $47 at 8:09 pm (read off the page) and about $270 just before the 9 pm reset (from memory). The curve between follows agent activity.", meters: "What each thread's own usage meter added up to at list price. It comes to more than the credit counter moved, and I don't know why, so the counter is the default." },
    time: { hours: "Time the model spent working, summed over every agent and helper.", speed: "Agent hours divided by the clock time so far: how many agents were working at once, on average." },
    tz: { local: "My time, in Auckland.", utc: "The same moments in UTC." }
  };
  document.querySelectorAll(".seg").forEach(seg => {
    const k = seg.dataset.k, help = seg.parentElement.querySelector("small");
    const sync = () => { seg.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.v === opt[k]))); if (help) help.textContent = helps[k][opt[k]]; };
    seg.onclick = e => {
      const b = e.target.closest("button"); if (!b) return;
      opt[k] = b.dataset.v; sync();
      if (k === "view") { document.body.classList.toggle("prompts-only", opt.view === "prompts"); measure(); }
      if (k === "tz") anchors.forEach(li => {
        const w = li.querySelector(".when, .span");
        if (li._range) w.textContent = clock(li._range[0]) + " – " + clock(li._range[1]);
        else w.textContent = (li.classList.contains("me") ? "Me" : "Claude") + " · " + clock(+li.dataset.t);
      });
      drawChips(); drawSpark(); lastKey = ""; update();
    };
    sync();
  });

  // ---- Replay the hour in 60 seconds ----
  let replay = 0;
  const stopReplay = () => { if (replay) { cancelAnimationFrame(replay); replay = 0; document.body.classList.remove("replaying"); } };
  $("#replay").onclick = () => {
    closeSheet();
    const startY = $("#feed").getBoundingClientRect().top + scrollY - innerHeight * 0.4;
    const endY = document.documentElement.scrollHeight - innerHeight;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ms = reduce ? 1 : 60000, t0 = performance.now();
    document.body.classList.add("replaying");
    const step = now => {
      const k = Math.min(1, (now - t0) / ms);
      scrollTo(0, startY + (endY - startY) * k);
      if (k < 1) replay = requestAnimationFrame(step); else stopReplay();
    };
    replay = requestAnimationFrame(step);
  };
  ["wheel", "touchstart", "keydown", "pointerdown"].forEach(ev => addEventListener(ev, e => { if (replay && !(e.target.closest && e.target.closest("#replay"))) stopReplay(); }, { passive: true }));

  drawChips(); drawSpark(); measure(); update();
  addEventListener("load", () => { measure(); update(); });
})();
