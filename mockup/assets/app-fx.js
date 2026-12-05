/* ChatCart app pages: entrance motion, count-ups, ripples */
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fmt = new Intl.NumberFormat("en-US");

  // Staggered entrance for the main blocks
  const targets = document.querySelectorAll(".app-header, .side > *, .summary > div, .table-box, .detail, .chat-intro, .phone, .controls, .order-card, .section-head, .rcard, .insight-grid > div");
  if (!reduce) targets.forEach((el, i) => { el.style.setProperty("--i", Math.min(i, 14)); el.classList.add("enter"); });

  // Count up the summary numbers
  document.querySelectorAll(".summary strong").forEach((el) => {
    const raw = el.textContent.trim();
    const m = raw.match(/^(\D*)([\d,]+)(.*)$/);
    if (!m || reduce) return;
    const end = +m[2].replace(/,/g, "");
    const start = performance.now(), dur = end > 500 ? 1400 : 900;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = m[1] + fmt.format(Math.round(end * e)) + m[3];
      if (p < 1) requestAnimationFrame(tick);
    };
    el.textContent = m[1] + "0" + m[3];
    setTimeout(() => requestAnimationFrame(tick), 350);
  });

  // Ripple on button press
  document.addEventListener("pointerdown", (e) => {
    const b = e.target.closest(".btn");
    if (!b || reduce || b.disabled) return;
    const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height);
    const span = document.createElement("span");
    span.className = "ripple";
    span.style.width = span.style.height = s + "px";
    span.style.left = (e.clientX - r.left - s / 2) + "px";
    span.style.top = (e.clientY - r.top - s / 2) + "px";
    b.appendChild(span);
    setTimeout(() => span.remove(), 650);
  });
})();
