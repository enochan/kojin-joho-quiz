(function () {
  const STORAGE_KEY = "kojin_joho_quiz_v1";
  const HOUR_MS = 60 * 60 * 1000;
  const DAY_MS = 24 * HOUR_MS;
  // 残り1週間・短期集中モード用（4時間 → 1日 → 2日 → 4日）
  const SHORT_SPRINT_HOURS = [4, 24, 48, 96];
  // 通常モード用（1日 → 3日 → 7日 → 14日）
  const NORMAL_HOURS = [24, 72, 168, 336];

  function addDaysStr(daysFromNow) {
    const d = new Date();
    d.setDate(d.getDate() + daysFromNow);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function todayStr() {
    return addDaysStr(0);
  }

  function defaultState() {
    return {
      version: 2,
      theme: "light",
      examDate: addDaysStr(7),
      planDone: {},
      progress: {},
      tfProgress: {},
      history: [],
      customQuestions: [],
      studyDays: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const merged = Object.assign(defaultState(), parsed || {});
      if (!merged.examDate) merged.examDate = addDaysStr(7);
      if (!merged.planDone) merged.planDone = {};
      if (!merged.tfProgress) merged.tfProgress = {};
      return merged;
    } catch (e) {
      console.warn("Failed to load state:", e);
      return defaultState();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Failed to save state:", e);
    }
  }

  function daysUntilExam(state) {
    if (!state.examDate) return 7;
    const [y, m, d] = state.examDate.split("-").map(Number);
    const target = new Date(y, m - 1, d);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((target - today) / DAY_MS);
  }

  function isSprintMode(state) {
    return daysUntilExam(state) <= 10;
  }

  function touchStudyDay(state) {
    const t = todayStr();
    if (!state.studyDays.includes(t)) {
      state.studyDays.push(t);
      state.studyDays.sort();
    }
  }

  function getProgress(state, qid) {
    return (
      state.progress[qid] || {
        attempts: 0,
        correct: 0,
        streak: 0,
        lastCorrect: null,
        lastAnsweredAt: null,
        nextReviewAt: null,
        intervalHours: 0,
        bookmarked: false,
        note: ""
      }
    );
  }

  function recordAnswer(state, qid, isCorrect) {
    const now = Date.now();
    const p = Object.assign({}, getProgress(state, qid));
    const table = isSprintMode(state) ? SHORT_SPRINT_HOURS : NORMAL_HOURS;
    p.attempts += 1;
    p.lastAnsweredAt = now;
    p.lastCorrect = isCorrect;

    if (isCorrect) {
      p.correct += 1;
      p.streak = (p.streak || 0) + 1;
      const idx = Math.min(p.streak - 1, table.length - 1);
      p.intervalHours = table[idx];
      p.nextReviewAt = now + p.intervalHours * HOUR_MS;
    } else {
      p.streak = 0;
      p.intervalHours = 0;
      p.nextReviewAt = now;
    }

    state.progress[qid] = p;
    touchStudyDay(state);
    saveState(state);
    return p;
  }

  function applyManualRating(state, qid, rating) {
    const now = Date.now();
    const p = Object.assign({}, getProgress(state, qid));
    const table = isSprintMode(state) ? SHORT_SPRINT_HOURS : NORMAL_HOURS;
    if (rating === "again") {
      p.streak = 0;
      p.intervalHours = 0;
      p.nextReviewAt = now;
    } else if (rating === "hard") {
      p.streak = 1;
      p.intervalHours = isSprintMode(state) ? 4 : 24;
      p.nextReviewAt = now + p.intervalHours * HOUR_MS;
    } else if (rating === "good") {
      p.streak = Math.max(2, (p.streak || 0) + 1);
      const idx = Math.min(p.streak - 1, table.length - 1);
      p.intervalHours = table[idx];
      p.nextReviewAt = now + p.intervalHours * HOUR_MS;
    }
    state.progress[qid] = p;
    saveState(state);
    return p;
  }

  function recordTrueFalse(state, tfId, isCorrect) {
    const cur = state.tfProgress[tfId] || { attempts: 0, correct: 0, lastCorrect: null };
    cur.attempts += 1;
    if (isCorrect) cur.correct += 1;
    cur.lastCorrect = isCorrect;
    cur.lastAnsweredAt = Date.now();
    state.tfProgress[tfId] = cur;
    touchStudyDay(state);
    saveState(state);
    return cur;
  }

  function toggleBookmark(state, qid) {
    const p = Object.assign({}, getProgress(state, qid));
    p.bookmarked = !p.bookmarked;
    state.progress[qid] = p;
    saveState(state);
    return p.bookmarked;
  }

  function saveNote(state, qid, noteText) {
    const p = Object.assign({}, getProgress(state, qid));
    p.note = noteText;
    state.progress[qid] = p;
    saveState(state);
  }

  function togglePlanTask(state, taskId) {
    state.planDone[taskId] = !state.planDone[taskId];
    saveState(state);
    return state.planDone[taskId];
  }

  function setExamDate(state, dateStr) {
    state.examDate = dateStr || addDaysStr(7);
    saveState(state);
  }

  function isDueForReview(state, qid) {
    const p = state.progress[qid];
    if (!p) return false;
    if (p.nextReviewAt && p.nextReviewAt <= Date.now()) return true;
    if (p.attempts > 0 && p.lastCorrect === false) return true;
    return false;
  }

  function queueForImmediateReview(state, qid) {
    const p = Object.assign({}, getProgress(state, qid));
    p.nextReviewAt = Date.now();
    state.progress[qid] = p;
    saveState(state);
  }

  function getStreakDays(state) {
    const days = state.studyDays || [];
    if (days.length === 0) return 0;
    const set = new Set(days);
    let count = 0;
    const d = new Date();
    if (!set.has(todayStr())) {
      d.setDate(d.getDate() - 1);
    }
    while (true) {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      const key = `${y}-${m}-${day}`;
      if (set.has(key)) {
        count += 1;
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    }
    return count;
  }

  function addHistory(state, entry) {
    state.history.unshift(entry);
    if (state.history.length > 30) {
      state.history = state.history.slice(0, 30);
    }
    saveState(state);
  }

  function addCustomQuestion(state, q) {
    const id = `custom-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const item = Object.assign(
      {
        id,
        frequency: 2,
        choiceNotes: [],
        tip: "",
        lawRef: "マイ過去問",
        isCustom: true
      },
      q
    );
    state.customQuestions.push(item);
    saveState(state);
    return item;
  }

  function deleteCustomQuestion(state, qid) {
    state.customQuestions = state.customQuestions.filter((q) => q.id !== qid);
    delete state.progress[qid];
    saveState(state);
  }

  window.QuizStorage = {
    loadState,
    saveState,
    defaultState,
    daysUntilExam,
    isSprintMode,
    getProgress,
    recordAnswer,
    applyManualRating,
    recordTrueFalse,
    toggleBookmark,
    saveNote,
    togglePlanTask,
    setExamDate,
    isDueForReview,
    queueForImmediateReview,
    getStreakDays,
    addHistory,
    addCustomQuestion,
    deleteCustomQuestion
  };
})();
