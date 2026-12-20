// Spinning poo rain. Purely decorative: clicks pass through, and it stops for people who ask for reduced motion.
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const sky = document.createElement("div");
  sky.setAttribute("aria-hidden", "true");
  sky.style.cssText = "position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:9999";
  document.body.append(sky);

  const drop = () => {
    if (document.hidden) return;
    const poo = document.createElement("span");
    const size = 18 + Math.random() * 26;
    const fall = 4000 + Math.random() * 4000;
    const spin = (Math.random() < 0.5 ? -1 : 1) * (360 + Math.random() * 720);
    const drift = (Math.random() - 0.5) * 120;
    poo.textContent = "💩";
    poo.style.cssText = `position:absolute;top:0;left:${Math.random() * 100}vw;font-size:${size}px;line-height:1;will-change:transform`;
    sky.append(poo);
    poo.animate(
      [
        { transform: "translate(-50%, -60px) rotate(0deg)" },
        { transform: `translate(calc(-50% + ${drift}px), calc(100vh + 60px)) rotate(${spin}deg)` },
      ],
      { duration: fall, easing: "linear" }
    ).onfinish = () => poo.remove();
  };

  setInterval(drop, 280);
})();
