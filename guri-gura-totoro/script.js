(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js-enabled");

  /* Reading Progress Ribbon */
  const progressBar = document.getElementById("reading-progress");
  function syncProgress() {
    if (!progressBar) return;
    const top = window.scrollY || root.scrollTop;
    const span = root.scrollHeight - window.innerHeight;
    const pct = span > 0 ? Math.min(100, Math.max(0, (top / span) * 100)) : 0;
    progressBar.style.width = `${pct.toFixed(1)}%`;
  }
  window.addEventListener("scroll", syncProgress, { passive: true });
  window.addEventListener("resize", syncProgress, { passive: true });
  syncProgress();

  /* Sunlit Forest / Firefly Dusk Theme Toggle */
  const modeBtn = document.getElementById("btn-mode-toggle");
  const modeLabel = document.getElementById("mode-label");
  const footerDuskBtn = document.getElementById("btn-footer-dusk");

  function setMode(mode) {
    const next = mode === "dusk" ? "dusk" : "sunlit";
    root.setAttribute("data-theme", next);
    if (modeLabel) {
      modeLabel.textContent = next === "dusk" ? "Sunlit Woods" : "Firefly Dusk";
    }
    if (modeBtn) {
      modeBtn.setAttribute(
        "aria-label",
        next === "dusk" ? "Switch to Sunlit Woods mode" : "Switch to Firefly Dusk mode"
      );
    }
    if (footerDuskBtn) {
      footerDuskBtn.textContent =
        next === "dusk" ? "Switch to Sunlit Woods ☀" : "Switch to Firefly Dusk ✦";
    }
    try {
      localStorage.setItem("guri-totoro-theme", next);
    } catch (_) {}
  }

  function toggleMode() {
    setMode(root.getAttribute("data-theme") === "dusk" ? "sunlit" : "dusk");
  }

  try {
    const saved = localStorage.getItem("guri-totoro-theme");
    if (saved === "dusk" || saved === "sunlit") setMode(saved);
  } catch (_) {}

  if (modeBtn) modeBtn.addEventListener("click", toggleMode);
  if (footerDuskBtn) footerDuskBtn.addEventListener("click", toggleMode);

  /* Text Size Controls */
  const sizes = ["sm", "md", "lg"];
  const btnDown = document.getElementById("btn-size-down");
  const btnUp = document.getElementById("btn-size-up");

  function setFontSize(sizeKey) {
    const idx = sizes.includes(sizeKey) ? sizes.indexOf(sizeKey) : 1;
    root.setAttribute("data-font-size", sizes[idx]);
    if (btnDown) btnDown.disabled = idx === 0;
    if (btnUp) btnUp.disabled = idx === sizes.length - 1;
    try {
      localStorage.setItem("guri-totoro-size", sizes[idx]);
    } catch (_) {}
  }

  try {
    setFontSize(localStorage.getItem("guri-totoro-size") || "md");
  } catch (_) {
    setFontSize("md");
  }

  if (btnDown) {
    btnDown.addEventListener("click", () => {
      const i = sizes.indexOf(root.getAttribute("data-font-size") || "md");
      if (i > 0) setFontSize(sizes[i - 1]);
    });
  }

  if (btnUp) {
    btnUp.addEventListener("click", () => {
      const i = sizes.indexOf(root.getAttribute("data-font-size") || "md");
      if (i < sizes.length - 1) setFontSize(sizes[i + 1]);
    });
  }

  /* Scroll Reveal & Active Scene Pill */
  const reveals = document.querySelectorAll(".reveal");
  const spreads = document.querySelectorAll(".picture-spread");
  const pills = document.querySelectorAll(".scene-pill");

  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
    );
    reveals.forEach((el) => revealObs.observe(el));

    const sceneObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          pills.forEach((p) => p.classList.toggle("is-active", p.dataset.scene === id));
        });
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0.1 }
    );
    spreads.forEach((sp) => sceneObs.observe(sp));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* Full-Screen Illustration Lightbox with Touch Swipe */
  const lightbox = document.getElementById("plate-lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCaption = document.getElementById("lightbox-caption");
  const btnClose = document.getElementById("lightbox-close");
  const btnPrev = document.getElementById("lightbox-prev");
  const btnNext = document.getElementById("lightbox-next");
  const triggers = Array.from(document.querySelectorAll(".spread-button"));

  const plates = triggers.map((btn) => {
    const img = btn.querySelector("img");
    const cap = btn.closest("figure")?.querySelector(".caption-text");
    const tag = btn.closest("figure")?.querySelector(".scene-tag");
    return {
      src: img ? img.getAttribute("src") : "",
      alt: img ? img.getAttribute("alt") : "",
      caption: `${tag ? tag.textContent.trim() + " — " : ""}${cap ? cap.textContent.trim() : ""}`,
    };
  });

  let activeIndex = 0;
  let opener = null;
  let touchStartX = null;

  function showSlide(index) {
    if (!plates.length || !lbImg || !lbCaption) return;
    activeIndex = (index + plates.length) % plates.length;
    lbImg.src = plates[activeIndex].src;
    lbImg.alt = plates[activeIndex].alt;
    lbCaption.textContent = plates[activeIndex].caption;
  }

  function openLightbox(index, el) {
    if (!lightbox) return;
    opener = el || document.activeElement;
    showSlide(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (btnClose) btnClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (opener && typeof opener.focus === "function") opener.focus();
  }

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(Number(btn.dataset.lightboxIndex || 0), btn));
  });

  if (btnClose) btnClose.addEventListener("click", closeLightbox);
  if (btnPrev) btnPrev.addEventListener("click", () => showSlide(activeIndex - 1));
  if (btnNext) btnNext.addEventListener("click", () => showSlide(activeIndex + 1));

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target.hasAttribute("data-lightbox-close")) closeLightbox();
    });
    lightbox.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0]?.clientX ?? null;
    }, { passive: true });
    lightbox.addEventListener("touchend", (e) => {
      if (touchStartX === null) return;
      const dx = (e.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) > 48) {
        showSlide(dx > 0 ? activeIndex - 1 : activeIndex + 1);
      }
    }, { passive: true });
  }

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") showSlide(activeIndex - 1);
    else if (e.key === "ArrowRight") showSlide(activeIndex + 1);
  });
})();
