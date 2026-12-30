/* ISTQB CTFL v4.0.1 Exam Practice — Standalone App */
(() => {
  "use strict";

  const STORAGE_KEY = "istqb_ctfl_v4_studio_v1";
  const ACTIVE_SESSION_KEY = "istqb_ctfl_v4_active_session_v1";
  const PASS_RATE = 0.65;
  const LETTERS = ["a", "b", "c", "d", "e", "f"];

  const CHAPTERS = {
    1: { name: "Fundamentals of Testing", short: "Fundamentals", examCount: 8 },
    2: { name: "Testing Throughout the SDLC", short: "SDLC", examCount: 6 },
    3: { name: "Static Testing", short: "Static Testing", examCount: 4 },
    4: { name: "Test Analysis and Design", short: "Test Techniques", examCount: 11 },
    5: { name: "Managing the Test Activities", short: "Test Management", examCount: 9 },
    6: { name: "Test Tools", short: "Test Tools", examCount: 2 },
  };

  const K_META = {
    K1: "Remember",
    K2: "Understand",
    K3: "Apply",
  };
  const K_LEVELS = ["K1", "K2", "K3"];
  const CHEVRON_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;

  // ==================== DATA LOADING ====================
  const EXAMS = Array.isArray(window.ISTQB_EXAMS) ? window.ISTQB_EXAMS : [];
  const ALL_QUESTIONS = [];
  const QUESTION_MAP = new Map();

  for (const exam of EXAMS) {
    for (const q of exam.questions) {
      const enriched = { ...q, setId: exam.setId, setTitle: exam.title };
      ALL_QUESTIONS.push(enriched);
      QUESTION_MAP.set(enriched.id, enriched);
    }
  }

  // ==================== PERSISTENT STATE ====================
  function defaultProgress() {
    return {
      theme: "light",
      soundEnabled: true,
      practiceMode: "study",
      stats: {},
      bookmarks: [],
      history: [],
    };
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultProgress();
      const parsed = JSON.parse(raw);
      return {
        ...defaultProgress(),
        ...parsed,
        stats: parsed.stats || {},
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
        history: Array.isArray(parsed.history) ? parsed.history : [],
      };
    } catch {
      return defaultProgress();
    }
  }

  let progress = loadProgress();

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.warn("Could not save progress:", e);
    }
  }

  function persistActiveSession() {
    if (!session) {
      localStorage.removeItem(ACTIVE_SESSION_KEY);
      return;
    }
    try {
      const snapshot = {
        id: session.id,
        title: session.title,
        mode: session.mode,
        setKey: session.setKey,
        index: session.index,
        navFilter: session.navFilter,
        shuffleOptions: session.shuffleOptions,
        timeLimitSec: session.timeLimitSec,
        elapsedSec: session.elapsedSec,
        timerHidden: session.timerHidden,
        savedAt: Date.now(),
        items: session.items.map((it) => ({
          qId: it.q.id,
          displayOptionKeys: it.displayOptions.map((o) => o.key),
          selected: it.selected,
          flagged: it.flagged,
          checked: it.checked,
        })),
      };
      localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(snapshot));
    } catch (e) {
      console.warn("Could not persist active session:", e);
    }
  }

  function loadSavedSession() {
    try {
      const raw = localStorage.getItem(ACTIVE_SESSION_KEY);
      if (!raw) return null;
      const snap = JSON.parse(raw);
      if (!snap || !Array.isArray(snap.items) || snap.items.length === 0) return null;
      return snap;
    } catch {
      return null;
    }
  }

  function clearSavedSession() {
    localStorage.removeItem(ACTIVE_SESSION_KEY);
  }

  // ==================== UI STATE ====================
  let currentView = "dashboard"; // "dashboard" | "quiz" | "results"
  let activeTab = "practice";    // "practice" | "progress" | "history"
  let customDrawerOpen = false;
  let session = null;
  let resultView = null;
  let timerHandle = null;
  let toastHandle = null;

  const builder = {
    chapters: new Set([1, 2, 3, 4, 5, 6]),
    kLevels: new Set(["K1", "K2", "K3"]),
    sets: new Set(["A", "B", "C", "D", "A-APP"]),
    status: "all",
    limit: 40,
  };

  // ==================== UTILITIES ====================
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInlineMd(text) {
    let html = escapeHtml(text);
    html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, "$1<em>$2</em>");
    return html;
  }

  function renderMarkdown(raw) {
    if (!raw) return "";
    const lines = String(raw).replace(/\r\n/g, "\n").split("\n");
    const out = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) {
        i++;
        continue;
      }

      if (line.trim().startsWith("```")) {
        const codeLines = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith("```")) {
          codeLines.push(lines[i]);
          i++;
        }
        i++;
        out.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
        continue;
      }

      if (
        line.includes("|") &&
        i + 1 < lines.length &&
        /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(lines[i + 1])
      ) {
        const parseRow = (r) => {
          let s = r.trim();
          if (s.startsWith("|")) s = s.slice(1);
          if (s.endsWith("|")) s = s.slice(0, -1);
          return s.split("|").map((c) => c.trim());
        };
        const headers = parseRow(line);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].includes("|") && lines[i].trim() !== "") {
          rows.push(parseRow(lines[i]));
          i++;
        }
        const thead = `<thead><tr>${headers.map((h) => `<th>${formatInlineMd(h)}</th>`).join("")}</tr></thead>`;
        const tbody = `<tbody>${rows
          .map((r) => `<tr>${headers.map((_, idx) => `<td>${formatInlineMd(r[idx] ?? "")}</td>`).join("")}</tr>`)
          .join("")}</tbody>`;
        out.push(`<div class="md-table-wrap"><table class="md-table">${thead}${tbody}</table></div>`);
        continue;
      }

      if (/^\s*([-•*])\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*([-•*])\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^\s*([-•*])\s+/, ""));
          i++;
        }
        out.push(`<ul>${items.map((it) => `<li>${formatInlineMd(it)}</li>`).join("")}</ul>`);
        continue;
      }

      const paraLines = [];
      while (
        i < lines.length &&
        lines[i].trim() !== "" &&
        !lines[i].trim().startsWith("```") &&
        !/^\s*([-•*])\s+/.test(lines[i]) &&
        !(
          lines[i].includes("|") &&
          i + 1 < lines.length &&
          /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(lines[i + 1])
        )
      ) {
        paraLines.push(lines[i]);
        i++;
      }
      out.push(`<p>${paraLines.map(formatInlineMd).join("<br/>")}</p>`);
    }
    return out.join("");
  }

  function stripMarkdownPreview(raw) {
    return String(raw || "")
      .replace(/```[\s\S]*?```/g, " [code] ")
      .replace(/\|[^\n]*\|/g, " ")
      .replace(/[*`_#]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function isCorrectSelection(selectedKeys, correctKeys) {
    if (!Array.isArray(selectedKeys) || selectedKeys.length !== correctKeys.length) return false;
    const set = new Set(selectedKeys);
    return correctKeys.every((k) => set.has(k));
  }

  function pctClass(pct) {
    if (pct === null || pct === undefined) return "neutral";
    if (pct >= 75) return "pass";
    if (pct >= 65) return "warn";
    return "fail";
  }

  function remapInlineOptionRefs(text, displayOptions) {
    if (!text) return "";
    const keyToDisp = new Map();
    displayOptions.forEach((opt, idx) => {
      keyToDisp.set(opt.key.toLowerCase(), (LETTERS[idx] || opt.key).toLowerCase());
    });
    return text.replace(/\b(option|answer|choice)\s+([a-e])\b/gi, (match, word, letter) => {
      const mapped = keyToDisp.get(letter.toLowerCase());
      if (!mapped) return match;
      const outLetter = letter === letter.toUpperCase() ? mapped.toUpperCase() : mapped;
      return `${word} ${outLetter}`;
    });
  }

  function splitRationale(raw, displayOptions) {
    const optKeys = new Set(displayOptions.map((o) => o.key));
    const lines = String(raw || "").replace(/\r\n/g, "\n").split("\n");
    const preLines = [];
    const perOptRaw = {};
    let currentKey = null;
    let inCode = false;

    for (const line of lines) {
      if (line.trim().startsWith("```")) inCode = !inCode;
      const m = inCode ? null : line.match(/^([a-e])\)\s*(.*)$/);
      if (m && optKeys.has(m[1]) && !(m[1] in perOptRaw)) {
        currentKey = m[1];
        perOptRaw[currentKey] = [m[2]];
      } else if (currentKey !== null) {
        perOptRaw[currentKey].push(line);
      } else {
        preLines.push(line);
      }
    }

    // Fallback if a rationale doesn't match per-option format
    if (Object.keys(perOptRaw).length === 0) {
      return {
        preamble: remapInlineOptionRefs(String(raw || "").trim(), displayOptions),
        perOption: {},
      };
    }

    let preamble = preLines.join("\n").trim();
    preamble = preamble.replace(/(?:^|\n)\s*(?:Thus|Therefore):?\s*$/i, "").trim();
    preamble = remapInlineOptionRefs(preamble, displayOptions);

    const perOption = {};
    for (const [k, chunkLines] of Object.entries(perOptRaw)) {
      let body = chunkLines.join("\n").trim();
      body = body.replace(/^(?:Is\s+not\s+correct|Is\s+correct|Incorrect|Correct)\.?\s*/i, "").trim();
      if (body) {
        perOption[k] = remapInlineOptionRefs(body, displayOptions);
      }
    }

    return { preamble, perOption };
  }

  function setCollapsibleOpen(el, open) {
    if (!el) return;
    el.classList.toggle("is-open", open);
    el.inert = !open;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    if (toastHandle) clearTimeout(toastHandle);
    toastHandle = setTimeout(() => {
      el.hidden = true;
    }, 2400);
  }

  function questionMatchesBuilder(q) {
    if (!builder.chapters.has(q.chapter)) return false;
    if (!builder.kLevels.has(q.kLevel)) return false;
    const setKey = q.setId === "A" && q.isAppendix ? "A-APP" : q.setId;
    if (!builder.sets.has(setKey)) return false;
    const st = progress.stats[q.id];
    if (builder.status === "unseen" && st && st.attempts > 0) return false;
    if (builder.status === "missed" && !(st && st.attempts > 0 && !st.lastCorrect)) return false;
    if (builder.status === "bookmarked" && !progress.bookmarks.includes(q.id)) return false;
    return true;
  }

  // ==================== SOUND ENGINE (WEB AUDIO API) ====================
  let audioCtx = null;

  function getAudioCtx() {
    if (!progress.soundEnabled) return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playTone({ freq, endFreq = null, type = "sine", duration = 0.08, volume = 0.06, delay = 0 }) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  function playClick() {
    playTone({ freq: 660, endFreq: 420, type: "triangle", duration: 0.028, volume: 0.04 });
  }

  function playSelect() {
    playTone({ freq: 520, endFreq: 640, type: "sine", duration: 0.036, volume: 0.05 });
  }

  function playCorrect() {
    playTone({ freq: 523.25, type: "triangle", duration: 0.11, volume: 0.075, delay: 0 });
    playTone({ freq: 659.25, type: "sine", duration: 0.16, volume: 0.08, delay: 0.065 });
  }

  function playWrong() {
    playTone({ freq: 210, endFreq: 175, type: "triangle", duration: 0.11, volume: 0.07, delay: 0 });
    playTone({ freq: 165, endFreq: 135, type: "triangle", duration: 0.15, volume: 0.075, delay: 0.075 });
  }

  function playResult(passed) {
    if (passed) {
      playTone({ freq: 523.25, type: "triangle", duration: 0.12, volume: 0.07, delay: 0 });
      playTone({ freq: 659.25, type: "triangle", duration: 0.12, volume: 0.075, delay: 0.08 });
      playTone({ freq: 783.99, type: "sine", duration: 0.22, volume: 0.08, delay: 0.16 });
    } else {
      playTone({ freq: 311.13, type: "triangle", duration: 0.14, volume: 0.06, delay: 0 });
      playTone({ freq: 261.63, type: "sine", duration: 0.22, volume: 0.06, delay: 0.11 });
    }
  }

  function applySoundUI() {
    const on = progress.soundEnabled !== false;
    document.querySelectorAll(".icon-sound-on").forEach((el) => {
      el.style.display = on ? "block" : "none";
    });
    document.querySelectorAll(".icon-sound-off").forEach((el) => {
      el.style.display = on ? "none" : "block";
    });
  }

  function toggleSound() {
    progress.soundEnabled = !progress.soundEnabled;
    saveProgress();
    applySoundUI();
    if (progress.soundEnabled) playSelect();
  }

  // ==================== THEME & MODALS ====================
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", progress.theme);
    const isDark = progress.theme === "dark";
    const metaTheme = document.getElementById("meta-theme-color");
    if (metaTheme) metaTheme.setAttribute("content", isDark ? "#0b1120" : "#f7f8fa");
    document.querySelectorAll(".icon-sun").forEach((el) => {
      el.style.display = isDark ? "none" : "block";
    });
    document.querySelectorAll(".icon-moon").forEach((el) => {
      el.style.display = isDark ? "block" : "none";
    });
  }

  function toggleTheme() {
    progress.theme = progress.theme === "dark" ? "light" : "dark";
    saveProgress();
    applyTheme();
  }

  function setBodyScrollLock() {
    const anyModal =
      !document.getElementById("lightbox").hidden ||
      !document.getElementById("shortcuts-modal").hidden ||
      !document.getElementById("confirm-modal").hidden;
    const navOpen = !!(currentView === "quiz" && session && session.mobileNavOpen);
    document.body.classList.toggle("modal-open", anyModal || navOpen);
  }

  const lb = { scale: 1, tx: 0, ty: 0 };

  function clampLightbox() {
    lb.scale = Math.min(4, Math.max(1, lb.scale));
    const frame = document.getElementById("lightbox-frame");
    if (!frame || lb.scale <= 1.001) {
      lb.scale = 1;
      lb.tx = 0;
      lb.ty = 0;
      return;
    }
    const maxX = (frame.offsetWidth * (lb.scale - 1)) / 2 + 40;
    const maxY = (frame.offsetHeight * (lb.scale - 1)) / 2 + 40;
    lb.tx = Math.min(maxX, Math.max(-maxX, lb.tx));
    lb.ty = Math.min(maxY, Math.max(-maxY, lb.ty));
  }

  function applyLightboxTransform(animate = false) {
    clampLightbox();
    const frame = document.getElementById("lightbox-frame");
    const resetBtn = document.getElementById("lightbox-reset");
    if (!frame) return;
    frame.classList.toggle("is-animating", animate);
    frame.classList.toggle("is-zoomed", lb.scale > 1.01);
    frame.style.transform = `translate3d(${lb.tx}px, ${lb.ty}px, 0) scale(${lb.scale})`;
    if (resetBtn) resetBtn.hidden = lb.scale <= 1.01;
  }

  function resetLightboxZoom(animate = true) {
    lb.scale = 1;
    lb.tx = 0;
    lb.ty = 0;
    applyLightboxTransform(animate);
  }

  function openLightbox(src) {
    document.getElementById("lightbox-img").src = src;
    document.getElementById("lightbox").hidden = false;
    resetLightboxZoom(false);
    setBodyScrollLock();
  }

  function closeModals() {
    document.getElementById("lightbox").hidden = true;
    document.getElementById("shortcuts-modal").hidden = true;
    document.getElementById("confirm-modal").hidden = true;
    setBodyScrollLock();
  }

  function showConfirm({ title, bodyHtml, okLabel = "Continue", okClass = "btn-primary", onConfirm }) {
    document.getElementById("confirm-title").textContent = title;
    document.getElementById("confirm-body").innerHTML = bodyHtml;
    const okBtn = document.getElementById("confirm-ok");
    okBtn.textContent = okLabel;
    okBtn.className = `btn ${okClass}`;
    const modal = document.getElementById("confirm-modal");
    modal.hidden = false;
    setBodyScrollLock();
    okBtn.onclick = () => {
      modal.hidden = true;
      setBodyScrollLock();
      onConfirm();
    };
  }

  // ==================== SESSION ENGINE ====================
  function stopTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function startTimerLoop() {
    stopTimer();
    timerHandle = setInterval(() => {
      if (!session || currentView !== "quiz") {
        stopTimer();
        return;
      }
      session.elapsedSec++;
      if (session.mode === "exam" && session.timeLimitSec > 0) {
        session.remainingSec = Math.max(0, session.timeLimitSec - session.elapsedSec);
        if (session.remainingSec === 180 && session.timerHidden) {
          session.timerHidden = false;
          renderQuiz();
          showToast("3 minutes remaining");
          return;
        }
        updateTimerDom();
        if (session.remainingSec <= 0) {
          stopTimer();
          finishSession(true);
          return;
        }
      } else {
        updateTimerDom();
      }
      if (session.elapsedSec % 5 === 0) persistActiveSession();
    }, 1000);
  }

  function startSession({ title, mode, questions, timeLimitSec = 0, shuffleOptions = true, setKey = null }) {
    if (!questions.length) {
      showToast("No questions match your current filters");
      return;
    }
    stopTimer();
    session = {
      id: "sess_" + Date.now(),
      title,
      mode,
      setKey,
      items: questions.map((q) => ({
        q,
        displayOptions: shuffleOptions ? shuffle(q.options) : q.options.slice(),
        selected: [],
        flagged: false,
        checked: false,
      })),
      index: 0,
      navFilter: "all",
      mobileNavOpen: false,
      menuOpen: false,
      shuffleOptions,
      timeLimitSec,
      remainingSec: timeLimitSec,
      elapsedSec: 0,
      timerHidden: !(mode === "exam" && timeLimitSec > 0),
    };

    currentView = "quiz";
    persistActiveSession();
    startTimerLoop();
    render();
    window.scrollTo(0, 0);
  }

  function resumeSavedSession() {
    const snap = loadSavedSession();
    if (!snap) return;
    const restoredItems = snap.items
      .map((it) => {
        const q = QUESTION_MAP.get(it.qId);
        if (!q) return null;
        const optMap = new Map(q.options.map((o) => [o.key, o]));
        const displayOptions = Array.isArray(it.displayOptionKeys)
          ? it.displayOptionKeys.map((k) => optMap.get(k)).filter(Boolean)
          : q.options.slice();
        return {
          q,
          displayOptions: displayOptions.length === q.options.length ? displayOptions : q.options.slice(),
          selected: Array.isArray(it.selected) ? it.selected : [],
          flagged: !!it.flagged,
          checked: !!it.checked,
        };
      })
      .filter(Boolean);

    if (!restoredItems.length) {
      clearSavedSession();
      render();
      return;
    }

    const elapsed = Number(snap.elapsedSec) || 0;
    const limit = Number(snap.timeLimitSec) || 0;
    session = {
      id: snap.id || "sess_" + Date.now(),
      title: snap.title || "Resumed Session",
      mode: snap.mode === "study" ? "study" : "exam",
      setKey: snap.setKey || null,
      items: restoredItems,
      index: Math.min(Math.max(0, Number(snap.index) || 0), restoredItems.length - 1),
      navFilter: snap.navFilter || "all",
      mobileNavOpen: false,
      menuOpen: false,
      shuffleOptions: !!snap.shuffleOptions,
      timeLimitSec: limit,
      remainingSec: limit > 0 ? Math.max(1, limit - elapsed) : 0,
      elapsedSec: elapsed,
      timerHidden: typeof snap.timerHidden === "boolean" ? snap.timerHidden : !(snap.mode === "exam" && limit > 0),
    };

    currentView = "quiz";
    startTimerLoop();
    render();
    window.scrollTo(0, 0);
  }

  function updateTimerDom() {
    const el = document.getElementById("quiz-timer");
    if (!el || !session) return;
    el.classList.remove("warn", "danger");
    if (session.mode === "exam" && session.timeLimitSec > 0) {
      el.textContent = formatTime(session.remainingSec);
      if (session.remainingSec <= 180) el.classList.add("danger");
      else if (session.remainingSec <= 600) el.classList.add("warn");
    } else {
      el.textContent = formatTime(session.elapsedSec);
    }
  }

  function recordQuestionResult(qId, correct) {
    const cur = progress.stats[qId] || { attempts: 0, correct: 0, lastCorrect: false, lastSeen: 0 };
    cur.attempts += 1;
    if (correct) cur.correct += 1;
    cur.lastCorrect = correct;
    cur.lastSeen = Date.now();
    progress.stats[qId] = cur;
  }

  function openResultsView(attempt) {
    const expanded = new Set();
    attempt.items.forEach((it, idx) => {
      if (!it.correct || attempt.items.length <= 8) expanded.add(idx);
    });
    resultView = {
      attempt,
      filter: "all",
      chapterFilter: "all",
      expanded,
    };
    currentView = "results";
    render();
    window.scrollTo(0, 0);
  }

  function finishSession(timedOut = false) {
    if (!session) return;
    stopTimer();

    let score = 0;
    const total = session.items.length;
    const recordItems = session.items.map((item) => {
      const ok = isCorrectSelection(item.selected, item.q.correctAnswers);
      if (ok) score += item.q.points || 1;
      if (session.mode === "exam" || item.selected.length > 0) {
        if (!(session.mode === "study" && item.checked)) {
          recordQuestionResult(item.q.id, ok);
        }
      }
      return {
        qId: item.q.id,
        selected: item.selected.slice(),
        flagged: item.flagged,
        correct: ok,
        displayOptionKeys: item.displayOptions.map((o) => o.key),
      };
    });

    const pct = total > 0 ? Math.round((score / total) * 1000) / 10 : 0;
    const passMark = Math.ceil(total * PASS_RATE);
    const passed = score >= passMark;

    const attempt = {
      id: session.id,
      title: session.title,
      mode: session.mode,
      setKey: session.setKey,
      date: new Date().toISOString(),
      total,
      score,
      passMark,
      pct,
      passed,
      timedOut,
      elapsedSec: session.elapsedSec,
      shuffleOptions: session.shuffleOptions,
      items: recordItems,
    };

    progress.history.unshift(attempt);
    if (progress.history.length > 40) progress.history.length = 40;
    saveProgress();

    session = null;
    clearSavedSession();
    playResult(passed);
    openResultsView(attempt);
  }

  function activePracticeMode() {
    return progress.practiceMode === "exam" ? "exam" : "study";
  }

  function examTimeSecForCount(count) {
    return Math.max(1, count) * 90;
  }

  function startCustomOrWeightedExam() {
    const mode = activePracticeMode();
    const isDefaultAll =
      builder.chapters.size === 6 &&
      builder.kLevels.size === 3 &&
      builder.sets.size === 5 &&
      builder.status === "all" &&
      builder.limit === 40;

    let qs;
    if (isDefaultAll) {
      const chosen = [];
      for (const [chStr, ch] of Object.entries(CHAPTERS)) {
        const pool = shuffle(ALL_QUESTIONS.filter((q) => q.chapter === Number(chStr)));
        chosen.push(...pool.slice(0, ch.examCount));
      }
      qs = shuffle(chosen);
    } else {
      qs = shuffle(ALL_QUESTIONS.filter(questionMatchesBuilder)).slice(0, builder.limit);
    }

    startSession({
      title: `Custom Set (${qs.length})`,
      mode,
      questions: qs,
      timeLimitSec: mode === "exam" ? examTimeSecForCount(qs.length) : 0,
      setKey: isDefaultAll ? "MOCK" : null,
    });
  }

  function startMissedDrill() {
    const mode = activePracticeMode();
    const missed = ALL_QUESTIONS.filter((q) => {
      const st = progress.stats[q.id];
      return st && st.attempts > 0 && !st.lastCorrect;
    });
    if (!missed.length) return;
    startSession({
      title: `Missed Questions (${missed.length})`,
      mode,
      questions: shuffle(missed),
      timeLimitSec: mode === "exam" ? examTimeSecForCount(missed.length) : 0,
    });
  }

  function startSavedDrill() {
    const mode = activePracticeMode();
    const saved = ALL_QUESTIONS.filter((q) => progress.bookmarks.includes(q.id));
    if (!saved.length) return;
    startSession({
      title: `Saved Questions (${saved.length})`,
      mode,
      questions: shuffle(saved),
      timeLimitSec: mode === "exam" ? examTimeSecForCount(saved.length) : 0,
    });
  }

  // ==================== STATS HELPERS ====================
  function computeStats() {
    let seen = 0;
    let mastered = 0;
    const chStats = {};
    for (let c = 1; c <= 6; c++) chStats[c] = { total: 0, seen: 0, mastered: 0 };
    const kStats = {};
    for (const k of K_LEVELS) kStats[k] = { total: 0, seen: 0, mastered: 0 };

    for (const q of ALL_QUESTIONS) {
      chStats[q.chapter].total++;
      if (kStats[q.kLevel]) kStats[q.kLevel].total++;
      const st = progress.stats[q.id];
      if (st && st.attempts > 0) {
        seen++;
        chStats[q.chapter].seen++;
        if (kStats[q.kLevel]) kStats[q.kLevel].seen++;
        if (st.lastCorrect) {
          mastered++;
          chStats[q.chapter].mastered++;
          if (kStats[q.kLevel]) kStats[q.kLevel].mastered++;
        }
      }
    }
    const missed = seen - mastered;
    const accuracy = seen > 0 ? Math.round((mastered / seen) * 100) : null;
    return { total: ALL_QUESTIONS.length, seen, mastered, missed, accuracy, chStats, kStats };
  }

  function bestAttemptForSet(setKey) {
    const matches = progress.history.filter((h) => h.setKey === setKey);
    if (!matches.length) return null;
    return matches.reduce((best, cur) => (cur.pct > best.pct ? cur : best), matches[0]);
  }

  // ==================== RENDER: PRACTICE TAB ====================
  function renderPracticeTab() {
    const stats = computeStats();
    const savedSnap = loadSavedSession();
    const filteredQs = ALL_QUESTIONS.filter(questionMatchesBuilder);
    const missedCount = stats.missed;
    const savedCount = ALL_QUESTIONS.filter((q) => progress.bookmarks.includes(q.id)).length;

    const sets = EXAMS.map((ex) => ({
      key: ex.setId,
      title: `Sample Set ${ex.setId}`,
      questions: ex.questions.filter((q) => !q.isAppendix).map((q) => QUESTION_MAP.get(q.id)),
    }));

    const appendixQs = ALL_QUESTIONS.filter((q) => q.setId === "A" && q.isAppendix);
    if (appendixQs.length) {
      sets.push({
        key: "A-APP",
        title: "Set A — Appendix",
        questions: appendixQs,
      });
    }

    const totalPool = ALL_QUESTIONS.length;
    const limitChoices = [10, 20, 40, 60, totalPool];
    const mode = activePracticeMode();
    const isExam = mode === "exam";
    const sessionCount = Math.min(builder.limit, filteredQs.length);
    const customSummary = (() => {
      const parts = [];
      if (builder.chapters.size === 6) {
        parts.push("All chapters");
      } else if (builder.chapters.size === 0) {
        parts.push("No chapters");
      } else if (builder.chapters.size === 1) {
        const ch = Array.from(builder.chapters)[0];
        parts.push(`Ch ${ch}: ${CHAPTERS[ch].short}`);
      } else {
        const sorted = Array.from(builder.chapters).sort((a, b) => a - b);
        parts.push(`Ch ${sorted.join(", ")}`);
      }

      const setOrder = ["A", "B", "C", "D", "A-APP"];
      if (builder.sets.size === 5) {
        parts.push("All sets");
      } else if (builder.sets.size === 0) {
        parts.push("No sets");
      } else {
        const chosen = setOrder.filter((s) => builder.sets.has(s)).map((s) => (s === "A-APP" ? "Appendix" : "Set " + s));
        parts.push(chosen.join(", "));
      }

      if (builder.kLevels.size === 0) {
        parts.push("No K-levels");
      } else if (builder.kLevels.size < 3) {
        const ks = K_LEVELS.filter((k) => builder.kLevels.has(k));
        parts.push(ks.join(", "));
      }

      if (builder.status !== "all") {
        const labels = { unseen: "Unseen", missed: "Missed", bookmarked: "Saved" };
        parts.push(labels[builder.status] || builder.status);
      }

      parts.push(`${sessionCount} ${sessionCount === 1 ? "Q" : "Qs"}`);
      return parts.join(" · ");
    })();

    const html = `
      <div class="practice-wrap">
        ${
          savedSnap
            ? `<div class="resume-bar">
                <div class="resume-bar-text">
                  <strong>In progress:</strong> ${escapeHtml(savedSnap.title)} · Q ${Math.min((savedSnap.index || 0) + 1, savedSnap.items.length)}/${savedSnap.items.length}
                  ${savedSnap.mode === "exam" && savedSnap.timeLimitSec > 0 ? ` · ${formatTime(Math.max(0, savedSnap.timeLimitSec - (savedSnap.elapsedSec || 0)))} left` : ""}
                </div>
                <div class="resume-bar-actions" style="display:flex;gap:8px;">
                  <button class="btn btn-primary btn-sm" id="btn-resume-session" type="button">Resume</button>
                  <button class="btn btn-secondary btn-sm" id="btn-discard-session" type="button">Discard</button>
                </div>
              </div>`
            : ""
        }

        <div class="mode-bar">
          <div class="main-nav" role="group" aria-label="Practice mode">
            <button class="nav-tab ${!isExam ? "active" : ""}" data-set-mode="study" type="button">Study</button>
            <button class="nav-tab ${isExam ? "active" : ""}" data-set-mode="exam" type="button">Exam</button>
          </div>
        </div>

        <section class="sets-grid">
          <div class="card set-card custom-card">
            <div>
              <div class="custom-card-top">
                <h2 class="set-card-title">Custom Set</h2>
                <div class="custom-card-controls">
                  <span class="select-wrap">
                    <select class="select-control sm" id="select-limit" aria-label="Question limit" title="Question limit">
                      ${limitChoices
                        .map((n) => `<option value="${n}" ${builder.limit === n ? "selected" : ""}>${n === totalPool ? "All (" + filteredQs.length + ")" : n + " Qs"}</option>`)
                        .join("")}
                    </select>
                    <span class="select-chevron" aria-hidden="true">${CHEVRON_SVG}</span>
                  </span>
                  <button class="btn btn-secondary btn-sm" id="btn-toggle-drawer" type="button" aria-expanded="${customDrawerOpen}">
                    <span>Edit</span>
                    <span class="review-chevron ${customDrawerOpen ? "is-open" : ""}" aria-hidden="true">${CHEVRON_SVG}</span>
                  </button>
                </div>
              </div>
              <div class="set-card-meta">${escapeHtml(customSummary)}</div>
            </div>

            <div class="collapsible ${customDrawerOpen ? "is-open" : ""}" id="custom-drawer" ${customDrawerOpen ? "" : "inert"}>
              <div class="collapsible-inner">
                <div class="custom-drawer-body">
                  <div class="filter-group">
                    <div class="filter-label-row">
                      <span class="filter-label">Chapters</span>
                      <label class="select-all-toggle">
                        <span>Select All</span>
                        <input type="checkbox" id="chk-ch-all" ${builder.chapters.size === 6 ? "checked" : ""} />
                      </label>
                    </div>
                    <div class="pill-row">
                      ${Object.entries(CHAPTERS)
                        .map(
                          ([num, ch]) => `
                        <button type="button" class="pill ${builder.chapters.has(Number(num)) ? "active" : ""}" data-filter-chapter="${num}">
                          Ch ${num}: ${escapeHtml(ch.short)}
                        </button>`
                        )
                        .join("")}
                    </div>
                  </div>

                  <div class="filter-group">
                    <div class="filter-label-row"><span class="filter-label">Sets</span></div>
                    <div class="pill-row">
                      ${["A", "B", "C", "D", "A-APP"]
                        .map(
                          (s) => `
                        <button type="button" class="pill ${builder.sets.has(s) ? "active" : ""}" data-filter-set="${s}">
                          ${s === "A-APP" ? "Appendix" : "Set " + s}
                        </button>`
                        )
                        .join("")}
                    </div>
                  </div>

                  <div class="filter-group">
                    <div class="filter-label-row"><span class="filter-label">K-Level</span></div>
                    <div class="pill-row">
                      ${K_LEVELS.map(
                        (k) => `
                        <button type="button" class="pill ${builder.kLevels.has(k) ? "active" : ""}" data-filter-k="${k}">
                          ${k}
                        </button>`
                      ).join("")}
                    </div>
                  </div>

                  <div class="filter-group">
                    <div class="filter-label-row"><span class="filter-label">Status</span></div>
                    <div class="pill-row">
                      ${[
                        ["all", "All"],
                        ["unseen", "Unseen"],
                        ["missed", "Missed"],
                        ["bookmarked", "Saved"],
                      ]
                        .map(
                          ([val, label]) => `
                        <button type="button" class="pill ${builder.status === val ? "active" : ""}" data-filter-status="${val}">
                          ${label}
                        </button>`
                        )
                        .join("")}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="set-card-actions">
              <button class="btn btn-primary btn-sm" id="btn-custom-start" type="button" ${filteredQs.length === 0 ? "disabled" : ""}>Start</button>
            </div>
          </div>

          ${
            missedCount > 0
              ? `<div class="card set-card">
                  <div>
                    <h2 class="set-card-title">Missed Questions</h2>
                    <div class="set-card-meta">${missedCount} ${missedCount === 1 ? "Q" : "Qs"}</div>
                  </div>
                  <div class="set-card-actions">
                    <button class="btn btn-primary btn-sm" id="btn-start-missed" type="button">Start</button>
                  </div>
                </div>`
              : ""
          }

          ${
            savedCount > 0
              ? `<div class="card set-card">
                  <div>
                    <h2 class="set-card-title">Saved Questions</h2>
                    <div class="set-card-meta">${savedCount} ${savedCount === 1 ? "Q" : "Qs"}</div>
                  </div>
                  <div class="set-card-actions">
                    <button class="btn btn-primary btn-sm" id="btn-start-saved" type="button">Start</button>
                  </div>
                </div>`
              : ""
          }

          ${sets
            .map((s) => {
              const best = bestAttemptForSet(s.key);
              const seenCount = s.questions.filter((q) => progress.stats[q.id]?.attempts > 0).length;
              const bestStr = best
                ? `<span class="${best.passed ? "text-pass" : "text-fail"}">Best ${best.pct}%</span>`
                : `Best —`;
              return `
              <div class="card set-card">
                <div>
                  <h2 class="set-card-title">${escapeHtml(s.title)}</h2>
                  <div class="set-card-meta">${s.questions.length} Qs · ${seenCount} seen · ${bestStr}</div>
                </div>
                <div class="set-card-actions">
                  <button class="btn btn-primary btn-sm" data-launch-set="${s.key}" type="button">Start</button>
                </div>
              </div>`;
            })
            .join("")}
        </section>
      </div>
    `;

    const main = document.getElementById("main-view");
    main.innerHTML = html;

    const resumeBtn = document.getElementById("btn-resume-session");
    if (resumeBtn) resumeBtn.onclick = resumeSavedSession;
    const discardBtn = document.getElementById("btn-discard-session");
    if (discardBtn) {
      discardBtn.onclick = () => {
        showConfirm({
          title: "Discard Saved Session?",
          bodyHtml: "<p>Your in-progress answers for this session will be deleted.</p>",
          okLabel: "Discard",
          okClass: "btn-danger",
          onConfirm: () => {
            clearSavedSession();
            render();
          },
        });
      };
    }

    const missedBtn = document.getElementById("btn-start-missed");
    if (missedBtn) missedBtn.onclick = startMissedDrill;
    const savedBtn = document.getElementById("btn-start-saved");
    if (savedBtn) savedBtn.onclick = startSavedDrill;
    document.getElementById("btn-custom-start").onclick = startCustomOrWeightedExam;
    document.getElementById("btn-toggle-drawer").onclick = (e) => {
      customDrawerOpen = !customDrawerOpen;
      const btn = e.currentTarget;
      const drawer = document.getElementById("custom-drawer");
      setCollapsibleOpen(drawer, customDrawerOpen);
      btn.setAttribute("aria-expanded", String(customDrawerOpen));
      const chev = btn.querySelector(".review-chevron");
      if (chev) chev.classList.toggle("is-open", customDrawerOpen);
    };
    document.getElementById("select-limit").onchange = (e) => {
      builder.limit = Number(e.target.value);
      renderPracticeTab();
    };

    main.querySelectorAll("[data-set-mode]").forEach((btn) => {
      btn.onclick = () => {
        progress.practiceMode = btn.getAttribute("data-set-mode");
        saveProgress();
        renderPracticeTab();
      };
    });

    main.querySelectorAll("[data-launch-set]").forEach((btn) => {
      btn.onclick = () => {
        const key = btn.getAttribute("data-launch-set");
        const mode = activePracticeMode();
        const found = sets.find((s) => s.key === key);
        if (!found) return;
        startSession({
          title: found.title,
          mode,
          questions: shuffle(found.questions),
          timeLimitSec: mode === "exam" ? examTimeSecForCount(found.questions.length) : 0,
          setKey: key,
        });
      };
    });

    const chkAll = document.getElementById("chk-ch-all");
    if (chkAll) {
      chkAll.indeterminate = builder.chapters.size > 0 && builder.chapters.size < 6;
      chkAll.onchange = () => {
        builder.chapters = chkAll.checked ? new Set([1, 2, 3, 4, 5, 6]) : new Set();
        renderPracticeTab();
      };
    }
    main.querySelectorAll("[data-filter-chapter]").forEach((b) => {
      b.onclick = () => {
        const ch = Number(b.getAttribute("data-filter-chapter"));
        builder.chapters.has(ch) ? builder.chapters.delete(ch) : builder.chapters.add(ch);
        renderPracticeTab();
      };
    });
    main.querySelectorAll("[data-filter-k]").forEach((b) => {
      b.onclick = () => {
        const k = b.getAttribute("data-filter-k");
        builder.kLevels.has(k) ? builder.kLevels.delete(k) : builder.kLevels.add(k);
        renderPracticeTab();
      };
    });
    main.querySelectorAll("[data-filter-set]").forEach((b) => {
      b.onclick = () => {
        const s = b.getAttribute("data-filter-set");
        builder.sets.has(s) ? builder.sets.delete(s) : builder.sets.add(s);
        renderPracticeTab();
      };
    });
    main.querySelectorAll("[data-filter-status]").forEach((b) => {
      b.onclick = () => {
        builder.status = b.getAttribute("data-filter-status");
        renderPracticeTab();
      };
    });
  }

  // ==================== RENDER: PROGRESS TAB ====================
  function renderProgressTab() {
    const stats = computeStats();
    const examsTaken = progress.history.filter((h) => h.mode === "exam");
    const examsPassed = examsTaken.filter((h) => h.passed).length;

    const html = `
      <section class="kpi-strip">
        <div class="card kpi-tile">
          <div class="kpi-label">Accuracy</div>
          <div class="kpi-value ${stats.accuracy === null ? "" : stats.accuracy >= 65 ? "text-pass" : "text-fail"}">
            ${stats.accuracy !== null ? stats.accuracy + "%" : "—"}
          </div>
        </div>
        <div class="card kpi-tile">
          <div class="kpi-label">Seen</div>
          <div class="kpi-value">${stats.seen} / ${stats.total}</div>
        </div>
        <div class="card kpi-tile">
          <div class="kpi-label">Missed</div>
          <div class="kpi-value ${stats.missed > 0 ? "text-warn" : ""}">${stats.missed}</div>
          ${progress.bookmarks.length ? `<div class="kpi-sub">${progress.bookmarks.length} saved</div>` : ""}
        </div>
        <div class="card kpi-tile">
          <div class="kpi-label">Exams Passed</div>
          <div class="kpi-value">${examsPassed} / ${examsTaken.length}</div>
        </div>
      </section>

      <section class="two-col">
        <div class="card">
          <h2 class="panel-title">
            <span>Chapters</span>
            <span class="panel-hint">Click any row to drill</span>
          </h2>
          <div class="bar-list">
            ${Object.entries(CHAPTERS)
              .map(([num, ch]) => {
                const s = stats.chStats[Number(num)];
                const pct = s.seen > 0 ? Math.round((s.mastered / s.seen) * 100) : null;
                return `
                <button class="bar-btn" type="button" data-drill-ch="${num}" title="Study Chapter ${num} questions">
                  <div class="bar-row-head">
                    <span class="bar-row-title">Ch ${num}: ${escapeHtml(ch.name)}</span>
                    <span class="bar-row-stat">${pct !== null ? `${pct}% (${s.mastered}/${s.seen})` : `0/${s.total}`}</span>
                  </div>
                  <div class="bar-track">
                    <div class="bar-fill ${pctClass(pct)}" style="width:${pct ?? 0}%"></div>
                  </div>
                </button>`;
              })
              .join("")}
          </div>
        </div>

        <div class="card">
          <h2 class="panel-title">
            <span>K-Levels</span>
            <span class="panel-hint">Click to drill</span>
          </h2>
          <div class="bar-list">
            ${K_LEVELS.map((k) => {
              const s = stats.kStats[k];
              const pct = s.seen > 0 ? Math.round((s.mastered / s.seen) * 100) : null;
              return `
              <button class="bar-btn" type="button" data-drill-k="${k}" title="Study ${k} (${K_META[k]}) questions">
                <div class="bar-row-head">
                  <span class="bar-row-title">${k} · ${K_META[k]}</span>
                  <span class="bar-row-stat">${pct !== null ? `${pct}% (${s.mastered}/${s.seen})` : `0/${s.total}`}</span>
                </div>
                <div class="bar-track">
                  <div class="bar-fill ${pctClass(pct)}" style="width:${pct ?? 0}%"></div>
                </div>
              </button>`;
            }).join("")}
          </div>
        </div>
      </section>
    `;

    const main = document.getElementById("main-view");
    main.innerHTML = html;

    main.querySelectorAll("[data-drill-ch]").forEach((btn) => {
      btn.onclick = () => {
        const ch = Number(btn.getAttribute("data-drill-ch"));
        const qs = shuffle(ALL_QUESTIONS.filter((q) => q.chapter === ch));
        startSession({ title: `Ch ${ch}: ${CHAPTERS[ch].short}`, mode: "study", questions: qs });
      };
    });

    main.querySelectorAll("[data-drill-k]").forEach((btn) => {
      btn.onclick = () => {
        const k = btn.getAttribute("data-drill-k");
        const qs = shuffle(ALL_QUESTIONS.filter((q) => q.kLevel === k));
        startSession({ title: `${k} · ${K_META[k]}`, mode: "study", questions: qs });
      };
    });
  }

  // ==================== RENDER: HISTORY TAB ====================
  function renderHistoryTab() {
    const html = `
      <section class="card">
        ${
          progress.history.length === 0
            ? `<p class="empty-state-text">No completed sessions yet.</p>`
            : `<div class="data-table-wrap">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Session</th>
                      <th>Mode</th>
                      <th>Score</th>
                      <th>Time</th>
                      <th>Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${progress.history
                      .map((h, idx) => {
                        const dateStr = new Date(h.date).toLocaleString([], {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        });
                        const modeLabel = h.mode === "exam" ? "Exam" : "Study";
                        return `
                      <tr data-open-history="${idx}" tabindex="0">
                        <td class="hist-desktop-only">${dateStr}</td>
                        <td class="hist-title"><strong>${escapeHtml(h.title)}</strong></td>
                        <td class="hist-desktop-only" style="color:var(--text-muted)">${modeLabel}</td>
                        <td class="hist-desktop-only"><strong>${h.score}/${h.total}</strong> (${h.pct}%)</td>
                        <td class="hist-desktop-only">${formatTime(h.elapsedSec)}</td>
                        <td class="hist-result ${h.passed ? "text-pass" : "text-fail"}">${h.passed ? "Pass" : "Fail"}</td>
                        <td class="hist-meta">${dateStr} · ${modeLabel} · ${h.score}/${h.total} (${h.pct}%) · ${formatTime(h.elapsedSec)}</td>
                      </tr>`;
                      })
                      .join("")}
                  </tbody>
                </table>
              </div>`
        }
      </section>

      <div class="data-utils">
        <button class="btn btn-secondary btn-sm" id="btn-export-progress" type="button">Export JSON</button>
        <button class="btn btn-secondary btn-sm" id="btn-import-progress" type="button">Import JSON</button>
        <input type="file" id="input-import-progress" accept=".json" hidden />
        <button class="btn btn-ghost btn-sm" id="btn-reset-progress" type="button" style="color:var(--danger);">Reset Progress</button>
      </div>
    `;

    const main = document.getElementById("main-view");
    main.innerHTML = html;

    main.querySelectorAll("[data-open-history]").forEach((row) => {
      const open = () => {
        const idx = Number(row.getAttribute("data-open-history"));
        openResultsView(progress.history[idx]);
      };
      row.onclick = open;
      row.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      };
    });

    document.getElementById("btn-export-progress").onclick = () => {
      const blob = new Blob([JSON.stringify(progress, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `istqb-ctfl-progress-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    };

    document.getElementById("btn-import-progress").onclick = () => {
      document.getElementById("input-import-progress").click();
    };

    document.getElementById("input-import-progress").onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || typeof parsed.stats !== "object") throw new Error("Invalid");
          progress = { ...defaultProgress(), ...parsed };
          saveProgress();
          applyTheme();
          render();
          showToast("Progress imported");
        } catch {
          showToast("Invalid progress JSON file");
        }
      };
      reader.readAsText(file);
    };

    document.getElementById("btn-reset-progress").onclick = () => {
      showConfirm({
        title: "Reset All Progress?",
        bodyHtml: "<p>This clears all progress stats, saved questions, and session history in this browser.</p>",
        okLabel: "Reset",
        okClass: "btn-danger",
        onConfirm: () => {
          const theme = progress.theme;
          progress = defaultProgress();
          progress.theme = theme;
          clearSavedSession();
          saveProgress();
          render();
          showToast("Progress cleared");
        },
      });
    };
  }

  // ==================== QUIZ ACTIONS ====================
  function toggleOption(origKey) {
    if (!session) return;
    const item = session.items[session.index];
    if (session.mode === "study" && item.checked) return;

    const selectCount = item.q.selectCount || 1;

    if (selectCount === 1) {
      item.selected = [origKey];
    } else {
      const idx = item.selected.indexOf(origKey);
      if (idx >= 0) {
        item.selected.splice(idx, 1);
      } else if (item.selected.length >= selectCount) {
        // Block silent drop — inform candidate clearly!
        const banner = document.getElementById("select-banner");
        if (banner) {
          banner.classList.add("shake");
          setTimeout(() => banner.classList.remove("shake"), 650);
        }
        showToast(`Max ${selectCount} selected — deselect one first`);
        return;
      } else {
        item.selected.push(origKey);
      }
    }

    // Study mode: reveal answer & rationale immediately once required selections are made
    if (session.mode === "study" && item.selected.length === selectCount) {
      item.checked = true;
      item.expandedOpts = item.selected.slice();
      const ok = isCorrectSelection(item.selected, item.q.correctAnswers);
      recordQuestionResult(item.q.id, ok);
      saveProgress();
      if (ok) playCorrect();
      else playWrong();
    } else {
      playSelect();
    }

    persistActiveSession();
    renderQuiz();
  }

  function toggleBookmarkInQuiz(qId) {
    const idx = progress.bookmarks.indexOf(qId);
    if (idx >= 0) progress.bookmarks.splice(idx, 1);
    else progress.bookmarks.push(qId);
    saveProgress();
    renderQuiz();
  }

  function navigateToQuestion(newIdx) {
    if (!session) return;
    if (newIdx < 0 || newIdx >= session.items.length) return;
    session.index = newIdx;
    session.mobileNavOpen = false;
    session.menuOpen = false;
    persistActiveSession();
    renderQuiz();
    window.scrollTo(0, 0);
  }

  function promptSubmitSession() {
    if (!session) return;
    const incomplete = session.items.filter((it) => it.selected.length < (it.q.selectCount || 1)).length;
    const flagged = session.items.filter((it) => it.flagged).length;
    showConfirm({
      title: session.mode === "exam" ? "Submit Exam?" : "Finish Session?",
      bodyHtml: `
        <p>Answered <strong>${session.items.length - incomplete} of ${session.items.length}</strong>${flagged ? ` · <strong>${flagged}</strong> flagged` : ""}.</p>
        ${incomplete > 0 ? `<p class="text-warn">${incomplete} question${incomplete > 1 ? "s" : ""} unanswered or incomplete.</p>` : ""}
      `,
      okLabel: session.mode === "exam" ? "Submit" : "Finish",
      okClass: "btn-primary",
      onConfirm: () => finishSession(false),
    });
  }

  // ==================== RENDER: FOCUSED QUIZ RUNNER ====================
  function renderQuiz() {
    if (!session) return;
    const prevNavGrid = document.querySelector(".nav-grid");
    const savedNavScroll = prevNavGrid ? prevNavGrid.scrollTop : 0;

    const item = session.items[session.index];
    const q = item.q;
    const total = session.items.length;
    const selectCount = q.selectCount || 1;
    const answeredCount = session.items.filter((it) => it.selected.length === (it.q.selectCount || 1)).length;
    const leftCount = total - answeredCount;
    const flaggedCount = session.items.filter((it) => it.flagged).length;
    const isBookmarked = progress.bookmarks.includes(q.id);
    const showFeedback = session.mode === "study" && item.checked;
    const submitLabel = session.mode === "exam" ? "Submit" : "Finish";

    const navIndices = session.items
      .map((it, idx) => ({ it, idx }))
      .filter(({ it }) => {
        if (session.navFilter === "left") return it.selected.length < (it.q.selectCount || 1);
        if (session.navFilter === "flagged") return it.flagged;
        return true;
      });

    const parsedRationale = showFeedback ? splitRationale(q.rationale, item.displayOptions) : null;
    const hasSharedRationale = !!(parsedRationale && (parsedRationale.preamble || q.rationaleImage));
    const isExamMode = session.mode === "exam";
    const showTimer = isExamMode && !session.timerHidden;

    const flagSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="${item.flagged ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`;
    const saveSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="${isBookmarked ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;

    const headerHtml = `
      <header class="quiz-header">
        <div class="quiz-header-inner">
          <div class="quiz-header-left">
            <button class="icon-btn" id="btn-quit-session" type="button" title="Pause & exit" aria-label="Pause and exit">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>

          <span class="mobile-header-counter">${session.index + 1} / ${total}</span>

          <div class="quiz-header-right">
            ${
              showTimer
                ? `<button class="timer-btn" id="quiz-timer" type="button" title="Click to hide timer"></button>`
                : isExamMode
                  ? `<button class="icon-btn desktop-only-ctrl" id="btn-show-timer" type="button" title="Show timer" aria-label="Show timer">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    </button>`
                  : ""
            }
            <button class="btn btn-subtle btn-sm desktop-only-ctrl" id="btn-finish-session" type="button">${submitLabel}</button>
            <button class="icon-btn desktop-only-ctrl" id="btn-quiz-sound" type="button" title="Toggle sound" aria-label="Toggle sound">
              <svg class="icon-sound-on" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
              <svg class="icon-sound-off" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:none"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>
            </button>
            <button class="icon-btn desktop-only-ctrl" id="btn-quiz-shortcuts" type="button" title="Keyboard shortcuts (?)" aria-label="Keyboard shortcuts">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/></svg>
            </button>
            <button class="icon-btn desktop-only-ctrl" id="btn-quiz-theme" type="button" title="Toggle theme" aria-label="Toggle theme">
              <svg class="icon-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
              <svg class="icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:none"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
            </button>

            <div class="quiz-menu-wrap">
              <button class="icon-btn" id="btn-quiz-menu" type="button" title="More options" aria-label="More options" aria-expanded="${!!session.menuOpen}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
              </button>
              ${
                session.menuOpen
                  ? `<div class="quiz-menu" role="menu">
                      <button class="quiz-menu-item primary" id="menu-finish" type="button" role="menuitem">${submitLabel} session</button>
                      ${isExamMode ? `<button class="quiz-menu-item" id="menu-timer" type="button" role="menuitem">${showTimer ? "Hide timer" : "Show timer"}</button>` : ""}
                      <button class="quiz-menu-item" id="menu-sound" type="button" role="menuitem">Sound: ${progress.soundEnabled !== false ? "On" : "Off"}</button>
                      <button class="quiz-menu-item" id="menu-theme" type="button" role="menuitem">Theme: ${progress.theme === "dark" ? "Dark" : "Light"}</button>
                    </div>`
                  : ""
              }
            </div>
          </div>
        </div>
        <div class="quiz-progress-line">
          <div class="quiz-progress-fill" style="width:${Math.round((answeredCount / total) * 100)}%"></div>
        </div>
      </header>
    `;

    const html = `
      <div class="quiz-layout">
        <article class="card question-card">
          <div class="q-meta-bar">
            <div class="q-meta-text">
              <span>Question ${session.index + 1}</span>
            </div>
            <div class="q-meta-actions">
              <button class="tool-btn ${item.flagged ? "flagged" : ""}" id="btn-flag" type="button" title="Flag for review (F)">
                ${flagSvg}<span>${item.flagged ? "Flagged" : "Flag"}</span>
              </button>
              ${
                session.mode === "study"
                  ? `<button class="tool-btn ${isBookmarked ? "bookmarked" : ""}" id="btn-bookmark" type="button" title="Save (S)">
                      ${saveSvg}<span>${isBookmarked ? "Saved" : "Save"}</span>
                    </button>`
                  : ""
              }
            </div>
          </div>

          <div class="md-content">${renderMarkdown(q.stem)}</div>

          ${
            q.image
              ? `<div class="diagram-box">
                  <img src="${escapeHtml(q.image)}" alt="Question diagram" data-zoom-img="${escapeHtml(q.image)}" data-zoom-title="Question ${session.index + 1} Diagram" />
                  <div class="diagram-caption">Tap diagram to inspect</div>
                </div>`
              : ""
          }

          ${
            selectCount > 1
              ? `<div class="select-banner" id="select-banner">Select ${selectCount} options (${item.selected.length}/${selectCount})</div>`
              : ""
          }

          <div class="options-list">
            ${item.displayOptions
              .map((opt, idx) => {
                const displayLetter = LETTERS[idx] || opt.key;
                const isSelected = item.selected.includes(opt.key);
                const isRightOpt = q.correctAnswers.includes(opt.key);

                let cls = "option-item";
                if (showFeedback) {
                  cls += " locked";
                  if (isSelected && isRightOpt) cls += " correct";
                  else if (isSelected && !isRightOpt) cls += " wrong";
                  else if (!isSelected && isRightOpt) cls += " missed-correct";
                } else {
                  if (isSelected) cls += " selected";
                }

                const inlineExplain = showFeedback ? parsedRationale.perOption[opt.key] : "";
                const isOptOpen = !!(showFeedback && inlineExplain && item.expandedOpts && item.expandedOpts.includes(opt.key));
                const reserveChev = session.mode === "study";
                const showChev = !!(showFeedback && inlineExplain);

                return `
                <div class="${cls}">
                  <div class="option-row">
                    <button class="option-main ${showChev ? "expandable" : ""}" type="button" ${showFeedback ? (inlineExplain ? `data-toggle-explain="${escapeHtml(opt.key)}" aria-expanded="${isOptOpen}"` : "") : `data-opt-key="${escapeHtml(opt.key)}"`}>
                      <span class="option-key ${selectCount > 1 ? "multi" : ""}">${displayLetter}</span>
                      <span class="option-text">${formatInlineMd(opt.text)}</span>
                      ${reserveChev ? `<span class="option-chevron ${showChev ? "" : "is-hidden"} ${isOptOpen ? "is-open" : ""}" aria-hidden="true">${CHEVRON_SVG}</span>` : ""}
                    </button>
                  </div>
                  ${
                    inlineExplain
                      ? `<div class="collapsible option-explain-wrap ${isOptOpen ? "is-open" : ""}" ${isOptOpen ? "" : "inert"}>
                          <div class="collapsible-inner">
                            <div class="option-explain md-content">${renderMarkdown(inlineExplain)}</div>
                          </div>
                        </div>`
                      : ""
                  }
                </div>`;
              })
              .join("")}
          </div>

          ${
            showFeedback && hasSharedRationale
              ? `<div class="rationale-box">
                  <div class="rationale-head">Explanation</div>
                  <div class="rationale-body md-content">
                    ${parsedRationale.preamble ? renderMarkdown(parsedRationale.preamble) : ""}
                    ${
                      q.rationaleImage
                        ? `<div class="diagram-box" style="margin-top:12px;">
                            <img src="${escapeHtml(q.rationaleImage)}" alt="Rationale diagram" data-zoom-img="${escapeHtml(q.rationaleImage)}" data-zoom-title="Annotated Rationale Diagram" />
                          </div>`
                        : ""
                    }
                  </div>
                </div>`
              : ""
          }

          <div class="q-footer">
            <button class="btn btn-secondary" id="btn-prev" type="button" ${session.index === 0 ? "disabled" : ""}>Previous</button>
            <button class="btn btn-secondary mobile-nav-trigger ${session.mobileNavOpen ? "active" : ""}" id="btn-mobile-nav" type="button" title="All questions" aria-label="All questions" aria-expanded="${session.mobileNavOpen}">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
            </button>
            ${
              session.index < total - 1
                ? `<button class="btn btn-primary" id="btn-next" type="button">Next</button>`
                : `<button class="btn btn-primary" id="btn-last-submit" type="button">${submitLabel}</button>`
            }
          </div>
        </article>

        <div class="nav-backdrop ${session.mobileNavOpen ? "open" : ""}" id="nav-backdrop"></div>
        <aside class="card nav-panel ${session.mobileNavOpen ? "open" : ""}">
          <div class="nav-head">
            <span>${escapeHtml(session.title)}</span>
            <span class="nav-count">${answeredCount}/${total}</span>
          </div>
          <div class="nav-filters">
            <button type="button" class="nav-filter-btn ${session.navFilter === "all" ? "active" : ""}" data-nav-filter="all">All (${total})</button>
            <button type="button" class="nav-filter-btn ${session.navFilter === "left" ? "active" : ""}" data-nav-filter="left">Left (${leftCount})</button>
            <button type="button" class="nav-filter-btn ${session.navFilter === "flagged" ? "active" : ""}" data-nav-filter="flagged">Flag (${flaggedCount})</button>
          </div>
          <div class="nav-grid">
            ${
              navIndices.length === 0
                ? `<div class="nav-empty-text">None</div>`
                : navIndices
                    .map(({ it, idx }) => {
                      const need = it.q.selectCount || 1;
                      let cls = "nav-cell";
                      if (it.flagged) cls += " flagged";
                      if (idx === session.index) {
                        cls += " current";
                      } else if (session.mode === "study" && it.checked) {
                        cls += isCorrectSelection(it.selected, it.q.correctAnswers) ? " correct" : " wrong";
                      } else if (it.selected.length === need) {
                        cls += " answered";
                      } else if (it.selected.length > 0) {
                        cls += " partial";
                      }
                      return `<button type="button" class="${cls}" data-jump-idx="${idx}" title="Question ${idx + 1}${it.selected.length > 0 && it.selected.length < need ? ` (${it.selected.length}/${need})` : ""}">${idx + 1}</button>`;
                    })
                    .join("")
            }
          </div>
          <div class="nav-legend">
            <span><span class="legend-dot" style="border:1.5px solid var(--text)"></span>Current</span>
            <span><span class="legend-dot" style="background:var(--primary-soft);border:1px solid var(--primary)"></span>Answered</span>
            <span><span class="legend-dot" style="background:var(--warning);border-radius:50%"></span>Flagged</span>
          </div>
        </aside>
      </div>
    `;

    const headerSlot = document.getElementById("quiz-header-slot");
    headerSlot.innerHTML = headerHtml;
    const main = document.getElementById("main-view");
    main.innerHTML = html;

    const newNavGrid = main.querySelector(".nav-grid");
    if (newNavGrid) newNavGrid.scrollTop = savedNavScroll;

    applyTheme();
    applySoundUI();
    updateTimerDom();
    setBodyScrollLock();

    // Wire quiz events
    const timerBtn = document.getElementById("quiz-timer");
    if (timerBtn) {
      timerBtn.onclick = () => {
        session.timerHidden = true;
        persistActiveSession();
        renderQuiz();
      };
    }
    const showTimerBtn = document.getElementById("btn-show-timer");
    if (showTimerBtn) {
      showTimerBtn.onclick = () => {
        session.timerHidden = false;
        persistActiveSession();
        renderQuiz();
      };
    }
    const qSoundBtn = document.getElementById("btn-quiz-sound");
    if (qSoundBtn) qSoundBtn.onclick = toggleSound;
    const qShortBtn = document.getElementById("btn-quiz-shortcuts");
    if (qShortBtn) {
      qShortBtn.onclick = () => {
        document.getElementById("shortcuts-modal").hidden = false;
        setBodyScrollLock();
      };
    }
    const qThemeBtn = document.getElementById("btn-quiz-theme");
    if (qThemeBtn) qThemeBtn.onclick = toggleTheme;

    const menuBtn = document.getElementById("btn-quiz-menu");
    if (menuBtn) {
      menuBtn.onclick = (e) => {
        e.stopPropagation();
        session.menuOpen = !session.menuOpen;
        renderQuiz();
      };
    }
    const mFinish = document.getElementById("menu-finish");
    if (mFinish) {
      mFinish.onclick = () => {
        session.menuOpen = false;
        promptSubmitSession();
      };
    }
    const mTimer = document.getElementById("menu-timer");
    if (mTimer) {
      mTimer.onclick = () => {
        session.timerHidden = !session.timerHidden;
        session.menuOpen = false;
        persistActiveSession();
        renderQuiz();
      };
    }
    const mSound = document.getElementById("menu-sound");
    if (mSound) {
      mSound.onclick = () => {
        toggleSound();
        session.menuOpen = false;
        renderQuiz();
      };
    }
    const mTheme = document.getElementById("menu-theme");
    if (mTheme) {
      mTheme.onclick = () => {
        toggleTheme();
        session.menuOpen = false;
        renderQuiz();
      };
    }

    document.getElementById("btn-mobile-nav").onclick = () => {
      session.menuOpen = false;
      session.mobileNavOpen = !session.mobileNavOpen;
      renderQuiz();
    };
    const navBackdrop = document.getElementById("nav-backdrop");
    if (navBackdrop) {
      navBackdrop.onclick = () => {
        session.mobileNavOpen = false;
        renderQuiz();
      };
    }

    main.querySelectorAll("[data-opt-key]").forEach((btn) => {
      btn.onclick = () => toggleOption(btn.getAttribute("data-opt-key"));
    });

    main.querySelectorAll("[data-toggle-explain]").forEach((btn) => {
      btn.onclick = () => {
        const key = btn.getAttribute("data-toggle-explain");
        if (!Array.isArray(item.expandedOpts)) item.expandedOpts = [];
        const wrap = btn.closest(".option-item");
        const box = wrap?.querySelector(".option-explain-wrap");
        const chev = btn.querySelector(".option-chevron");
        const nowOpen = box ? !box.classList.contains("is-open") : false;
        setCollapsibleOpen(box, nowOpen);
        if (chev) chev.classList.toggle("is-open", nowOpen);
        btn.setAttribute("aria-expanded", String(nowOpen));
        const pos = item.expandedOpts.indexOf(key);
        if (nowOpen && pos < 0) item.expandedOpts.push(key);
        else if (!nowOpen && pos >= 0) item.expandedOpts.splice(pos, 1);
      };
    });

    main.querySelectorAll("[data-zoom-img]").forEach((img) => {
      img.onclick = () => openLightbox(img.getAttribute("data-zoom-img"), img.getAttribute("data-zoom-title"));
    });

    document.getElementById("btn-flag").onclick = () => {
      item.flagged = !item.flagged;
      persistActiveSession();
      renderQuiz();
    };

    const bmBtn = document.getElementById("btn-bookmark");
    if (bmBtn) bmBtn.onclick = () => toggleBookmarkInQuiz(q.id);

    document.getElementById("btn-prev").onclick = () => navigateToQuestion(session.index - 1);
    const nextBtn = document.getElementById("btn-next");
    if (nextBtn) nextBtn.onclick = () => navigateToQuestion(session.index + 1);
    const lastSubmitBtn = document.getElementById("btn-last-submit");
    if (lastSubmitBtn) lastSubmitBtn.onclick = promptSubmitSession;

    document.getElementById("btn-finish-session").onclick = promptSubmitSession;
    document.getElementById("btn-quit-session").onclick = () => {
      showConfirm({
        title: "Pause & Return to Practice?",
        bodyHtml: "<p>Your progress in this session is saved automatically — you can resume anytime from the Practice tab.</p>",
        okLabel: "Save & Exit",
        okClass: "btn-primary",
        onConfirm: () => {
          persistActiveSession();
          stopTimer();
          session = null;
          currentView = "dashboard";
          activeTab = "practice";
          render();
        },
      });
    };

    main.querySelectorAll("[data-nav-filter]").forEach((btn) => {
      btn.onclick = () => {
        session.navFilter = btn.getAttribute("data-nav-filter");
        renderQuiz();
      };
    });

    main.querySelectorAll("[data-jump-idx]").forEach((btn) => {
      btn.onclick = () => navigateToQuestion(Number(btn.getAttribute("data-jump-idx")));
    });
  }

  // ==================== RENDER: RESULTS & COLLAPSIBLE REVIEW ====================
  function renderResults() {
    if (!resultView) return;
    const { attempt, filter, chapterFilter, expanded } = resultView;

    const chMap = {};
    const kMap = {};
    const missedQs = [];

    for (const it of attempt.items) {
      const q = QUESTION_MAP.get(it.qId);
      if (!q) continue;
      if (!chMap[q.chapter]) chMap[q.chapter] = { total: 0, correct: 0 };
      chMap[q.chapter].total++;
      if (it.correct) chMap[q.chapter].correct++;
      else missedQs.push(q);

      if (!kMap[q.kLevel]) kMap[q.kLevel] = { total: 0, correct: 0 };
      kMap[q.kLevel].total++;
      if (it.correct) kMap[q.kLevel].correct++;
    }

    const presentChapters = Object.keys(chMap).map(Number).sort((a, b) => a - b);
    const unansweredCount = attempt.items.filter((i) => !i.selected || i.selected.length === 0).length;
    const wrongCount = attempt.items.filter((i) => !i.correct).length;
    const flaggedCount = attempt.items.filter((i) => i.flagged).length;

    const filteredItems = attempt.items
      .map((it, idx) => ({ it, idx, q: QUESTION_MAP.get(it.qId) }))
      .filter(({ it, q }) => {
        if (!q) return false;
        if (chapterFilter !== "all" && q.chapter !== Number(chapterFilter)) return false;
        if (filter === "wrong") return !it.correct;
        if (filter === "unanswered") return !it.selected || it.selected.length === 0;
        if (filter === "flagged") return it.flagged;
        return true;
      });

    const html = `
      <section class="result-banner ${attempt.passed ? "passed" : "failed"}">
        <div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="${attempt.passed ? "badge-pass" : "badge-fail"}">${attempt.passed ? "PASSED" : "NOT PASSED"}</span>
            <span class="result-banner-title">${escapeHtml(attempt.title)}</span>
            ${attempt.timedOut ? `<span class="badge-warn">Time expired</span>` : ""}
          </div>
          <div class="result-score">${attempt.score} / ${attempt.total} <span class="result-score-pct">(${attempt.pct}%)</span></div>
          <div class="result-meta">Pass: ${attempt.passMark}/${attempt.total} · Time: ${formatTime(attempt.elapsedSec)}</div>
        </div>
        <div class="result-banner-actions" style="display:flex;gap:8px;flex-wrap:wrap;">
          ${
            missedQs.length > 0
              ? `<button class="btn btn-primary" id="btn-retry-missed" type="button">Retry ${missedQs.length} Missed</button>`
              : ""
          }
          <button class="btn ${missedQs.length > 0 ? "btn-secondary" : "btn-primary"}" id="btn-results-home" type="button">Done</button>
        </div>
      </section>

      <section class="two-col" style="margin-bottom:18px;">
        <div class="card">
          <h2 class="panel-title"><span>Chapters</span></h2>
          <div class="bar-list">
            ${presentChapters
              .map((ch) => {
                const s = chMap[ch];
                const pct = Math.round((s.correct / s.total) * 100);
                return `
                <div>
                  <div class="bar-row-head">
                    <span class="bar-row-title">Ch ${ch}: ${escapeHtml(CHAPTERS[ch].short)}</span>
                    <span class="bar-row-stat">${s.correct}/${s.total} (${pct}%)</span>
                  </div>
                  <div class="bar-track">
                    <div class="bar-fill ${pctClass(pct)}" style="width:${pct}%"></div>
                  </div>
                </div>`;
              })
              .join("")}
          </div>
        </div>

        <div class="card">
          <h2 class="panel-title"><span>K-Levels</span></h2>
          <div class="bar-list">
            ${K_LEVELS.filter((k) => kMap[k])
              .map((k) => {
                const s = kMap[k];
                const pct = Math.round((s.correct / s.total) * 100);
                return `
                <div>
                  <div class="bar-row-head">
                    <span class="bar-row-title">${k}</span>
                    <span class="bar-row-stat">${s.correct}/${s.total} (${pct}%)</span>
                  </div>
                  <div class="bar-track">
                    <div class="bar-fill ${pctClass(pct)}" style="width:${pct}%"></div>
                  </div>
                </div>`;
              })
              .join("")}
          </div>
        </div>
      </section>

      <section class="card" style="padding:14px 16px;margin-bottom:16px;">
        <div class="results-jump-label">Jump to question</div>
        <div class="summary-strip" style="margin-bottom:0;">
          ${attempt.items
            .map(
              (it, idx) => `
            <button type="button" class="summary-cell ${it.correct ? "ok" : "bad"} ${it.flagged ? "flagged" : ""}" data-jump-rev="${idx}" title="Question ${idx + 1}">
              ${idx + 1}
            </button>`
            )
            .join("")}
        </div>
      </section>

      <div class="review-toolbar">
        <div class="pill-row">
          <button class="pill ${filter === "all" ? "active" : ""}" data-rev-filter="all" type="button">All (${attempt.items.length})</button>
          <button class="pill ${filter === "wrong" ? "active" : ""}" data-rev-filter="wrong" type="button">Incorrect (${wrongCount})</button>
          ${unansweredCount > 0 ? `<button class="pill ${filter === "unanswered" ? "active" : ""}" data-rev-filter="unanswered" type="button">Unanswered (${unansweredCount})</button>` : ""}
          ${flaggedCount > 0 ? `<button class="pill ${filter === "flagged" ? "active" : ""}" data-rev-filter="flagged" type="button">Flagged (${flaggedCount})</button>` : ""}
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          ${
            presentChapters.length > 1
              ? `<span class="select-wrap">
                  <select class="select-control sm" id="select-rev-chapter">
                    <option value="all" ${chapterFilter === "all" ? "selected" : ""}>All chapters</option>
                    ${presentChapters.map((c) => `<option value="${c}" ${String(chapterFilter) === String(c) ? "selected" : ""}>Ch ${c}: ${escapeHtml(CHAPTERS[c].short)}</option>`).join("")}
                  </select>
                  <span class="select-chevron" aria-hidden="true">${CHEVRON_SVG}</span>
                </span>`
              : ""
          }
          <button class="btn btn-ghost btn-sm" id="btn-expand-toggle" type="button">
            ${filteredItems.every(({ idx }) => expanded.has(idx)) ? "Collapse all" : "Expand all"}
          </button>
        </div>
      </div>

      ${
        filteredItems.length === 0
          ? `<div class="card"><p style="margin:0;color:var(--text-muted);">No matching questions.</p></div>`
          : filteredItems
              .map(({ it, idx, q }) => {
                const isOpen = expanded.has(idx);
                const isBm = progress.bookmarks.includes(q.id);
                // Respect saved displayOptionKeys if options were shuffled
                const optMap = new Map(q.options.map((o) => [o.key, o]));
                const displayOpts =
                  Array.isArray(it.displayOptionKeys) && it.displayOptionKeys.length === q.options.length
                    ? it.displayOptionKeys.map((k) => optMap.get(k)).filter(Boolean)
                    : q.options;

                const revRationale = splitRationale(q.rationale, displayOpts);
                const hasRevShared = !!(revRationale && (revRationale.preamble || q.rationaleImage));

                return `
                <article class="card review-item" id="rev-card-${idx}">
                  <button class="review-summary-row" type="button" data-toggle-rev="${idx}" aria-expanded="${isOpen}">
                    <span class="review-summary-left">
                      <span class="${it.correct ? "badge-pass" : "badge-fail"}">${it.correct ? "✓" : "✕"} #${idx + 1}</span>
                      <span class="review-snippet">${escapeHtml(stripMarkdownPreview(q.stem))}</span>
                    </span>
                    <span class="review-summary-right">
                      <span>Set ${escapeHtml(q.setId)} · Ch ${q.chapter} · ${escapeHtml(q.kLevel)}</span>
                      ${it.flagged ? `<span class="text-warn">⚑</span>` : ""}
                      <span class="review-chevron ${isOpen ? "is-open" : ""}" aria-hidden="true">${CHEVRON_SVG}</span>
                    </span>
                  </button>
                  <div class="collapsible review-collapse ${isOpen ? "is-open" : ""}" ${isOpen ? "" : "inert"}>
                    <div class="collapsible-inner">
                      <div class="review-body">
                        <div class="q-meta-bar">
                          <span class="q-meta-text">Set ${escapeHtml(q.setId)} #${escapeHtml(q.number)} · Ch ${q.chapter} · ${escapeHtml(q.lo)} · ${escapeHtml(q.kLevel)}</span>
                          <button class="tool-btn ${isBm ? "bookmarked" : ""}" data-rev-bm="${escapeHtml(q.id)}" type="button">
                            ${isBm ? "★ Saved" : "☆ Save"}
                          </button>
                        </div>

                        <div class="md-content">${renderMarkdown(q.stem)}</div>

                        ${
                          q.image
                            ? `<div class="diagram-box">
                                <img src="${escapeHtml(q.image)}" alt="Diagram" data-zoom-img="${escapeHtml(q.image)}" data-zoom-title="Question ${idx + 1} Diagram" />
                              </div>`
                            : ""
                        }

                        <div class="options-list">
                          ${displayOpts
                            .map((opt, optIdx) => {
                              const dispLetter = LETTERS[optIdx] || opt.key;
                              const sel = (it.selected || []).includes(opt.key);
                              const right = q.correctAnswers.includes(opt.key);
                              let cls = "option-item locked";
                              if (sel && right) cls += " correct";
                              else if (sel && !right) cls += " wrong";
                              else if (!sel && right) cls += " missed-correct";
                              const revExplain = revRationale.perOption[opt.key] || "";
                              const revOpen = !!(revExplain && (sel || ((!it.selected || !it.selected.length) && right)));
                              return `
                              <div class="${cls}">
                                <div class="option-row">
                                  ${
                                    revExplain
                                      ? `<button class="option-main expandable" type="button" data-rev-explain="1" aria-expanded="${revOpen}">
                                          <span class="option-key ${(q.selectCount || 1) > 1 ? "multi" : ""}">${dispLetter}</span>
                                          <span class="option-text">${formatInlineMd(opt.text)}</span>
                                          <span class="option-chevron ${revOpen ? "is-open" : ""}" aria-hidden="true">${CHEVRON_SVG}</span>
                                        </button>`
                                      : `<div class="option-main">
                                          <span class="option-key ${(q.selectCount || 1) > 1 ? "multi" : ""}">${dispLetter}</span>
                                          <span class="option-text">${formatInlineMd(opt.text)}</span>
                                        </div>`
                                  }
                                </div>
                                ${
                                  revExplain
                                    ? `<div class="collapsible option-explain-wrap ${revOpen ? "is-open" : ""}" ${revOpen ? "" : "inert"}>
                                        <div class="collapsible-inner">
                                          <div class="option-explain md-content">${renderMarkdown(revExplain)}</div>
                                        </div>
                                      </div>`
                                    : ""
                                }
                              </div>`;
                            })
                            .join("")}
                        </div>

                        ${
                          hasRevShared
                            ? `<div class="rationale-box">
                                <div class="rationale-head">Explanation</div>
                                <div class="rationale-body md-content">
                                  ${revRationale.preamble ? renderMarkdown(revRationale.preamble) : ""}
                                  ${
                                    q.rationaleImage
                                      ? `<div class="diagram-box" style="margin-top:12px;">
                                          <img src="${escapeHtml(q.rationaleImage)}" alt="Rationale diagram" data-zoom-img="${escapeHtml(q.rationaleImage)}" data-zoom-title="Annotated Rationale Diagram" />
                                        </div>`
                                      : ""
                                  }
                                </div>
                              </div>`
                            : ""
                        }
                      </div>
                    </div>
                  </div>
                </article>`;
              })
              .join("")
      }
    `;

    const main = document.getElementById("main-view");
    main.innerHTML = html;

    const retryBtn = document.getElementById("btn-retry-missed");
    if (retryBtn) {
      retryBtn.onclick = () => {
        startSession({
          title: `Retry Missed (${missedQs.length})`,
          mode: "study",
          questions: shuffle(missedQs),
        });
      };
    }

    document.getElementById("btn-results-home").onclick = () => {
      resultView = null;
      currentView = "dashboard";
      render();
      window.scrollTo(0, 0);
    };

    function syncReviewCardDom(idx, open) {
      const card = document.getElementById(`rev-card-${idx}`);
      if (!card) return;
      const btn = card.querySelector("[data-toggle-rev]");
      const col = card.querySelector(".review-collapse");
      const chev = btn?.querySelector(".review-chevron");
      setCollapsibleOpen(col, open);
      if (btn) btn.setAttribute("aria-expanded", String(open));
      if (chev) chev.classList.toggle("is-open", open);
    }

    function syncExpandAllLabel() {
      const toggleBtn = document.getElementById("btn-expand-toggle");
      if (!toggleBtn) return;
      const allOpen = filteredItems.length > 0 && filteredItems.every(({ idx }) => resultView.expanded.has(idx));
      toggleBtn.textContent = allOpen ? "Collapse all" : "Expand all";
    }

    main.querySelectorAll("[data-jump-rev]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.getAttribute("data-jump-rev"));
        const needReset = resultView.filter !== "all" || resultView.chapterFilter !== "all";
        resultView.expanded.add(idx);
        if (needReset) {
          resultView.filter = "all";
          resultView.chapterFilter = "all";
          renderResults();
        } else {
          syncReviewCardDom(idx, true);
          syncExpandAllLabel();
        }
        const card = document.getElementById(`rev-card-${idx}`);
        if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
      };
    });

    main.querySelectorAll("[data-rev-filter]").forEach((btn) => {
      btn.onclick = () => {
        resultView.filter = btn.getAttribute("data-rev-filter");
        renderResults();
      };
    });

    const chSel = document.getElementById("select-rev-chapter");
    if (chSel) {
      chSel.onchange = (e) => {
        resultView.chapterFilter = e.target.value;
        renderResults();
      };
    }

    document.getElementById("btn-expand-toggle").onclick = () => {
      const allOpen = filteredItems.every(({ idx }) => resultView.expanded.has(idx));
      const nextOpen = !allOpen;
      filteredItems.forEach(({ idx }) => {
        if (nextOpen) resultView.expanded.add(idx);
        else resultView.expanded.delete(idx);
        syncReviewCardDom(idx, nextOpen);
      });
      syncExpandAllLabel();
    };

    main.querySelectorAll("[data-toggle-rev]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.getAttribute("data-toggle-rev"));
        const nextOpen = !resultView.expanded.has(idx);
        if (nextOpen) resultView.expanded.add(idx);
        else resultView.expanded.delete(idx);
        syncReviewCardDom(idx, nextOpen);
        syncExpandAllLabel();
      };
    });

    // Surgical in-place bookmark toggle (avoids rebuilding all 40 cards)
    main.querySelectorAll("[data-rev-bm]").forEach((btn) => {
      btn.onclick = () => {
        const qId = btn.getAttribute("data-rev-bm");
        const i = progress.bookmarks.indexOf(qId);
        const nowSaved = i < 0;
        if (nowSaved) progress.bookmarks.push(qId);
        else progress.bookmarks.splice(i, 1);
        saveProgress();
        btn.classList.toggle("bookmarked", nowSaved);
        btn.textContent = nowSaved ? "★ Saved" : "☆ Save";
      };
    });

    main.querySelectorAll("[data-rev-explain]").forEach((btn) => {
      btn.onclick = () => {
        const wrap = btn.closest(".option-item");
        const box = wrap?.querySelector(".option-explain-wrap");
        const chev = btn.querySelector(".option-chevron");
        if (!box) return;
        const nowOpen = !box.classList.contains("is-open");
        setCollapsibleOpen(box, nowOpen);
        if (chev) chev.classList.toggle("is-open", nowOpen);
        btn.setAttribute("aria-expanded", String(nowOpen));
      };
    });

    main.querySelectorAll("[data-zoom-img]").forEach((img) => {
      img.onclick = () => openLightbox(img.getAttribute("data-zoom-img"), img.getAttribute("data-zoom-title"));
    });
  }

  // ==================== MASTER RENDER ====================
  function render() {
    const inQuiz = currentView === "quiz" && !!session;
    document.getElementById("global-topbar").hidden = inQuiz;
    document.getElementById("global-footer").hidden = inQuiz;
    if (!inQuiz) {
      document.getElementById("quiz-header-slot").innerHTML = "";
    }
    document.getElementById("main-view").classList.toggle("quiz-mode", inQuiz);
    document.body.classList.toggle("in-quiz", inQuiz);
    setBodyScrollLock();

    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.classList.toggle("active", currentView === "dashboard" && tab.getAttribute("data-tab") === activeTab);
    });

    if (ALL_QUESTIONS.length === 0) {
      document.getElementById("main-view").innerHTML = `
        <div class="card">
          <p style="margin:0;">Exam data not found. Make sure <code>data/exams.js</code> is present.</p>
        </div>`;
      return;
    }

    if (inQuiz) renderQuiz();
    else if (currentView === "results" && resultView) renderResults();
    else if (activeTab === "progress") renderProgressTab();
    else if (activeTab === "history") renderHistoryTab();
    else renderPracticeTab();
  }

  // ==================== GLOBAL EVENTS & KEYBOARD ====================
  document.getElementById("btn-home").onclick = () => {
    resultView = null;
    currentView = "dashboard";
    activeTab = "practice";
    render();
  };

  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.onclick = () => {
      resultView = null;
      currentView = "dashboard";
      activeTab = tab.getAttribute("data-tab");
      render();
      window.scrollTo(0, 0);
    };
  });

  document.getElementById("btn-sound").onclick = toggleSound;
  document.getElementById("btn-theme").onclick = toggleTheme;
  document.getElementById("btn-shortcuts").onclick = () => {
    document.getElementById("shortcuts-modal").hidden = false;
    setBodyScrollLock();
  };
  document.getElementById("lightbox-reset").onclick = () => resetLightboxZoom(true);

  // Lightbox zoom & pan (touch pinch/drag/double-tap + desktop wheel/drag/double-click)
  (() => {
    const stage = document.getElementById("lightbox-stage");
    const frame = document.getElementById("lightbox-frame");
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let startTx = 0;
    let startTy = 0;
    let pinchStartDist = 0;
    let pinchStartScale = 1;
    let lastTapTime = 0;

    const touchDist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);

    // Tap dark backdrop outside frame to close
    stage.addEventListener("click", (e) => {
      if (moved) {
        moved = false;
        return;
      }
      if (e.target === stage) closeModals();
    });

    // Desktop wheel zoom
    stage.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.16 : 1 / 1.16;
        lb.scale *= factor;
        applyLightboxTransform(false);
      },
      { passive: false }
    );

    // Desktop double-click toggle 1x <-> 1.8x
    frame.addEventListener("dblclick", (e) => {
      e.preventDefault();
      if (lb.scale > 1.05) {
        resetLightboxZoom(true);
      } else {
        lb.scale = 1.8;
        applyLightboxTransform(true);
      }
    });

    // Desktop mouse pan when zoomed
    frame.addEventListener("mousedown", (e) => {
      if (lb.scale <= 1.01) return;
      e.preventDefault();
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      startTx = lb.tx;
      startTy = lb.ty;
      frame.classList.add("is-dragging");
      frame.classList.remove("is-animating");
    });

    window.addEventListener("mousemove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
      lb.tx = startTx + dx;
      lb.ty = startTy + dy;
      applyLightboxTransform(false);
    });

    window.addEventListener("mouseup", () => {
      if (!dragging) return;
      dragging = false;
      frame.classList.remove("is-dragging");
    });

    // Touch pinch-to-zoom, 1-finger pan, and double-tap zoom
    stage.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length === 2) {
          pinchStartDist = touchDist(e.touches);
          pinchStartScale = lb.scale;
          dragging = false;
          moved = true;
          frame.classList.remove("is-animating");
        } else if (e.touches.length === 1) {
          const now = Date.now();
          if (e.target.closest("#lightbox-frame") && now - lastTapTime < 280) {
            e.preventDefault();
            lastTapTime = 0;
            if (lb.scale > 1.05) resetLightboxZoom(true);
            else {
              lb.scale = 1.8;
              applyLightboxTransform(true);
            }
            return;
          }
          lastTapTime = now;
          if (lb.scale > 1.01) {
            dragging = true;
            moved = false;
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            startTx = lb.tx;
            startTy = lb.ty;
            frame.classList.remove("is-animating");
          }
        }
      },
      { passive: false }
    );

    stage.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches.length === 2 && pinchStartDist > 0) {
          e.preventDefault();
          lb.scale = pinchStartScale * (touchDist(e.touches) / pinchStartDist);
          applyLightboxTransform(false);
        } else if (e.touches.length === 1 && dragging) {
          e.preventDefault();
          const dx = e.touches[0].clientX - startX;
          const dy = e.touches[0].clientY - startY;
          if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
          lb.tx = startTx + dx;
          lb.ty = startTy + dy;
          applyLightboxTransform(false);
        }
      },
      { passive: false }
    );

    stage.addEventListener("touchend", (e) => {
      if (e.touches.length < 2) pinchStartDist = 0;
      if (e.touches.length === 0) dragging = false;
    });
  })();

  // Close quiz overflow menu on outside click + subtle click sound for UI buttons
  document.addEventListener("click", (e) => {
    if (currentView === "quiz" && session && session.menuOpen && !e.target.closest(".quiz-menu-wrap")) {
      session.menuOpen = false;
      renderQuiz();
    }
    const btn = e.target.closest("button");
    if (!btn || btn.disabled) return;
    if (btn.classList.contains("option-main") && !btn.classList.contains("expandable")) return;
    if (btn.id === "btn-sound" || btn.id === "btn-quiz-sound" || btn.id === "menu-sound") return;
    playClick();
  });

  document.getElementById("lightbox-close").onclick = closeModals;
  document.getElementById("shortcuts-close").onclick = closeModals;
  document.getElementById("confirm-close").onclick = closeModals;
  document.getElementById("confirm-cancel").onclick = closeModals;

  ["shortcuts-modal", "confirm-modal"].forEach((id) => {
    document.getElementById(id).addEventListener("click", (e) => {
      if (e.target.id === id) closeModals();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "Escape") {
      if (currentView === "quiz" && session && (session.mobileNavOpen || session.menuOpen)) {
        session.mobileNavOpen = false;
        session.menuOpen = false;
        renderQuiz();
      }
      closeModals();
      return;
    }
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
    if (
      !document.getElementById("lightbox").hidden ||
      !document.getElementById("shortcuts-modal").hidden ||
      !document.getElementById("confirm-modal").hidden
    ) {
      return;
    }

    if (e.key === "?") {
      document.getElementById("shortcuts-modal").hidden = false;
      setBodyScrollLock();
      return;
    }

    if (currentView !== "quiz" || !session) return;
    const item = session.items[session.index];
    const need = item.q.selectCount || 1;
    const keyLower = e.key.toLowerCase();

    if (e.key === "ArrowLeft" && session.index > 0) {
      e.preventDefault();
      navigateToQuestion(session.index - 1);
      return;
    }
    if (e.key === "ArrowRight" && session.index < session.items.length - 1) {
      e.preventDefault();
      navigateToQuestion(session.index + 1);
      return;
    }
    if (keyLower === "f") {
      e.preventDefault();
      item.flagged = !item.flagged;
      persistActiveSession();
      renderQuiz();
      return;
    }
    if (keyLower === "s" && session.mode === "study") {
      e.preventDefault();
      toggleBookmarkInQuiz(item.q.id);
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      if (item.selected.length < need) {
        showToast(`Select ${need} option${need > 1 ? "s" : ""} first`);
      } else if (session.index < session.items.length - 1) {
        navigateToQuestion(session.index + 1);
      } else {
        promptSubmitSession();
      }
      return;
    }

    let optIdx = -1;
    if (keyLower.length === 1 && keyLower >= "a" && keyLower <= "e") optIdx = keyLower.charCodeAt(0) - 97;
    else if (e.key.length === 1 && e.key >= "1" && e.key <= "5") optIdx = Number(e.key) - 1;
    if (optIdx >= 0 && optIdx < item.displayOptions.length) {
      e.preventDefault();
      toggleOption(item.displayOptions[optIdx].key);
    }
  });

  // Boot
  applyTheme();
  applySoundUI();
  render();
})();
