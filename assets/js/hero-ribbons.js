/* Homepage background: bundles of hair-thin lines that twist and slide to the right.
   Draws into <canvas class="hero-ribbons"> (layouts/_partials/hero-ribbons.html), behind the hero text.
   Pauses when off screen, and shows one still frame when the visitor prefers reduced motion. */
(() => {
  const canvas = document.querySelector('.hero-ribbons');
  const ctx = canvas && canvas.getContext('2d');
  if (!ctx) return;

  // Left-to-right line colors, and line strength, for each theme.
  const THEMES = {
    light: { colors: ['#0284c7', '#4f46e5', '#c026d3', '#ea580c'], lower: 0.55, upper: 0.38 },
    dark: { colors: ['#38bdf8', '#818cf8', '#e879f9', '#fb9278'], lower: 0.6, upper: 0.42 },
  };
  const FRAME_MS = 1000 / 30;
  const STEP = 12; // px between points along a line

  const root = document.documentElement;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0;
  let height = 0;
  let visible = true;
  let raf = 0;
  let last = 0;

  // One bundle. `y` is its height in the hero (0 to 1); `slope` tilts it; `spread` is its widest point in px.
  function ribbon(t, { y, slope, swing, spread, lines, alpha, phase }) {
    const k = (Math.PI * 2) / Math.max(width, 900);
    for (let i = 0; i < lines; i++) {
      const u = i / (lines - 1) - 0.5;
      ctx.globalAlpha = alpha * (1 - 1.3 * Math.abs(u)); // outer lines are fainter
      ctx.beginPath();
      for (let x = -STEP; x <= width + STEP; x += STEP) {
        ctx.lineTo(
          x,
          height * (y + slope * (x / width - 0.5)) +
            swing * Math.sin(k * x * 1.1 - t * 0.32 + phase) +
            u * spread * Math.sin(k * x * 0.95 - t * 0.22 + phase * 1.7 + u * 1.1) +
            u * spread * 0.35 * Math.cos(k * x * 2.1 - t * 0.3 + phase)
        );
      }
      ctx.stroke();
    }
  }

  function draw(ms) {
    if (!width || !height) return;
    const theme = THEMES[root.classList.contains('dark') ? 'dark' : 'light'];
    const t = 20 + ms / 1000;
    const size = Math.min(height, 1000);
    const gradient = ctx.createLinearGradient(0, 0, width, 0);
    theme.colors.forEach((c, i) => gradient.addColorStop(i / (theme.colors.length - 1), c));

    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 1;
    ribbon(t, { y: 0.8, slope: -0.12, swing: size * 0.1, spread: size * 0.5, lines: 64, alpha: theme.lower, phase: 0.4 });
    ribbon(t, { y: 0.16, slope: 0.1, swing: size * 0.07, spread: size * 0.3, lines: 40, alpha: theme.upper, phase: 2.6 });
  }

  function loop(ms) {
    raf = requestAnimationFrame(loop);
    if (ms - last < FRAME_MS - 2) return;
    last = ms;
    draw(ms);
  }

  // Start or stop the loop to match visibility and the motion preference.
  function update() {
    cancelAnimationFrame(raf);
    raf = 0;
    if (still.matches) draw(0);
    else if (visible) raf = requestAnimationFrame(loop);
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(still.matches ? 0 : performance.now());
  }

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(canvas);
  new MutationObserver(() => draw(still.matches ? 0 : performance.now())).observe(root, {
    attributes: true,
    attributeFilter: ['class'],
  });
  still.addEventListener('change', update);
})();
