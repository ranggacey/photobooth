(() => {
  "use strict";

  const root = document.documentElement;

  // =========================================================================
  // 10 Curated Bright Editorial Palettes
  // =========================================================================
  const THEMES = [
    { id: "porcelain", name: "Porcelain Rose", tag: "PORCELAIN ROSE", swatch: "#c87483", printBg: "#fffaf8", printFg: "#2b1f23", printAccent: "#c87483", printLine: "#e4cdd2", slotBg: "#f5e8eb", gold: "#c4a068" },
    { id: "celadon", name: "Celadon Mist", tag: "CELADON MIST", swatch: "#4f7d64", printBg: "#fbfdfb", printFg: "#1f3027", printAccent: "#4f7d64", printLine: "#c7dbc9", slotBg: "#e6f0e8", gold: "#b8a072" },
    { id: "azure", name: "Azure Fresco", tag: "AZURE FRESCO", swatch: "#4f74c4", printBg: "#fafcff", printFg: "#1d2842", printAccent: "#4f74c4", printLine: "#c8d7f2", slotBg: "#e6eefb", gold: "#9aa7bf" },
    { id: "apricot", name: "Apricot Linen", tag: "APRICOT LINEN", swatch: "#d47555", printBg: "#fffcf7", printFg: "#38261c", printAccent: "#d47555", printLine: "#ecd2bf", slotBg: "#f6e7da", gold: "#c99b56" },
    { id: "lavender", name: "Wisteria Silk", tag: "WISTERIA SILK", swatch: "#8464bf", printBg: "#fcfaff", printFg: "#2c213d", printAccent: "#8464bf", printLine: "#dcd0f2", slotBg: "#efe9fa", gold: "#c2a887" },
    { id: "butter", name: "Chamomile Milk", tag: "CHAMOMILE MILK", swatch: "#c9922c", printBg: "#fffdf5", printFg: "#3a301e", printAccent: "#c9922c", printLine: "#efe0b0", slotBg: "#f9f2d8", gold: "#cfa349" },
    { id: "pistachio", name: "Pistachio Gelato", tag: "PISTACHIO GELATO", swatch: "#6c9a55", printBg: "#fafdf8", printFg: "#243322", printAccent: "#6c9a55", printLine: "#d2e6c5", slotBg: "#eaf4e3", gold: "#b9a468" },
    { id: "coral", name: "Sorbet Peony", tag: "SORBET PEONY", swatch: "#df6c63", printBg: "#fffaf9", printFg: "#3b2220", printAccent: "#df6c63", printLine: "#f2d0cb", slotBg: "#faeae7", gold: "#d2a46e" },
    { id: "pearl", name: "Oyster Pearl", tag: "OYSTER PEARL", swatch: "#8c7b6b", printBg: "#ffffff", printFg: "#262422", printAccent: "#8c7b6b", printLine: "#ded9d2", slotBg: "#f2efeb", gold: "#b8a382" },
    { id: "skyberry", name: "Hydrangea Dew", tag: "HYDRANGEA DEW", swatch: "#9c5b8c", printBg: "#f9fbff", printFg: "#24233b", printAccent: "#9c5b8c", printLine: "#d4d8ee", slotBg: "#eaeff9", gold: "#9eb3cc" }
  ];
  const THEME_MAP = Object.fromEntries(THEMES.map((t) => [t.id, t]));

  // =========================================================================
  // 10 Authentic Photobooth Frames:
  // Twin-Strip (2 Separate 2R Strips side-by-side: Kiri & Kanan) + Single 2R Strips
  // =========================================================================
  const LAYOUTS = [
    { id: "haechan4", label: "Haechan Fullsun 4-Cut", slots: 4, twin: false, desc: "4 square 1:1 • NCT Fullsun chibis" },
    { id: "madison4", label: "Madison Beer 4-Cut", slots: 4, twin: false, desc: "4 square 1:1 • hand-drawn chibis" },
    { id: "booth6", label: "Twin 6-Cut (2 Strips)", slots: 6, twin: true, desc: "2 separate strips • 3 left + 3 right" },
    { id: "couple4", label: "Couple Twin 4-Cut", slots: 4, twin: true, desc: "2 identical strips (1 kiri, 1 kanan)" },
    { id: "film6", label: "Twin 35mm Film (6)", slots: 6, twin: true, desc: "2 film strips • 3 left + 3 right" },
    { id: "postage6", label: "Twin Stamps (6)", slots: 6, twin: true, desc: "2 perforated strips • 3 left + 3 right" },
    { id: "music5", label: "Twin Music Mood (5)", slots: 5, twin: true, desc: "3 left + 2 right & Now Playing tile" },
    { id: "stamp5", label: "Twin Exhibition (5)", slots: 5, twin: true, desc: "Cover tile + 2 left & 3 right" },
    { id: "editorial4", label: "Twin Magazine (4)", slots: 4, twin: true, desc: "2 strips • 4 photos + 2 art tiles" },
    { id: "strip3", label: "Single 2R 3-Cut", slots: 3, twin: false, desc: "1 vertical strip • 3 photos down" },
    { id: "stamp3", label: "Single 2R Postage", slots: 3, twin: false, desc: "1 perforated strip • 3 photos down" },
    { id: "strip4", label: "Single 2R 4-Cut", slots: 4, twin: false, desc: "1 slim Korean strip • 4 photos down" }
  ];
  const LAYOUT_MAP = Object.fromEntries(LAYOUTS.map((l) => [l.id, l]));

  // =========================================================================
  // 16 Curated Filters
  // =========================================================================
  const FILTER_PRESETS = [
    { id: "raw", label: "Raw", swatch: "#cbd5e1", css: "none" },
    { id: "cream", label: "Alabaster", swatch: "#f3e5d0", css: "brightness(1.07) contrast(0.95) sepia(0.14) saturate(1.08)" },
    { id: "peach", label: "Rose Milk", swatch: "#e8a8b4", css: "sepia(0.18) saturate(1.32) hue-rotate(-14deg) brightness(1.06)" },
    { id: "portra", label: "Portra 400", swatch: "#dfa468", css: "sepia(0.2) contrast(1.06) saturate(1.18) brightness(1.05)" },
    { id: "celadon", label: "Jade Film", swatch: "#8cb39c", css: "sepia(0.14) hue-rotate(46deg) saturate(1.12) brightness(1.05)" },
    { id: "fresco", label: "Paris Sky", swatch: "#8caae0", css: "brightness(1.06) contrast(1.05) saturate(1.14) hue-rotate(10deg)" },
    { id: "silk", label: "Soft Silk", swatch: "#f5dce4", css: "brightness(1.12) contrast(0.9) saturate(1.12) sepia(0.1)" },
    { id: "fuji", label: "Fuji Pro", swatch: "#6eb89a", css: "contrast(1.08) saturate(1.28) brightness(1.05) hue-rotate(-5deg)" },
    { id: "golden", label: "Sunlit", swatch: "#e5b567", css: "sepia(0.28) saturate(1.36) contrast(1.05) brightness(1.06)" },
    { id: "lilac", label: "Iris Haze", swatch: "#bca8e6", css: "brightness(1.05) sepia(0.18) hue-rotate(246deg) saturate(1.24)" },
    { id: "vintage", label: "1998 Cam", swatch: "#c99666", css: "sepia(0.28) contrast(1.1) brightness(1.04) saturate(0.88)" },
    { id: "editorial", label: "Silver Print", swatch: "#94a3b8", css: "grayscale(1) contrast(1.18) brightness(1.06)" },
    { id: "leica", label: "Gallery B&W", swatch: "#475569", css: "grayscale(1) contrast(1.42) brightness(0.98)" },
    { id: "cyan", label: "Cyanotype", swatch: "#5a8cd4", css: "grayscale(0.8) sepia(0.6) hue-rotate(175deg) saturate(2.0) brightness(1.05)" },
    { id: "apricot", label: "Apricot", swatch: "#e59876", css: "sepia(0.24) saturate(1.4) hue-rotate(-10deg) brightness(1.05)" },
    { id: "dream", label: "Porcelain", swatch: "#e2d5d8", css: "brightness(1.1) contrast(0.94) saturate(0.82) sepia(0.08)" }
  ];
  const FILTERS = Object.fromEntries(FILTER_PRESETS.map((f) => [f.id, f.css]));

  // =========================================================================
  // State & DOM
  // =========================================================================
  const state = {
    theme: "porcelain",
    layout: "booth6",
    exportSide: "both", // "both" | "left" | "right"
    filter: "cream",
    captionFont: "editorial",
    showDate: true,
    timerSeconds: 5,
    soundEnabled: true,
    doodleActive: false,
    brushColor: "#ffffff",
    doodleStrokes: [],
    mirrored: true,
    facingMode: "user",
    usingSamplePreview: true,
    samplePhotos: [],
    photos: [],
    liveClips: [],
    activeSlotIndex: 0,
    pendingReview: null,
    stickers: [],
    selectedStickerId: null,
    stream: null,
    isCapturing: false
  };

  const shutterFlash = document.getElementById("shutterFlash");
  const cameraVideo = document.getElementById("cameraVideo");
  const viewfinderShell = document.getElementById("viewfinderShell");
  const cameraPlaceholder = document.getElementById("cameraPlaceholder");
  const countdownOverlay = document.getElementById("countdownOverlay");
  const countdownNumber = document.getElementById("countdownNumber");
  const countdownSub = document.getElementById("countdownSub");
  const gifRecBadge = document.getElementById("gifRecBadge");
  const shotReviewOverlay = document.getElementById("shotReviewOverlay");
  const shotReviewImg = document.getElementById("shotReviewImg");
  const shotReviewLabel = document.getElementById("shotReviewLabel");
  const retakeShotBtn = document.getElementById("retakeShotBtn");
  const doneShotBtn = document.getElementById("doneShotBtn");
  const snapOneBtn = document.getElementById("snapOneBtn");
  const gifStatusPill = document.getElementById("gifStatusPill");
  const gifProgressText = document.getElementById("gifProgressText");

  const slotStatusBadge = document.getElementById("slotStatusBadge");
  const hudFilterLabel = document.getElementById("hudFilterLabel");
  const hudFrameLabel = document.getElementById("hudFrameLabel");
  const filterBar = document.getElementById("filterBar");
  const frameCatalog = document.getElementById("frameCatalog");

  const paletteTrigger = document.getElementById("paletteTrigger");
  const paletteMenu = document.getElementById("paletteMenu");
  const activePaletteDot = document.getElementById("activePaletteDot");
  const activePaletteName = document.getElementById("activePaletteName");

  const boothStrip = document.getElementById("boothStrip");
  const stripThemeTag = document.getElementById("stripThemeTag");
  const stripDate = document.getElementById("stripDate");
  const photoSlotsEl = document.getElementById("photoSlots");
  const stripCaptionInput = document.getElementById("stripCaptionInput");
  const stripCaptionPreview = document.getElementById("stripCaptionPreview");
  const stickerLayer = document.getElementById("stickerLayer");
  const stickerTray = document.getElementById("stickerTray");

  const stickerInspector = document.getElementById("stickerInspector");
  const stickerSizeSlider = document.getElementById("stickerSizeSlider");
  const stickerAngleSlider = document.getElementById("stickerAngleSlider");
  const deleteStickerBtn = document.getElementById("deleteStickerBtn");

  const exportDialog = document.getElementById("exportDialog");
  const exportCanvas = document.getElementById("exportCanvas");
  const filterDialog = document.getElementById("filterDialog");
  const filterLiveBox = document.getElementById("filterLiveBox");
  const filterPreviewVideo = document.getElementById("filterPreviewVideo");
  const filterPreviewFallback = document.getElementById("filterPreviewFallback");
  const filterModalBadge = document.getElementById("filterModalBadge");
  const activeFilterDot = document.getElementById("activeFilterDot");
  const activeFilterText = document.getElementById("activeFilterText");
  const toastStack = document.getElementById("toastStack");

  const now = new Date();
  stripDate.textContent = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}.${String(now.getDate()).padStart(2, "0")}`;

  // =========================================================================
  // Web Audio Synthesizer (Zero-Dependency Countdown Beep & Shutter Click)
  // =========================================================================
  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playBeep(freq = 660, duration = 0.09) {
    if (!state.soundEnabled) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.14, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  function playShutterClick() {
    if (!state.soundEnabled) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const bufferSize = Math.floor(ctx.sampleRate * 0.07);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.22));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.28, ctx.currentTime);
    noise.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
  }

  const soundToggleBtn = document.getElementById("soundToggleBtn");
  soundToggleBtn.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    soundToggleBtn.textContent = state.soundEnabled ? "Sound On" : "Muted";
    soundToggleBtn.classList.toggle("btn-accent-soft", state.soundEnabled);
    if (state.soundEnabled) playBeep(740, 0.08);
  });

  const timerModeBtn = document.getElementById("timerModeBtn");
  timerModeBtn.addEventListener("click", () => {
    state.timerSeconds = state.timerSeconds === 5 ? 3 : 5;
    timerModeBtn.textContent = `${state.timerSeconds}s`;
    showToast("Timer Updated", `${state.timerSeconds}s countdown (last 3s saved as GIF)`);
  });

  // Caption Font Style & Show Date Toggle
  document.getElementById("showDateToggle").addEventListener("change", (e) => {
    state.showDate = e.target.checked;
    stripDate.hidden = !state.showDate;
    if (LAYOUT_MAP[state.layout]?.twin) renderPhotoSlots();
  });

  document.querySelectorAll("[data-font-pick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.captionFont = btn.dataset.fontPick;
      document.querySelectorAll("[data-font-pick]").forEach((b) => b.classList.toggle("is-active", b === btn));
      stripCaptionPreview.className = "print-caption";
      if (state.captionFont === "hand") stripCaptionPreview.classList.add("font-hand");
      if (state.captionFont === "mono") stripCaptionPreview.classList.add("font-mono");
      if (LAYOUT_MAP[state.layout]?.twin) renderPhotoSlots();
    });
  });

  // =========================================================================
  // Purikura Doodle Brush Canvas
  // =========================================================================
  const doodleCanvas = document.getElementById("doodleCanvas");
  const doodleBar = document.getElementById("doodleBar");
  const doodleToggleBtn = document.getElementById("doodleToggleBtn");

  function syncDoodleSize() {
    const r = boothStrip.getBoundingClientRect();
    const w = Math.max(100, Math.round(r.width * 2));
    const h = Math.max(100, Math.round(r.height * 2));
    if (doodleCanvas.width !== w || doodleCanvas.height !== h) {
      doodleCanvas.width = w;
      doodleCanvas.height = h;
      redrawDoodles();
    }
  }

  function redrawDoodles() {
    const ctx = doodleCanvas.getContext("2d");
    ctx.clearRect(0, 0, doodleCanvas.width, doodleCanvas.height);
    for (const stroke of state.doodleStrokes) {
      if (stroke.points.length < 2) continue;
      ctx.save();
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(stroke.points[0].x * doodleCanvas.width, stroke.points[0].y * doodleCanvas.height);
      for (let i = 1; i < stroke.points.length; i++) {
        ctx.lineTo(stroke.points[i].x * doodleCanvas.width, stroke.points[i].y * doodleCanvas.height);
      }
      ctx.stroke();
      ctx.restore();
    }
  }

  function setDoodleMode(active) {
    state.doodleActive = active;
    doodleBar.hidden = !active;
    doodleCanvas.classList.toggle("is-drawing", active);
    doodleToggleBtn.classList.toggle("btn-accent-soft", active);
    if (active) {
      selectSticker(null);
      syncDoodleSize();
      showToast("Doodle Mode", "Draw directly on your print with finger or mouse!");
    }
  }

  doodleToggleBtn.addEventListener("click", () => setDoodleMode(!state.doodleActive));
  document.getElementById("doneDoodleBtn").addEventListener("click", () => setDoodleMode(false));
  document.getElementById("undoDoodleBtn").addEventListener("click", () => {
    state.doodleStrokes.pop();
    redrawDoodles();
  });
  document.getElementById("clearDoodleBtn").addEventListener("click", () => {
    state.doodleStrokes = [];
    redrawDoodles();
  });

  document.querySelectorAll("[data-brush-color]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.brushColor = btn.dataset.brushColor;
      document.querySelectorAll("[data-brush-color]").forEach((b) => b.classList.toggle("is-active", b === btn));
    });
  });

  let activeStroke = null;
  doodleCanvas.addEventListener("pointerdown", (e) => {
    if (!state.doodleActive) return;
    syncDoodleSize();
    doodleCanvas.setPointerCapture(e.pointerId);
    const r = doodleCanvas.getBoundingClientRect();
    activeStroke = {
      color: state.brushColor,
      points: [{ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }]
    };
    state.doodleStrokes.push(activeStroke);
  });

  doodleCanvas.addEventListener("pointermove", (e) => {
    if (!activeStroke) return;
    const r = doodleCanvas.getBoundingClientRect();
    activeStroke.points.push({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height });
    redrawDoodles();
  });

  doodleCanvas.addEventListener("pointerup", () => { activeStroke = null; });
  doodleCanvas.addEventListener("pointercancel", () => { activeStroke = null; });

  // =========================================================================
  // Toast
  // =========================================================================
  function showToast(title, bodyText) {
    const el = document.createElement("div");
    el.className = "atelier-toast";
    const t = document.createElement("strong");
    t.textContent = title;
    const b = document.createElement("span");
    b.textContent = bodyText;
    el.append(t, b);
    const dismiss = () => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.2s ease";
      setTimeout(() => el.remove(), 200);
    };
    el.addEventListener("click", dismiss);
    toastStack.appendChild(el);
    while (toastStack.children.length > 3) toastStack.firstElementChild.remove();
    setTimeout(dismiss, 3000);
  }

  // =========================================================================
  // Synchronized Bottom Dock & Top 4-Step Guide Navigation
  // =========================================================================
  function switchDock(paneName) {
    document.querySelectorAll("[data-dock]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.dock === paneName);
    });
    document.querySelectorAll("[data-step-jump]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.stepJump === paneName);
    });
    document.querySelectorAll("[data-pane]").forEach((pane) => {
      pane.hidden = pane.dataset.pane !== paneName;
    });
  }

  document.querySelectorAll("[data-dock]").forEach((btn) => {
    btn.addEventListener("click", () => switchDock(btn.dataset.dock));
  });
  document.querySelectorAll("[data-step-jump]").forEach((btn) => {
    btn.addEventListener("click", () => switchDock(btn.dataset.stepJump));
  });

  // =========================================================================
  // Palette Dropdown (10 Bright Palettes)
  // =========================================================================
  function renderPaletteMenu() {
    paletteMenu.innerHTML = "";
    THEMES.forEach((t) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "palette-option";
      btn.setAttribute("role", "option");
      if (t.id === state.theme) btn.classList.add("is-active");
      btn.innerHTML = `<span class="palette-opt-left"><span class="swatch-dot" style="background:${t.swatch}"></span><span>${t.name}</span></span>`;
      btn.addEventListener("click", () => {
        setTheme(t.id);
        togglePaletteMenu(false);
        showToast("Palette", t.name);
      });
      paletteMenu.appendChild(btn);
    });
  }

  function togglePaletteMenu(force) {
    const next = typeof force === "boolean" ? force : paletteMenu.hidden;
    paletteMenu.hidden = !next;
    paletteTrigger.setAttribute("aria-expanded", String(next));
  }

  paletteTrigger.addEventListener("click", (e) => {
    e.stopPropagation();
    togglePaletteMenu();
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#paletteDropdown")) togglePaletteMenu(false);
  });

  function setTheme(themeKey) {
    const t = THEME_MAP[themeKey];
    if (!t) return;
    state.theme = themeKey;
    root.dataset.theme = themeKey;
    stripThemeTag.textContent = t.tag;
    activePaletteDot.style.background = t.swatch;
    activePaletteName.textContent = t.name.split(" ")[0];
    renderPaletteMenu();
  }

  // =========================================================================
  // 16 Sculptural Frames Catalog
  // =========================================================================
  function renderFrameCatalog() {
    frameCatalog.innerHTML = "";
    LAYOUTS.forEach((l) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "frame-card";
      if (l.id === state.layout) btn.classList.add("is-active");
      btn.dataset.layoutPick = l.id;
      btn.innerHTML = `<span class="mono-index">${l.slots} SHOTS</span><strong>${l.label}</strong><span>${l.desc}</span>`;
      btn.addEventListener("click", () => setLayout(l.id));
      frameCatalog.appendChild(btn);
    });
  }

  function setLayout(layoutKey) {
    const l = LAYOUT_MAP[layoutKey];
    if (!l) return;
    state.layout = layoutKey;
    boothStrip.dataset.layout = layoutKey;
    boothStrip.className = `art-print layout-${layoutKey}${l.twin ? " is-twin-stage" : ""}`;
    hudFrameLabel.textContent = `${l.label} • ${l.slots} Shots`;
    frameCatalog.querySelectorAll("[data-layout-pick]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.layoutPick === layoutKey);
    });
    const splitCard = document.getElementById("stripExportSelectorCard");
    const modalSplit = document.getElementById("modalSplitRow");
    if (splitCard) splitCard.hidden = !l.twin;
    if (modalSplit) modalSplit.hidden = !l.twin;
    if (!l.twin) setExportSide("both");
    if (layoutKey === "haechan4") {
      const hQuote = "you are my fullsun — hello future, shining bright";
      stripCaptionInput.value = hQuote;
      stripCaptionPreview.textContent = hQuote;
      if (window.HAECHAN_ASSETS) {
        const leftImg = document.getElementById("haechanChibiLeft");
        const rightImg = document.getElementById("haechanChibiRight");
        if (leftImg) leftImg.src = window.HAECHAN_ASSETS.chibiBear;
        if (rightImg) rightImg.src = window.HAECHAN_ASSETS.chibiSun;
      }
    }
    if (layoutKey === "madison4") {
      const mQuote = "i wanna make you mine — sweet like cherry wine";
      stripCaptionInput.value = mQuote;
      stripCaptionPreview.textContent = mQuote;
      if (window.MADISON_ASSETS) {
        const leftImg = document.getElementById("madisonChibiLeft");
        const rightImg = document.getElementById("madisonChibiRight");
        if (leftImg) leftImg.src = window.MADISON_ASSETS.chibiVinyl;
        if (rightImg) rightImg.src = window.MADISON_ASSETS.chibiMic;
      }
    }
    renderPhotoSlots();
  }

  function setExportSide(side) {
    state.exportSide = side;
    document.querySelectorAll("[data-export-side]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.exportSide === side);
    });
    if (exportDialog.open) {
      renderStripToCanvas(exportCanvas, 2.2);
    }
  }

  document.querySelectorAll("[data-export-side]").forEach((btn) => {
    btn.addEventListener("click", () => setExportSide(btn.dataset.exportSide));
  });

  // =========================================================================
  // 16 Filters
  // =========================================================================
  function renderFilterBar() {
    filterBar.innerHTML = "";
    FILTER_PRESETS.forEach((preset) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-pill";
      if (preset.id === state.filter) btn.classList.add("is-active");
      btn.dataset.filter = preset.id;
      const dot = document.createElement("span");
      dot.className = "filter-dot";
      dot.style.background = preset.swatch;
      const text = document.createElement("span");
      text.textContent = preset.label;
      btn.append(dot, text);
      btn.addEventListener("click", () => setFilter(preset.id));
      filterBar.appendChild(btn);
    });
  }

  function setFilter(filterKey) {
    const preset = FILTER_PRESETS.find((f) => f.id === filterKey);
    if (!preset) return;
    state.filter = filterKey;
    cameraVideo.style.filter = preset.css;
    filterPreviewVideo.style.filter = preset.css;
    filterPreviewFallback.style.filter = preset.css;
    hudFilterLabel.textContent = preset.label;
    filterModalBadge.textContent = preset.label;
    activeFilterText.textContent = preset.label;
    activeFilterDot.style.background = preset.swatch;
    filterBar.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.filter === filterKey);
    });
    renderPhotoSlots();
  }

  async function openFilterModal() {
    filterLiveBox.classList.toggle("is-mirrored", state.mirrored);
    if (!state.stream) {
      await startCamera();
    }
    if (state.stream) {
      filterPreviewVideo.srcObject = state.stream;
      filterPreviewVideo.hidden = false;
      filterPreviewFallback.hidden = true;
    } else {
      filterPreviewVideo.hidden = true;
      const sample = getActivePhotoList()[0] || state.samplePhotos[0];
      if (sample) {
        filterPreviewFallback.src = sample;
        filterPreviewFallback.hidden = false;
      }
    }
    filterDialog.showModal();
  }

  document.getElementById("openFilterModalBtn").addEventListener("click", openFilterModal);
  document.getElementById("closeFilterModalBtn").addEventListener("click", () => closeTopLayer(filterDialog));
  document.getElementById("applyFilterBtn").addEventListener("click", () => closeTopLayer(filterDialog));
  document.getElementById("resetFilterBtn").addEventListener("click", () => setFilter("raw"));

  // Safari fallback for filterDialog light-dismiss
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    filterDialog.addEventListener("click", (event) => {
      if (event.target !== filterDialog) return;
      const rect = filterDialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) closeTopLayer(filterDialog);
    });
  }
  filterDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeTopLayer(filterDialog);
  });

  stripCaptionInput.addEventListener("input", () => {
    stripCaptionPreview.textContent = stripCaptionInput.value.trim() || "petals in afternoon light";
    if (LAYOUT_MAP[state.layout]?.twin) renderPhotoSlots();
  });

  document.getElementById("mirrorToggle").addEventListener("change", (e) => {
    state.mirrored = e.target.checked;
    viewfinderShell.classList.toggle("is-mirrored", state.mirrored);
  });
  viewfinderShell.classList.toggle("is-mirrored", state.mirrored);

  // =========================================================================
  // Photo Slots (Shows Sample Preview before first take; switches to real photos once started)
  // =========================================================================
  function getActivePhotoList() {
    return state.usingSamplePreview ? state.samplePhotos : state.photos;
  }

  function updateShutterButtonLabel() {
    const maxSlots = LAYOUT_MAP[state.layout].slots;
    if (state.usingSamplePreview) {
      snapOneBtn.textContent = `Start Photo (1 / ${maxSlots})`;
    } else if (state.activeSlotIndex < maxSlots) {
      snapOneBtn.textContent = `Take Shot ${state.activeSlotIndex + 1} / ${maxSlots}`;
    } else {
      snapOneBtn.textContent = `Retake From Shot 1`;
    }
  }

  function createFillerTile(kind) {
    const div = document.createElement("div");
    div.dataset.fillerKind = kind;
    if (kind === "music") {
      div.className = "booth-filler-tile";
      div.innerHTML = `
        <span class="filler-kicker">NOW PLAYING</span>
        <span class="filler-serif">Afternoon<br/>Daydream</span>
        <div class="filler-bars"><span style="height:8px"></span><span style="height:16px"></span><span style="height:11px"></span><span style="height:18px"></span><span style="height:9px"></span><span style="height:14px"></span></div>
        <div class="filler-progress"></div>
      `;
    } else if (kind === "cover") {
      div.className = "booth-filler-tile";
      div.innerHTML = `
        <span class="filler-kicker">ISSUE N°26</span>
        <span class="filler-serif">Atelier<br/>Fleur</span>
        <div class="filler-barcode"></div>
      `;
    } else if (kind === "quote") {
      div.className = "booth-filler-tile";
      div.innerHTML = `
        <span class="filler-kicker">ARCHIVAL NOTE</span>
        <span class="filler-quote">“collect moments, not things.”</span>
        <span class="filler-kicker">${stripDate.textContent}</span>
      `;
    } else if (kind === "receipt") {
      div.className = "booth-filler-wide";
      div.innerHTML = `
        <div class="receipt-row"><span>ATELIER PHOTO BOOTH</span><span>4R EDITION</span></div>
        <div class="receipt-row"><span>DATE: ${stripDate.textContent}</span><span>4 CUTS • 1:1</span></div>
        <div class="filler-barcode"></div>
        <div class="receipt-row"><span>THANK YOU FOR VISITING</span><span>NO. 0026</span></div>
      `;
    }
    return div;
  }

  function buildPhotoSlotEl(i, displayPhotos, romans) {
    const slot = document.createElement("div");
    slot.className = "photo-slot";
    slot.dataset.photoIdx = String(i);
    slot.title = `Tap to take / retake shot ${i + 1}`;
    const dataUrl = displayPhotos[i];
    if (dataUrl) {
      const img = document.createElement("img");
      img.src = dataUrl;
      img.alt = state.usingSamplePreview ? `Sample preview ${i + 1}` : `Portrait ${i + 1}`;
      img.style.filter = FILTERS[state.filter] || "none";
      slot.appendChild(img);
      if (state.usingSamplePreview && i === 0) {
        const sampleBadge = document.createElement("span");
        sampleBadge.className = "sample-tag";
        sampleBadge.textContent = "PREVIEW";
        slot.appendChild(sampleBadge);
      }
    } else {
      const empty = document.createElement("span");
      empty.className = "slot-empty-num";
      empty.textContent = `SHOT 0${i + 1}`;
      slot.appendChild(empty);
    }
    if (["booth6", "postage6", "stamp3", "film6"].includes(state.layout)) {
      const badge = document.createElement("span");
      badge.className = "slot-spec-num";
      badge.textContent =
        state.layout.startsWith("postage") || state.layout === "stamp3"
          ? `0${i + 1}¢`
          : state.layout === "film6"
          ? `0${i + 1}A`
          : `0${i + 1}`;
      slot.appendChild(badge);
    }
    slot.addEventListener("click", () => {
      if (!state.isCapturing && !state.pendingReview) {
        switchDock("camera");
        captureIntoSlot(i);
      }
    });
    return slot;
  }

  function buildTwinStripColumn(sideLabel, sideClass, nodes) {
    const col = document.createElement("div");
    col.className = `strip-half ${sideClass}`;

    const head = document.createElement("div");
    head.className = "strip-half-head";
    head.innerHTML = `
      <span class="print-kicker">${THEME_MAP[state.theme].tag.split(" ")[0]}</span>
      <span class="print-date">${state.showDate ? stripDate.textContent : ""}</span>
    `;

    const slotsWrap = document.createElement("div");
    slotsWrap.className = "strip-half-slots";
    nodes.forEach((n) => slotsWrap.appendChild(n));

    const foot = document.createElement("div");
    foot.className = "strip-half-foot";
    const cap = document.createElement("span");
    cap.className = `print-caption${state.captionFont === "hand" ? " font-hand" : state.captionFont === "mono" ? " font-mono" : ""}`;
    cap.textContent = stripCaptionPreview.textContent;
    const ed = document.createElement("span");
    ed.className = "print-edition";
    ed.textContent = sideLabel;
    foot.append(cap, ed);

    col.append(head, slotsWrap, foot);
    return col;
  }

  function renderPhotoSlots() {
    const layoutObj = LAYOUT_MAP[state.layout];
    const count = layoutObj.slots;
    const displayPhotos = getActivePhotoList();
    photoSlotsEl.innerHTML = "";
    const romans = ["I", "II", "III", "IV", "V", "VI"];

    if (layoutObj.twin) {
      let leftNodes = [];
      let rightNodes = [];

      if (state.layout === "couple4") {
        // 2 identical 4-cut strips (1 buat cewe, 1 buat cowo!)
        leftNodes = [0, 1, 2, 3].map((i) => buildPhotoSlotEl(i, displayPhotos, romans));
        rightNodes = [0, 1, 2, 3].map((i) => buildPhotoSlotEl(i, displayPhotos, romans));
      } else if (state.layout === "music5") {
        leftNodes = [0, 1, 2].map((i) => buildPhotoSlotEl(i, displayPhotos, romans));
        rightNodes = [3, 4].map((i) => buildPhotoSlotEl(i, displayPhotos, romans));
        rightNodes.push(createFillerTile("music"));
      } else if (state.layout === "stamp5") {
        leftNodes = [createFillerTile("cover"), buildPhotoSlotEl(0, displayPhotos, romans), buildPhotoSlotEl(1, displayPhotos, romans)];
        rightNodes = [2, 3, 4].map((i) => buildPhotoSlotEl(i, displayPhotos, romans));
      } else if (state.layout === "editorial4") {
        leftNodes = [createFillerTile("cover"), buildPhotoSlotEl(0, displayPhotos, romans), buildPhotoSlotEl(1, displayPhotos, romans)];
        rightNodes = [buildPhotoSlotEl(2, displayPhotos, romans), buildPhotoSlotEl(3, displayPhotos, romans), createFillerTile("quote")];
      } else {
        // booth6, film6, postage6 -> 3 left + 3 right
        leftNodes = [0, 1, 2].map((i) => buildPhotoSlotEl(i, displayPhotos, romans));
        rightNodes = [3, 4, 5].map((i) => buildPhotoSlotEl(i, displayPhotos, romans));
      }

      photoSlotsEl.append(
        buildTwinStripColumn("STRIP A • KIRI", "strip-col-left", leftNodes),
        buildTwinStripColumn("STRIP B • KANAN", "strip-col-right", rightNodes)
      );
    } else {
      for (let i = 0; i < count; i++) photoSlotsEl.appendChild(buildPhotoSlotEl(i, displayPhotos, romans));
    }

    const filled = state.usingSamplePreview ? 0 : state.photos.filter(Boolean).length;
    slotStatusBadge.textContent = state.usingSamplePreview ? `PREVIEW` : `${Math.min(filled, count)} / ${count}`;
    gifStatusPill.hidden = !state.liveClips.some((c) => Array.isArray(c) && c.length > 2);
    updateShutterButtonLabel();
  }

  // =========================================================================
  // Camera + 5s Countdown + Last 3s Live GIF Capture
  // =========================================================================
  async function startCamera() {
    if (!navigator.mediaDevices?.getUserMedia) {
      showToast("Camera Unavailable", "Use Upload or Demo shots.");
      return false;
    }
    if (state.stream) {
      state.stream.getTracks().forEach((t) => t.stop());
      state.stream = null;
    }
    try {
      state.stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: state.facingMode, width: { ideal: 1280 }, height: { ideal: 960 } },
        audio: false
      });
      cameraVideo.srcObject = state.stream;
      cameraPlaceholder.hidden = true;
      showToast("Camera Active", "5s timer • Last 3s records Live GIF!");
      return true;
    } catch {
      showToast("Camera Blocked", "Use Upload or Demo shots instead.");
      return false;
    }
  }

  document.getElementById("startCameraBtn").addEventListener("click", startCamera);
  document.getElementById("flipCameraBtn").addEventListener("click", async () => {
    state.facingMode = state.facingMode === "user" ? "environment" : "user";
    state.mirrored = state.facingMode === "user";
    document.getElementById("mirrorToggle").checked = state.mirrored;
    viewfinderShell.classList.toggle("is-mirrored", state.mirrored);
    if (state.stream) await startCamera();
  });

  function triggerFlash() {
    shutterFlash.classList.add("is-flashing");
    requestAnimationFrame(() => setTimeout(() => shutterFlash.classList.remove("is-flashing"), 65));
  }

  function grabVideoFrame(maxDim = 960, quality = 0.9) {
    if (!state.stream || cameraVideo.readyState < 2) return null;
    const vw = cameraVideo.videoWidth || 960;
    const vh = cameraVideo.videoHeight || 720;
    const ratio = Math.min(1, maxDim / Math.max(vw, vh));
    const cw = Math.round(vw * ratio);
    const ch = Math.round(vh * ratio);
    const c = document.createElement("canvas");
    c.width = cw;
    c.height = ch;
    const ctx = c.getContext("2d");
    if (state.mirrored) {
      ctx.translate(cw, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(cameraVideo, 0, 0, cw, ch);
    return c.toDataURL("image/jpeg", quality);
  }

  function run5sCaptureWith3sGif() {
    return new Promise((resolve) => {
      const clipFrames = [];
      let secondsLeft = state.timerSeconds;
      let recInterval = null;

      const startGifRec = () => {
        if (recInterval) return;
        gifRecBadge.hidden = false;
        countdownSub.textContent = "● RECORDING 3s GIF";
        const first = grabVideoFrame(320, 0.72);
        if (first) clipFrames.push(first);
        recInterval = setInterval(() => {
          const f = grabVideoFrame(320, 0.72);
          if (f && clipFrames.length < 13) clipFrames.push(f);
        }, 240);
      };

      countdownOverlay.hidden = false;
      countdownNumber.textContent = String(secondsLeft);
      countdownSub.textContent = secondsLeft <= 3 ? "● RECORDING 3s GIF" : "GET READY";
      gifRecBadge.hidden = secondsLeft > 3;
      playBeep(secondsLeft <= 3 ? 820 : 620, 0.08);
      if (secondsLeft <= 3) startGifRec();

      const tick = setInterval(() => {
        secondsLeft -= 1;
        if (secondsLeft === 3) startGifRec();

        if (secondsLeft <= 0) {
          clearInterval(tick);
          if (recInterval) clearInterval(recInterval);
          countdownOverlay.hidden = true;
          gifRecBadge.hidden = true;
          triggerFlash();
          playShutterClick();
          const still = grabVideoFrame(1080, 0.92);
          if (still) clipFrames.push(grabVideoFrame(320, 0.75) || still);
          resolve({ still, clipFrames });
        } else {
          countdownNumber.textContent = String(secondsLeft);
          playBeep(secondsLeft <= 3 ? 820 : 620, 0.08);
        }
      }, 1000);
    });
  }

  function showShotReview(slotIndex, still, clipFrames) {
    const maxSlots = LAYOUT_MAP[state.layout].slots;
    state.pendingReview = { slotIndex, still, clipFrames };
    state.photos[slotIndex] = still;
    state.liveClips[slotIndex] = clipFrames;
    renderPhotoSlots();

    shotReviewImg.src = still;
    shotReviewImg.style.filter = FILTERS[state.filter] || "none";
    shotReviewLabel.textContent = `SHOT ${slotIndex + 1} / ${maxSlots}`;
    doneShotBtn.textContent = slotIndex + 1 < maxSlots ? `Done → Shot ${slotIndex + 2}` : "Done ✓ Finish";
    shotReviewOverlay.hidden = false;
  }

  function hideShotReview() {
    state.pendingReview = null;
    shotReviewOverlay.hidden = true;
  }

  async function captureIntoSlot(slotIndex) {
    if (state.isCapturing) return;
    if (!state.stream) {
      const ok = await startCamera();
      if (!ok) return;
    }

    // Automatically switch off Sample Preview the moment user starts taking real photos
    if (state.usingSamplePreview) {
      state.usingSamplePreview = false;
      state.photos = [];
      state.liveClips = [];
      renderPhotoSlots();
    }

    hideShotReview();
    state.isCapturing = true;
    state.activeSlotIndex = slotIndex;
    const { still, clipFrames } = await run5sCaptureWith3sGif();
    state.isCapturing = false;

    if (still) {
      showShotReview(slotIndex, still, clipFrames);
    }
  }

  retakeShotBtn.addEventListener("click", () => {
    if (!state.pendingReview || state.isCapturing) return;
    const idx = state.pendingReview.slotIndex;
    captureIntoSlot(idx);
  });

  doneShotBtn.addEventListener("click", () => {
    if (!state.pendingReview || state.isCapturing) return;
    const maxSlots = LAYOUT_MAP[state.layout].slots;
    const nextIdx = state.pendingReview.slotIndex + 1;
    hideShotReview();

    if (nextIdx < maxSlots) {
      state.activeSlotIndex = nextIdx;
      updateShutterButtonLabel();
      captureIntoSlot(nextIdx);
    } else {
      state.activeSlotIndex = maxSlots;
      updateShutterButtonLabel();
      showToast("All Shots Done!", "Customize frame, stickers, or Save PNG/GIF.");
    }
  });

  snapOneBtn.addEventListener("click", async () => {
    if (state.isCapturing || state.pendingReview) return;
    const maxSlots = LAYOUT_MAP[state.layout].slots;
    const targetIdx = state.usingSamplePreview || state.activeSlotIndex >= maxSlots ? 0 : state.activeSlotIndex;
    if (targetIdx === 0 && !state.usingSamplePreview && state.activeSlotIndex >= maxSlots) {
      state.photos = [];
      state.liveClips = [];
    }
    await captureIntoSlot(targetIdx);
  });

  document.getElementById("uploadPhotosInput").addEventListener("change", (e) => {
    const files = Array.from(e.target.files || []).slice(0, 6);
    if (!files.length) return;
    Promise.all(
      files.map(
        (file) =>
          new Promise((resolve) => {
            const fr = new FileReader();
            fr.onload = () => resolve(fr.result);
            fr.readAsDataURL(file);
          })
      )
    ).then((urls) => {
      hideShotReview();
      state.usingSamplePreview = false;
      state.photos = urls;
      state.liveClips = [];
      state.activeSlotIndex = urls.length;
      renderPhotoSlots();
      showToast("Uploaded", `Loaded ${urls.length} photo(s).`);
    });
    e.target.value = "";
  });

  // Rich Aesthetic Editorial Sample Preview Photos (Shown ONLY before user takes/uploads real photos)
  function generateSamplePreviewPhotos() {
    const scenes = [
      { bg: ["#f8dfe6", "#fff6f8"], skin: "#f4cbb8", hair: "#4a322c", outfit: "#d68fa0", acc: "#f9c6d4", label: "PORTRAIT 01" },
      { bg: ["#dfeee3", "#f7fcf8"], skin: "#efc4ae", hair: "#3d2d28", outfit: "#6c967a", acc: "#c5e2cc", label: "PORTRAIT 02" },
      { bg: ["#dfeafa", "#f6faff"], skin: "#f5d0bc", hair: "#5c4034", outfit: "#6b8fd4", acc: "#bdd5f7", label: "PORTRAIT 03" },
      { bg: ["#fae6d2", "#fffaf2"], skin: "#ecc0a8", hair: "#3b2822", outfit: "#d98964", acc: "#f6cfa8", label: "PORTRAIT 04" },
      { bg: ["#ebe1fa", "#faf7ff"], skin: "#f4cbb8", hair: "#47313d", outfit: "#9b7ec9", acc: "#d7c5f4", label: "PORTRAIT 05" },
      { bg: ["#f7ecd6", "#fffdf5"], skin: "#f0c6b0", hair: "#523a2c", outfit: "#c9a059", acc: "#f2dc9b", label: "PORTRAIT 06" }
    ];

    state.samplePhotos = scenes.map((s, idx) => {
      const c = document.createElement("canvas");
      c.width = 800;
      c.height = 600;
      const ctx = c.getContext("2d");

      // Soft studio backdrop gradient
      const g = ctx.createLinearGradient(0, 0, 800, 600);
      g.addColorStop(0, s.bg[0]);
      g.addColorStop(1, s.bg[1]);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 800, 600);

      // Sunlit window bokeh circle
      ctx.fillStyle = s.acc;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.arc(210 + idx * 55, 175, 165, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      // Stylized editorial illustrated portrait (head, hair, shoulders, warm smile)
      const cx = 400 + (idx % 2 === 0 ? -16 : 16);
      // Hair back
      ctx.fillStyle = s.hair;
      ctx.beginPath();
      ctx.ellipse(cx, 255, 108, 128, 0, 0, Math.PI * 2);
      ctx.fill();

      // Shoulders / outfit
      ctx.fillStyle = s.outfit;
      ctx.beginPath();
      ctx.ellipse(cx, 545, 195, 165, 0, Math.PI, 0);
      ctx.fill();

      // Collar detail
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(cx - 58, 412);
      ctx.lineTo(cx, 466);
      ctx.lineTo(cx + 58, 412);
      ctx.closePath();
      ctx.fill();

      // Neck & Face
      ctx.fillStyle = s.skin;
      ctx.fillRect(cx - 26, 336, 52, 74);
      ctx.beginPath();
      ctx.ellipse(cx, 268, 84, 96, 0, 0, Math.PI * 2);
      ctx.fill();

      // Soft bangs
      ctx.fillStyle = s.hair;
      ctx.beginPath();
      ctx.arc(cx, 232, 86, Math.PI * 1.05, Math.PI * 1.95);
      ctx.fill();

      // Gentle eyes, blush & smile
      ctx.fillStyle = "#3a2824";
      ctx.beginPath();
      ctx.arc(cx - 28, 272, 6, 0, Math.PI * 2);
      ctx.arc(cx + 28, 272, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(232, 130, 148, 0.42)";
      ctx.beginPath();
      ctx.ellipse(cx - 44, 294, 15, 8, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + 44, 294, 15, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#5c3932";
      ctx.lineWidth = 4.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(cx, 298, 16, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();

      // Delicate sunlight beams
      ctx.strokeStyle = "rgba(255, 255, 255, 0.32)";
      ctx.lineWidth = 26;
      ctx.beginPath();
      ctx.moveTo(120, 0);
      ctx.lineTo(360, 600);
      ctx.moveTo(480, 0);
      ctx.lineTo(720, 600);
      ctx.stroke();

      return c.toDataURL("image/jpeg", 0.9);
    });
  }

  document.getElementById("demoShotsBtn").addEventListener("click", () => {
    hideShotReview();
    state.usingSamplePreview = true;
    state.photos = [];
    state.liveClips = [];
    state.activeSlotIndex = 0;
    renderPhotoSlots();
    showToast("Sample Preview", "Showing editorial sample previews.");
  });

  document.getElementById("clearShotsBtn").addEventListener("click", () => {
    hideShotReview();
    state.usingSamplePreview = false;
    state.photos = [];
    state.liveClips = [];
    state.activeSlotIndex = 0;
    renderPhotoSlots();
  });

  // =========================================================================
  // 45 Stickers (19 Die-Cut Vinyl/PNG + 26 Refined Editorial) + Random Auto Sticker
  // =========================================================================
  const haechanStickers = window.HAECHAN_ASSETS
    ? [
        { id: "haechan-sun", name: "Fullsun Chibi", category: "diecut", src: window.HAECHAN_ASSETS.chibiSun },
        { id: "haechan-bear", name: "Bear Haechan", category: "diecut", src: window.HAECHAN_ASSETS.chibiBear }
      ]
    : [];
  const madisonStickers = window.MADISON_ASSETS
    ? [
        { id: "madison-mic", name: "Madison Mic", category: "diecut", src: window.MADISON_ASSETS.chibiMic },
        { id: "madison-vinyl", name: "Madison Vinyl", category: "diecut", src: window.MADISON_ASSETS.chibiVinyl }
      ]
    : [];
  const stickerCatalog = [
    ...haechanStickers,
    ...madisonStickers,
    ...(Array.isArray(window.PNG_STICKERS) ? window.PNG_STICKERS : []),
    ...(Array.isArray(window.DIECUT_STICKERS) ? window.DIECUT_STICKERS : []),
    ...(Array.isArray(window.PETAL_STICKERS) ? window.PETAL_STICKERS : [])
  ];
  let activeStickerCategory = "all";

  function renderStickerTray() {
    stickerTray.innerHTML = "";
    const filtered =
      activeStickerCategory === "all"
        ? stickerCatalog
        : stickerCatalog.filter((s) => s.category === activeStickerCategory);

    filtered.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ornament-btn";
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.name;
      const label = document.createElement("span");
      label.textContent = item.name;
      btn.append(img, label);
      btn.addEventListener("click", () => {
        createSticker(item.src, 18 + Math.random() * 64, 15 + Math.random() * 70, 76, Math.round((Math.random() - 0.5) * 28));
      });
      stickerTray.appendChild(btn);
    });
  }

  document.querySelectorAll("[data-sticker-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeStickerCategory = btn.dataset.stickerCat;
      document.querySelectorAll("[data-sticker-cat]").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderStickerTray();
    });
  });

  function createSticker(src, xPct, yPct, size = 76, angle = 0, flipX = false) {
    const id = `orn_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    state.stickers.push({ id, src, xPct, yPct, size, angle, flipX });
    renderStickers();
    selectSticker(id);
  }

  function selectSticker(id) {
    state.selectedStickerId = id;
    const item = state.stickers.find((s) => s.id === id);
    document.querySelectorAll(".placed-sticker").forEach((el) => el.classList.toggle("is-selected", el.dataset.stickerId === id));
    if (item) {
      stickerInspector.hidden = false;
      stickerSizeSlider.value = String(item.size);
      stickerAngleSlider.value = String(item.angle);
    } else {
      stickerInspector.hidden = true;
    }
  }

  function renderStickers() {
    stickerLayer.innerHTML = "";
    state.stickers.forEach((item) => {
      const wrap = document.createElement("div");
      wrap.className = "placed-sticker";
      wrap.dataset.stickerId = item.id;
      if (item.id === state.selectedStickerId) wrap.classList.add("is-selected");
      wrap.style.left = `${item.xPct}%`;
      wrap.style.top = `${item.yPct}%`;
      wrap.style.width = `${item.size}px`;
      wrap.style.transform = `translate(-50%, -50%) rotate(${item.angle}deg) scaleX(${item.flipX ? -1 : 1})`;

      const img = document.createElement("img");
      img.src = item.src;
      img.alt = "Editorial sticker";
      img.draggable = false;
      wrap.appendChild(img);

      wrap.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        selectSticker(item.id);
        wrap.setPointerCapture(e.pointerId);
        const stripRect = boothStrip.getBoundingClientRect();
        const startX = e.clientX;
        const startY = e.clientY;
        const origX = item.xPct;
        const origY = item.yPct;

        const onMove = (ev) => {
          item.xPct = Math.max(-6, Math.min(106, origX + ((ev.clientX - startX) / stripRect.width) * 100));
          item.yPct = Math.max(-6, Math.min(106, origY + ((ev.clientY - startY) / stripRect.height) * 100));
          wrap.style.left = `${item.xPct}%`;
          wrap.style.top = `${item.yPct}%`;
        };
        const onUp = () => {
          wrap.removeEventListener("pointermove", onMove);
          wrap.removeEventListener("pointerup", onUp);
          wrap.removeEventListener("pointercancel", onUp);
        };
        wrap.addEventListener("pointermove", onMove);
        wrap.addEventListener("pointerup", onUp);
        wrap.addEventListener("pointercancel", onUp);
      });

      stickerLayer.appendChild(wrap);
    });
  }

  stickerSizeSlider.addEventListener("input", () => {
    const item = state.stickers.find((s) => s.id === state.selectedStickerId);
    if (!item) return;
    item.size = Number(stickerSizeSlider.value);
    const el = stickerLayer.querySelector(`[data-sticker-id="${item.id}"]`);
    if (el) el.style.width = `${item.size}px`;
  });

  stickerAngleSlider.addEventListener("input", () => {
    const item = state.stickers.find((s) => s.id === state.selectedStickerId);
    if (!item) return;
    item.angle = Number(stickerAngleSlider.value);
    const el = stickerLayer.querySelector(`[data-sticker-id="${item.id}"]`);
    if (el) el.style.transform = `translate(-50%, -50%) rotate(${item.angle}deg) scaleX(${item.flipX ? -1 : 1})`;
  });

  document.getElementById("flipStickerBtn").addEventListener("click", () => {
    const item = state.stickers.find((s) => s.id === state.selectedStickerId);
    if (!item) return;
    item.flipX = !item.flipX;
    renderStickers();
  });

  document.getElementById("dupStickerBtn").addEventListener("click", () => {
    const item = state.stickers.find((s) => s.id === state.selectedStickerId);
    if (!item) return;
    createSticker(item.src, Math.min(95, item.xPct + 7), Math.min(95, item.yPct + 7), item.size, item.angle, item.flipX);
  });

  deleteStickerBtn.addEventListener("click", () => {
    state.stickers = state.stickers.filter((s) => s.id !== state.selectedStickerId);
    selectSticker(null);
    renderStickers();
  });

  document.getElementById("clearStickersBtn").addEventListener("click", () => {
    state.stickers = [];
    selectSticker(null);
    renderStickers();
  });

  // Randomized Auto Sticker: fresh unique combination & safe margin zones every click!
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function randomizeAutoStickers(silent = false) {
    if (!stickerCatalog.length) return;
    const safeZones = [
      { xMin: 5, xMax: 15, yMin: 6, yMax: 16 },
      { xMin: 85, xMax: 96, yMin: 6, yMax: 16 },
      { xMin: 4, xMax: 13, yMin: 30, yMax: 46 },
      { xMin: 87, xMax: 96, yMin: 34, yMax: 52 },
      { xMin: 5, xMax: 15, yMin: 64, yMax: 80 },
      { xMin: 85, xMax: 96, yMin: 66, yMax: 84 },
      { xMin: 42, xMax: 58, yMin: 4, yMax: 10 },
      { xMin: 74, xMax: 92, yMin: 88, yMax: 95 }
    ];

    const pickedZones = shuffleArray(safeZones).slice(0, 5 + Math.floor(Math.random() * 2)); // 5 or 6 stickers
    const pickedStickers = shuffleArray(stickerCatalog).slice(0, pickedZones.length);

    state.stickers = pickedStickers.map((stk, i) => {
      const z = pickedZones[i];
      const xPct = +(z.xMin + Math.random() * (z.xMax - z.xMin)).toFixed(1);
      const yPct = +(z.yMin + Math.random() * (z.yMax - z.yMin)).toFixed(1);
      const size = Math.round(58 + Math.random() * 30);
      const angle = Math.round((Math.random() - 0.5) * 38);
      return { id: `auto_${Date.now()}_${i}`, src: stk.src, xPct, yPct, size, angle };
    });

    selectSticker(null);
    renderStickers();
    if (!silent) showToast("Auto Sticker", `Shuffled ${state.stickers.length} fresh ornaments!`);
  }

  document.getElementById("autoDecorateBtn").addEventListener("click", () => randomizeAutoStickers(false));
  document.getElementById("drawerAutoStickerBtn").addEventListener("click", () => randomizeAutoStickers(false));

  document.addEventListener("pointerdown", (e) => {
    if (!e.target.closest(".placed-sticker") && !e.target.closest("#stickerInspector")) selectSticker(null);
  });

  // =========================================================================
  // Sculptural Frame-Aware Composite Renderer (16 Frames -> PNG & Live GIF)
  // =========================================================================
  const imgCache = new Map();
  function loadImage(src) {
    if (imgCache.has(src)) return imgCache.get(src);
    const p = new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
    imgCache.set(src, p);
    return p;
  }

  function traceSlotPath(ctx, layoutKey, idx, x, y, w, h, scale) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 3 * scale);
  }

  async function drawCoverPhoto(ctx, dataUrl, ix, iy, iw, ih, zoom = 1) {
    try {
      const img = await loadImage(dataUrl);
      ctx.save();
      ctx.filter = FILTERS[state.filter] || "none";
      const imgRatio = img.width / img.height;
      const boxRatio = iw / ih;
      let dw = iw * zoom;
      let dh = ih * zoom;
      if (imgRatio > boxRatio) dw = dh * imgRatio;
      else dh = dw / imgRatio;
      ctx.drawImage(img, ix - (dw - iw) / 2, iy - (dh - ih) / 2, dw, dh);
      ctx.restore();
    } catch {
      // Ignore
    }
  }

  async function renderStripToCanvas(targetCanvas, scale, photoUrlsOverride = null, zoomPulse = 1) {
    const theme = THEME_MAP[state.theme];
    const layoutObj = LAYOUT_MAP[state.layout];
    const stripRect = boothStrip.getBoundingClientRect();
    const fullW = Math.round(stripRect.width * scale);
    const fullH = Math.round(stripRect.height * scale);

    // Render onto full composite canvas first, then optionally crop Left or Right strip cleanly!
    const workCanvas = document.createElement("canvas");
    workCanvas.width = fullW;
    workCanvas.height = fullH;
    const ctx = workCanvas.getContext("2d");

    if (layoutObj.twin) {
      // Soft transparent/paper backdrop between the 2 separate strips
      ctx.fillStyle = getComputedStyle(root).getPropertyValue("--bg").trim() || "#faf6f3";
      ctx.fillRect(0, 0, fullW, fullH);

      const halves = Array.from(photoSlotsEl.querySelectorAll(".strip-half"));
      halves.forEach((hEl, idx) => {
        const hr = hEl.getBoundingClientRect();
        const hx = (hr.left - stripRect.left) * scale;
        const hy = (hr.top - stripRect.top) * scale;
        const hw = hr.width * scale;
        const hh = hr.height * scale;

        ctx.save();
        ctx.fillStyle = theme.printBg;
        ctx.fillRect(hx, hy, hw, hh);

        if (state.layout === "film6") {
          ctx.strokeStyle = theme.printAccent;
          ctx.lineWidth = 1.5 * scale;
          ctx.strokeRect(hx + scale, hy + scale, hw - 2 * scale, hh - 2 * scale);
          ctx.fillStyle = "#ffffff";
          for (let y = hy + 12 * scale; y < hy + hh - 10 * scale; y += 18 * scale) {
            ctx.fillRect(hx + 5 * scale, y, 6 * scale, 7 * scale);
            ctx.fillRect(hx + hw - 11 * scale, y, 6 * scale, 7 * scale);
          }
        } else {
          ctx.strokeStyle = theme.gold;
          ctx.lineWidth = 1.2 * scale;
          ctx.strokeRect(hx + 6 * scale, hy + 6 * scale, hw - 12 * scale, hh - 12 * scale);
        }

        // Per-strip header & footer typography
        ctx.fillStyle = theme.printAccent;
        ctx.font = `500 ${8 * scale}px monospace`;
        ctx.textAlign = "left";
        ctx.fillText(theme.tag.split(" ")[0], hx + 12 * scale, hy + 18 * scale);
        if (state.showDate) {
          ctx.textAlign = "right";
          ctx.fillText(stripDate.textContent, hx + hw - 12 * scale, hy + 18 * scale);
        }

        ctx.fillStyle = theme.printFg;
        if (state.captionFont === "hand") ctx.font = `700 ${16 * scale}px "Caveat", cursive`;
        else if (state.captionFont === "mono") ctx.font = `500 ${9 * scale}px monospace`;
        else ctx.font = `italic 600 ${13.5 * scale}px "Cormorant Garamond", Georgia, serif`;
        ctx.textAlign = "center";
        ctx.fillText(stripCaptionPreview.textContent, hx + hw / 2, hy + hh - 20 * scale);

        ctx.fillStyle = theme.printAccent;
        ctx.font = `500 ${7.5 * scale}px monospace`;
        ctx.fillText(idx === 0 ? "STRIP A • KIRI" : "STRIP B • KANAN", hx + hw / 2, hy + hh - 8 * scale);
        ctx.restore();
      });
    } else if (state.layout === "haechan4") {
      const hGrad = ctx.createLinearGradient(0, 0, fullW, fullH);
      hGrad.addColorStop(0, "#fffdf4");
      hGrad.addColorStop(0.46, "#fef4cc");
      hGrad.addColorStop(1, "#e8f7e6");
      ctx.fillStyle = hGrad;
      ctx.fillRect(0, 0, fullW, fullH);

      ctx.strokeStyle = "rgba(154, 198, 150, 0.72)";
      ctx.lineWidth = 1.4 * scale;
      ctx.strokeRect(7 * scale, 7 * scale, fullW - 14 * scale, fullH - 14 * scale);

      ctx.fillStyle = "#b8821e";
      ctx.font = `italic 400 ${32 * scale}px "Instrument Serif", Georgia, serif`;
      ctx.textAlign = "left";
      ctx.fillText("Fullsun", 18 * scale, 40 * scale);

      ctx.fillStyle = "#5b7857";
      ctx.font = `500 ${7.8 * scale}px monospace`;
      ctx.textAlign = "right";
      ctx.fillText("HAECHAN • NCT • HELLO FUTURE", fullW - 18 * scale, 36 * scale);

      ctx.fillStyle = "#3a301c";
      if (state.captionFont === "hand") ctx.font = `700 ${18 * scale}px "Caveat", cursive`;
      else if (state.captionFont === "mono") ctx.font = `500 ${9.5 * scale}px monospace`;
      else ctx.font = `italic 600 ${14.5 * scale}px "Cormorant Garamond", Georgia, serif`;
      ctx.textAlign = "center";
      ctx.fillText(stripCaptionPreview.textContent, fullW / 2, fullH - 28 * scale);

      ctx.fillStyle = "#5b7857";
      ctx.font = `500 ${8 * scale}px monospace`;
      ctx.fillText("FULLSUN ED.", fullW / 2, fullH - 12 * scale);
    } else if (state.layout === "madison4") {
      const mGrad = ctx.createLinearGradient(0, 0, fullW, fullH);
      mGrad.addColorStop(0, "#fff9fc");
      mGrad.addColorStop(0.48, "#f8ebf3");
      mGrad.addColorStop(1, "#eeeaf9");
      ctx.fillStyle = mGrad;
      ctx.fillRect(0, 0, fullW, fullH);

      ctx.strokeStyle = "rgba(196, 160, 184, 0.72)";
      ctx.lineWidth = 1.4 * scale;
      ctx.strokeRect(7 * scale, 7 * scale, fullW - 14 * scale, fullH - 14 * scale);

      ctx.fillStyle = "#8f4769";
      ctx.font = `italic 400 ${32 * scale}px "Instrument Serif", Georgia, serif`;
      ctx.textAlign = "left";
      ctx.fillText("Madison", 18 * scale, 40 * scale);

      ctx.fillStyle = "#7c596b";
      ctx.font = `500 ${7.8 * scale}px monospace`;
      ctx.textAlign = "right";
      ctx.fillText("MAKE YOU MINE • SILENCE BETWEEN SONGS", fullW - 18 * scale, 36 * scale);

      ctx.fillStyle = "#3a2430";
      if (state.captionFont === "hand") ctx.font = `700 ${18 * scale}px "Caveat", cursive`;
      else if (state.captionFont === "mono") ctx.font = `500 ${9.5 * scale}px monospace`;
      else ctx.font = `italic 600 ${14.5 * scale}px "Cormorant Garamond", Georgia, serif`;
      ctx.textAlign = "center";
      ctx.fillText(stripCaptionPreview.textContent, fullW / 2, fullH - 28 * scale);

      ctx.fillStyle = "#8f4769";
      ctx.font = `500 ${8 * scale}px monospace`;
      ctx.fillText("ED. 01/26", fullW / 2, fullH - 12 * scale);
    } else {
      ctx.fillStyle = theme.printBg;
      ctx.fillRect(0, 0, fullW, fullH);

      if (["strip3", "strip4"].includes(state.layout)) {
        ctx.strokeStyle = theme.gold;
        ctx.lineWidth = 1.4 * scale;
        ctx.strokeRect(7 * scale, 7 * scale, fullW - 14 * scale, fullH - 14 * scale);
        ctx.strokeStyle = theme.printLine;
        ctx.lineWidth = 1 * scale;
        ctx.strokeRect(11 * scale, 11 * scale, fullW - 22 * scale, fullH - 22 * scale);
      }

      ctx.fillStyle = theme.printAccent;
      ctx.font = `500 ${9.5 * scale}px monospace`;
      ctx.textAlign = "left";
      ctx.fillText(theme.tag, 18 * scale, 25 * scale);
      if (state.showDate) {
        ctx.textAlign = "right";
        ctx.fillText(stripDate.textContent, fullW - 18 * scale, 25 * scale);
      }

      ctx.fillStyle = theme.printFg;
      if (state.captionFont === "hand") ctx.font = `700 ${21 * scale}px "Caveat", cursive`;
      else if (state.captionFont === "mono") ctx.font = `500 ${11 * scale}px monospace`;
      else ctx.font = `italic 600 ${17 * scale}px "Cormorant Garamond", Georgia, serif`;
      ctx.textAlign = "center";
      ctx.fillText(stripCaptionPreview.textContent, fullW / 2, fullH - 17 * scale);
    }

    // Slots
    const slotEls = Array.from(photoSlotsEl.querySelectorAll(".photo-slot"));
    const photosToDraw = photoUrlsOverride || getActivePhotoList();

    for (let i = 0; i < slotEls.length; i++) {
      const el = slotEls[i];
      const photoIdx = Number(el.dataset.photoIdx ?? i);
      const r = el.getBoundingClientRect();
      const x = (r.left - stripRect.left) * scale;
      const y = (r.top - stripRect.top) * scale;
      const sw = r.width * scale;
      const sh = r.height * scale;

      ctx.save();
      traceSlotPath(ctx, state.layout, photoIdx, x, y, sw, sh, scale);
      ctx.fillStyle = theme.slotBg;
      ctx.fill();
      if (photosToDraw[photoIdx]) {
        ctx.save();
        traceSlotPath(ctx, state.layout, photoIdx, x, y, sw, sh, scale);
        ctx.clip();
        await drawCoverPhoto(ctx, photosToDraw[photoIdx], x, y, sw, sh, zoomPulse);
        ctx.restore();
      }
      traceSlotPath(ctx, state.layout, photoIdx, x, y, sw, sh, scale);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.restore();
    }

    // Designer Filler Tiles
    const fillerEls = Array.from(photoSlotsEl.querySelectorAll("[data-filler-kind]"));
    for (const fEl of fillerEls) {
      const kind = fEl.dataset.fillerKind;
      const r = fEl.getBoundingClientRect();
      const fx = (r.left - stripRect.left) * scale;
      const fy = (r.top - stripRect.top) * scale;
      const fw = r.width * scale;
      const fh = r.height * scale;

      ctx.save();
      ctx.fillStyle = theme.slotBg;
      ctx.fillRect(fx, fy, fw, fh);
      ctx.strokeStyle = theme.printLine;
      ctx.lineWidth = 1.4 * scale;
      ctx.strokeRect(fx, fy, fw, fh);

      ctx.textAlign = "left";
      if (kind === "music") {
        ctx.fillStyle = theme.printAccent;
        ctx.font = `500 ${7.5 * scale}px monospace`;
        ctx.fillText("NOW PLAYING", fx + 10 * scale, fy + 20 * scale);
        ctx.fillStyle = theme.printFg;
        ctx.font = `italic 400 ${19 * scale}px "Instrument Serif", Georgia, serif`;
        ctx.fillText("Afternoon", fx + 10 * scale, fy + 52 * scale);
        ctx.fillText("Daydream", fx + 10 * scale, fy + 74 * scale);
        ctx.fillStyle = theme.printAccent;
        ctx.fillRect(fx + 10 * scale, fy + fh - 16 * scale, (fw - 20 * scale) * 0.6, 3 * scale);
      } else if (kind === "cover") {
        ctx.fillStyle = theme.printAccent;
        ctx.font = `500 ${7.5 * scale}px monospace`;
        ctx.fillText("ISSUE N°26", fx + 10 * scale, fy + 20 * scale);
        ctx.fillStyle = theme.printFg;
        ctx.font = `italic 400 ${21 * scale}px "Instrument Serif", Georgia, serif`;
        ctx.fillText("Atelier", fx + 10 * scale, fy + 56 * scale);
        ctx.fillText("Fleur", fx + 10 * scale, fy + 78 * scale);
        ctx.fillStyle = theme.printFg;
        for (let bx = fx + 10 * scale; bx < fx + fw - 12 * scale; bx += 5 * scale) {
          ctx.fillRect(bx, fy + fh - 26 * scale, (bx % 10 === 0 ? 2.5 : 1.2) * scale, 14 * scale);
        }
      } else if (kind === "quote") {
        ctx.fillStyle = theme.printAccent;
        ctx.font = `500 ${7.5 * scale}px monospace`;
        ctx.fillText("ARCHIVAL NOTE", fx + 10 * scale, fy + 20 * scale);
        ctx.fillStyle = theme.printFg;
        ctx.font = `italic 400 ${13 * scale}px "Cormorant Garamond", Georgia, serif`;
        ctx.fillText("“collect moments,", fx + 10 * scale, fy + 58 * scale);
        ctx.fillText("not things.”", fx + 10 * scale, fy + 76 * scale);
      }
      ctx.restore();
    }

    // Hand-drawn Artist Chibis on layout-madison4 / layout-haechan4
    if (state.layout === "madison4" || state.layout === "haechan4") {
      const sel = state.layout === "madison4" ? "#madisonChibiLayer .madison-chibi" : "#haechanChibiLayer .haechan-chibi";
      const chibiEls = Array.from(document.querySelectorAll(sel));
      for (const cEl of chibiEls) {
        if (!cEl.src) continue;
        const cr = cEl.getBoundingClientRect();
        if (!cr.width || !cr.height) continue;
        try {
          const loaded = await loadImage(cEl.src);
          ctx.save();
          ctx.shadowColor = "rgba(58, 36, 48, 0.14)";
          ctx.shadowBlur = 8 * scale;
          ctx.shadowOffsetY = 4 * scale;
          ctx.drawImage(
            loaded,
            (cr.left - stripRect.left) * scale,
            (cr.top - stripRect.top) * scale,
            cr.width * scale,
            cr.height * scale
          );
          ctx.restore();
        } catch {
          // Ignore
        }
      }
    }

    // Doodles
    if (state.doodleStrokes.length > 0) {
      for (const stroke of state.doodleStrokes) {
        if (stroke.points.length < 2) continue;
        ctx.save();
        ctx.strokeStyle = stroke.color;
        ctx.lineWidth = 3 * scale;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(stroke.points[0].x * fullW, stroke.points[0].y * fullH);
        for (let i = 1; i < stroke.points.length; i++) {
          ctx.lineTo(stroke.points[i].x * fullW, stroke.points[i].y * fullH);
        }
        ctx.stroke();
        ctx.restore();
      }
    }

    // Stickers
    for (const item of state.stickers) {
      try {
        const img = await loadImage(item.src);
        const cx = (item.xPct / 100) * fullW;
        const cy = (item.yPct / 100) * fullH;
        const drawW = item.size * scale;
        const drawH = drawW * ((img.naturalHeight || 160) / Math.max(1, img.naturalWidth || 160));
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((item.angle * Math.PI) / 180);
        if (item.flipX) ctx.scale(-1, 1);
        ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
        ctx.restore();
      } catch {
        // Ignore
      }
    }

    // Crop Left Strip Only, Right Strip Only, or Full Combined Both Strips!
    let cropX = 0;
    let cropY = 0;
    let cropW = fullW;
    let cropH = fullH;

    if (layoutObj.twin && (state.exportSide === "left" || state.exportSide === "right")) {
      const targetEl = photoSlotsEl.querySelector(state.exportSide === "left" ? ".strip-col-left" : ".strip-col-right");
      if (targetEl) {
        const tr = targetEl.getBoundingClientRect();
        cropX = Math.max(0, Math.round((tr.left - stripRect.left) * scale));
        cropY = Math.max(0, Math.round((tr.top - stripRect.top) * scale));
        cropW = Math.min(fullW - cropX, Math.round(tr.width * scale));
        cropH = Math.min(fullH - cropY, Math.round(tr.height * scale));
      }
    }

    targetCanvas.width = cropW;
    targetCanvas.height = cropH;
    const outCtx = targetCanvas.getContext("2d");
    outCtx.drawImage(workCanvas, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1800);
  }

  async function exportPng() {
    selectSticker(null);
    await renderStripToCanvas(exportCanvas, 2.4);
    const filename = `atelier-fleur-${state.theme}-${state.layout}-${Date.now()}.png`;
    if (exportCanvas.toBlob) {
      exportCanvas.toBlob((blob) => {
        if (blob) downloadBlob(blob, filename);
        showToast("PNG Saved", filename);
      }, "image/png");
    }
  }

  async function exportLiveGif() {
    selectSticker(null);
    gifProgressText.textContent = "RENDERING 3s LIVE GIF...";
    showToast("Rendering GIF", "Compositing 3-second motion strip...");

    const tempCanvas = document.createElement("canvas");
    const stripRect = boothStrip.getBoundingClientRect();
    const gifScale = Math.min(1.05, 340 / Math.max(200, stripRect.width));
    const slotCount = LAYOUT_MAP[state.layout].slots;

    const maxClipLen = Math.max(
      10,
      ...state.liveClips.slice(0, slotCount).map((c) => (Array.isArray(c) ? c.length : 0))
    );
    const totalFrames = Math.min(12, maxClipLen);
    const rgbaFrames = [];

    for (let f = 0; f < totalFrames; f++) {
      const framePhotos = [];
      for (let s = 0; s < slotCount; s++) {
        const clip = state.liveClips[s];
        if (Array.isArray(clip) && clip.length > 0) {
          const idx = Math.floor((f / totalFrames) * clip.length) % clip.length;
          framePhotos.push(clip[idx]);
        } else {
          framePhotos.push(getActivePhotoList()[s] || null);
        }
      }
      const hasAnyLive = state.liveClips.some((c) => Array.isArray(c) && c.length > 1);
      const zoomPulse = hasAnyLive ? 1 : 1 + Math.sin((f / totalFrames) * Math.PI * 2) * 0.035;

      await renderStripToCanvas(tempCanvas, gifScale, framePhotos, zoomPulse);
      const ctx = tempCanvas.getContext("2d", { willReadFrequently: true });
      rgbaFrames.push(ctx.getImageData(0, 0, tempCanvas.width, tempCanvas.height).data);
    }

    const gifBlob = window.SimpleGIF.encodeGIF(rgbaFrames, tempCanvas.width, tempCanvas.height, 22);
    const filename = `atelier-fleur-live-${state.theme}-${state.layout}-${Date.now()}.gif`;
    downloadBlob(gifBlob, filename);
    gifProgressText.textContent = "GIF SAVED!";
    showToast("Live GIF Saved!", filename);
    setTimeout(() => {
      gifProgressText.textContent = "";
    }, 3000);
  }

  // =========================================================================
  // Native Top-Layer Export Modal with closedby & discrete exit fallbacks
  // =========================================================================
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) return false;
    const probe = document.createElement("div");
    probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = "none";
    supportsDisplayTransition = getComputedStyle(probe).display === "block";
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay();
  }

  async function closeTopLayer(dialogEl) {
    if (!dialogEl.open) return;
    if (!supportsTopLayerExit()) {
      dialogEl.setAttribute("data-closing", "");
      const animations = dialogEl.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 1500))
        ]);
      }
      if (!dialogEl.hasAttribute("data-closing")) return;
      dialogEl.removeAttribute("data-closing");
    }
    dialogEl.close();
  }

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    exportDialog.addEventListener("click", (event) => {
      if (event.target !== exportDialog) return;
      const rect = exportDialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) closeTopLayer(exportDialog);
    });
  }

  exportDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeTopLayer(exportDialog);
  });

  async function sharePngMobile() {
    selectSticker(null);
    await renderStripToCanvas(exportCanvas, 2.4);
    const filename = `atelier-fleur-${state.theme}-${state.layout}.png`;
    exportCanvas.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], filename, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: "Atelier Fleur Photobooth" });
          showToast("Shared!", "Opened mobile share sheet.");
          return;
        } catch {
          // User cancelled share
          return;
        }
      }
      downloadBlob(blob, filename);
      showToast("Saved PNG", "Share sheet unavailable on this browser; downloaded instead.");
    }, "image/png");
  }

  let livePreviewTimer = null;
  function stopLivePreview() {
    if (livePreviewTimer) {
      clearInterval(livePreviewTimer);
      livePreviewTimer = null;
    }
    const btn = document.getElementById("playLivePreviewBtn");
    if (btn) btn.textContent = "Play GIF";
  }

  document.getElementById("playLivePreviewBtn").addEventListener("click", () => {
    const btn = document.getElementById("playLivePreviewBtn");
    if (livePreviewTimer) {
      stopLivePreview();
      renderStripToCanvas(exportCanvas, 2.2);
      return;
    }
    btn.textContent = "Stop GIF";
    const slotCount = LAYOUT_MAP[state.layout].slots;
    let tick = 0;
    livePreviewTimer = setInterval(async () => {
      const framePhotos = [];
      for (let s = 0; s < slotCount; s++) {
        const clip = state.liveClips[s];
        if (Array.isArray(clip) && clip.length > 0) {
          framePhotos.push(clip[tick % clip.length]);
        } else {
          framePhotos.push(getActivePhotoList()[s] || null);
        }
      }
      const hasLive = state.liveClips.some((c) => Array.isArray(c) && c.length > 1);
      const zoom = hasLive ? 1 : 1 + Math.sin((tick / 10) * Math.PI * 2) * 0.035;
      await renderStripToCanvas(exportCanvas, 1.4, framePhotos, zoom);
      tick += 1;
    }, 220);
  });

  document.getElementById("openExportBtn").addEventListener("click", async () => {
    selectSticker(null);
    stopLivePreview();
    await renderStripToCanvas(exportCanvas, 2.2);
    exportDialog.showModal();
  });

  document.getElementById("closeExportBtn").addEventListener("click", () => {
    stopLivePreview();
    closeTopLayer(exportDialog);
  });
  exportDialog.addEventListener("close", stopLivePreview);

  document.getElementById("sharePngBtn").addEventListener("click", sharePngMobile);
  document.getElementById("quickDownloadBtn").addEventListener("click", exportPng);
  document.getElementById("downloadPngBtn").addEventListener("click", exportPng);
  document.getElementById("downloadGifBtn").addEventListener("click", exportLiveGif);
  document.getElementById("modalGifBtn").addEventListener("click", exportLiveGif);

  // =========================================================================
  // Boot Studio
  // =========================================================================
  renderPaletteMenu();
  renderFrameCatalog();
  renderFilterBar();
  renderStickerTray();
  generateSamplePreviewPhotos();
  setTheme("porcelain");
  setFilter("cream");
  setLayout("haechan4");
  randomizeAutoStickers(true);
})();
