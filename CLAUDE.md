# Agent instructions

- After every push to `main`, send the user the hosted site link: https://blubalubbin.github.io/personal-website/
  - GitHub Pages builds from `main` at the root, so the site updates a minute or so after the push.
- When you change `style.css`, bump the `?v=` number on its `<link>` in every page. GitHub Pages lets browsers cache it for 10 minutes, and a new page with an old stylesheet looks broken.
