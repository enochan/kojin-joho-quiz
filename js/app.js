(function () {
  const CHOICE_LABELS = ["ア", "イ", "ウ", "エ"];

  const CATEGORIES_BY_PART = {
    part1: [
      "法体系・用語の定義",
      "取得・利用目的・適正管理",
      "第三者提供・委託・越境移転",
      "開示請求・加工情報・罰則",
      "マイナンバー法"
    ],
    part2: [
      "脅威と情報セキュリティ基礎",
      "組織的・人的安全管理とマネジメント",
      "オフィスセキュリティ（物理的対策）",
      "情報システムセキュリティ（技術的対策）"
    ]
  };

  // 残り1週間 合格ロードマップ（Day 1 〜 Day 7）
  const SEVEN_DAY_PLAN = [
    {
      day: 1,
      title: "Day 1｜課題Ⅰ 土台固め（用語・利用目的・漏えい報告）",
      goal: "3段階の定義と漏えい報告（1,000人・30日/60日）を完璧にする",
      tasks: [
        { id: "d1-1", label: "四肢択一：法体系・用語の定義（6問）", action: { type: "practice", part: "part1", category: "法体系・用語の定義", count: 999 } },
        { id: "d1-2", label: "四肢択一：取得・利用目的・適正管理（6問）", action: { type: "practice", part: "part1", category: "取得・利用目的・適正管理", count: 999 } },
        { id: "d1-3", label: "スキマ時間：課題Ⅰ ○×速習（おすすめ10問）", action: { type: "tf", scope: "part1", limit: 10 } }
      ]
    },
    {
      day: 2,
      title: "Day 2｜課題Ⅰ 得点源（第三者提供・開示請求・加工情報・罰則）",
      goal: "委託・共同利用・外国提供・仮名/匿名加工・法人1億円を整理する",
      tasks: [
        { id: "d2-1", label: "四肢択一：第三者提供・委託・越境移転（6問）", action: { type: "practice", part: "part1", category: "第三者提供・委託・越境移転", count: 999 } },
        { id: "d2-2", label: "四肢択一：開示請求・加工情報・罰則（6問）", action: { type: "practice", part: "part1", category: "開示請求・加工情報・罰則", count: 999 } },
        { id: "d2-3", label: "赤シート：個人情報3段階と加工情報の比較を確認", action: { type: "reference", redSheet: true } }
      ]
    },
    {
      day: 3,
      title: "Day 3｜マイナンバー法 ＋ 課題Ⅱ 脅威とセキュリティ基礎",
      goal: "マイナンバー法の「本人同意でもNG」「100人超」「再委託許諾」を暗記",
      tasks: [
        { id: "d3-1", label: "四肢択一：マイナンバー法（6問）", action: { type: "practice", part: "part1", category: "マイナンバー法", count: 999 } },
        { id: "d3-2", label: "四肢択一：脅威と情報セキュリティ基礎（8問）", action: { type: "practice", part: "part2", category: "脅威と情報セキュリティ基礎", count: 999 } },
        { id: "d3-3", label: "スキマ時間：課題Ⅱ ○×速習（おすすめ10問）", action: { type: "tf", scope: "part2", limit: 10 } }
      ]
    },
    {
      day: 4,
      title: "Day 4｜課題Ⅱ 実務対策を一気通貫（組織・物理・技術）",
      goal: "安全管理措置4区分・Pマーク2年/ISMS3年・暗号とデジタル署名を固める",
      tasks: [
        { id: "d4-1", label: "四肢択一：組織的・人的安全管理とマネジメント（7問）", action: { type: "practice", part: "part2", category: "組織的・人的安全管理とマネジメント", count: 999 } },
        { id: "d4-2", label: "四肢択一：オフィスセキュリティ（物理的対策）（6問）", action: { type: "practice", part: "part2", category: "オフィスセキュリティ（物理的対策）", count: 999 } },
        { id: "d4-3", label: "四肢択一：情報システムセキュリティ（技術的対策）（9問）", action: { type: "practice", part: "part2", category: "情報システムセキュリティ（技術的対策）", count: 999 } }
      ]
    },
    {
      day: 5,
      title: "Day 5｜実力測定（ミニ模試）＆ 苦手課題の集中潰し",
      goal: "課題Ⅰ・Ⅱのうち70%未満の方を特定し、不正解問題をゼロにする",
      tasks: [
        { id: "d5-1", label: "本番形式 ミニ模試（20問 / 30分）で現在地を測定", action: { type: "exam", count: 20 } },
        { id: "d5-2", label: "要復習キュー（間違えた問題）を全問正解するまで回す", action: { type: "practice", part: "all", category: "all", filter: "due", count: 999 } },
        { id: "d5-3", label: "10秒 ○×速習：苦手・未解答を10問潰す", action: { type: "tf", scope: "smart" } }
      ]
    },
    {
      day: 6,
      title: "Day 6｜ハーフ模試（40問）＆ 全弱点の完全回収",
      goal: "本番ペース（1問1.5分）で課題Ⅰ・Ⅱともに70%超えを達成する",
      tasks: [
        { id: "d6-1", label: "本番形式 ハーフ模試（40問 / 60分）に挑戦", action: { type: "exam", count: 40 } },
        { id: "d6-2", label: "間違えた問題・保存済みブックマークを総復習", action: { type: "practice", part: "all", category: "all", filter: "wrong", count: 999 } },
        { id: "d6-3", label: "赤シートONで「最頻出数字リスト」を全問言えるか確認", action: { type: "reference", redSheet: true } }
      ]
    },
    {
      day: 7,
      title: "Day 7（試験前日・当日）｜○×総ざらい＆数字の最終確認",
      goal: "新しい範囲に手を広げず、頻出ひっかけと数字の混同をゼロにして本番へ",
      tasks: [
        { id: "d7-1", label: "10秒 ○×ひっかけ 全50問ノンストップ確認", action: { type: "tf", scope: "all" } },
        { id: "d7-2", label: "要復習キューの残り問題を0問にする", action: { type: "practice", part: "all", category: "all", filter: "due", count: 999 } },
        { id: "d7-3", label: "赤シート 頻出数値・比較まとめを試験直前に見直す", action: { type: "reference", redSheet: true } }
      ]
    }
  ];

  // 赤シートで隠す重要キーワード・数値の自動ハイライトパターン
  const RED_SHEET_PATTERN =
    /(1,000人を超える|1,000人超|100人を超える|100人超|3〜5日以内|30日|60日|原則\s*3年間|6か月例外は廃止|6か月以内消去も対象|2年|3年|1億円以下の罰金|4年以下の拘禁刑|200万円以下の罰金|70%以上|各35問以上|本人同意があっても不可|最初の委託者の許諾|原則禁止|項目公表不要|復元も不可|提供先|提供元|受信者の公開鍵|受信者の秘密鍵|送信者の秘密鍵|送信者の公開鍵|プレースホルダ|HTMLエスケープ処理|ワンタイムトークン|オフラインバックアップ|多要素認証|SPF・DKIM・DMARC|SSDに消磁は不可|最小権限の原則|NTP時刻同期)/g;

  let state = QuizStorage.loadState();
  let currentView = "dashboard";

  const practiceSetup = {
    filter: "all",
    part: "all",
    category: "all",
    count: 10
  };

  let session = null;
  let timerInterval = null;
  let lastResult = null;
  let resultFilter = "all";

  // ○×速習状態
  let tfScope = "smart";
  let tfSession = null;

  // 赤シート状態
  let redSheetOn = false;

  // 写真取り込み状態
  const photoState = {
    mode: "instant",
    instantQ: null,
    instantE: null,
    aiImages: [],
    aiExtracted: [],
    ocrImage: null
  };

  function allQuestions() {
    const builtIn = [...(window.QUESTIONS_PART1 || []), ...(window.QUESTIONS_PART2 || [])];
    return [...builtIn, ...(state.customQuestions || [])];
  }

  function allTrueFalse() {
    return window.TRUE_FALSE_QUESTIONS || [];
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function wrapRedMasks(text, isAlreadyHtml) {
    if (isAlreadyHtml) {
      // タグ外のテキスト部分のみ安全に置換
      return text.replace(/(<[^>]+>)|([^<]+)/g, (m, tag, txt) => {
        if (tag) return tag;
        return txt.replace(RED_SHEET_PATTERN, `<span class="red-mask" tabindex="0">$1</span>`);
      });
    }
    return escapeHtml(text).replace(RED_SHEET_PATTERN, `<span class="red-mask" tabindex="0">$1</span>`);
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatDateTime(ts) {
    const d = new Date(ts);
    const m = d.getMonth() + 1;
    const day = d.getDate();
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${m}/${day} ${hh}:${mm}`;
  }

  function formatTime(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(el._timer);
    el._timer = setTimeout(() => {
      el.hidden = true;
    }, 2400);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const label = theme === "dark" ? "☀️ ライトモード" : "🌙 ダークモード";
    const icon = theme === "dark" ? "☀️" : "🌙";
    document.getElementById("btn-theme-toggle").textContent = label;
    document.getElementById("btn-theme-toggle-mobile").textContent = icon;
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    QuizStorage.saveState(state);
    applyTheme(state.theme);
  }

  function updateBadges() {
    const qs = allQuestions();
    const dueCount = qs.filter((q) => QuizStorage.isDueForReview(state, q.id)).length;
    const badge = document.getElementById("nav-due-badge");
    badge.textContent = dueCount;
    badge.hidden = dueCount === 0;
    document.getElementById("bottom-due-dot").hidden = dueCount === 0;

    const tfs = allTrueFalse();
    const tfRemaining = tfs.filter((t) => {
      const p = state.tfProgress[t.id];
      return !p || p.lastCorrect !== true;
    }).length;
    const tfBadge = document.getElementById("nav-tf-badge");
    tfBadge.textContent = tfRemaining;
    tfBadge.hidden = tfRemaining === 0;

    const daysLeft = QuizStorage.daysUntilExam(state);
    const pill = document.getElementById("mobile-countdown-pill");
    if (daysLeft > 0) pill.textContent = `あと${daysLeft}日`;
    else if (daysLeft === 0) pill.textContent = "本日試験！";
    else pill.textContent = "復習モード";
  }

  function showView(viewName) {
    if (currentView === "quiz" && viewName !== "quiz" && viewName !== "result") {
      clearTimer();
      session = null;
    }
    currentView = viewName;
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("is-active"));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add("is-active");

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.view === viewName);
    });
    document.querySelectorAll(".bottom-nav-item").forEach((btn) => {
      const mapped = viewName === "quiz" || viewName === "result" || viewName === "exam-setup" ? "practice-setup" : viewName;
      btn.classList.toggle("is-active", btn.dataset.view === mapped);
    });

    closeMobileMenu();
    window.scrollTo({ top: 0, behavior: "instant" });

    if (viewName === "dashboard") renderDashboard();
    if (viewName === "plan") renderPlanView();
    if (viewName === "truefalse") renderTrueFalseSetup();
    if (viewName === "practice-setup") renderPracticeSetup();
    if (viewName === "reference") renderReference();
    if (viewName === "photo-add") renderPhotoAddView();
    if (viewName === "bank") renderBank();
    updateBadges();
  }

  function closeMobileMenu() {
    document.getElementById("sidebar").classList.remove("is-open");
    document.getElementById("sidebar-backdrop").classList.remove("is-open");
  }

  // ===== 統計計算 =====
  function computeStats(questions) {
    let answeredQuestions = 0;
    let totalAttempts = 0;
    let totalCorrect = 0;
    let mastered = 0;
    let latestCorrectCount = 0;

    questions.forEach((q) => {
      const p = state.progress[q.id];
      if (p && p.attempts > 0) {
        answeredQuestions += 1;
        totalAttempts += p.attempts;
        totalCorrect += p.correct;
        if (p.lastCorrect) latestCorrectCount += 1;
        if (p.streak >= 2) mastered += 1;
      }
    });

    const latestRate = answeredQuestions > 0 ? Math.round((latestCorrectCount / answeredQuestions) * 100) : null;
    const overallRate = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : null;

    return {
      total: questions.length,
      answeredQuestions,
      totalAttempts,
      totalCorrect,
      mastered,
      latestRate,
      overallRate
    };
  }

  function rateColor(rate) {
    if (rate === null) return "var(--border)";
    if (rate >= 70) return "var(--success)";
    if (rate >= 50) return "var(--warning)";
    return "var(--danger)";
  }

  function getCurrentPlanDay() {
    const daysLeft = QuizStorage.daysUntilExam(state);
    if (daysLeft >= 7) return 1;
    if (daysLeft <= 1) return 7;
    return 8 - daysLeft;
  }

  // ===== 1. ダッシュボード =====
  function renderPartCard(containerId, partKey, questions) {
    const s = computeStats(questions);
    const rate = s.latestRate;
    const passed = rate !== null && rate >= 70;
    const statusBadge =
      rate === null
        ? `<span class="tag tag-neutral">未演習</span>`
        : passed
          ? `<span class="tag tag-pass">70%クリア</span>`
          : `<span class="tag tag-fail">合格まであと ${70 - rate}%</span>`;

    const el = document.getElementById(containerId);
    el.innerHTML = `
      <div class="part-meter-head">
        <span class="tag ${partKey === "part1" ? "tag-part1" : "tag-part2"}">${partKey === "part1" ? "課題Ⅰ" : "課題Ⅱ"}</span>
        ${statusBadge}
      </div>
      <h3>${partKey === "part1" ? "個人情報保護法・マイナンバー法" : "対策と情報セキュリティ"}</h3>
      <div class="part-meter-score">
        <span>${rate === null ? "—%" : rate + "%"}</span>
        <span class="muted">演習済 ${s.answeredQuestions}/${s.total}問・定着 ${s.mastered}問</span>
      </div>
      <div class="meter-bar-wrap">
        <div class="meter-bar-fill" style="width:${rate ?? 0}%; background:${rateColor(rate)};"></div>
        <div class="meter-pass-line"></div>
        <div class="meter-pass-label">合格 70%</div>
      </div>
      <div style="margin-top:12px;">
        <button class="btn btn-secondary btn-sm" data-start-part="${partKey}">この課題を10問解く</button>
      </div>
    `;

    el.querySelector(`[data-start-part="${partKey}"]`).addEventListener("click", () => {
      startPracticeWithOptions({ part: partKey, category: "all", filter: "all", count: 10 });
    });
  }

  function renderDashboard() {
    const qs = allQuestions();
    const p1 = qs.filter((q) => q.part === "part1");
    const p2 = qs.filter((q) => q.part === "part2");
    const p1s = computeStats(p1);
    const p2s = computeStats(p2);
    const allStats = computeStats(qs);
    const dueCount = qs.filter((q) => QuizStorage.isDueForReview(state, q.id)).length;
    const streakDays = QuizStorage.getStreakDays(state);
    const daysLeft = QuizStorage.daysUntilExam(state);
    const todayPlanDay = getCurrentPlanDay();
    const planItem = SEVEN_DAY_PLAN.find((d) => d.day === todayPlanDay) || SEVEN_DAY_PLAN[0];

    // 1週間スプリントバナー
    let missionDesc = planItem.goal;
    if (p1s.latestRate !== null && p1s.latestRate < 70 && (p2s.latestRate === null || p1s.latestRate <= p2s.latestRate)) {
      missionDesc = `課題Ⅰが現在 ${p1s.latestRate}%（合格まであと ${70 - p1s.latestRate}%）。まずは課題Ⅰを優先して引き上げましょう。`;
    } else if (p2s.latestRate !== null && p2s.latestRate < 70) {
      missionDesc = `課題Ⅱが現在 ${p2s.latestRate}%（合格まであと ${70 - p2s.latestRate}%）。セキュリティ・物理/技術対策を集中的に潰しましょう。`;
    } else if (p1s.latestRate >= 70 && p2s.latestRate >= 70) {
      missionDesc = `両課題とも70%到達中！模試と○×速習でひっかけミスをゼロにして本番に備えましょう。`;
    }

    const bannerEl = document.getElementById("sprint-banner");
    bannerEl.innerHTML = `
      <div class="sprint-banner-left">
        <div class="countdown-box">
          <span class="countdown-label">${daysLeft >= 0 ? "試験まで" : "学習中"}</span>
          <span class="countdown-num">${daysLeft > 0 ? daysLeft + "日" : daysLeft === 0 ? "当日" : "済"}</span>
        </div>
        <div>
          <h2>${escapeHtml(planItem.title)}</h2>
          <p>${escapeHtml(missionDesc)}</p>
        </div>
      </div>
      <button class="sprint-banner-btn" id="btn-open-today-plan">今日のメニューを開く →</button>
    `;
    document.getElementById("btn-open-today-plan").addEventListener("click", () => showView("plan"));

    // クイックボタンのサブテキスト更新
    document.getElementById("quick-review-sub").textContent =
      dueCount > 0 ? `復習待ち ${dueCount}問を即回収` : "未解答・弱点から優先出題";
    const tfMastered = allTrueFalse().filter((t) => state.tfProgress[t.id]?.lastCorrect).length;
    document.getElementById("quick-tf-sub").textContent = `クリア済 ${tfMastered}/${allTrueFalse().length}問`;

    renderPartCard("card-part1-status", "part1", p1);
    renderPartCard("card-part2-status", "part2", p2);

    document.getElementById("dashboard-kpis").innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">今日の復習待ち</div>
        <div class="kpi-value" style="color:${dueCount > 0 ? "var(--danger)" : "var(--success)"}">${dueCount}<span style="font-size:0.95rem;font-weight:600"> 問</span></div>
        <div class="kpi-sub">短期集中スケジュール</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">四肢択一 カバー</div>
        <div class="kpi-value">${allStats.answeredQuestions}<span style="font-size:0.95rem;font-weight:600"> / ${allStats.total}</span></div>
        <div class="kpi-sub">定着（2連続正解）: ${allStats.mastered}問</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">10秒 ○× クリア</div>
        <div class="kpi-value">${tfMastered}<span style="font-size:0.95rem;font-weight:600"> / ${allTrueFalse().length}</span></div>
        <div class="kpi-sub">ひっかけ肢の瞬殺力</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">連続学習日数</div>
        <div class="kpi-value">${streakDays}<span style="font-size:0.95rem;font-weight:600"> 日</span></div>
        <div class="kpi-sub">累計 ${allStats.totalAttempts}問解答</div>
      </div>
    `;

    // 分野別バー
    const catContainer = document.getElementById("dashboard-categories");
    const catRows = [];
    ["part1", "part2"].forEach((partKey) => {
      const partCats = Array.from(
        new Set([...CATEGORIES_BY_PART[partKey], ...qs.filter((q) => q.part === partKey).map((q) => q.category)])
      );
      partCats.forEach((cat) => {
        const items = qs.filter((q) => q.part === partKey && q.category === cat);
        if (items.length === 0) return;
        catRows.push({ partKey, cat, count: items.length, st: computeStats(items) });
      });
    });

    catContainer.innerHTML = catRows
      .map(
        (r) => `
      <div class="cat-row" data-cat-part="${r.partKey}" data-cat-name="${escapeHtml(r.cat)}">
        <div class="cat-name">
          <span class="cat-part-small">${r.partKey === "part1" ? "課題Ⅰ" : "課題Ⅱ"}（${r.st.answeredQuestions}/${r.count}問）</span>
          ${escapeHtml(r.cat)}
        </div>
        <div class="cat-bar-bg">
          <div class="cat-bar-fill" style="width:${r.st.latestRate ?? 0}%; background:${rateColor(r.st.latestRate)};"></div>
        </div>
        <div class="cat-stat" style="color:${r.st.latestRate === null ? "var(--text-muted)" : rateColor(r.st.latestRate)}">
          ${r.st.latestRate === null ? "未演習" : r.st.latestRate + "%"}
        </div>
      </div>
    `
      )
      .join("");

    catContainer.querySelectorAll(".cat-row").forEach((row) => {
      row.addEventListener("click", () => {
        startPracticeWithOptions({
          part: row.dataset.catPart,
          category: row.dataset.catName,
          filter: "all",
          count: 999
        });
      });
    });

    const histEl = document.getElementById("dashboard-history");
    if (!state.history || state.history.length === 0) {
      histEl.innerHTML = `<p class="muted">まだ演習履歴がありません。まずは上の「今日のメニュー」か「10秒 ○×速習」から始めてみましょう。</p>`;
    } else {
      histEl.innerHTML = `<div class="history-list">${state.history
        .slice(0, 8)
        .map((h) => {
          const badge =
            h.mode === "exam"
              ? h.passed
                ? `<span class="tag tag-pass">合格圏</span>`
                : `<span class="tag tag-fail">要強化</span>`
              : `<span class="tag tag-neutral">${h.mode === "tf" ? "○×" : "演習"}</span>`;
          const partInfo =
            h.mode === "exam"
              ? `課題Ⅰ ${h.part1Rate}% ／ 課題Ⅱ ${h.part2Rate}%`
              : `${h.correct}/${h.total}問正解（${h.rate}%）`;
          return `
            <div class="history-row">
              <div>${badge}<strong style="margin-left:6px;">${escapeHtml(h.label)}</strong></div>
              <div class="muted">${partInfo} ・ ${formatDateTime(h.timestamp)}</div>
            </div>
          `;
        })
        .join("")}</div>`;
    }
  }

  // ===== 2. 7日間合格プラン =====
  function runPlanAction(action) {
    if (action.type === "practice") {
      startPracticeWithOptions({
        part: action.part || "all",
        category: action.category || "all",
        filter: action.filter || "all",
        count: action.count || 10
      });
    } else if (action.type === "tf") {
      showView("truefalse");
      startTrueFalseSession(action.scope || "smart", action.limit || null);
    } else if (action.type === "exam") {
      startExam(action.count || 20);
    } else if (action.type === "reference") {
      if (action.redSheet) redSheetOn = true;
      showView("reference");
    }
  }

  function renderPlanView() {
    document.getElementById("input-exam-date").value = state.examDate || "";
    const todayDay = getCurrentPlanDay();
    const container = document.getElementById("plan-timeline");

    container.innerHTML = SEVEN_DAY_PLAN.map((dayObj) => {
      const doneCount = dayObj.tasks.filter((t) => state.planDone[t.id]).length;
      const isComplete = doneCount === dayObj.tasks.length;
      const isToday = dayObj.day === todayDay;
      return `
        <div class="plan-day-card ${isToday ? "is-today" : ""} ${isComplete ? "is-complete" : ""}">
          <div class="plan-day-head">
            <h3 class="plan-day-title">${escapeHtml(dayObj.title)}</h3>
            <div>
              ${isToday ? `<span class="tag tag-part1">今日の目標</span>` : ""}
              <span class="tag ${isComplete ? "tag-pass" : "tag-neutral"}">${doneCount}/${dayObj.tasks.length} 完了</span>
            </div>
          </div>
          <p class="muted" style="margin-bottom:10px;">🎯 ${escapeHtml(dayObj.goal)}</p>
          <div class="plan-tasks">
            ${dayObj.tasks
              .map((t) => {
                const checked = !!state.planDone[t.id];
                return `
                  <div class="plan-task-row">
                    <label class="plan-task-check ${checked ? "is-done" : ""}">
                      <input type="checkbox" data-plan-check="${t.id}" ${checked ? "checked" : ""} />
                      <span>${escapeHtml(t.label)}</span>
                    </label>
                    <button class="btn btn-primary btn-sm" data-plan-run="${t.id}">今すぐ開始</button>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    }).join("");

    container.querySelectorAll("[data-plan-check]").forEach((cb) => {
      cb.addEventListener("change", () => {
        QuizStorage.togglePlanTask(state, cb.dataset.planCheck);
        renderPlanView();
      });
    });

    container.querySelectorAll("[data-plan-run]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tid = btn.dataset.planRun;
        for (const d of SEVEN_DAY_PLAN) {
          const found = d.tasks.find((t) => t.id === tid);
          if (found) {
            runPlanAction(found.action);
            break;
          }
        }
      });
    });
  }

  // ===== 3. 10秒 ○×速習モード =====
  function renderTrueFalseSetup() {
    document.getElementById("tf-setup-panel").hidden = false;
    document.getElementById("tf-runner-panel").hidden = true;
    document.getElementById("tf-result-panel").hidden = true;

    const all = allTrueFalse();
    const cleared = all.filter((t) => state.tfProgress[t.id]?.lastCorrect === true).length;
    const wrong = all.filter((t) => state.tfProgress[t.id]?.lastCorrect === false).length;
    const unseen = all.filter((t) => !state.tfProgress[t.id]).length;

    document.getElementById("tf-stats-row").innerHTML = `
      <div class="tf-stat-box"><strong style="color:var(--success)">${cleared}/${all.length}</strong><span>クリア済み</span></div>
      <div class="tf-stat-box"><strong style="color:var(--danger)">${wrong}問</strong><span>要リベンジ</span></div>
      <div class="tf-stat-box"><strong>${unseen}問</strong><span>未挑戦</span></div>
    `;

    document.querySelectorAll("#tf-scope-chips .chip").forEach((c) => {
      c.classList.toggle("is-selected", c.dataset.tfScope === tfScope);
    });
  }

  function startTrueFalseSession(scope, customLimit, explicitItems) {
    const all = allTrueFalse();
    let list = explicitItems;
    if (!list) {
      if (scope === "wrong") {
        list = shuffle(all.filter((t) => state.tfProgress[t.id]?.lastCorrect === false));
      } else if (scope === "part1") {
        list = shuffle(all.filter((t) => t.part === "part1"));
      } else if (scope === "part2") {
        list = shuffle(all.filter((t) => t.part === "part2"));
      } else if (scope === "all") {
        list = shuffle(all);
      } else {
        // smart: 不正解優先 → 未解答 → ランダム で10問
        const wrongs = shuffle(all.filter((t) => state.tfProgress[t.id]?.lastCorrect === false));
        const unseens = shuffle(all.filter((t) => !state.tfProgress[t.id]));
        const others = shuffle(all.filter((t) => state.tfProgress[t.id]?.lastCorrect === true));
        list = [...wrongs, ...unseens, ...others].slice(0, 10);
      }
      if (customLimit && list.length > customLimit) {
        list = list.slice(0, customLimit);
      }
    }

    if (!list || list.length === 0) {
      showToast("該当する○×問題がありません");
      renderTrueFalseSetup();
      return;
    }

    tfSession = {
      scope,
      items: list.map((q) => ({ q, userAns: null, isCorrect: null })),
      idx: 0,
      streak: 0
    };

    document.getElementById("tf-setup-panel").hidden = true;
    document.getElementById("tf-result-panel").hidden = true;
    document.getElementById("tf-runner-panel").hidden = false;
    renderTrueFalseQuestion();
  }

  function renderTrueFalseQuestion() {
    if (!tfSession) return;
    const item = tfSession.items[tfSession.idx];
    const total = tfSession.items.length;

    document.getElementById("tf-counter").textContent = `${tfSession.idx + 1} / ${total}`;
    document.getElementById("tf-streak-pill").textContent = `連続正解: ${tfSession.streak}`;
    document.getElementById("tf-progress-fill").style.width = `${((tfSession.idx + 1) / total) * 100}%`;

    document.getElementById("tf-meta").innerHTML = `
      <span class="tag ${item.q.part === "part1" ? "tag-part1" : "tag-part2"}">${item.q.part === "part1" ? "課題Ⅰ" : "課題Ⅱ"}</span>
      <span class="tag tag-neutral">${escapeHtml(item.q.category)}</span>
    `;
    document.getElementById("tf-statement").textContent = item.q.statement;

    const fb = document.getElementById("tf-feedback");
    const ansCtrl = document.getElementById("tf-controls-answer");
    const nextCtrl = document.getElementById("tf-controls-next");

    if (item.userAns === null) {
      fb.hidden = true;
      ansCtrl.hidden = false;
      nextCtrl.hidden = true;
    } else {
      fb.hidden = false;
      ansCtrl.hidden = true;
      nextCtrl.hidden = false;
      const banner = document.getElementById("tf-feedback-banner");
      banner.className = `explanation-banner ${item.isCorrect ? "is-correct" : "is-wrong"}`;
      banner.textContent = item.isCorrect
        ? `⭕ 正解！（答え：${item.q.answer ? "正しい" : "誤り"}）`
        : `❌ 不正解（正解は「${item.q.answer ? "正しい" : "誤り"}」）`;
      document.getElementById("tf-feedback-text").textContent = item.q.explanation;
      document.getElementById("btn-tf-next").textContent =
        tfSession.idx === total - 1 ? "結果を見る →" : "次の問題へ →";
    }
  }

  function answerTrueFalse(val) {
    if (!tfSession) return;
    const item = tfSession.items[tfSession.idx];
    if (item.userAns !== null) return;
    item.userAns = val;
    item.isCorrect = val === item.q.answer;
    if (item.isCorrect) tfSession.streak += 1;
    else tfSession.streak = 0;
    QuizStorage.recordTrueFalse(state, item.q.id, item.isCorrect);
    updateBadges();
    renderTrueFalseQuestion();
  }

  function finishTrueFalse() {
    if (!tfSession) return;
    const total = tfSession.items.length;
    const correct = tfSession.items.filter((i) => i.isCorrect).length;
    const rate = Math.round((correct / total) * 100);
    const wrongs = tfSession.items.filter((i) => !i.isCorrect).map((i) => i.q);

    QuizStorage.addHistory(state, {
      mode: "tf",
      label: `10秒 ○×速習（${total}問）`,
      total,
      correct,
      rate,
      timestamp: Date.now()
    });

    document.getElementById("tf-runner-panel").hidden = true;
    document.getElementById("tf-result-panel").hidden = false;

    document.getElementById("tf-result-hero").innerHTML = `
      <div>
        <div class="muted">○×速習スコア</div>
        <div class="result-score-big">${correct} / ${total} <span style="font-size:1.25rem;color:var(--text-muted)">(${rate}%)</span></div>
      </div>
      <div class="result-verdict ${rate >= 80 ? "tag-pass" : "tag-accent"}">
        ${wrongs.length === 0 ? "🎉 全問正解！パーフェクト！" : `あと ${wrongs.length} 問を今すぐ潰そう`}
      </div>
    `;

    const retryBtn = document.getElementById("btn-tf-retry-wrong");
    retryBtn.hidden = wrongs.length === 0;
    retryBtn.textContent = `間違えた ${wrongs.length} 問だけ即リベンジ`;
    retryBtn._wrongItems = wrongs;

    document.getElementById("tf-result-list").innerHTML = tfSession.items
      .map(
        (it) => `
      <div class="result-review-item">
        <div class="result-review-head">
          <span class="tag ${it.isCorrect ? "tag-pass" : "tag-fail"}">${it.isCorrect ? "⭕ 正解" : "❌ 不正解"}</span>
          <span class="tag tag-neutral">${escapeHtml(it.q.category)}</span>
        </div>
        <p style="font-weight:700;margin-bottom:6px;">${escapeHtml(it.q.statement)}</p>
        <p style="font-size:0.87rem;margin:0;">${escapeHtml(it.q.explanation)}</p>
      </div>
    `
      )
      .join("");
  }

  // ===== 4. 四肢択一 演習セットアップ =====
  function getFilteredQuestions(opts) {
    const qs = allQuestions();
    return qs.filter((q) => {
      if (opts.part !== "all" && q.part !== opts.part) return false;
      if (opts.category !== "all" && q.category !== opts.category) return false;
      const p = state.progress[q.id];
      if (opts.filter === "due") return QuizStorage.isDueForReview(state, q.id);
      if (opts.filter === "wrong") return p && p.attempts > 0 && p.lastCorrect === false;
      if (opts.filter === "unseen") return !p || p.attempts === 0;
      if (opts.filter === "bookmarked") return p && p.bookmarked;
      if (opts.filter === "high-freq") return (q.frequency || 2) >= 3;
      return true;
    });
  }

  function populateCategorySelect(selectEl, partVal) {
    const qs = allQuestions();
    const cats = new Set();
    if (partVal === "all" || partVal === "part1") CATEGORIES_BY_PART.part1.forEach((c) => cats.add(c));
    if (partVal === "all" || partVal === "part2") CATEGORIES_BY_PART.part2.forEach((c) => cats.add(c));
    qs.forEach((q) => {
      if (partVal === "all" || q.part === partVal) cats.add(q.category);
    });
    const prev = selectEl.value;
    selectEl.innerHTML =
      `<option value="all">すべての分野</option>` +
      Array.from(cats)
        .map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`)
        .join("");
    selectEl.value = Array.from(cats).includes(prev) ? prev : "all";
  }

  function renderPracticeSetup() {
    const partSel = document.getElementById("practice-part-select");
    const catSel = document.getElementById("practice-category-select");
    partSel.value = practiceSetup.part;
    populateCategorySelect(catSel, practiceSetup.part);
    catSel.value = practiceSetup.category;

    document.querySelectorAll("#practice-filter-chips .chip").forEach((c) => {
      c.classList.toggle("is-selected", c.dataset.filter === practiceSetup.filter);
    });
    document.querySelectorAll("#practice-count-chips .chip").forEach((c) => {
      c.classList.toggle("is-selected", Number(c.dataset.count) === practiceSetup.count);
    });

    const matches = getFilteredQuestions(practiceSetup);
    const actualCount = Math.min(matches.length, practiceSetup.count);
    document.getElementById("practice-match-count").textContent = `対象問題：${matches.length}問（うち ${actualCount}問を出題）`;
    document.getElementById("btn-start-practice").disabled = matches.length === 0;
  }

  function startPracticeWithOptions(opts) {
    const matched = getFilteredQuestions(opts);
    if (matched.length === 0) {
      showToast("条件に一致する問題がありません");
      return;
    }
    const shuffleQ = document.getElementById("opt-shuffle-questions").checked;
    const shuffleC = document.getElementById("opt-shuffle-choices").checked;

    let ordered = shuffleQ ? shuffle(matched) : matched.slice();
    if (opts.filter === "due") {
      ordered.sort((a, b) => (state.progress[a.id]?.nextReviewAt || 0) - (state.progress[b.id]?.nextReviewAt || 0));
    }
    const picked = ordered.slice(0, opts.count || 10);
    const label =
      opts.label ||
      (opts.category !== "all"
        ? `分野：${opts.category}`
        : opts.part === "all"
          ? "四肢択一 演習"
          : `${opts.part === "part1" ? "課題Ⅰ" : "課題Ⅱ"} 演習`);

    startSession({
      mode: "practice",
      label,
      questions: picked,
      shuffleChoices: shuffleC,
      timeLimitSec: null
    });
  }

  // ===== 5. 本番形式模試 =====
  function startExam(totalCount) {
    const qs = allQuestions();
    const p1 = shuffle(qs.filter((q) => q.part === "part1"));
    const p2 = shuffle(qs.filter((q) => q.part === "part2"));
    const half = Math.floor(totalCount / 2);
    const picked1 = p1.slice(0, half);
    const picked2 = p2.slice(0, totalCount - picked1.length);
    const combined = [...picked1, ...picked2];
    const timeLimitSec = Math.round(combined.length * 90);

    startSession({
      mode: "exam",
      label: `本番形式模試（${combined.length}問）`,
      questions: combined,
      shuffleChoices: true,
      timeLimitSec
    });
  }

  // ===== 6. クイズ・模試実行 =====
  function prepareItem(q, shouldShuffleChoices) {
    const indices = q.choices.map((_, idx) => idx);
    // 写真そのまま問題など選択肢位置が写真と連動する問題は順番を固定
    const order = shouldShuffleChoices && !q.lockChoiceOrder ? shuffle(indices) : indices;
    return {
      question: q,
      choiceOrder: order,
      selectedChoicePos: null,
      flagged: false,
      rated: null
    };
  }

  function openLightbox(src) {
    if (!src) return;
    document.getElementById("lightbox-img").src = src;
    document.getElementById("modal-lightbox").hidden = false;
  }

  function closeLightbox() {
    document.getElementById("modal-lightbox").hidden = true;
    document.getElementById("lightbox-img").src = "";
  }

  async function renderQuestionImages(q, showExplanationImg) {
    const qWrap = document.getElementById("question-image-wrap");
    const qImg = document.getElementById("question-image-el");
    const eWrap = document.getElementById("explanation-image-wrap");
    const eImg = document.getElementById("explanation-image-el");

    qWrap.hidden = true;
    eWrap.hidden = true;

    if (q.imageId && window.PhotoImporter) {
      const src = await PhotoImporter.getImage(q.imageId);
      if (src && session && session.items[session.currentIndex]?.question.id === q.id) {
        qImg.src = src;
        qWrap.hidden = false;
      }
    }

    if (showExplanationImg && q.explanationImageId && window.PhotoImporter) {
      const src = await PhotoImporter.getImage(q.explanationImageId);
      if (src && session && session.items[session.currentIndex]?.question.id === q.id) {
        eImg.src = src;
        eWrap.hidden = false;
      }
    }
  }

  function startSession({ mode, label, questions, shuffleChoices, timeLimitSec }) {
    clearTimer();
    session = {
      mode,
      label,
      items: questions.map((q) => prepareItem(q, shuffleChoices)),
      currentIndex: 0,
      startedAt: Date.now(),
      remainingSec: timeLimitSec
    };

    showView("quiz");

    const timerEl = document.getElementById("quiz-timer");
    if (mode === "exam" && timeLimitSec) {
      timerEl.hidden = false;
      timerEl.classList.remove("is-urgent");
      timerEl.textContent = formatTime(session.remainingSec);
      startRemainingTimer();
    } else {
      timerEl.hidden = true;
    }

    renderQuizQuestion();
  }

  function startRemainingTimer() {
    const timerEl = document.getElementById("quiz-timer");
    if (!session || session.mode !== "exam") return;
    timerInterval = setInterval(() => {
      if (!session) return clearTimer();
      session.remainingSec -= 1;
      timerEl.textContent = formatTime(session.remainingSec);
      if (session.remainingSec <= 180) timerEl.classList.add("is-urgent");
      if (session.remainingSec <= 0) {
        clearTimer();
        showToast("制限時間になりました。採点します。");
        finishSession();
      }
    }, 1000);
  }

  function clearTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function renderExamNavStrip() {
    const strip = document.getElementById("exam-nav-strip");
    if (!session || session.mode !== "exam") {
      strip.hidden = true;
      return;
    }
    strip.hidden = false;
    strip.innerHTML = session.items
      .map((it, idx) => {
        const cls = [
          "exam-q-dot",
          idx === session.currentIndex ? "is-current" : "",
          it.selectedChoicePos !== null ? "is-answered" : "",
          it.flagged ? "is-flagged" : ""
        ]
          .filter(Boolean)
          .join(" ");
        return `<button class="${cls}" data-jump="${idx}">${idx + 1}</button>`;
      })
      .join("");

    strip.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        session.currentIndex = Number(btn.dataset.jump);
        renderQuizQuestion();
      });
    });
  }

  function renderQuizQuestion() {
    if (!session) return;
    const idx = session.currentIndex;
    const total = session.items.length;
    const item = session.items[idx];
    const q = item.question;
    const prog = QuizStorage.getProgress(state, q.id);

    document.getElementById("quiz-mode-badge").textContent = session.mode === "exam" ? "模試" : session.label;
    document.getElementById("quiz-counter").textContent = `${idx + 1} / ${total}`;
    document.getElementById("quiz-progress-fill").style.width = `${((idx + 1) / total) * 100}%`;

    const flagBtn = document.getElementById("btn-toggle-flag");
    flagBtn.textContent = item.flagged ? "🚩 見直し" : "🏳️ 見直し";
    flagBtn.classList.toggle("btn-secondary", item.flagged);

    const bmBtn = document.getElementById("btn-toggle-bookmark");
    bmBtn.textContent = prog.bookmarked ? "★ 保存済" : "☆ 保存";
    bmBtn.classList.toggle("btn-secondary", prog.bookmarked);

    renderExamNavStrip();

    const stars = "★".repeat(q.frequency || 2);
    document.getElementById("question-meta").innerHTML = `
      <span class="tag ${q.part === "part1" ? "tag-part1" : "tag-part2"}">${q.part === "part1" ? "課題Ⅰ" : "課題Ⅱ"}</span>
      <span class="tag tag-neutral">${escapeHtml(q.category)}</span>
      <span class="tag tag-accent">頻出 ${stars}</span>
      ${q.lawRef ? `<span class="tag tag-neutral">${escapeHtml(q.lawRef)}</span>` : ""}
    `;

    document.getElementById("question-stem").textContent = `Q${idx + 1}. ${q.stem}`;

    const isPracticeAnswered = session.mode === "practice" && item.selectedChoicePos !== null;
    renderQuestionImages(q, isPracticeAnswered);
    const correctPos = item.choiceOrder.indexOf(q.answerIndex);

    const choicesEl = document.getElementById("choices-list");
    choicesEl.innerHTML = item.choiceOrder
      .map((origIdx, pos) => {
        let cls = "choice-btn";
        if (session.mode === "exam" && item.selectedChoicePos === pos) {
          cls += " is-selected";
        } else if (isPracticeAnswered) {
          if (pos === correctPos) cls += " is-correct";
          else if (pos === item.selectedChoicePos) cls += " is-wrong";
        }
        return `
          <button class="${cls}" data-choice-pos="${pos}" ${isPracticeAnswered ? "disabled" : ""}>
            <span class="choice-label">${CHOICE_LABELS[pos]}</span>
            <span>${escapeHtml(q.choices[origIdx])}</span>
          </button>
        `;
      })
      .join("");

    choicesEl.querySelectorAll("[data-choice-pos]").forEach((btn) => {
      btn.addEventListener("click", () => handleSelectChoice(Number(btn.dataset.choicePos)));
    });

    const expBox = document.getElementById("explanation-box");
    if (isPracticeAnswered) {
      const isCorrect = item.selectedChoicePos === correctPos;
      expBox.hidden = false;
      const banner = document.getElementById("explanation-banner");
      banner.className = `explanation-banner ${isCorrect ? "is-correct" : "is-wrong"}`;
      banner.innerHTML = `
        <span>${isCorrect ? "⭕ 正解！" : `❌ 不正解（正解は「${CHOICE_LABELS[correctPos]}」）`}</span>
        <span style="font-size:0.8rem;font-weight:600;">${q.lawRef ? escapeHtml(q.lawRef) : ""}</span>
      `;
      document.getElementById("explanation-body").textContent = q.explanation;

      const breakdownEl = document.getElementById("choice-breakdown");
      if (q.choiceNotes && q.choiceNotes.length === q.choices.length) {
        breakdownEl.hidden = false;
        breakdownEl.innerHTML =
          `<strong>各選択肢のポイント</strong><ul>` +
          item.choiceOrder
            .map((origIdx, pos) => `<li><strong>${CHOICE_LABELS[pos]}：</strong>${escapeHtml(q.choiceNotes[origIdx])}</li>`)
            .join("") +
          `</ul>`;
      } else {
        breakdownEl.hidden = true;
      }

      const tipEl = document.getElementById("explanation-tip");
      if (q.tip) {
        tipEl.hidden = false;
        tipEl.innerHTML = `<strong>💡 ひっかけ・暗記ポイント：</strong>${escapeHtml(q.tip)}`;
      } else {
        tipEl.hidden = true;
      }

      document.querySelectorAll(".confidence-btns [data-rating]").forEach((btn) => {
        btn.classList.toggle("is-picked", item.rated === btn.dataset.rating);
      });

      document.getElementById("question-user-note").value = prog.note || "";
    } else {
      expBox.hidden = true;
    }

    const prevBtn = document.getElementById("btn-prev-question");
    const nextBtn = document.getElementById("btn-next-question");
    const finishBtn = document.getElementById("btn-finish-exam");

    if (session.mode === "exam") {
      prevBtn.hidden = idx === 0;
      nextBtn.hidden = idx === total - 1;
      nextBtn.disabled = false;
      nextBtn.textContent = "次へ →";
      finishBtn.hidden = false;
      const answeredCount = session.items.filter((i) => i.selectedChoicePos !== null).length;
      finishBtn.textContent = `採点 (${answeredCount}/${total})`;
    } else {
      prevBtn.hidden = true;
      finishBtn.hidden = true;
      nextBtn.hidden = false;
      nextBtn.disabled = !isPracticeAnswered;
      nextBtn.textContent = idx === total - 1 ? "結果を見る →" : "次の問題へ →";
    }
  }

  function handleSelectChoice(pos) {
    if (!session) return;
    const item = session.items[session.currentIndex];
    if (session.mode === "practice") {
      if (item.selectedChoicePos !== null) return;
      item.selectedChoicePos = pos;
      const origChoiceIdx = item.choiceOrder[pos];
      const isCorrect = origChoiceIdx === item.question.answerIndex;
      QuizStorage.recordAnswer(state, item.question.id, isCorrect);
      updateBadges();
      renderQuizQuestion();
    } else {
      item.selectedChoicePos = pos;
      renderQuizQuestion();
    }
  }

  function finishSession() {
    if (!session) return;
    clearTimer();

    if (session.mode === "exam") {
      const unanswered = session.items.filter((i) => i.selectedChoicePos === null).length;
      if (unanswered > 0 && session.remainingSec > 0) {
        if (!confirm(`未解答が ${unanswered} 問あります。このまま採点しますか？`)) {
          startRemainingTimer();
          return;
        }
      }
      session.items.forEach((it) => {
        const origIdx = it.selectedChoicePos !== null ? it.choiceOrder[it.selectedChoicePos] : -1;
        QuizStorage.recordAnswer(state, it.question.id, origIdx === it.question.answerIndex);
      });
    }

    const total = session.items.length;
    let correct = 0;
    let p1Total = 0, p1Correct = 0;
    let p2Total = 0, p2Correct = 0;

    const details = session.items.map((it) => {
      const origIdx = it.selectedChoicePos !== null ? it.choiceOrder[it.selectedChoicePos] : -1;
      const isCorrect = origIdx === it.question.answerIndex;
      if (isCorrect) correct += 1;
      if (it.question.part === "part1") {
        p1Total += 1;
        if (isCorrect) p1Correct += 1;
      } else {
        p2Total += 1;
        if (isCorrect) p2Correct += 1;
      }
      return { item: it, isCorrect, correctPos: it.choiceOrder.indexOf(it.question.answerIndex) };
    });

    const rate = Math.round((correct / total) * 100);
    const p1Rate = p1Total > 0 ? Math.round((p1Correct / p1Total) * 100) : null;
    const p2Rate = p2Total > 0 ? Math.round((p2Correct / p2Total) * 100) : null;
    const passed = session.mode === "exam" && (p1Rate === null || p1Rate >= 70) && (p2Rate === null || p2Rate >= 70);

    QuizStorage.addHistory(state, {
      mode: session.mode,
      label: session.label,
      total,
      correct,
      rate,
      part1Rate: p1Rate,
      part2Rate: p2Rate,
      passed,
      timestamp: Date.now()
    });

    lastResult = {
      mode: session.mode,
      label: session.label,
      total,
      correct,
      rate,
      p1Total,
      p1Correct,
      p1Rate,
      p2Total,
      p2Correct,
      p2Rate,
      passed,
      elapsedSec: Math.round((Date.now() - session.startedAt) / 1000),
      details
    };
    session = null;
    resultFilter = "all";
    renderResult();
    showView("result");
  }

  // ===== 7. 結果画面 =====
  function renderResult() {
    if (!lastResult) return;
    const r = lastResult;
    document.getElementById("result-title").textContent = r.mode === "exam" ? "模試 採点結果" : "演習結果";
    document.getElementById("result-subtitle").textContent = `${r.label} ・ 所要時間 ${formatTime(r.elapsedSec)}`;

    const wrongQuestions = r.details.filter((d) => !d.isCorrect).map((d) => d.item.question);
    const retryBtn = document.getElementById("btn-retry-wrong");
    retryBtn.hidden = wrongQuestions.length === 0;
    retryBtn.textContent = `間違えた ${wrongQuestions.length} 問だけ即解き直し`;

    let verdictHtml = "";
    if (r.mode === "exam") {
      verdictHtml = r.passed
        ? `<div class="result-verdict tag-pass">🎉 合格ライン到達！（両課題70%↑）</div>`
        : `<div class="result-verdict tag-fail">📝 合格ライン未達（両課題70%が必要）</div>`;
    } else {
      verdictHtml =
        wrongQuestions.length === 0
          ? `<div class="result-verdict tag-pass">🎉 全問正解！この調子！</div>`
          : r.rate >= 70
            ? `<div class="result-verdict tag-pass">👍 70%クリア（残り${wrongQuestions.length}問を即回収しよう）</div>`
            : `<div class="result-verdict tag-accent">💪 不正解${wrongQuestions.length}問を復習キューに追加</div>`;
    }

    document.getElementById("result-hero").innerHTML = `
      <div>
        <div class="muted">総合スコア</div>
        <div class="result-score-big">${r.correct} / ${r.total} <span style="font-size:1.3rem;color:var(--text-muted)">(${r.rate}%)</span></div>
      </div>
      ${verdictHtml}
    `;

    const breakdownEl = document.getElementById("result-part-breakdown");
    const cards = [];
    if (r.p1Total > 0) {
      cards.push(`
        <div class="card">
          <div class="part-meter-head">
            <span class="tag tag-part1">課題Ⅰ</span>
            <span class="tag ${r.p1Rate >= 70 ? "tag-pass" : "tag-fail"}">${r.p1Rate >= 70 ? "70%クリア" : "70%未満"}</span>
          </div>
          <h3>個人情報保護法・マイナンバー法</h3>
          <div class="part-meter-score">${r.p1Rate}% <span class="muted">(${r.p1Correct}/${r.p1Total}問)</span></div>
        </div>
      `);
    }
    if (r.p2Total > 0) {
      cards.push(`
        <div class="card">
          <div class="part-meter-head">
            <span class="tag tag-part2">課題Ⅱ</span>
            <span class="tag ${r.p2Rate >= 70 ? "tag-pass" : "tag-fail"}">${r.p2Rate >= 70 ? "70%クリア" : "70%未満"}</span>
          </div>
          <h3>対策と情報セキュリティ</h3>
          <div class="part-meter-score">${r.p2Rate}% <span class="muted">(${r.p2Correct}/${r.p2Total}問)</span></div>
        </div>
      `);
    }
    breakdownEl.innerHTML = cards.join("");
    renderResultReviewList();
  }

  function renderResultReviewList() {
    if (!lastResult) return;
    document.querySelectorAll("#result-filter-chips .chip").forEach((c) => {
      c.classList.toggle("is-selected", c.dataset.rfilter === resultFilter);
    });

    const filtered = lastResult.details.filter((d) => {
      if (resultFilter === "wrong") return !d.isCorrect;
      if (resultFilter === "flagged") return d.item.flagged;
      return true;
    });

    const listEl = document.getElementById("result-review-list");
    if (filtered.length === 0) {
      listEl.innerHTML = `<p class="muted">該当する問題はありません。</p>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((d) => {
        const q = d.item.question;
        const userAnsText =
          d.item.selectedChoicePos !== null
            ? `${CHOICE_LABELS[d.item.selectedChoicePos]}：${q.choices[d.item.choiceOrder[d.item.selectedChoicePos]]}`
            : "未解答";
        const correctText = `${CHOICE_LABELS[d.correctPos]}：${q.choices[q.answerIndex]}`;
        return `
          <div class="result-review-item">
            <div class="result-review-head">
              <span class="tag ${d.isCorrect ? "tag-pass" : "tag-fail"}">${d.isCorrect ? "⭕ 正解" : "❌ 不正解"}</span>
              <span class="tag ${q.part === "part1" ? "tag-part1" : "tag-part2"}">${q.part === "part1" ? "課題Ⅰ" : "課題Ⅱ"}</span>
              <span class="tag tag-neutral">${escapeHtml(q.category)}</span>
              ${d.item.flagged ? `<span class="tag tag-accent">🚩 見直し</span>` : ""}
            </div>
            <p style="font-weight:700;margin-bottom:8px;">${escapeHtml(q.stem)}</p>
            <p class="muted" style="margin-bottom:4px;">あなたの解答：${escapeHtml(userAnsText)}</p>
            <p style="color:var(--success);font-weight:700;margin-bottom:8px;">正解：${escapeHtml(correctText)}</p>
            <p style="font-size:0.88rem;margin-bottom:6px;">${escapeHtml(q.explanation)}</p>
            ${q.tip ? `<div class="tip-box" style="margin-bottom:0;"><strong>💡 ポイント：</strong>${escapeHtml(q.tip)}</div>` : ""}
          </div>
        `;
      })
      .join("");
  }

  // ===== 8. 赤シート 頻出数値・比較まとめ =====
  function syncRedSheetUi() {
    const btn = document.getElementById("btn-toggle-redsheet");
    const container = document.getElementById("reference-content");
    container.classList.toggle("is-redsheet-active", redSheetOn);
    btn.textContent = redSheetOn ? "🟥 赤シートモード ON（タップで表示）" : "🟥 赤シートモード OFF";
    btn.classList.toggle("btn-primary", redSheetOn);
    btn.classList.toggle("btn-danger-outline", !redSheetOn);
    if (!redSheetOn) {
      container.querySelectorAll(".red-mask.is-revealed").forEach((el) => el.classList.remove("is-revealed"));
    }
  }

  function renderReference() {
    const container = document.getElementById("reference-content");
    const cards = window.REFERENCE_CARDS || [];
    container.innerHTML = cards
      .map((c) => {
        let body = "";
        if (c.type === "list") {
          body = `<ul class="ref-list">${c.items.map((it) => `<li>${wrapRedMasks(it, true)}</li>`).join("")}</ul>`;
        } else if (c.type === "table") {
          body = `
            <div style="overflow-x:auto;">
              <table class="ref-table">
                <thead><tr>${c.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead>
                <tbody>
                  ${c.rows
                    .map(
                      (row) =>
                        `<tr>${row.map((cell, ci) => `<td>${ci === 0 ? escapeHtml(cell) : wrapRedMasks(cell, false)}</td>`).join("")}</tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          `;
        }
        return `<div class="card ref-card ${c.wide ? "is-wide" : ""}"><h3>${escapeHtml(c.title)}</h3>${body}</div>`;
      })
      .join("");

    container.querySelectorAll(".red-mask").forEach((mask) => {
      mask.addEventListener("click", () => {
        if (!redSheetOn) return;
        mask.classList.toggle("is-revealed");
      });
    });

    syncRedSheetUi();
  }

  // ===== 9. 問題バンク =====
  function renderBank() {
    const keyword = document.getElementById("bank-search").value.trim().toLowerCase();
    const partVal = document.getElementById("bank-filter-part").value;
    const statusVal = document.getElementById("bank-filter-status").value;

    const filtered = allQuestions().filter((q) => {
      if (partVal === "custom" && !q.isCustom) return false;
      if ((partVal === "part1" || partVal === "part2") && q.part !== partVal) return false;
      const p = state.progress[q.id];
      if (statusVal === "wrong" && !(p && p.attempts > 0 && p.lastCorrect === false)) return false;
      if (statusVal === "bookmarked" && !(p && p.bookmarked)) return false;
      if (statusVal === "unseen" && p && p.attempts > 0) return false;

      if (keyword) {
        const hay = `${q.stem} ${q.category} ${q.explanation} ${q.tip || ""} ${q.lawRef || ""} ${q.choices.join(" ")}`.toLowerCase();
        if (!hay.includes(keyword)) return false;
      }
      return true;
    });

    const listEl = document.getElementById("bank-list");
    if (filtered.length === 0) {
      listEl.innerHTML = `<p class="muted">条件に一致する問題が見つかりませんでした。</p>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((q) => {
        const p = QuizStorage.getProgress(state, q.id);
        const statusTag =
          p.attempts === 0
            ? `<span class="tag tag-neutral">未解答</span>`
            : p.lastCorrect
              ? `<span class="tag tag-pass">直近正解 (${p.correct}/${p.attempts})</span>`
              : `<span class="tag tag-fail">直近不正解 (${p.correct}/${p.attempts})</span>`;
        return `
          <div class="bank-item">
            <div class="bank-item-head">
              <div>
                <span class="tag ${q.part === "part1" ? "tag-part1" : "tag-part2"}">${q.part === "part1" ? "課題Ⅰ" : "課題Ⅱ"}</span>
                <span class="tag tag-neutral">${escapeHtml(q.category)}</span>
                ${statusTag}
                ${p.bookmarked ? `<span class="tag tag-accent">★ 保存済</span>` : ""}
                ${q.imageId ? `<span class="tag tag-part2">📷 写真付き</span>` : ""}
                ${q.isCustom ? `<span class="tag tag-accent">マイ問題</span>` : ""}
              </div>
              <div style="display:flex;gap:6px;">
                <button class="btn btn-ghost btn-sm" data-toggle-detail="${q.id}">解説を表示</button>
                ${q.isCustom ? `<button class="btn btn-ghost btn-sm" data-delete-custom="${q.id}" style="color:var(--danger);">削除</button>` : ""}
              </div>
            </div>
            <div class="bank-item-stem">${escapeHtml(q.stem)}</div>
            <div class="bank-item-detail" id="detail-${q.id}" hidden>
              <p style="color:var(--success);font-weight:700;margin-bottom:6px;">正解：${escapeHtml(q.choices[q.answerIndex])}</p>
              <p style="margin-bottom:6px;">${escapeHtml(q.explanation)}</p>
              ${q.tip ? `<p class="muted" style="margin-bottom:4px;">💡 ${escapeHtml(q.tip)}</p>` : ""}
              ${p.note ? `<p class="muted" style="margin-bottom:0;">📝 メモ：${escapeHtml(p.note)}</p>` : ""}
            </div>
          </div>
        `;
      })
      .join("");

    listEl.querySelectorAll("[data-toggle-detail]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const detail = document.getElementById(`detail-${btn.dataset.toggleDetail}`);
        detail.hidden = !detail.hidden;
        btn.textContent = detail.hidden ? "解説を表示" : "解説を閉じる";
      });
    });

    listEl.querySelectorAll("[data-delete-custom]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (confirm("この追加問題を削除しますか？")) {
          const targetId = btn.dataset.deleteCustom;
          const targetQ = (state.customQuestions || []).find((x) => x.id === targetId);
          if (targetQ && window.PhotoImporter) {
            if (targetQ.imageId) await PhotoImporter.deleteImage(targetQ.imageId);
            if (targetQ.explanationImageId) await PhotoImporter.deleteImage(targetQ.explanationImageId);
          }
          QuizStorage.deleteCustomQuestion(state, targetId);
          renderBank();
          updateBadges();
          showToast("問題を削除しました");
        }
      });
    });
  }

  // ===== 8.5. 写真から問題追加 =====
  function syncSelectCategories(partEl, catEl) {
    const cats = CATEGORIES_BY_PART[partEl.value] || [];
    catEl.innerHTML = cats.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
  }

  function renderPhotoAddView() {
    document.querySelectorAll("#photo-mode-tabs .photo-mode-tab").forEach((tab) => {
      tab.classList.toggle("is-active", tab.dataset.pmode === photoState.mode);
    });
    document.getElementById("photo-panel-instant").hidden = photoState.mode !== "instant";
    document.getElementById("photo-panel-ai").hidden = photoState.mode !== "ai";
    document.getElementById("photo-panel-ocr").hidden = photoState.mode !== "ocr";

    const keyInput = document.getElementById("input-gemini-key");
    if (!keyInput.value && window.PhotoImporter) {
      keyInput.value = PhotoImporter.getApiKey();
    }
    syncSelectCategories(document.getElementById("instant-part"), document.getElementById("instant-category"));
    syncSelectCategories(document.getElementById("ocr-part"), document.getElementById("ocr-category"));
    renderAiThumbStrip();
  }

  function renderAiThumbStrip() {
    const strip = document.getElementById("ai-thumb-strip");
    const runBtn = document.getElementById("btn-run-ai-extract");
    if (photoState.aiImages.length === 0) {
      strip.hidden = true;
      strip.innerHTML = "";
      runBtn.disabled = true;
      return;
    }
    strip.hidden = false;
    runBtn.disabled = false;
    strip.innerHTML = photoState.aiImages
      .map(
        (img, i) => `
      <div class="ai-thumb-item">
        <img src="${img.dataUrl}" alt="選択画像${i + 1}" />
        <button type="button" class="ai-thumb-del" data-ai-del="${i}" aria-label="削除">✕</button>
      </div>
    `
      )
      .join("");
    strip.querySelectorAll("[data-ai-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        photoState.aiImages.splice(Number(btn.dataset.aiDel), 1);
        renderAiThumbStrip();
      });
    });
  }

  function renderAiExtractedList() {
    const wrap = document.getElementById("ai-results-wrap");
    const listEl = document.getElementById("ai-results-list");
    if (!photoState.aiExtracted || photoState.aiExtracted.length === 0) {
      wrap.hidden = true;
      return;
    }
    wrap.hidden = false;
    document.getElementById("ai-results-title").textContent = `抽出された問題（${photoState.aiExtracted.length}問）`;
    listEl.innerHTML = photoState.aiExtracted
      .map(
        (q, i) => `
      <div class="ai-extracted-card" data-ai-idx="${i}">
        <div class="ai-extracted-head">
          <label class="checkbox-label" style="margin:0;font-weight:800;">
            <input type="checkbox" class="ai-include-cb" checked />
            <span>問題 ${i + 1} を登録する</span>
          </label>
          <span class="tag ${q.part === "part1" ? "tag-part1" : "tag-part2"}">${q.part === "part1" ? "課題Ⅰ" : "課題Ⅱ"}・${escapeHtml(q.category)}</span>
        </div>
        <div class="form-group" style="margin-bottom:10px;">
          <label class="form-label-sm">問題文</label>
          <textarea class="form-textarea ai-stem" rows="2">${escapeHtml(q.stem)}</textarea>
        </div>
        <div class="choice-inputs" style="margin-bottom:10px;">
          ${[0, 1, 2, 3]
            .map(
              (ci) => `
            <div class="choice-input-row">
              <input type="radio" name="ai-ans-${i}" value="${ci}" ${q.answerIndex === ci ? "checked" : ""} />
              <span>${CHOICE_LABELS[ci]}</span>
              <input type="text" class="form-input ai-c${ci}" value="${escapeHtml(q.choices[ci] || "")}" />
            </div>
          `
            )
            .join("")}
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label-sm">解説</label>
          <textarea class="form-textarea ai-exp" rows="2">${escapeHtml(q.explanation || "")}</textarea>
        </div>
      </div>
    `
      )
      .join("");
  }

  function exportBackup() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kojin-joho-quiz-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("学習データを書き出しました");
  }

  // ===== イベント登録 =====
  function navigateGuarded(viewName) {
    if (currentView === "quiz" && session && session.mode === "exam") {
      if (!confirm("進行中の模試を中断して移動しますか？")) return;
    }
    showView(viewName);
  }

  function bindEvents() {
    document.querySelectorAll(".nav-item, .bottom-nav-item").forEach((btn) => {
      btn.addEventListener("click", () => navigateGuarded(btn.dataset.view));
    });

    document.getElementById("btn-theme-toggle").addEventListener("click", toggleTheme);
    document.getElementById("btn-theme-toggle-mobile").addEventListener("click", toggleTheme);

    document.getElementById("btn-menu-toggle").addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("is-open");
      document.getElementById("sidebar-backdrop").classList.toggle("is-open");
    });
    document.getElementById("sidebar-backdrop").addEventListener("click", closeMobileMenu);

    // ホームの4大クイックボタン
    document.getElementById("btn-quick-review").addEventListener("click", () => {
      const due = getFilteredQuestions({ part: "all", category: "all", filter: "due" });
      if (due.length > 0) {
        startPracticeWithOptions({ part: "all", category: "all", filter: "due", count: 10, label: "今日の弱点・復習" });
      } else {
        const unseen = getFilteredQuestions({ part: "all", category: "all", filter: "unseen" });
        if (unseen.length > 0) {
          showToast("復習待ち0問！未解答から10問出題します");
          startPracticeWithOptions({ part: "all", category: "all", filter: "unseen", count: 10, label: "未解答チャレンジ" });
        } else {
          startPracticeWithOptions({ part: "all", category: "all", filter: "all", count: 10, label: "総合復習10問" });
        }
      }
    });

    document.getElementById("btn-quick-tf").addEventListener("click", () => {
      showView("truefalse");
      startTrueFalseSession("smart");
    });

    document.getElementById("btn-quick-random").addEventListener("click", () => {
      startPracticeWithOptions({ part: "all", category: "all", filter: "all", count: 10, label: "四肢択一 ランダム10問" });
    });

    document.getElementById("btn-quick-exam").addEventListener("click", () => startExam(20));
    document.getElementById("btn-quick-photo").addEventListener("click", () => showView("photo-add"));
    document.getElementById("btn-open-photo-add-from-bank").addEventListener("click", () => showView("photo-add"));

    // ライトボックス
    document.getElementById("question-image-wrap").addEventListener("click", () => {
      openLightbox(document.getElementById("question-image-el").src);
    });
    document.getElementById("explanation-image-wrap").addEventListener("click", () => {
      openLightbox(document.getElementById("explanation-image-el").src);
    });
    document.getElementById("btn-close-lightbox").addEventListener("click", closeLightbox);
    document.getElementById("modal-lightbox").addEventListener("click", (e) => {
      if (e.target.id === "modal-lightbox") closeLightbox();
    });

    // 写真から追加：タブ切替
    document.querySelectorAll("#photo-mode-tabs .photo-mode-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        photoState.mode = tab.dataset.pmode;
        renderPhotoAddView();
      });
    });

    // モード1：写真そのまま即登録
    document.getElementById("instant-part").addEventListener("change", () => {
      syncSelectCategories(document.getElementById("instant-part"), document.getElementById("instant-category"));
    });
    document.getElementById("ocr-part").addEventListener("change", () => {
      syncSelectCategories(document.getElementById("ocr-part"), document.getElementById("ocr-category"));
    });

    document.getElementById("input-instant-q-photo").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        photoState.instantQ = await PhotoImporter.compressImageFile(file, 1400, 0.82);
        document.getElementById("img-instant-q").src = photoState.instantQ.dataUrl;
        document.getElementById("preview-instant-q").hidden = false;
        document.querySelector("#instant-q-box .photo-pick-label").hidden = true;
      } catch (err) {
        showToast(err.message);
      }
      e.target.value = "";
    });

    document.getElementById("btn-clear-instant-q").addEventListener("click", () => {
      photoState.instantQ = null;
      document.getElementById("preview-instant-q").hidden = true;
      document.querySelector("#instant-q-box .photo-pick-label").hidden = false;
    });

    document.getElementById("input-instant-e-photo").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        photoState.instantE = await PhotoImporter.compressImageFile(file, 1400, 0.82);
        document.getElementById("img-instant-e").src = photoState.instantE.dataUrl;
        document.getElementById("preview-instant-e").hidden = false;
        document.querySelector("#instant-e-box .photo-pick-label").hidden = true;
      } catch (err) {
        showToast(err.message);
      }
      e.target.value = "";
    });

    document.getElementById("btn-clear-instant-e").addEventListener("click", () => {
      photoState.instantE = null;
      document.getElementById("preview-instant-e").hidden = true;
      document.querySelector("#instant-e-box .photo-pick-label").hidden = false;
    });

    document.getElementById("form-photo-instant").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!photoState.instantQ) {
        showToast("まず問題の写真を選択してください");
        return;
      }
      const btn = document.getElementById("btn-save-instant");
      btn.disabled = true;
      try {
        const ts = Date.now();
        const qImgId = await PhotoImporter.saveImage(`img-q-${ts}`, photoState.instantQ.dataUrl);
        let eImgId = null;
        if (photoState.instantE) {
          eImgId = await PhotoImporter.saveImage(`img-e-${ts}`, photoState.instantE.dataUrl);
        }
        const part = document.getElementById("instant-part").value;
        const category = document.getElementById("instant-category").value;
        const ans = Number(document.querySelector('input[name="instantAns"]:checked')?.value || 0);
        const title = document.getElementById("instant-title").value.trim();
        const note = document.getElementById("instant-note").value.trim();
        const addToDue = document.getElementById("instant-add-to-due").checked;

        const created = QuizStorage.addCustomQuestion(state, {
          part,
          category,
          frequency: 3,
          stem: title || "【写真過去問】写真を見て最も適切な選択肢（ア〜エ）を選んでください。",
          choices: ["選択肢 ア（1 / ①）", "選択肢 イ（2 / ②）", "選択肢 ウ（3 / ③）", "選択肢 エ（4 / ④）"],
          answerIndex: ans,
          explanation: note || (eImgId ? "上の解説写真を確認してください。" : `正解は「${CHOICE_LABELS[ans]}」です。`),
          tip: note ? "" : "間違えた問題は復習キューで繰り返し確認しましょう。",
          lawRef: "📷 写真取り込み過去問",
          imageId: qImgId,
          explanationImageId: eImgId,
          lockChoiceOrder: true
        });
        if (addToDue) {
          QuizStorage.queueForImmediateReview(state, created.id);
        }

        // フォームリセット
        photoState.instantQ = null;
        photoState.instantE = null;
        document.getElementById("preview-instant-q").hidden = true;
        document.querySelector("#instant-q-box .photo-pick-label").hidden = false;
        document.getElementById("preview-instant-e").hidden = true;
        document.querySelector("#instant-e-box .photo-pick-label").hidden = false;
        document.getElementById("instant-title").value = "";
        document.getElementById("instant-note").value = "";
        updateBadges();
        showToast("写真問題を登録しました！続けて次の問題も撮れます");
      } catch (err) {
        showToast("保存に失敗しました: " + err.message);
      } finally {
        btn.disabled = false;
      }
    });

    // モード2：AI自動読取（Gemini API）
    document.getElementById("btn-save-gemini-key").addEventListener("click", () => {
      PhotoImporter.setApiKey(document.getElementById("input-gemini-key").value);
      showToast("APIキーをこの端末に保存しました");
    });

    document.getElementById("input-ai-photos").addEventListener("change", async (e) => {
      const files = Array.from(e.target.files || []);
      for (const file of files) {
        try {
          const comp = await PhotoImporter.compressImageFile(file, 1600, 0.84);
          photoState.aiImages.push(comp);
        } catch (err) {
          showToast(err.message);
        }
      }
      renderAiThumbStrip();
      e.target.value = "";
    });

    document.getElementById("btn-run-ai-extract").addEventListener("click", async () => {
      const key = document.getElementById("input-gemini-key").value.trim();
      const model = document.getElementById("select-gemini-model").value;
      const errEl = document.getElementById("ai-extract-error");
      const statusEl = document.getElementById("ai-extract-status");
      const runBtn = document.getElementById("btn-run-ai-extract");
      errEl.hidden = true;

      if (!key) {
        errEl.textContent = "Gemini APIキーを入力してください（APIキーなしで使う場合は「📸 写真そのまま即登録」または「🔤 無料OCR」タブをご利用ください）。";
        errEl.hidden = false;
        return;
      }
      PhotoImporter.setApiKey(key);
      runBtn.disabled = true;
      statusEl.hidden = false;
      statusEl.textContent = "AIが過去問の写真を読み取っています…（10〜20秒ほどかかります）";

      try {
        const extracted = await PhotoImporter.extractQuestionsWithGemini(photoState.aiImages, key, model);
        photoState.aiExtracted = extracted;
        renderAiExtractedList();
        statusEl.textContent = `${extracted.length}問を抽出しました！内容を確認して「選択した問題をすべて登録」を押してください。`;
      } catch (err) {
        errEl.textContent = err.message;
        errEl.hidden = false;
        statusEl.hidden = true;
      } finally {
        runBtn.disabled = false;
      }
    });

    document.getElementById("btn-save-ai-questions").addEventListener("click", () => {
      const cards = document.querySelectorAll("#ai-results-list .ai-extracted-card");
      let count = 0;
      cards.forEach((card) => {
        if (!card.querySelector(".ai-include-cb").checked) return;
        const i = Number(card.dataset.aiIdx);
        const orig = photoState.aiExtracted[i];
        const stem = card.querySelector(".ai-stem").value.trim();
        const choices = [0, 1, 2, 3].map((ci) => card.querySelector(`.ai-c${ci}`).value.trim()).filter(Boolean);
        const ans = Number(card.querySelector(`input[name="ai-ans-${i}"]:checked`)?.value || 0);
        const explanation = card.querySelector(".ai-exp").value.trim();
        if (!stem || choices.length < 2) return;
        const created = QuizStorage.addCustomQuestion(state, {
          part: orig.part,
          category: orig.category,
          frequency: orig.frequency || 2,
          stem,
          choices,
          answerIndex: Math.min(ans, choices.length - 1),
          explanation,
          choiceNotes: orig.choiceNotes || [],
          tip: orig.tip || "",
          lawRef: orig.lawRef || "✨ AI読取過去問"
        });
        QuizStorage.queueForImmediateReview(state, created.id);
        count += 1;
      });
      if (count > 0) {
        photoState.aiImages = [];
        photoState.aiExtracted = [];
        renderAiThumbStrip();
        renderAiExtractedList();
        document.getElementById("ai-extract-status").hidden = true;
        updateBadges();
        showToast(`${count}問を登録し、復習キューへ追加しました！`);
      } else {
        showToast("登録対象の問題が選択されていません");
      }
    });

    // モード3：無料OCR・テキスト貼付自動分割
    document.getElementById("input-ocr-photo").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        photoState.ocrImage = await PhotoImporter.compressImageFile(file, 1600, 0.85);
        document.getElementById("img-ocr-photo").src = photoState.ocrImage.dataUrl;
        document.getElementById("preview-ocr-photo").hidden = false;
        document.getElementById("btn-run-ocr").disabled = false;
      } catch (err) {
        showToast(err.message);
      }
      e.target.value = "";
    });

    document.getElementById("btn-run-ocr").addEventListener("click", async () => {
      if (!photoState.ocrImage) return;
      const btn = document.getElementById("btn-run-ocr");
      const progEl = document.getElementById("ocr-progress-text");
      btn.disabled = true;
      progEl.textContent = "日本語OCRエンジンを準備中…";
      try {
        const text = await PhotoImporter.runBrowserOcr(photoState.ocrImage.dataUrl, (st, pct) => {
          progEl.textContent = pct !== null ? `読み取り中 (${pct}%)…` : `${st}…`;
        });
        document.getElementById("ocr-raw-text").value = text;
        progEl.textContent = "読み取り完了！「問題文と4択へ自動分割」を押してください。";
        // 自動分割も続けて実行
        document.getElementById("btn-parse-ocr-text").click();
      } catch (err) {
        progEl.textContent = err.message;
      } finally {
        btn.disabled = false;
      }
    });

    document.getElementById("btn-parse-ocr-text").addEventListener("click", () => {
      const raw = document.getElementById("ocr-raw-text").value;
      const parsed = PhotoImporter.parseRawQuestionText(raw);
      document.getElementById("ocr-part").value = parsed.part;
      syncSelectCategories(document.getElementById("ocr-part"), document.getElementById("ocr-category"));
      document.getElementById("ocr-stem").value = parsed.stem;
      [0, 1, 2, 3].forEach((i) => {
        document.getElementById(`ocr-c${i}`).value = parsed.choices[i] || "";
      });
      const radio = document.querySelector(`input[name="ocrAns"][value="${parsed.answerIndex}"]`);
      if (radio) radio.checked = true;
      if (parsed.explanation) document.getElementById("ocr-explanation").value = parsed.explanation;
      showToast("問題文と4択へ自動分割しました。内容を確認してください");
    });

    document.getElementById("form-ocr-save").addEventListener("submit", async (e) => {
      e.preventDefault();
      let imgId = null;
      if (photoState.ocrImage && document.getElementById("ocr-attach-photo").checked) {
        imgId = await PhotoImporter.saveImage(`img-ocr-${Date.now()}`, photoState.ocrImage.dataUrl);
      }
      const ans = Number(document.querySelector('input[name="ocrAns"]:checked')?.value || 0);
      const created = QuizStorage.addCustomQuestion(state, {
        part: document.getElementById("ocr-part").value,
        category: document.getElementById("ocr-category").value,
        frequency: 2,
        stem: document.getElementById("ocr-stem").value.trim(),
        choices: [0, 1, 2, 3].map((i) => document.getElementById(`ocr-c${i}`).value.trim()),
        answerIndex: ans,
        explanation: document.getElementById("ocr-explanation").value.trim() || `正解は「${CHOICE_LABELS[ans]}」です。`,
        lawRef: "🔤 文字読取過去問",
        imageId: imgId
      });
      QuizStorage.queueForImmediateReview(state, created.id);
      e.target.reset();
      document.getElementById("ocr-raw-text").value = "";
      photoState.ocrImage = null;
      document.getElementById("preview-ocr-photo").hidden = true;
      document.getElementById("btn-run-ocr").disabled = true;
      document.getElementById("ocr-progress-text").textContent = "";
      updateBadges();
      showToast("問題を登録し、復習キューへ追加しました！");
    });

    document.getElementById("btn-export-progress").addEventListener("click", exportBackup);
    document.getElementById("btn-export-all").addEventListener("click", exportBackup);

    // 試験日変更
    document.getElementById("input-exam-date").addEventListener("change", (e) => {
      QuizStorage.setExamDate(state, e.target.value);
      updateBadges();
      renderPlanView();
      showToast("試験日を更新しました");
    });

    // ○×速習イベント
    document.querySelectorAll("#tf-scope-chips .chip").forEach((c) => {
      c.addEventListener("click", () => {
        tfScope = c.dataset.tfScope;
        renderTrueFalseSetup();
      });
    });

    document.getElementById("btn-start-tf").addEventListener("click", () => startTrueFalseSession(tfScope));
    document.getElementById("btn-exit-tf").addEventListener("click", () => {
      tfSession = null;
      renderTrueFalseSetup();
    });
    document.getElementById("btn-tf-true").addEventListener("click", () => answerTrueFalse(true));
    document.getElementById("btn-tf-false").addEventListener("click", () => answerTrueFalse(false));
    document.getElementById("btn-tf-next").addEventListener("click", () => {
      if (!tfSession) return;
      if (tfSession.idx < tfSession.items.length - 1) {
        tfSession.idx += 1;
        renderTrueFalseQuestion();
      } else {
        finishTrueFalse();
      }
    });
    document.getElementById("btn-tf-retry-wrong").addEventListener("click", (e) => {
      const wrongs = e.currentTarget._wrongItems || [];
      if (wrongs.length > 0) startTrueFalseSession("retry", null, shuffle(wrongs));
    });
    document.getElementById("btn-tf-back-setup").addEventListener("click", renderTrueFalseSetup);

    // 赤シート切替
    document.getElementById("btn-toggle-redsheet").addEventListener("click", () => {
      redSheetOn = !redSheetOn;
      syncRedSheetUi();
      showToast(redSheetOn ? "赤シートON：赤い部分をタップすると答えが見えます" : "赤シートをOFFにしました");
    });

    // 演習セットアップ
    document.querySelectorAll("#practice-filter-chips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        practiceSetup.filter = chip.dataset.filter;
        renderPracticeSetup();
      });
    });
    document.querySelectorAll("#practice-count-chips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        practiceSetup.count = Number(chip.dataset.count);
        renderPracticeSetup();
      });
    });
    document.getElementById("practice-part-select").addEventListener("change", (e) => {
      practiceSetup.part = e.target.value;
      practiceSetup.category = "all";
      renderPracticeSetup();
    });
    document.getElementById("practice-category-select").addEventListener("change", (e) => {
      practiceSetup.category = e.target.value;
      renderPracticeSetup();
    });
    document.getElementById("btn-start-practice").addEventListener("click", () => startPracticeWithOptions(practiceSetup));

    // 模試プリセット
    document.querySelectorAll("[data-exam-preset]").forEach((btn) => {
      btn.addEventListener("click", () => startExam(Number(btn.dataset.examPreset)));
    });

    // クイズ画面操作
    document.getElementById("btn-exit-quiz").addEventListener("click", () => {
      if (confirm("現在のセッションを中断してホームへ戻りますか？")) showView("dashboard");
    });
    document.getElementById("btn-toggle-flag").addEventListener("click", () => {
      if (!session) return;
      session.items[session.currentIndex].flagged = !session.items[session.currentIndex].flagged;
      renderQuizQuestion();
    });
    document.getElementById("btn-toggle-bookmark").addEventListener("click", () => {
      if (!session) return;
      const nowBm = QuizStorage.toggleBookmark(state, session.items[session.currentIndex].question.id);
      renderQuizQuestion();
      showToast(nowBm ? "保存しました" : "保存を解除しました");
    });
    document.querySelectorAll(".confidence-btns [data-rating]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!session) return;
        const item = session.items[session.currentIndex];
        item.rated = btn.dataset.rating;
        QuizStorage.applyManualRating(state, item.question.id, btn.dataset.rating);
        updateBadges();
        renderQuizQuestion();
        showToast(
          btn.dataset.rating === "again"
            ? "すぐ復習キューにセットしました"
            : btn.dataset.rating === "hard"
              ? "数時間後に再出題します"
              : "定着済みとして間隔を延ばしました"
        );
      });
    });
    document.getElementById("question-user-note").addEventListener("input", (e) => {
      if (!session) return;
      QuizStorage.saveNote(state, session.items[session.currentIndex].question.id, e.target.value);
    });
    document.getElementById("btn-prev-question").addEventListener("click", () => {
      if (!session || session.currentIndex <= 0) return;
      session.currentIndex -= 1;
      renderQuizQuestion();
    });
    document.getElementById("btn-next-question").addEventListener("click", () => {
      if (!session) return;
      if (session.currentIndex < session.items.length - 1) {
        session.currentIndex += 1;
        renderQuizQuestion();
      } else {
        finishSession();
      }
    });
    document.getElementById("btn-finish-exam").addEventListener("click", finishSession);

    // 結果画面
    document.getElementById("btn-back-dashboard").addEventListener("click", () => showView("dashboard"));
    document.getElementById("btn-retry-wrong").addEventListener("click", () => {
      if (!lastResult) return;
      const wrongQs = lastResult.details.filter((d) => !d.isCorrect).map((d) => d.item.question);
      if (wrongQs.length === 0) return;
      startSession({
        mode: "practice",
        label: "間違えた問題の即解き直し",
        questions: shuffle(wrongQs),
        shuffleChoices: true,
        timeLimitSec: null
      });
    });
    document.querySelectorAll("#result-filter-chips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        resultFilter = chip.dataset.rfilter;
        renderResultReviewList();
      });
    });

    // 問題バンク
    document.getElementById("bank-search").addEventListener("input", renderBank);
    document.getElementById("bank-filter-part").addEventListener("change", renderBank);
    document.getElementById("bank-filter-status").addEventListener("change", renderBank);

    function openModal(id) { document.getElementById(id).hidden = false; }
    function closeModal(id) { document.getElementById(id).hidden = true; }
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });

    const addPartSel = document.getElementById("add-part");
    const addCatSel = document.getElementById("add-category");
    function syncAddCategories() {
      const cats = CATEGORIES_BY_PART[addPartSel.value] || [];
      addCatSel.innerHTML = cats.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
    }
    addPartSel.addEventListener("change", syncAddCategories);
    syncAddCategories();

    document.getElementById("btn-open-add-modal").addEventListener("click", () => {
      syncAddCategories();
      openModal("modal-add-question");
    });

    document.getElementById("form-add-question").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      QuizStorage.addCustomQuestion(state, {
        part: fd.get("part"),
        category: fd.get("category"),
        stem: String(fd.get("stem")).trim(),
        choices: [fd.get("c0"), fd.get("c1"), fd.get("c2"), fd.get("c3")].map((s) => String(s).trim()),
        answerIndex: Number(fd.get("answerIndex")),
        explanation: String(fd.get("explanation")).trim(),
        tip: String(fd.get("tip") || "").trim()
      });
      e.target.reset();
      closeModal("modal-add-question");
      renderBank();
      showToast("問題を追加しました！");
    });

    document.getElementById("btn-open-import-modal").addEventListener("click", () => {
      document.getElementById("import-error").hidden = true;
      openModal("modal-import-json");
    });

    document.getElementById("btn-exec-import").addEventListener("click", () => {
      const errEl = document.getElementById("import-error");
      errEl.hidden = true;
      try {
        const raw = document.getElementById("import-json-text").value.trim();
        const arr = JSON.parse(raw);
        if (!Array.isArray(arr) || arr.length === 0) throw new Error("JSON配列（[...]）で1問以上指定してください。");
        let added = 0;
        arr.forEach((item, i) => {
          if (!item.stem || !Array.isArray(item.choices) || item.choices.length < 2 || typeof item.answerIndex !== "number") {
            throw new Error(`${i + 1}件目の形式が不正です。`);
          }
          QuizStorage.addCustomQuestion(state, {
            part: item.part === "part2" ? "part2" : "part1",
            category: item.category || (item.part === "part2" ? "脅威と情報セキュリティ基礎" : "法体系・用語の定義"),
            frequency: item.frequency || 2,
            stem: String(item.stem),
            choices: item.choices.map(String),
            answerIndex: item.answerIndex,
            explanation: String(item.explanation || ""),
            choiceNotes: Array.isArray(item.choiceNotes) ? item.choiceNotes.map(String) : [],
            tip: String(item.tip || ""),
            lawRef: String(item.lawRef || "インポート問題")
          });
          added += 1;
        });
        document.getElementById("import-json-text").value = "";
        closeModal("modal-import-json");
        renderBank();
        showToast(`${added}問をインポートしました！`);
      } catch (err) {
        errEl.textContent = err.message || "JSONの解析に失敗しました。";
        errEl.hidden = false;
      }
    });

    document.getElementById("input-restore-backup").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || typeof parsed !== "object") throw new Error("不正");
          state = Object.assign(QuizStorage.defaultState(), parsed);
          QuizStorage.saveState(state);
          applyTheme(state.theme);
          renderBank();
          updateBadges();
          showToast("バックアップから復元しました");
        } catch (err) {
          showToast("復元に失敗しました");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    document.getElementById("btn-reset-progress").addEventListener("click", () => {
      if (confirm("学習履歴・○×履歴・7日プラン進捗をリセットしますか？（マイ問題は残ります）")) {
        state.progress = {};
        state.tfProgress = {};
        state.planDone = {};
        state.history = [];
        state.studyDays = [];
        QuizStorage.saveState(state);
        renderBank();
        updateBadges();
        showToast("学習履歴をリセットしました");
      }
    });

    // キーボードショートカット
    document.addEventListener("keydown", (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === "TEXTAREA" || tag === "INPUT") return;

      if (currentView === "quiz" && session) {
        if (["1", "2", "3", "4"].includes(e.key)) {
          const pos = Number(e.key) - 1;
          if (pos < session.items[session.currentIndex].choiceOrder.length) handleSelectChoice(pos);
        } else if (e.key === "Enter") {
          const nextBtn = document.getElementById("btn-next-question");
          if (!nextBtn.hidden && !nextBtn.disabled) {
            e.preventDefault();
            nextBtn.click();
          }
        } else if (e.key.toLowerCase() === "b") {
          document.getElementById("btn-toggle-bookmark").click();
        } else if (e.key.toLowerCase() === "f") {
          document.getElementById("btn-toggle-flag").click();
        }
      } else if (currentView === "truefalse" && tfSession) {
        if (e.key === "o" || e.key === "ArrowLeft") answerTrueFalse(true);
        else if (e.key === "x" || e.key === "ArrowRight") answerTrueFalse(false);
        else if (e.key === "Enter" && !document.getElementById("tf-controls-next").hidden) {
          e.preventDefault();
          document.getElementById("btn-tf-next").click();
        }
      }
    });
  }

  // PWA Service Worker 登録（HTTPSまたはlocalhostのみ）
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  applyTheme(state.theme || "light");
  bindEvents();
  showView("dashboard");
})();
