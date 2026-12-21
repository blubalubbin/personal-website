// Renders a Markdown post with LaTeX maths into an element.
// Usage: <article data-md="my-post/post.md"></article> plus marked + KaTeX on the page.
// Maths: $inline$ and $$display$$. Raw HTML (such as SVG diagrams) passes through.
(function () {
  function render(el, src) {
    var maths = [];
    // Pull maths out first, so Markdown doesn't eat backslashes and underscores.
    src = src.replace(/\$\$([\s\S]+?)\$\$/g, function (_, tex) {
      maths.push(katex.renderToString(tex.trim(), { displayMode: true, throwOnError: false }));
      return "\n\nMATHBLOCK" + (maths.length - 1) + "END\n\n";
    });
    src = src.replace(/\$([^\s$](?:[^$\n]*?[^\s$])?)\$/g, function (_, tex) {
      maths.push(katex.renderToString(tex, { throwOnError: false }));
      return "MATHINLINE" + (maths.length - 1) + "END";
    });
    var html = marked.parse(src);
    html = html.replace(/<p>MATHBLOCK(\d+)END<\/p>/g, function (_, i) { return '<div class="math">' + maths[i] + "</div>"; });
    html = html.replace(/MATH(?:BLOCK|INLINE)(\d+)END/g, function (_, i) { return maths[i]; });
    el.innerHTML = html;
    el.querySelectorAll("table").forEach(function (t) {
      var w = document.createElement("div");
      w.className = "table-wrap";
      t.parentNode.insertBefore(w, t);
      w.appendChild(t);
    });
  }
  document.querySelectorAll("[data-md]").forEach(function (el) {
    fetch(el.getAttribute("data-md"))
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (src) { render(el, src); })
      .catch(function () { el.innerHTML = '<p>This post could not load. <a href="' + el.getAttribute("data-md") + '">Read the Markdown</a>.</p>'; });
  });
  window.renderMarkdown = render;
})();
