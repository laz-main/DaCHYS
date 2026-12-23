// DaCHYS — Game Engine & UI Controller
(function () {
  const MAX_PLAYERS = 20;
  const MIN_PLAYERS = 3;
  const STORAGE_KEY = "dachys_html_settings_v1";

  const defaultSettings = {
    playerNames: ["Player 1", "Player 2", "Player 3", "Player 4"],
    categoryIds: ["category_003", "category_002", "category_004"],
    impostorCount: 1,
    rotationCount: 1,
    timerEnabled: true,
    timerSeconds: 60,
    hintsEnabled: true,
    hideCategories: false,
    soundEnabled: true,
    hapticsEnabled: true
  };

  let settings = loadSettings();
  let categoriesExpanded = false;
  let session = null;
  let timerInterval = null;
  let timerRunning = false;
  let timerMuted = false;
  let secondsLeft = 0;
  let completedTurns = 0;
  let activeTurnIdx = 0;
  let revealedCurrent = false;
  let audioCtx = null;

  function loadSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return saved ? { ...defaultSettings, ...saved } : { ...defaultSettings };
    } catch {
      return { ...defaultSettings };
    }
  }

  function saveSettings() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }

  function playBeep(freq = 520, dur = 0.08, type = "sine", vol = 0.08) {
    if (!settings.soundEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.value = vol;
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
      osc.stop(audioCtx.currentTime + dur);
    } catch {}
  }

  function vibrate(ms = 12) {
    if (settings.hapticsEnabled && navigator.vibrate) navigator.vibrate(ms);
  }

  function formatDuration(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function getMaxImpostors(n) {
    if (n <= 5) return 1;
    if (n <= 10) return 2;
    if (n <= 15) return 3;
    return 4;
  }

  function showScreen(id) {
    document.querySelectorAll(".screen").forEach(el => el.classList.remove("active"));
    const target = document.getElementById(`screen-${id}`);
    if (target) target.classList.add("active");
  }

  // Renderers
  function renderSetup() {
    const cats = window.DACHYS_CATEGORIES;
    const grid = document.getElementById("category-grid");
    const visibleCats = categoriesExpanded ? cats : cats.slice(0, 6);
    grid.innerHTML = visibleCats.map((cat, i) => {
      const selected = settings.categoryIds.includes(cat.id);
      return `<button class="category-tile ${selected ? "selected" : ""}" data-cat="${cat.id}" style="animation-delay:${i * 25}ms">
        <span class="check-badge">✓</span>
        ${Mascots.categoryIcon(cat.id, 38)}
        <span class="tile-name">${cat.name}</span>
      </button>`;
    }).join("");

    grid.querySelectorAll(".category-tile").forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.cat;
        const idx = settings.categoryIds.indexOf(id);
        if (idx >= 0) settings.categoryIds.splice(idx, 1);
        else settings.categoryIds.push(id);
        saveSettings();
        playBeep(640, 0.06);
        vibrate(10);
        renderSetup();
      };
    });

    document.getElementById("cat-count-label").textContent = `Categories (${settings.categoryIds.length}/${cats.length})`;
    document.getElementById("btn-select-all").textContent = settings.categoryIds.length === cats.length ? "Deselect All" : "Select All";
    document.getElementById("btn-expand-cats").textContent = categoriesExpanded ? "Less ▴" : `All (${cats.length}) ▾`;

    // Players
    const list = document.getElementById("player-list");
    list.innerHTML = settings.playerNames.map((name, i) => `
      <div class="player-row">
        <span class="player-badge">${i + 1}</span>
        <input class="player-input" data-idx="${i}" value="${name.replace(/"/g, "&quot;")}" maxlength="24" placeholder="Player ${i + 1}"/>
        <button class="player-remove" data-rm="${i}" ${settings.playerNames.length <= MIN_PLAYERS ? "disabled" : ""}>×</button>
      </div>
    `).join("");

    list.querySelectorAll(".player-input").forEach(inp => {
      inp.oninput = (e) => { settings.playerNames[Number(inp.dataset.idx)] = e.target.value; saveSettings(); };
      inp.onblur = (e) => {
        if (!e.target.value.trim()) {
          const i = Number(inp.dataset.idx);
          settings.playerNames[i] = `Player ${i + 1}`;
          e.target.value = settings.playerNames[i];
          saveSettings();
        }
      };
    });
    list.querySelectorAll(".player-remove").forEach(btn => {
      btn.onclick = () => {
        if (settings.playerNames.length <= MIN_PLAYERS) return;
        settings.playerNames.splice(Number(btn.dataset.rm), 1);
        settings.impostorCount = Math.min(settings.impostorCount, getMaxImpostors(settings.playerNames.length));
        saveSettings();
        playBeep(360, 0.06);
        renderSetup();
      };
    });

    document.getElementById("player-count-label").textContent = `${settings.playerNames.length} / ${MAX_PLAYERS} Players`;
    document.getElementById("btn-add-player").disabled = settings.playerNames.length >= MAX_PLAYERS;
    document.getElementById("setup-settings-summary").textContent =
      `${settings.impostorCount} impostor${settings.impostorCount === 1 ? "" : "s"} • ${settings.timerEnabled ? formatDuration(settings.timerSeconds) + " timer" : "No timer"} • Hint ${settings.hintsEnabled ? "on" : "off"}`;
    document.getElementById("btn-start-game").disabled = settings.categoryIds.length === 0;
  }

  function startGame(overrideCategoryId) {
    const poolIds = overrideCategoryId ? [overrideCategoryId] : settings.categoryIds;
    const pool = window.DACHYS_CATEGORIES.filter(c => poolIds.includes(c.id));
    if (!pool.length) return;
    const cat = pool[Math.floor(Math.random() * pool.length)];
    const wordObj = cat.words[Math.floor(Math.random() * cat.words.length)];
    const hint = settings.hintsEnabled && wordObj.hints.length
      ? wordObj.hints[Math.floor(Math.random() * wordObj.hints.length)]
      : null;

    const players = settings.playerNames.map((n, i) => ({
      id: `p_${i}`, name: n.trim() || `Player ${i + 1}`, role: "crew"
    }));
    const impCount = Math.min(settings.impostorCount, getMaxImpostors(players.length));
    const indices = players.map((_, i) => i).sort(() => Math.random() - 0.5);
    indices.slice(0, impCount).forEach(idx => { players[idx].role = "impostor"; });

    session = {
      categoryId: cat.id,
      categoryName: cat.name,
      theme: cat.theme,
      word: wordObj.word,
      hint,
      players,
      currentIndex: 0,
      startingPlayerIndex: Math.floor(Math.random() * players.length),
      rotationCount: settings.rotationCount,
      timerEnabled: settings.timerEnabled,
      timerSeconds: settings.timerSeconds,
      hideCategories: settings.hideCategories
    };
    completedTurns = 0;
    activeTurnIdx = session.startingPlayerIndex;
    secondsLeft = session.timerSeconds;
    stopTimer();
    playBeep(780, 0.12, "triangle");
    vibrate(20);
    renderPassDevice();
    showScreen("pass");
  }

  function renderPassDevice() {
    const p = session.players[session.currentIndex];
    document.getElementById("pass-nav-title").textContent = `Turn ${session.currentIndex + 1} of ${session.players.length}`;
    document.getElementById("pass-player-name").textContent = p.name.toUpperCase();
    document.getElementById("pass-mascot").innerHTML = Mascots.stealth(150);
  }

  function renderReveal() {
    revealedCurrent = false;
    const p = session.players[session.currentIndex];
    const isImp = p.role === "impostor";
    const hideCat = isImp || session.hideCategories;

    document.getElementById("reveal-nav-title").textContent = isImp ? "Secret Role" : hideCat ? "Secret Word" : session.categoryName;
    document.getElementById("reveal-mascot").innerHTML = hideCat ? Mascots.stealth(148) : Mascots.categoryMascot(session.categoryId, 148);
    document.getElementById("screen-reveal").style.background = isImp
      ? "linear-gradient(165deg, #1e293b 0%, #7f1d1d 100%)"
      : session.theme.bg;

    document.getElementById("reveal-watermark").textContent = isImp ? "IMPOSTOR" : hideCat ? "SECRET" : session.theme.watermark;
    const tag = document.getElementById("reveal-tag");
    tag.textContent = isImp ? "YOU ARE THE" : "YOUR SECRET WORD";
    tag.className = `reveal-tag ${isImp ? "alert" : ""}`;
    document.getElementById("reveal-word").textContent = isImp ? "IMPOSTOR" : session.word;

    const hintEl = document.getElementById("reveal-hint");
    if (isImp) {
      hintEl.innerHTML = session.hint
        ? `<div class="reveal-hint-pill">HINT: ${session.hint}</div>`
        : `<div class="subcopy">NO HINT — BLUFF YOUR WAY THROUGH!</div>`;
    } else {
      hintEl.innerHTML = "";
    }

    const curtain = document.getElementById("reveal-curtain");
    curtain.style.background = `linear-gradient(180deg, ${session.theme.curtain[0]}, ${session.theme.curtain[1]})`;
    curtain.style.transform = "translateY(0px)";

    const nextBtn = document.getElementById("btn-reveal-next");
    nextBtn.disabled = true;
    nextBtn.textContent = session.currentIndex >= session.players.length - 1 ? "FINISH REVEAL" : "NEXT PLAYER";
  }

  function setupCurtainDrag() {
    const curtain = document.getElementById("reveal-curtain");
    const stage = document.getElementById("reveal-stage");
    let dragging = false;
    let startY = 0;

    const onStart = (y) => { dragging = true; startY = y; curtain.classList.add("dragging"); };
    const onMove = (y) => {
      if (!dragging) return;
      const limit = -(stage.offsetHeight * 0.85);
      const dy = Math.max(limit, Math.min(0, y - startY));
      curtain.style.transform = `translateY(${dy}px)`;
      if (!revealedCurrent && dy <= limit * 0.55) {
        revealedCurrent = true;
        document.getElementById("btn-reveal-next").disabled = false;
        playBeep(880, 0.09, "triangle");
        vibrate(18);
      }
    };
    const onEnd = () => {
      if (!dragging) return;
      dragging = false;
      curtain.classList.remove("dragging");
      curtain.style.transform = "translateY(0px)";
    };

    curtain.addEventListener("pointerdown", e => { curtain.setPointerCapture(e.pointerId); onStart(e.clientY); });
    curtain.addEventListener("pointermove", e => onMove(e.clientY));
    curtain.addEventListener("pointerup", onEnd);
    curtain.addEventListener("pointercancel", onEnd);
  }

  function stopTimer() {
    timerRunning = false;
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
  }

  function renderDiscussion() {
    const totalTurns = session.players.length * session.rotationCount;
    const allDone = completedTurns >= totalTurns;
    const active = session.players[activeTurnIdx];

    document.getElementById("disc-mascot").innerHTML = Mascots.unicorn(156);
    document.getElementById("disc-starts-label").textContent = session.timerEnabled
      ? (timerRunning ? "GIVING A CLUE" : allDone ? "CLUE ROTATIONS COMPLETE" : "UP NEXT")
      : "STARTS WITH";
    document.getElementById("disc-player-name").textContent = active.name.toUpperCase();
    document.getElementById("disc-subcopy").textContent = session.timerEnabled
      ? (allDone ? "All clue rotations complete. End session when ready." : `CLUE TURN ${Math.min(completedTurns + 1, totalTurns)} OF ${totalTurns}`)
      : "GIVE THE FIRST CLUE TO START THE CONVERSATION!";

    const digits = document.getElementById("timer-digits");
    const status = document.getElementById("timer-status");
    const badge = document.getElementById("btn-timer");
    if (!session.timerEnabled) {
      digits.textContent = "NO TIMER";
      digits.className = "timer-digits";
      status.textContent = "PLAY FREELY";
      badge.disabled = true;
    } else {
      digits.textContent = formatDuration(secondsLeft);
      digits.className = `timer-digits ${timerRunning && secondsLeft <= 5 && secondsLeft > 0 ? "warning" : ""}`;
      status.textContent = allDone ? "DONE" : timerRunning ? "TAP TO PASS" : "READY";
      badge.disabled = allDone;
    }
  }

  function toggleTimer() {
    if (!session.timerEnabled) return;
    if (timerRunning) {
      stopTimer();
      completedTurns++;
      const totalTurns = session.players.length * session.rotationCount;
      if (completedTurns < totalTurns) {
        activeTurnIdx = (activeTurnIdx + 1) % session.players.length;
        secondsLeft = session.timerSeconds;
      } else {
        secondsLeft = 0;
      }
      playBeep(560, 0.08);
      renderDiscussion();
      return;
    }
    timerRunning = true;
    secondsLeft = session.timerSeconds;
    renderDiscussion();
    timerInterval = setInterval(() => {
      secondsLeft--;
      if (secondsLeft <= 0) {
        stopTimer();
        if (!timerMuted) playBeep(420, 0.25, "square");
        completedTurns++;
        const totalTurns = session.players.length * session.rotationCount;
        if (completedTurns < totalTurns) {
          activeTurnIdx = (activeTurnIdx + 1) % session.players.length;
          secondsLeft = session.timerSeconds;
        }
      } else if (!timerMuted && secondsLeft <= 5) {
        playBeep(700, 0.06);
      }
      renderDiscussion();
    }, 1000);
  }

  function renderResults() {
    stopTimer();
    document.getElementById("results-word").textContent = session.word;
    document.getElementById("results-meta").innerHTML = `
      <span class="meta-pill">Category: ${session.categoryName}</span>
      ${session.hint ? `<span class="meta-pill">Hint: "${session.hint}"</span>` : ""}
      <span class="meta-pill">Started: ${session.players[session.startingPlayerIndex].name}</span>
    `;
    const imps = session.players.filter(p => p.role === "impostor");
    document.getElementById("results-impostors").innerHTML = imps.map(p => `
      <div class="role-card impostor">
        <div class="role-identity">
          ${Mascots.impostorBadge(40)}
          <span class="role-name">${p.name}</span>
        </div>
        <span class="role-badge impostor">IMPOSTOR</span>
      </div>
    `).join("");
  }

  function renderGameSettingsModal() {
    const maxImp = getMaxImpostors(settings.playerNames.length);
    document.getElementById("gs-imp-val").textContent = settings.impostorCount;
    document.getElementById("gs-imp-dec").disabled = settings.impostorCount <= 1;
    document.getElementById("gs-imp-inc").disabled = settings.impostorCount >= maxImp;

    document.getElementById("gs-rot-val").textContent = settings.rotationCount;
    document.getElementById("gs-rot-dec").disabled = settings.rotationCount <= 1;
    document.getElementById("gs-rot-inc").disabled = settings.rotationCount >= 5;

    document.getElementById("gs-timer-val").textContent = formatDuration(settings.timerSeconds);
    document.getElementById("gs-timer-toggle").classList.toggle("on", settings.timerEnabled);
    document.getElementById("gs-hints-toggle").classList.toggle("on", settings.hintsEnabled);
    document.getElementById("gs-hidecat-toggle").classList.toggle("on", settings.hideCategories);
  }

  function init() {
    // Intro Splash
    document.getElementById("intro-chyron-slot").innerHTML = Mascots.chyron(190);
    setTimeout(() => {
      document.getElementById("intro-splash").classList.add("hide");
    }, 2400);

    document.getElementById("setup-avatar-slot").innerHTML = Mascots.chyron(30);
    setupCurtainDrag();
    renderSetup();

    // Setup Buttons
    document.getElementById("btn-open-settings").onclick = () => {
      document.getElementById("app-sound-toggle").classList.toggle("on", settings.soundEnabled);
      document.getElementById("app-haptic-toggle").classList.toggle("on", settings.hapticsEnabled);
      showScreen("settings");
    };
    document.getElementById("btn-settings-back").onclick = () => showScreen("setup");
    document.getElementById("btn-settings-done").onclick = () => showScreen("setup");
    document.getElementById("app-sound-toggle").onclick = function () {
      settings.soundEnabled = !settings.soundEnabled; saveSettings(); this.classList.toggle("on", settings.soundEnabled);
    };
    document.getElementById("app-haptic-toggle").onclick = function () {
      settings.hapticsEnabled = !settings.hapticsEnabled; saveSettings(); this.classList.toggle("on", settings.hapticsEnabled);
    };

    document.getElementById("btn-select-all").onclick = () => {
      const all = window.DACHYS_CATEGORIES.map(c => c.id);
      settings.categoryIds = settings.categoryIds.length === all.length ? [] : all;
      saveSettings(); playBeep(600, 0.06); renderSetup();
    };
    document.getElementById("btn-expand-cats").onclick = () => {
      categoriesExpanded = !categoriesExpanded; playBeep(520, 0.05); renderSetup();
    };
    document.getElementById("btn-add-player").onclick = () => {
      if (settings.playerNames.length >= MAX_PLAYERS) return;
      settings.playerNames.push(`Player ${settings.playerNames.length + 1}`);
      saveSettings(); playBeep(680, 0.06); renderSetup();
    };
    document.getElementById("btn-game-settings").onclick = () => {
      renderGameSettingsModal();
      document.getElementById("modal-game-settings").classList.add("open");
    };
    document.getElementById("btn-close-gs").onclick = () => {
      document.getElementById("modal-game-settings").classList.remove("open");
      renderSetup();
    };
    document.getElementById("gs-imp-dec").onclick = () => { settings.impostorCount--; saveSettings(); renderGameSettingsModal(); };
    document.getElementById("gs-imp-inc").onclick = () => { settings.impostorCount++; saveSettings(); renderGameSettingsModal(); };
    document.getElementById("gs-rot-dec").onclick = () => { settings.rotationCount--; saveSettings(); renderGameSettingsModal(); };
    document.getElementById("gs-rot-inc").onclick = () => { settings.rotationCount++; saveSettings(); renderGameSettingsModal(); };
    document.getElementById("gs-timer-toggle").onclick = () => { settings.timerEnabled = !settings.timerEnabled; saveSettings(); renderGameSettingsModal(); };
    document.getElementById("gs-hints-toggle").onclick = () => { settings.hintsEnabled = !settings.hintsEnabled; saveSettings(); renderGameSettingsModal(); };
    document.getElementById("gs-hidecat-toggle").onclick = () => { settings.hideCategories = !settings.hideCategories; saveSettings(); renderGameSettingsModal(); };

    document.getElementById("btn-start-game").onclick = () => startGame();
    document.getElementById("btn-pass-ready").onclick = () => { renderReveal(); showScreen("reveal"); };
    document.getElementById("btn-reveal-next").onclick = () => {
      if (session.currentIndex >= session.players.length - 1) {
        renderDiscussion();
        showScreen("discussion");
      } else {
        session.currentIndex++;
        renderPassDevice();
        showScreen("pass");
      }
    };
    document.getElementById("btn-timer").onclick = toggleTimer;
    document.getElementById("btn-timer-mute").onclick = () => {
      timerMuted = !timerMuted;
      document.getElementById("btn-timer-mute").textContent = timerMuted ? "🔇" : "🔊";
    };
    document.getElementById("btn-end-session").onclick = () => document.getElementById("modal-confirm-end").classList.add("open");
    document.getElementById("btn-cancel-end").onclick = () => document.getElementById("modal-confirm-end").classList.remove("open");
    document.getElementById("btn-confirm-end").onclick = () => {
      document.getElementById("modal-confirm-end").classList.remove("open");
      renderResults();
      showScreen("results");
    };
    document.getElementById("btn-results-home").onclick = () => { session = null; renderSetup(); showScreen("setup"); };
    document.getElementById("btn-back-setup").onclick = () => { session = null; renderSetup(); showScreen("setup"); };
    document.getElementById("btn-play-again").onclick = () => startGame();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
