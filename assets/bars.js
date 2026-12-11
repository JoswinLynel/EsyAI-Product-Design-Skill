// The EsyAI bars: a row of thin rounded bars in amber, white and blue, drawn on a <canvas>. The parent brand's mark.
// EsyType shapes them as a voice. Give each new product its own shape by passing `heights(count, seconds)`,
// returning one number from 0 to 1 per bar. A plain script, so pages also work when opened straight from a folder.
// 30 frames a second; still when the page is hidden or motion is reduced.
const esyVoice = (n, t) => Array.from({ length: n }, (_, i) => {   // EsyType's own wave: for EsyType only
  const x = (i + 0.5) / n, phrase = 0.55 + 0.45 * Math.sin(1.1 * t + 5 * x), syllable = 0.5 + 0.5 * Math.sin(6.3 * t + 19 * x);
  return Math.max(0.08, Math.sin(Math.PI * x) * (0.25 + 0.75 * phrase * syllable));
});

function esyBars(canvas, { heights, bar = 4, gap = 5, max = 24, align = "middle", fade = true }) {
  const g = canvas.getContext("2d"), still = matchMedia("(prefers-reduced-motion: reduce)");
  let raf = 0, last = 0;
  const draw = (t) => {
    const dpr = devicePixelRatio || 1, w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    g.scale(dpr, dpr);
    const light = g.createLinearGradient(0, 0, 0, h);
    light.addColorStop(0, "#dfa164"); light.addColorStop(0.5, "#ffffff"); light.addColorStop(1, "#27669a");
    g.fillStyle = light;
    const n = Math.min(max, Math.max(5, Math.floor((w + gap) / (bar + gap)))), left = (w - (n * bar + (n - 1) * gap)) / 2;
    heights(n, t).forEach((v, i) => {
      const x = (i + 0.5) / n, tall = Math.max(bar, Math.min(1, v) * h);
      g.globalAlpha = fade ? Math.min(1, x / 0.18, (1 - x) / 0.18) : 1;
      g.beginPath(); g.roundRect(left + i * (bar + gap), align === "bottom" ? h - tall : (h - tall) / 2, bar, tall, bar / 2); g.fill();
    });
  };
  const running = () => !document.hidden && !still.matches;
  const frame = (now) => { raf = 0; if (now - last >= 1000 / 30) { last = now; draw(now / 1000); } if (running()) raf = requestAnimationFrame(frame); };
  const wake = () => { if (!running()) draw(1.3); else if (!raf) raf = requestAnimationFrame(frame); };
  const size = new ResizeObserver(() => draw(last / 1000 || 1.3));
  size.observe(canvas); document.addEventListener("visibilitychange", wake); still.addEventListener("change", wake); wake();
  return () => { cancelAnimationFrame(raf); size.disconnect(); document.removeEventListener("visibilitychange", wake); still.removeEventListener("change", wake); };
}
globalThis.esyBars = esyBars; globalThis.esyVoice = esyVoice;
