// Settings for the Projects page. The page lists your public GitHub repositories
// (from githubUser in me.js) by itself, newest first; nothing here is required.
window.PROJECTS = {
  pinned: [],        // repo names to show first, e.g. ["fidget-widget", "music-mixer"]
  hide: [],          // repo names to leave out, e.g. ["somej5sketches"]
  showForks: false,  // true also lists repositories you forked from someone else
  notes: {           // optional line under a repo, e.g. "music-mixer": "Mix tracks in the browser."
  },
  // Shown only if GitHub can't be reached. Kept up to date by hand.
  fallback: [
    "fidget-widget", "fun-word-game", "music-mixer", "How-to-Build-a-Repo-with-AI",
    "texasHoldem", "visual-markdown-wiki", "somej5sketches", "ComponentActionGraph",
    "luck-tracker", "personal-website"
  ]
};
