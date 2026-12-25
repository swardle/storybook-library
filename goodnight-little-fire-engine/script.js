(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js-enabled");

  const progressFill = document.getElementById("reading-progress");
  function updateProgress() {
    if (!progressFill) return;
    const top = window.scrollY || root.scrollTop;
    const height = root.scrollHeight - window.innerHeight;
    const pct = height > 0 ? Math.min(100, Math.max(0, (top / height) * 100)) : 0;
    progressFill.style.width = `${pct.toFixed(1)}%`;
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress, { passive: true });
  updateProgress();

  const themeToggle = document.getElementById("btn-theme-toggle");
  const themeLabel = document.getElementById("theme-label");
  function applyTheme(theme) {
    const next = theme === "evening" ? "evening" : "parchment";
    root.setAttribute("data-theme", next);
    if (themeLabel) themeLabel.textContent = next === "evening" ? "Parchment" : "Bedtime";
    try { localStorage.setItem("fire-engine-theme", next); } catch (_) {}
  }
  try {
    const saved = localStorage.getItem("fire-engine-theme");
    if (saved === "evening" || saved === "parchment") applyTheme(saved);
  } catch (_) {}
  themeToggle?.addEventListener("click", () => {
    applyTheme(root.getAttribute("data-theme") === "evening" ? "parchment" : "evening");
  });

  const sizes = ["sm", "md", "lg"];
  const btnDec = document.getElementById("btn-font-decrease");
  const btnInc = document.getElementById("btn-font-increase");
  function applySize(k) {
    const idx = sizes.includes(k) ? sizes.indexOf(k) : 1;
    root.setAttribute("data-font-size", sizes[idx]);
    if (btnDec) btnDec.disabled = idx === 0;
    if (btnInc) btnInc.disabled = idx === sizes.length - 1;
    try { localStorage.setItem("fire-engine-size", sizes[idx]); } catch (_) {}
  }
  try { applySize(localStorage.getItem("fire-engine-size") || "md"); } catch (_) { applySize("md"); }
  btnDec?.addEventListener("click", () => {
    const i = sizes.indexOf(root.getAttribute("data-font-size") || "md");
    if (i > 0) applySize(sizes[i - 1]);
  });
  btnInc?.addEventListener("click", () => {
    const i = sizes.indexOf(root.getAttribute("data-font-size") || "md");
    if (i < sizes.length - 1) applySize(sizes[i + 1]);
  });

  const reveals = document.querySelectorAll(".reveal");
  const plates = document.querySelectorAll(".story-plate, .story-passage");
  const navLinks = document.querySelectorAll(".plate-link");
  if ("IntersectionObserver" in window) {
    const rObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); rObs.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach((el) => rObs.observe(el));

    const pObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        navLinks.forEach((l) => l.classList.toggle("is-active", l.dataset.plate === e.target.id));
      });
    }, { rootMargin: "-25% 0px -55% 0px", threshold: 0.1 });
    plates.forEach((p) => pObs.observe(p));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  const lightbox = document.getElementById("plate-lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-caption");
  const triggers = Array.from(document.querySelectorAll(".plate-trigger"));
  const data = triggers.map((t) => {
    const img = t.querySelector("img");
    const cap = t.closest(".story-plate")?.querySelector(".plate-caption");
    return {
      src: img ? img.getAttribute("src") : "",
      alt: img ? img.getAttribute("alt") : "",
      caption: cap ? cap.textContent.replace(/\s+/g, " ").trim() : "",
    };
  });

  let activeIdx = 0;
  let lastTrigger = null;
  function show(i) {
    if (!data.length) return;
    activeIdx = (i + data.length) % data.length;
    lbImg.src = data[activeIdx].src;
    lbImg.alt = data[activeIdx].alt;
    lbCap.textContent = data[activeIdx].caption;
  }
  function close() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    lastTrigger?.focus();
  }
  triggers.forEach((t) => t.addEventListener("click", () => {
    lastTrigger = t;
    show(Number(t.dataset.lightboxIndex || 0));
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }));
  document.getElementById("lightbox-close-btn")?.addEventListener("click", close);
  document.getElementById("lightbox-prev")?.addEventListener("click", () => show(activeIdx - 1));
  document.getElementById("lightbox-next")?.addEventListener("click", () => show(activeIdx + 1));
  lightbox?.addEventListener("click", (e) => {
    if (e.target.hasAttribute("data-lightbox-close")) close();
  });
  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(activeIdx - 1);
    else if (e.key === "ArrowRight") show(activeIdx + 1);
  });
})();
