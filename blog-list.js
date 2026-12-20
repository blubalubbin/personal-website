// Draws posts from posts.js as a list. Used by the homepage and blog.html.
window.renderPosts = function (target, limit) {
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const fmt = d => new Date(d + "T12:00:00").toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });
  const posts = (window.POSTS || []).slice(0, limit || Infinity);
  const ul = el("ul", "group");
  for (const p of posts) {
    const li = el("li"), a = el("a", "row post-row");
    a.href = p.file;
    const meta = el("span", "d");
    const time = el("time", "", fmt(p.date)); time.dateTime = p.date; meta.append(time);
    for (const t of p.tags || []) meta.append(el("span", "tag", t));
    a.append(el("strong", "", p.title), meta);
    if (p.summary) a.append(el("span", "s", p.summary));
    li.append(a); ul.append(li);
  }
  if (!posts.length) ul.append(Object.assign(el("li"), { innerHTML: '<div class="row d">No posts yet.</div>' }));
  target.append(ul);
  return (window.POSTS || []).length;
};
