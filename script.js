(() => {
  const grid = document.getElementById("grid");
  const title = document.getElementById("title");
  const subtitle = document.getElementById("subtitle");

  const isLeapYear = y =>
    (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);

  const dayOfYear = d => {
    const start = new Date(d.getFullYear(), 0, 1);
    return Math.floor((d - start) / 86400000) + 1;
  };

  const mix = (a,b,t) => a + (b-a)*t;

  // Pull palette from CSS vars if you want, but keep it simple + fast
  const colorAt = t => {
    const min = [120,180,255,0.25];
    const max = [120,180,255,1.00];
    const r = Math.round(mix(min[0], max[0], t));
    const g = Math.round(mix(min[1], max[1], t));
    const b = Math.round(mix(min[2], max[2], t));
    const a = mix(min[3], max[3], t).toFixed(3);
    return `rgba(${r},${g},${b},${a})`;
  };

  const now = new Date();
  const year = now.getFullYear();
  const total = isLeapYear(year) ? 366 : 365;
  const today = dayOfYear(now);

  title.textContent = year;
  subtitle.textContent = `day ${today} / ${total}`;

  // Render dots
  const frag = document.createDocumentFragment();
  let todayEl = null;

  for (let i = 1; i <= total; i++) {
    const d = document.createElement("div");
    d.className = "dot";

    if (i <= today) {
      const t = (i - 1) / Math.max(1, (total - 1));
      d.style.background = colorAt(t);
    }

    if (i === today) {
      d.classList.add("today");
      todayEl = d;
    }

    frag.appendChild(d);
  }

  grid.appendChild(frag);

  // On load, center "today" roughly in viewport (nice touch, still minimal)
  if (todayEl) {
    requestAnimationFrame(() => {
      todayEl.scrollIntoView({ block: "center" });
    });
  }
})();