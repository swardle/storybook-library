(() => {
  "use strict";

  const STORY_SCENES = [
    {
      id: "leavingMomma",
      title: "Leaving Momma Pig’s Cottage",
      actionLabel: "👋 Wave Goodbye!",
      sound: "goodbye",
      text: "Once upon a time, three cheerful little pigs grew big enough to seek their fortune out in the wide green world. On a sunny spring morning, Momma Pig stood on her rose-covered cottage porch waving her white handkerchief. “Build your houses strong and well, my darlings,” she called, “and always watch out for the Big Bad Wolf!”",
      quote: "“Goodbye, Momma! We will build the finest houses in the valley!”",
    },
    {
      id: "buildStraw",
      title: "The First Pig Builds a House of Straw",
      actionLabel: "🌾 Build Straw House!",
      sound: "buildStraw",
      text: "The first little pig loved to nap in the warm sunshine and play his flute. When he met a farmer carrying sweet golden straw, he happily built a cozy little house of straw in a single afternoon—quick, light, and airy, with plenty of time left over to dance in the hayfield.",
      quote: "",
    },
    {
      id: "buildSticks",
      title: "The Second Pig Builds a House of Sticks",
      actionLabel: "🪵 Hammer Stick House!",
      sound: "buildSticks",
      text: "Down by the edge of the whispering pine woods, the second little pig gathered armfuls of sturdy sticks and timber branches. Tap, tap, tap went his hammer as he bound the walls and raised a jaunty wooden roof—stronger than straw, and finished in just two breezy days.",
      quote: "",
    },
    {
      id: "buildBricks",
      title: "The Third Pig Builds a House of Bricks",
      actionLabel: "🧱 Lay the Bricks!",
      sound: "buildBricks",
      text: "Up on a sunny hilltop, the third little pig rolled up his sleeves and worked patiently from dawn until dusk. Brick by solid red brick, with thick smooth mortar, oak shutters, and a tall red chimney, he built a house sturdy enough to stand against any storm—or any wolf.",
      quote: "",
    },
    {
      id: "wolfStraw",
      title: "The Wolf Blows Down the Straw House",
      actionLabel: "💨 Huff & Puff!",
      sound: "huffBlowStraw",
      text: "Before long, the Big Bad Wolf came prowling down the lane and knocked at the straw door. When the first little pig refused to open up, the wolf took an enormous breath—and blew a roaring gale that sent golden straw swirling across the sky! The first little pig dashed as fast as his hooves could fly straight to his brother’s stick cabin.",
      quote: "“Little pig, little pig, let me come in!” — “Not by the hair of my chinny chin chin!” — “Then I’ll huff, and I’ll puff, and I’ll blow your house in!”",
    },
    {
      id: "wolfSticks",
      title: "The Wolf Blows Down the Stick House",
      actionLabel: "💨 Huff & Puff!",
      sound: "huffBlowSticks",
      text: "The hungry wolf trotted right up to the woodland cabin of sticks and pounded on the wooden door. Inside, both little pigs held the latch tight—but the wolf filled his lungs even fuller, huffed, and puffed a howling wind that sent sticks clattering into the treetops! Off raced both brothers up the hilltop to the brick house.",
      quote: "“Then I’ll huff, and I’ll puff, and I’ll blow your house in!”",
    },
    {
      id: "wolfBricks",
      title: "The Wolf Tries to Blow Down the Brick House",
      actionLabel: "💨 Try to Blow It Down!",
      sound: "huffFailBrick",
      text: "At last the Big Bad Wolf marched up to the red brick house where all three little pigs were safe inside. He huffed, and he puffed, and he puffed, and he huffed until his cheeks turned round as balloons and dizzy stars spun overhead—yet not a single red brick budged an inch!",
      quote: "“Huff… puff… wheeze! Why won’t this brick house budge?!”",
    },
    {
      id: "wolfChimney",
      title: "Down the Chimney!",
      actionLabel: "🔥 Climb Down the Chimney!",
      sound: "chimneySplash",
      text: "Determined not to be outsmarted, the sneaky wolf scrambled onto the tiled roof and began sliding straight down the tall brick chimney! Waiting right beneath him was the third pig’s bubbling iron cauldron of hot vegetable soup. With a mighty SPLASH and a puff of steam, the wolf rocketed straight back out the chimney and bolted over the hills—never to bother the Three Little Pigs ever again!",
      quote: "“YEOOOOW!!” — And the Three Little Pigs danced happily ever after!",
    },
  ];

  /* ========================================================================
     Web Audio Storybook Sound Effects Engine
     ======================================================================== */
  class PigSoundEngine {
    constructor() {
      this.ctx = null;
      this.noiseBuf = null;
    }

    ensure() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!this.ctx) {
        this.ctx = new AC();
        const len = Math.floor(this.ctx.sampleRate * 3.0);
        this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const d = this.noiseBuf.getChannelData(0);
        let b0 = 0, b1 = 0;
        for (let i = 0; i < len; i++) {
          const w = Math.random() * 2 - 1;
          b0 = 0.99 * b0 + w * 0.05;
          b1 = 0.94 * b1 + w * 0.09;
          d[i] = Math.max(-1, Math.min(1, (b0 + b1) * 2.2));
        }
      }
      if (this.ctx.state === "suspended") this.ctx.resume();
      return this.ctx;
    }

    tone(freq, startOffset, dur, type = "triangle", gainPeak = 0.14, slideTo = null) {
      const ctx = this.ensure();
      if (!ctx) return;
      const t = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(gainPeak, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    }

    windBlast(delaySec = 0.15, dur = 1.6, peakHz = 780, peakGain = 0.52) {
      const ctx = this.ensure();
      if (!ctx || !this.noiseBuf) return;
      const t = ctx.currentTime + delaySec;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.value = 1.4;
      bp.frequency.setValueAtTime(160, t);
      bp.frequency.exponentialRampToValueAtTime(peakHz, t + dur * 0.45);
      bp.frequency.exponentialRampToValueAtTime(140, t + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(peakGain, t + dur * 0.35);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(bp);
      bp.connect(g);
      g.connect(ctx.destination);
      src.start(t);
      src.stop(t + dur + 0.05);
    }

    knock(count = 3, baseFreq = 190) {
      for (let i = 0; i < count; i++) {
        this.tone(baseFreq, i * 0.16, 0.08, "triangle", 0.22, baseFreq * 0.55);
      }
    }

    play(name) {
      const ctx = this.ensure();
      if (!ctx) return;
      switch (name) {
        case "goodbye":
          // Cheerful meadow chime & trotting steps
          [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, i * 0.12, 0.28, "sine", 0.12));
          return;
        case "buildStraw":
          this.windBlast(0.05, 0.55, 1100, 0.18);
          [440, 554.37, 659.25].forEach((f, i) => this.tone(f, 0.35 + i * 0.1, 0.25, "triangle", 0.12));
          return;
        case "buildSticks":
          // Tap-tap-tap hammer on wood + happy chord
          [0, 0.18, 0.36, 0.54].forEach((d) => this.tone(310, d, 0.07, "square", 0.1, 140));
          [523.25, 659.25, 783.99].forEach((f, i) => this.tone(f, 0.72 + i * 0.09, 0.25, "triangle", 0.11));
          return;
        case "buildBricks":
          // Solid brick clinks + triumphant chord
          [0, 0.22, 0.44].forEach((d) => this.tone(680, d, 0.09, "triangle", 0.13, 420));
          [392, 493.88, 587.33, 783.99].forEach((f, i) => this.tone(f, 0.7 + i * 0.09, 0.32, "sine", 0.12));
          return;
        case "huffBlowStraw":
          this.knock(3, 240);
          this.windBlast(0.55, 1.45, 920, 0.55);
          return;
        case "huffBlowSticks":
          this.knock(3, 185);
          this.windBlast(0.55, 1.55, 760, 0.6);
          // Clattering sticks
          [1.05, 1.18, 1.32, 1.45].forEach((d, i) => this.tone(260 + i * 55, d, 0.08, "triangle", 0.14, 120));
          return;
        case "huffFailBrick":
          this.knock(3, 145);
          this.windBlast(0.55, 1.55, 660, 0.56);
          // Comical dizzy descending slide
          this.tone(420, 1.65, 0.55, "sine", 0.12, 175);
          return;
        case "chimneySplash":
          // Slide down -> bubbling SPLASH -> comical rocket whistle up!
          this.tone(540, 0.08, 0.65, "sine", 0.12, 180);
          this.windBlast(0.85, 0.75, 1250, 0.62);
          this.tone(220, 1.15, 0.75, "sine", 0.14, 1280);
          [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, 1.7 + i * 0.1, 0.35, "triangle", 0.12));
          return;
      }
    }
  }

  /* ========================================================================
     App Controller (Book Mode, Scroll All Mode, Read Aloud, Auto Story)
     ======================================================================== */
  const sfx = new PigSoundEngine();

  const chapterStrip = document.getElementById("chapter-strip");
  const readingProgress = document.getElementById("reading-progress");
  const btnViewToggle = document.getElementById("btn-view-toggle");
  const viewLabel = document.getElementById("view-label");
  const bookMode = document.getElementById("book-mode");
  const scrollMode = document.getElementById("scroll-mode");
  const scrollContainer = document.getElementById("scroll-container");

  const sceneBadge = document.getElementById("scene-badge");
  const sceneHeading = document.getElementById("scene-heading");
  const sceneArt = document.getElementById("scene-art");
  const swipeStage = document.getElementById("swipe-stage");
  const actionLabel = document.getElementById("action-label");
  const btnAction = document.getElementById("btn-action");
  const btnResetScene = document.getElementById("btn-reset-scene");
  const btnRead = document.getElementById("btn-read");
  const btnAuto = document.getElementById("btn-auto");
  const sceneText = document.getElementById("scene-text");
  const sceneQuote = document.getElementById("scene-quote");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");

  let currentIdx = 0;
  let isScrollView = false;
  let autoStoryOn = false;
  let autoTimer = null;

  function stopSpeech() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    btnRead?.classList.remove("is-speaking");
  }

  function stopAuto() {
    autoStoryOn = false;
    if (autoTimer) {
      clearTimeout(autoTimer);
      autoTimer = null;
    }
    if (btnAuto) {
      btnAuto.classList.remove("is-on");
      btnAuto.setAttribute("aria-pressed", "false");
      btnAuto.textContent = "▶ Auto Story";
    }
  }

  function speakScene(scene, onDone) {
    stopSpeech();
    if (!("speechSynthesis" in window)) {
      if (onDone) onDone();
      return;
    }
    const full = scene.quote ? `${scene.text} ${scene.quote}` : scene.text;
    const u = new SpeechSynthesisUtterance(full);
    u.lang = "en-US";
    u.rate = 0.95;
    u.pitch = 1.03;
    u.onstart = () => btnRead?.classList.add("is-speaking");
    u.onend = () => {
      btnRead?.classList.remove("is-speaking");
      if (onDone) onDone();
    };
    u.onerror = () => {
      btnRead?.classList.remove("is-speaking");
      if (onDone) onDone();
    };
    window.speechSynthesis.speak(u);
  }

  function triggerSceneAnimation(containerEl, scene) {
    const svg = containerEl.querySelector(".scene-svg");
    if (!svg) return;
    svg.classList.remove("is-active");
    void svg.getBoundingClientRect();
    svg.classList.add("is-active");
    containerEl.closest(".illustration-frame")?.classList.add("has-acted");
    sfx.play(scene.sound);
  }

  function renderScene(index) {
    currentIdx = Math.max(0, Math.min(STORY_SCENES.length - 1, index));
    const s = STORY_SCENES[currentIdx];

    if (sceneBadge) sceneBadge.textContent = `Scene ${currentIdx + 1} of ${STORY_SCENES.length}`;
    if (sceneHeading) sceneHeading.textContent = s.title;
    if (sceneArt && window.THREE_PIGS_ART && window.THREE_PIGS_ART[s.id]) {
      sceneArt.innerHTML = window.THREE_PIGS_ART[s.id]();
    }
    swipeStage?.classList.remove("has-acted");
    if (actionLabel) actionLabel.textContent = s.actionLabel;
    if (btnResetScene) btnResetScene.hidden = true;
    if (sceneText) sceneText.textContent = s.text;
    if (sceneQuote) {
      if (s.quote) {
        sceneQuote.textContent = s.quote;
        sceneQuote.hidden = false;
      } else {
        sceneQuote.hidden = true;
      }
    }
    if (btnPrev) btnPrev.disabled = currentIdx === 0;
    if (btnNext) btnNext.disabled = currentIdx === STORY_SCENES.length - 1;
    if (readingProgress) {
      readingProgress.style.width = `${((currentIdx + 1) / STORY_SCENES.length) * 100}%`;
    }

    Array.from(chapterStrip?.children || []).forEach((btn, i) => {
      btn.classList.toggle("is-active", i === currentIdx);
    });
  }

  /* Build Chapter Strip (1–8) */
  if (chapterStrip) {
    STORY_SCENES.forEach((s, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chap-dot" + (i === 0 ? " is-active" : "");
      btn.textContent = String(i + 1);
      btn.title = s.title;
      btn.addEventListener("click", () => {
        stopAuto();
        stopSpeech();
        if (isScrollView) {
          document.getElementById(`scroll-scene-${i}`)?.scrollIntoView({ behavior: "smooth" });
        } else {
          renderScene(i);
        }
      });
      chapterStrip.appendChild(btn);
    });
  }

  /* Build Scroll All Mode */
  function buildScrollAll() {
    if (!scrollContainer || scrollContainer.children.length) return;
    STORY_SCENES.forEach((s, i) => {
      const card = document.createElement("article");
      card.className = "story-card";
      card.id = `scroll-scene-${i}`;
      const artHtml = window.THREE_PIGS_ART?.[s.id] ? window.THREE_PIGS_ART[s.id]() : "";
      card.innerHTML = `
        <div class="meta-bar">
          <span class="scene-badge">Scene ${i + 1} of ${STORY_SCENES.length}</span>
          <h3 class="scene-heading">${s.title}</h3>
        </div>
        <div class="illustration-frame">
          <div class="scene-art">${artHtml}</div>
        </div>
        <div class="control-row">
          <button type="button" class="btn btn--action" data-scroll-act="${i}">${s.actionLabel}</button>
          <button type="button" class="btn btn--read" data-scroll-read="${i}">&#128266; Read Aloud</button>
        </div>
        <div class="prose-box">
          <p class="story-prose">${s.text}</p>
          ${s.quote ? `<p class="story-quote">${s.quote}</p>` : ""}
        </div>
      `;
      scrollContainer.appendChild(card);
    });

    scrollContainer.addEventListener("click", (e) => {
      const actBtn = e.target.closest("[data-scroll-act]");
      if (actBtn) {
        const idx = Number(actBtn.dataset.scrollAct);
        const card = document.getElementById(`scroll-scene-${idx}`);
        const art = card?.querySelector(".scene-art");
        if (art) triggerSceneAnimation(art, STORY_SCENES[idx]);
        return;
      }
      const readBtn = e.target.closest("[data-scroll-read]");
      if (readBtn) {
        const idx = Number(readBtn.dataset.scrollRead);
        speakScene(STORY_SCENES[idx]);
      }
    });
  }

  function runAutoStep() {
    if (!autoStoryOn) return;
    const s = STORY_SCENES[currentIdx];
    triggerSceneAnimation(sceneArt, s);
    if (btnResetScene) btnResetScene.hidden = false;
    speakScene(s, () => {
      if (!autoStoryOn) return;
      if (currentIdx < STORY_SCENES.length - 1) {
        autoTimer = setTimeout(() => {
          if (!autoStoryOn) return;
          renderScene(currentIdx + 1);
          runAutoStep();
        }, 1200);
      } else {
        stopAuto();
      }
    });
  }

  /* Event Handlers */
  btnAction?.addEventListener("click", () => {
    triggerSceneAnimation(sceneArt, STORY_SCENES[currentIdx]);
    if (btnResetScene) btnResetScene.hidden = false;
  });

  btnResetScene?.addEventListener("click", () => {
    const s = STORY_SCENES[currentIdx];
    if (sceneArt && window.THREE_PIGS_ART?.[s.id]) {
      sceneArt.innerHTML = window.THREE_PIGS_ART[s.id]();
    }
    triggerSceneAnimation(sceneArt, s);
  });

  btnRead?.addEventListener("click", () => {
    stopAuto();
    speakScene(STORY_SCENES[currentIdx]);
  });

  btnAuto?.addEventListener("click", () => {
    if (autoStoryOn) {
      stopAuto();
      stopSpeech();
      return;
    }
    autoStoryOn = true;
    btnAuto.classList.add("is-on");
    btnAuto.setAttribute("aria-pressed", "true");
    btnAuto.textContent = "⏹ Stop Auto";
    runAutoStep();
  });

  btnPrev?.addEventListener("click", () => {
    stopAuto();
    stopSpeech();
    renderScene(currentIdx - 1);
  });

  btnNext?.addEventListener("click", () => {
    stopAuto();
    stopSpeech();
    renderScene(currentIdx + 1);
  });

  btnViewToggle?.addEventListener("click", () => {
    stopAuto();
    stopSpeech();
    isScrollView = !isScrollView;
    if (isScrollView) {
      buildScrollAll();
      bookMode.hidden = true;
      scrollMode.hidden = false;
      viewLabel.textContent = "Book View";
      btnViewToggle.classList.add("is-on");
    } else {
      scrollMode.hidden = true;
      bookMode.hidden = false;
      viewLabel.textContent = "All Scenes";
      btnViewToggle.classList.remove("is-on");
    }
  });

  /* Swipe Left / Right on Mobile */
  let touchX = null;
  swipeStage?.addEventListener("touchstart", (e) => {
    touchX = e.changedTouches[0]?.clientX ?? null;
  }, { passive: true });
  swipeStage?.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? touchX) - touchX;
    touchX = null;
    if (Math.abs(dx) > 52) {
      stopAuto();
      stopSpeech();
      renderScene(dx < 0 ? currentIdx + 1 : currentIdx - 1);
    }
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (isScrollView) return;
    if (e.key === "ArrowLeft" && currentIdx > 0) {
      stopAuto();
      stopSpeech();
      renderScene(currentIdx - 1);
    } else if (e.key === "ArrowRight" && currentIdx < STORY_SCENES.length - 1) {
      stopAuto();
      stopSpeech();
      renderScene(currentIdx + 1);
    }
  });

  renderScene(0);
})();
