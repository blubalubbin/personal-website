// "One hour" post: draws the chat replay from data.js and ticks the totals as you scroll.
(function () {
  const S = window.SPRINT, M = S.metrics;
  const T0 = Date.parse(M.t0), END = M.tend;
  const GH = "https://github.com/blubalubbin/";
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const sec = hms => (Date.parse(M.t0.slice(0, 11) + hms + "Z") - T0) / 1000;

  // Settings: the sheet changes these
  const opt = { view: "all", credit: "counter", time: "hours", tokens: "all", tz: "local" };

  // ---- Totals at time t (seconds after my first message) ----
  const frac = (t, s, e) => e <= s ? (t >= e ? 1 : 0) : Math.min(1, Math.max(0, (t - s) / (e - s)));
  const sumTurns = (t, key) => M.turns.reduce((a, x) => a + x[key] * frac(t, x.s, x.e), 0);
  const C = M.credit, c0 = sumTurns(C.start_t, "cost"), c1 = sumTurns(C.end_t, "cost");
  const measures = t => {
    const hours = sumTurns(t, "model_min") / 60;
    const counter = Math.max(0, (C.end - C.start) * (sumTurns(Math.min(t, C.end_t), "cost") - c0) / (c1 - c0));
    return {
      agents: M.threads.filter(x => x.t <= t).length + sumTurns(t, "subagents"),
      commits: M.commits.filter(x => x.t <= t).length,
      hours,
      parallel: t > 120 ? hours / (t / 3600) : 0,
      tokens: sumTurns(t, opt.tokens === "all" ? "tok" : "out"),
      money: opt.credit === "counter" ? counter : sumTurns(t, "cost"),
      artifacts: M.artifacts.filter(x => x.t <= t).length,
      pushes: M.pushes.filter(x => x.t <= t).length
    };
  };

  // ---- Formatting ----
  const fmtClock = new Intl.DateTimeFormat("en-NZ", { timeZone: "Pacific/Auckland", hour: "numeric", minute: "2-digit", hour12: true });
  const clock = t => {
    const d = new Date(T0 + t * 1000);
    if (opt.tz === "utc") return d.toISOString().slice(11, 16) + " UTC";
    return fmtClock.format(d).replace(/\s/g, " ").replace(/\./g, "").toLowerCase();
  };
  const money = v => "$" + Math.round(v);
  const big = n => n >= 1e9 ? (n / 1e9).toFixed(2) + "B" : n >= 1e6 ? (n >= 1e8 ? Math.round(n / 1e6) : (n / 1e6).toFixed(1)) + "M" : n >= 1e3 ? Math.round(n / 1e3) + "k" : String(Math.round(n));
  const fmtTime = v => opt.time === "hours" ? v.hours.toFixed(1) : "×" + v.parallel.toFixed(1);

  // ---- Build the replay ----
  const feed = $("#feed"), anchors = [];
  for (const item of S.story) {
    if (item.action) {
      const [a, b] = item.action.split("-").map(sec);
      const li = el("li", "act");
      li.dataset.t = b;
      const head = el("div", "head"); head.append(el("i"), el("span", "when-span", "Behind the scenes · " + clock(a) + " to " + clock(b)));
      const chips = el("div", "chips");
      li.append(head, el("div", "", item.text), chips);
      const cs = M.commits.filter(c => c.t > a && c.t <= b);
      if (cs.length) {
        const det = el("details", "commits");
        det.append(el("summary", "", cs.length + " commit" + (cs.length === 1 ? "" : "s")));
        det.append(el("p", "", "These repos are private for now, so the links only open for me."));
        const ul = el("ul");
        cs.forEach((c, i) => {
          const row = el("li"), a2 = el("a", "", c.sha);
          if (i >= 8) row.hidden = true;
          a2.href = GH + c.repo + "/commit/" + c.full; a2.rel = "noopener";
          row.append(a2, el("span", "", c.s), el("small", "", c.repo + " · " + clock(c.t)));
          ul.append(row);
        });
        det.append(ul);
        if (cs.length > 8) {
          const rest = el("button", "rest", "Show " + (cs.length - 8) + " more");
          rest.type = "button";
          rest.onclick = () => { ul.querySelectorAll("li[hidden]").forEach(r => (r.hidden = false)); rest.remove(); };
          det.append(rest);
        }
        det.addEventListener("toggle", () => remeasure());
        li.append(det);
      }
      li._range = [a, b]; li._chips = chips;
      feed.append(li); anchors.push(li);
      continue;
    }
    const t = sec(item.t), me = item.who === "me";
    const li = el("li", "msg " + (me ? "me" : "ai") + (item.turn ? " turn" : ""));
    li.dataset.t = t; li._who = me ? "Me" : "Claude";
    li.append(el("span", "when", li._who + " · " + clock(t)));
    const b = el("div", me ? "bubble-me" : "bubble-ai", item.text);
    li.append(b);
    if (item.turn) li.append(el("p", "note", "The turning point: from building things to running teams."));
    if (me && item.text.length > 260) {
      b.classList.add("clamp");
      const more = el("button", "more", "Show all");
      more.type = "button"; more.setAttribute("aria-expanded", "false");
      more.onclick = () => { const shut = b.classList.toggle("clamp"); more.textContent = shut ? "Show all" : "Show less"; more.setAttribute("aria-expanded", String(!shut)); remeasure(); };
      li.append(more);
    }
    feed.append(li); anchors.push(li);
  }
  const relabel = () => anchors.forEach(li => {
    if (!li._range) { $(".when", li).textContent = li._who + " · " + clock(+li.dataset.t); return; }
    $(".when-span", li).textContent = "Behind the scenes · " + clock(li._range[0]) + " to " + clock(li._range[1]);
    const cs = M.commits.filter(c => c.t > li._range[0] && c.t <= li._range[1]);
    li.querySelectorAll(".commits small").forEach((s, i) => (s.textContent = cs[i].repo + " · " + clock(cs[i].t)));
  });

  const drawChips = () => {
    for (const li of anchors) if (li._chips) {
      const [a, b] = li._range, A = measures(a), B = measures(b);
      const d = [
        [Math.round(B.agents) - Math.round(A.agents), n => "+" + n + " agent" + (n === 1 ? "" : "s")],
        [B.commits - A.commits, n => "+" + n + " commit" + (n === 1 ? "" : "s")],
        [B.hours - A.hours, n => "+" + n.toFixed(1) + " agent hrs"],
        [B.tokens - A.tokens, n => "+" + big(n) + " tokens"],
        [B.money - A.money, n => "+" + money(n) + (opt.credit === "counter" ? " credit" : " metered")],
        [B.artifacts - A.artifacts, n => "+" + n + " published"],
        [B.pushes - A.pushes, n => "+" + n + " pushed to GitHub"]
      ];
      li._chips.replaceChildren(...d.filter(([n], i) => i < 5 || n > 0).map(([n, f]) => el("span", "chip" + (n < 0.05 ? " zero" : ""), f(Math.max(0, n)))));
    }
  };

  // ---- End totals ----
  const F = measures(END), tot = $("#totals");
  [[Math.round(F.agents), "agents: " + M.totals.threads + " threads and the " + M.totals.subagents + " helpers they started"],
   [F.commits, "git commits"],
   [F.hours.toFixed(1), "agent hours in one hour of clock time"],
   [big(M.totals.tokens), "tokens, " + big(M.totals.output_tokens) + " of them output"],
   ["≈" + money(C.end - C.start), "credit used, of the $400 I could have"],
   [M.totals.artifacts, "pages and widgets published"],
   [M.totals.pushes, "private repos on GitHub"]].forEach(([n, l]) => { const d = el("div"); d.append(el("b", "", String(n)), el("span", "", l)); tot.append(d); });

  // ---- Sparkline (desktop rail) ----
  const spark = $("#spark");
  const drawSpark = () => {
    if (!spark) return;
    const W = 172, H = 34, pts = [];
    for (let t = 0; t <= END; t += 30) pts.push([t, measures(t).money]);
    const max = Math.max(...pts.map(p => p[1])) || 1;
    const X = t => (t / END) * W, Y = v => H - 3 - (v / max) * (H - 6);
    const path = pts.map((p, i) => (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1)).join(" ");
    spark.innerHTML = `<path d="${path}" fill="none" stroke="var(--dot)" stroke-width="1.5" stroke-dasharray="3 2"/>` +
      (opt.credit === "counter" ? `<circle cx="${X(C.start_t)}" cy="${Y(0)}" r="2.5" fill="var(--dot)"/><circle cx="${X(C.end_t)}" cy="${Y(measures(C.end_t).money)}" r="2.5" fill="var(--dot)"/>` : "") +
      `<line id="spark-now" x1="0" x2="0" y1="0" y2="${H}" stroke="var(--soft)" stroke-width="1"/>`;
  };

  // ---- Scroll position → moment in the hour ----
  let tops = [];
  const measure = () => { tops = anchors.filter(a => a.offsetParent).map(a => { const r = (a._range ? $(".head", a) : a).getBoundingClientRect(); return [r.top + scrollY + (a._range ? 0 : r.height / 2), +a.dataset.t]; }); };
  const atBottom = () => scrollY > 0 && scrollY >= document.documentElement.scrollHeight - innerHeight - 2;
  const timeAt = y => {
    if (!tops.length || y <= tops[0][0]) return 0;
    for (let i = 1; i < tops.length; i++) if (y < tops[i][0]) {
      const [y0, t0] = tops[i - 1], [y1, t1] = tops[i];
      return t0 + (t1 - t0) * (y - y0) / (y1 - y0);
    }
    return END;
  };
  const yAt = t => { // inverse, for the replay
    if (!tops.length) return 0;
    if (t <= tops[0][1]) return tops[0][0];
    for (let i = 1; i < tops.length; i++) if (t <= tops[i][1]) {
      const [y0, t0] = tops[i - 1], [y1, t1] = tops[i];
      return t1 === t0 ? y1 : y0 + (y1 - y0) * (t - t0) / (t1 - t0);
    }
    return tops[tops.length - 1][0];
  };

  const outs = [...document.querySelectorAll("[data-m]")];
  const bars = [...document.querySelectorAll(".progress i")];
  let lastKey = "", nowLine = null;
  function update() {
    const t = atBottom() ? END : Math.max(0, Math.min(END, timeAt(scrollY + innerHeight * 0.4)));
    const v = measures(t);
    const vals = { agents: String(Math.floor(v.agents)), commits: String(v.commits), time: fmtTime(v), tokens: big(v.tokens), money: money(v.money), clock: clock(t),
      timeLabel: opt.time === "hours" ? "Agent hrs" : "At once", tokLabel: opt.tokens === "all" ? "Tokens" : "Output", moneyLabel: opt.credit === "counter" ? "Credit" : "Metered" };
    const key = JSON.stringify(vals);
    if (key !== lastKey) { lastKey = key; for (const o of outs) o.textContent = vals[o.dataset.m]; }
    const k = t / END;
    for (const b of bars) b.style.transform = "scaleX(" + k.toFixed(4) + ")";
    nowLine = nowLine && nowLine.isConnected ? nowLine : $("#spark-now");
    if (nowLine) { const x = (k * 172).toFixed(1); nowLine.setAttribute("x1", x); nowLine.setAttribute("x2", x); }
  }
  let raf = 0;
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; update(); }); };
  function remeasure() { measure(); update(); }
  addEventListener("scroll", onScroll, { passive: true });
  let lastW = innerWidth;
  addEventListener("resize", () => { if (innerWidth !== lastW) { lastW = innerWidth; remeasure(); } });
  if ("ResizeObserver" in window) new ResizeObserver(() => remeasure()).observe(feed);

  // ---- Settings sheet ----
  const sheet = $("#sheet"), scrim = $("#scrim"), gears = [...document.querySelectorAll(".gear")];
  const behind = [$("main"), $(".rail")].filter(Boolean);
  let opener = null, replay = 0;
  function stopReplay() { if (replay) { cancelAnimationFrame(replay); replay = 0; document.body.classList.remove("replaying"); } }
  const setOpen = open => {
    sheet.classList.toggle("open", open); scrim.classList.toggle("open", open);
    sheet.setAttribute("aria-hidden", String(!open));
    behind.forEach(n => (n.inert = open));
    document.documentElement.classList.toggle("locked", open);
    gears.forEach(g => g.setAttribute("aria-expanded", String(open)));
  };
  const openSheet = btn => { stopReplay(); opener = btn; setOpen(true); $(".close", sheet).focus(); };
  const closeSheet = () => { if (!sheet.classList.contains("open")) return; setOpen(false); if (opener) opener.focus(); };
  gears.forEach(b => (b.onclick = () => openSheet(b)));
  $(".close", sheet).onclick = closeSheet; scrim.onclick = closeSheet;
  addEventListener("keydown", e => {
    if (!sheet.classList.contains("open")) return;
    if (e.key === "Escape") closeSheet();
    if (e.key === "Tab") { // keep focus inside the sheet
      const f = [...sheet.querySelectorAll("button")].filter(b => b.offsetParent), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  const helps = {
    view: { all: "Everything that happened between my messages.", prompts: "Only what I typed: 22 messages, most of them a sentence or two." },
    credit: { counter: "From my usage page: $47 at 8:09 pm, read off the page, and about $270 just before the 9 pm reset, from memory. The curve between follows how hard the agents were working.", meters: "What each thread's own usage meter added up to, about $293, not counting the chat I was in. That is more than the counter moved, so the $270 I remember may be low." },
    time: { hours: "Time spent waiting on the model's answers, added up across every thread and helper.", speed: "Agent hours divided by the clock time so far: how many agents were working at once, on average." },
    tokens: { all: "Every token the model read or wrote. Most are the same context read again on each step, which is cheap.", out: "Only the output the model wrote: code, pages, reviews and replies." },
    tz: { local: "My time, in Auckland.", utc: "The same moments in UTC." }
  };
  document.querySelectorAll(".seg").forEach(seg => {
    const k = seg.dataset.k, help = seg.parentElement.querySelector("small");
    const sync = () => { seg.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.v === opt[k]))); if (help) help.textContent = helps[k][opt[k]]; };
    seg.onclick = e => {
      const b = e.target.closest("button"); if (!b) return;
      opt[k] = b.dataset.v; sync();
      if (k === "view") document.body.classList.toggle("prompts-only", opt.view === "prompts");
      if (k === "tz") relabel();
      drawChips(); drawSpark(); lastKey = ""; nowLine = null; remeasure();
    };
    sync();
  });

  // ---- Replay the hour in 60 seconds, at an even clock speed ----
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rb = $("#replay");
  if (reduce) rb.parentElement.hidden = true;
  rb.onclick = () => {
    closeSheet(); measure();
    const off = innerHeight * 0.4, t0 = performance.now();
    let startT = timeAt(scrollY + off); if (startT > END * 0.85) startT = 0;
    document.body.classList.add("replaying");
    const step = now => {
      const k = Math.min(1, (now - t0) / 60000), t = startT + (END - startT) * k;
      scrollTo(0, yAt(t) - off);
      if (k < 1) replay = requestAnimationFrame(step); else stopReplay();
    };
    replay = requestAnimationFrame(step);
  };
  ["wheel", "touchstart", "keydown"].forEach(ev => addEventListener(ev, stopReplay, { passive: true }));
  addEventListener("pointerdown", e => { if (!(e.target.closest && e.target.closest("#replay"))) stopReplay(); }, { passive: true });

  drawChips(); drawSpark(); remeasure();
  addEventListener("load", remeasure);
})();
