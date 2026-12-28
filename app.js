(function () {
  const STORAGE_KEY = "matlab_python_quiz_state_v1";
  const LETTERS = ["A", "B", "C", "D"];

  // Sort chapters by id 1..9 and flatten all questions
  const chapters = (window.QUIZ_CHAPTERS || []).sort((a, b) => a.id - b.id);
  const allQuestions = [];
  chapters.forEach(ch => {
    ch.questions.forEach(q => {
      allQuestions.push({
        ...q,
        chapterId: ch.id,
        chapterTitle: ch.shortTitle,
        chapterFullTitle: ch.title
      });
    });
  });

  // Persistent state
  let saved = { answers: {}, marked: {}, theme: "light" };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) saved = { ...saved, ...JSON.parse(raw) };
  } catch (e) {}

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch (e) {}
  }

  // Runtime UI state
  const ui = {
    mode: "study", // study | exam | wrong | marked
    chapterId: "all", // "all" or 1..9
    section: "all",
    search: "",
    viewMode: "list", // list | single
    singleIdx: 0,
    revealAll: false,
    shuffleQ: false,
    shuffleOpt: false,
    examIds: [],
    examAnswers: {}, // separate per-exam attempt answers
    optionOrderMap: {} // q.id -> shuffled index array [0..3]
  };

  // DOM refs
  const el = {
    statTotal: document.getElementById("statTotal"),
    statCorrect: document.getElementById("statCorrect"),
    statWrong: document.getElementById("statWrong"),
    wrongCount: document.getElementById("wrongCount"),
    markedCount: document.getElementById("markedCount"),
    chapterList: document.getElementById("chapterList"),
    chapterDoneSummary: document.getElementById("chapterDoneSummary"),
    navGrid: document.getElementById("navGrid"),
    navCount: document.getElementById("navCount"),
    searchInput: document.getElementById("searchInput"),
    sectionSelect: document.getElementById("sectionSelect"),
    btnViewMode: document.getElementById("btnViewMode"),
    btnRevealAll: document.getElementById("btnRevealAll"),
    btnShuffleQ: document.getElementById("btnShuffleQ"),
    btnShuffleOpt: document.getElementById("btnShuffleOpt"),
    btnReset: document.getElementById("btnReset"),
    btnTheme: document.getElementById("btnTheme"),
    progressFill: document.getElementById("progressFill"),
    progressText: document.getElementById("progressText"),
    examBar: document.getElementById("examBar"),
    examCountSelect: document.getElementById("examCountSelect"),
    examScoreBadge: document.getElementById("examScoreBadge"),
    btnNewExam: document.getElementById("btnNewExam"),
    singleNavTop: document.getElementById("singleNavTop"),
    singleNavBot: document.getElementById("singleNavBot"),
    singleCounter: document.getElementById("singleCounter"),
    btnPrevTop: document.getElementById("btnPrevTop"),
    btnNextTop: document.getElementById("btnNextTop"),
    btnPrevBot: document.getElementById("btnPrevBot"),
    btnNextBot: document.getElementById("btnNextBot"),
    btnRetryCurrent: document.getElementById("btnRetryCurrent"),
    questionsContainer: document.getElementById("questionsContainer")
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getAnswersStore() {
    return ui.mode === "exam" ? ui.examAnswers : saved.answers;
  }

  function getOptionOrder(q) {
    if (!ui.shuffleOpt) return q.options.map((_, i) => i);
    if (!ui.optionOrderMap[q.id]) {
      ui.optionOrderMap[q.id] = shuffleArray(q.options.map((_, i) => i));
    }
    return ui.optionOrderMap[q.id];
  }

  function generateExam() {
    const count = parseInt(el.examCountSelect.value, 10) || 40;
    const pool = ui.chapterId === "all"
      ? allQuestions
      : allQuestions.filter(q => q.chapterId === ui.chapterId);
    const picked = shuffleArray(pool).slice(0, Math.min(count, pool.length));
    ui.examIds = picked.map(q => q.id);
    ui.examAnswers = {};
    ui.singleIdx = 0;
    renderAll();
  }

  // Keep a stable shuffled order when shuffleQ is active
  let shuffledOrderIds = [];
  function rebuildShuffledOrder() {
    shuffledOrderIds = shuffleArray(allQuestions.map(q => q.id));
  }

  function getFilteredQuestions() {
    let list = allQuestions;

    if (ui.mode === "exam") {
      if (ui.examIds.length === 0) {
        const count = parseInt(el.examCountSelect.value, 10) || 40;
        const pool = ui.chapterId === "all"
          ? allQuestions
          : allQuestions.filter(q => q.chapterId === ui.chapterId);
        ui.examIds = shuffleArray(pool).slice(0, Math.min(count, pool.length)).map(q => q.id);
      }
      const idMap = new Map(allQuestions.map(q => [q.id, q]));
      list = ui.examIds.map(id => idMap.get(id)).filter(Boolean);
    } else {
      if (ui.chapterId !== "all") {
        list = list.filter(q => q.chapterId === ui.chapterId);
      }
      if (ui.mode === "wrong") {
        list = list.filter(q => saved.answers[q.id] !== undefined && saved.answers[q.id] !== q.answer);
      } else if (ui.mode === "marked") {
        list = list.filter(q => !!saved.marked[q.id]);
      }
      if (ui.section !== "all") {
        list = list.filter(q => q.section === ui.section);
      }
      if (ui.shuffleQ) {
        const rank = new Map(shuffledOrderIds.map((id, idx) => [id, idx]));
        list = list.slice().sort((a, b) => (rank.get(a.id) ?? 0) - (rank.get(b.id) ?? 0));
      }
    }

    const term = ui.search.trim().toLowerCase();
    if (term) {
      list = list.filter(q =>
        q.id.toLowerCase().includes(term) ||
        q.question.toLowerCase().includes(term) ||
        (q.code && q.code.toLowerCase().includes(term)) ||
        q.options.some(o => o.toLowerCase().includes(term)) ||
        q.section.toLowerCase().includes(term)
      );
    }
    return list;
  }

  function updateSectionDropdown() {
    const base = ui.chapterId === "all"
      ? allQuestions
      : allQuestions.filter(q => q.chapterId === ui.chapterId);
    const sections = [...new Set(base.map(q => q.section))];
    const prev = ui.section;
    el.sectionSelect.innerHTML = `<option value="all">Tất cả các dạng (${sections.length})</option>` +
      sections.map(s => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("");
    if (sections.includes(prev)) {
      el.sectionSelect.value = prev;
    } else {
      ui.section = "all";
      el.sectionSelect.value = "all";
    }
  }

  function renderChapters() {
    const allCount = allQuestions.length;
    let html = `
      <button class="chapter-btn ${ui.chapterId === "all" ? "active" : ""}" data-ch="all">
        <span class="ch-name">Tất cả 9 chương</span>
        <span class="ch-badge">${allCount}</span>
      </button>
    `;
    chapters.forEach(ch => {
      const done = ch.questions.filter(q => saved.answers[q.id] !== undefined).length;
      const badge = done > 0 ? `${done}/${ch.questions.length}` : `${ch.questions.length}`;
      html += `
        <button class="chapter-btn ${ui.chapterId === ch.id ? "active" : ""}" data-ch="${ch.id}" title="${escapeHtml(ch.title)}">
          <span class="ch-name">${escapeHtml(ch.shortTitle)}: ${escapeHtml(ch.topic)}</span>
          <span class="ch-badge">${badge}</span>
        </button>
      `;
    });
    el.chapterList.innerHTML = html;

    el.chapterList.querySelectorAll(".chapter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const val = btn.dataset.ch;
        ui.chapterId = val === "all" ? "all" : parseInt(val, 10);
        ui.section = "all";
        ui.singleIdx = 0;
        if (ui.mode === "exam") {
          generateExam();
          return;
        }
        updateSectionDropdown();
        renderAll();
      });
    });
  }

  function renderStats(list) {
    const store = getAnswersStore();
    let totalCorrect = 0, totalWrong = 0;
    allQuestions.forEach(q => {
      const ans = saved.answers[q.id];
      if (ans !== undefined) {
        if (ans === q.answer) totalCorrect++;
        else totalWrong++;
      }
    });
    const markedTotal = Object.values(saved.marked).filter(Boolean).length;

    el.statTotal.textContent = `Tổng: ${allQuestions.length}`;
    el.statCorrect.textContent = `Đúng: ${totalCorrect}`;
    el.statWrong.textContent = `Sai: ${totalWrong}`;
    el.wrongCount.textContent = totalWrong;
    el.markedCount.textContent = markedTotal;
    el.chapterDoneSummary.textContent = `${totalCorrect + totalWrong}/${allQuestions.length}`;

    // Progress bar for current filtered list
    const listTotal = list.length;
    let listAnswered = 0, listCorrect = 0;
    list.forEach(q => {
      const ans = store[q.id];
      if (ans !== undefined) {
        listAnswered++;
        if (ans === q.answer) listCorrect++;
      }
    });
    const pct = listTotal > 0 ? Math.round((listAnswered / listTotal) * 100) : 0;
    el.progressFill.style.width = `${pct}%`;
    el.progressText.textContent = `${listAnswered}/${listTotal} đã làm · Đúng ${listCorrect} (${pct}%)`;

    if (ui.mode === "exam") {
      const score10 = listTotal > 0 ? ((listCorrect / listTotal) * 10).toFixed(2) : "0.00";
      el.examScoreBadge.textContent = `Điểm hiện tại: ${score10}/10 (${listCorrect}/${listTotal} đúng)`;
    }
  }

  function renderNavigator(list) {
    const store = getAnswersStore();
    el.navCount.textContent = `${list.length} câu`;
    el.navGrid.innerHTML = list.map((q, idx) => {
      const ans = store[q.id];
      let cls = "nav-dot";
      if (ans !== undefined) cls += ans === q.answer ? " correct" : " wrong";
      if (saved.marked[q.id]) cls += " marked";
      if (ui.viewMode === "single" && idx === ui.singleIdx) cls += " current";
      return `<button class="${cls}" data-idx="${idx}" data-qid="${q.id}" title="Câu ${q.id}">${idx + 1}</button>`;
    }).join("");

    el.navGrid.querySelectorAll(".nav-dot").forEach(dot => {
      dot.addEventListener("click", () => {
        const idx = parseInt(dot.dataset.idx, 10);
        if (ui.viewMode === "single") {
          ui.singleIdx = idx;
          renderAll();
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          const card = document.getElementById(`qcard_${dot.dataset.qid}`);
          if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });
  }

  function renderQuestionCard(q, indexInList) {
    const store = getAnswersStore();
    const chosen = store[q.id]; // original option index or undefined
    const isAnswered = chosen !== undefined;
    const isCorrect = isAnswered && chosen === q.answer;
    const isMarked = !!saved.marked[q.id];
    const order = getOptionOrder(q);

    let cardClass = "q-card";
    if (isAnswered) cardClass += isCorrect ? " answered-correct" : " answered-wrong";

    const optionsHtml = order.map((origIdx, dispIdx) => {
      const letter = LETTERS[dispIdx];
      let optCls = "option-btn";
      let statusHtml = "";

      if (isAnswered || ui.revealAll) {
        if (isAnswered) optCls += " locked";
        if (origIdx === q.answer) {
          optCls += " opt-correct";
          statusHtml = `<span class="opt-status">✓ Đúng</span>`;
        } else if (isAnswered && origIdx === chosen) {
          optCls += " opt-wrong";
          statusHtml = `<span class="opt-status">✗ Sai</span>`;
        }
      }

      return `
        <button class="${optCls}" data-qid="${q.id}" data-orig="${origIdx}">
          <span class="opt-letter">${letter}</span>
          <span class="opt-text">${escapeHtml(q.options[origIdx])}</span>
          ${statusHtml}
        </button>
      `;
    }).join("");

    let feedbackHtml = "";
    if (isAnswered) {
      const correctDispIdx = order.indexOf(q.answer);
      const correctLetter = LETTERS[correctDispIdx];
      if (isCorrect) {
        feedbackHtml = `
          <div class="q-feedback fb-correct">
            <div class="fb-title">
              <span>🎉 Chính xác! Đáp án đúng là ${correctLetter}</span>
              <button class="icon-btn" data-retry="${q.id}">↺ Chọn lại</button>
            </div>
            <div class="fb-explain">${escapeHtml(q.explanation)}</div>
          </div>
        `;
      } else {
        const chosenDispIdx = order.indexOf(chosen);
        feedbackHtml = `
          <div class="q-feedback fb-wrong">
            <div class="fb-title">
              <span>❌ Chưa đúng! Bạn chọn ${LETTERS[chosenDispIdx]} — Đáp án đúng là ${correctLetter}</span>
              <button class="icon-btn" data-retry="${q.id}">↺ Chọn lại</button>
            </div>
            <div class="fb-explain">${escapeHtml(q.explanation)}</div>
          </div>
        `;
      }
    } else if (ui.revealAll) {
      const correctDispIdx = order.indexOf(q.answer);
      feedbackHtml = `
        <div class="q-feedback fb-reveal">
          <div class="fb-title"><span>💡 Đáp án đúng: ${LETTERS[correctDispIdx]}</span></div>
          <div class="fb-explain">${escapeHtml(q.explanation)}</div>
        </div>
      `;
    }

    const codeHtml = q.code ? `<pre class="q-code">${escapeHtml(q.code)}</pre>` : "";
    const diagramHtml = q.diagram ? `<div class="q-diagram">${window.renderDiagram(q.diagram)}</div>` : "";

    return `
      <article class="${cardClass}" id="qcard_${q.id}">
        <div class="q-header">
          <div class="q-meta">
            <span class="q-num">Câu ${indexInList + 1} · Mã ${q.id}</span>
            <span class="q-tag">${escapeHtml(q.chapterTitle)}</span>
            <span class="q-tag">${escapeHtml(q.section)}</span>
          </div>
          <div class="q-actions">
            <button class="icon-btn ${isMarked ? "starred" : ""}" data-mark="${q.id}" title="Đánh dấu để ôn lại">
              ${isMarked ? "⭐ Đã đánh dấu" : "☆ Đánh dấu"}
            </button>
          </div>
        </div>
        <p class="q-text">${escapeHtml(q.question)}</p>
        ${codeHtml}
        ${diagramHtml}
        <div class="options-list">${optionsHtml}</div>
        ${feedbackHtml}
      </article>
    `;
  }

  function renderQuestions(list) {
    if (list.length === 0) {
      el.singleNavTop.style.display = "none";
      el.singleNavBot.style.display = "none";
      el.questionsContainer.innerHTML = `
        <div class="empty-state">
          <h3>Không có câu hỏi nào trong mục này</h3>
          <p>${ui.mode === "wrong" ? "Tuyệt vời! Hiện tại bạn không có câu nào làm sai." : ui.mode === "marked" ? "Bạn chưa đánh dấu câu hỏi nào. Bấm ☆ Đánh dấu ở góc câu hỏi để lưu lại." : "Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm."}</p>
        </div>
      `;
      return;
    }

    if (ui.viewMode === "single") {
      if (ui.singleIdx >= list.length) ui.singleIdx = list.length - 1;
      if (ui.singleIdx < 0) ui.singleIdx = 0;
      el.singleNavTop.style.display = "flex";
      el.singleNavBot.style.display = "flex";
      el.singleCounter.textContent = `Câu ${ui.singleIdx + 1} / ${list.length}`;
      el.btnPrevTop.disabled = el.btnPrevBot.disabled = ui.singleIdx === 0;
      el.btnNextTop.disabled = el.btnNextBot.disabled = ui.singleIdx === list.length - 1;
      el.questionsContainer.innerHTML = renderQuestionCard(list[ui.singleIdx], ui.singleIdx);
    } else {
      el.singleNavTop.style.display = "none";
      el.singleNavBot.style.display = "none";
      el.questionsContainer.innerHTML = list.map((q, idx) => renderQuestionCard(q, idx)).join("");
    }
  }

  function renderAll() {
    const list = getFilteredQuestions();
    el.examBar.style.display = ui.mode === "exam" ? "flex" : "none";
    el.btnViewMode.textContent = ui.viewMode === "list" ? "📄 Xem từng câu" : "📋 Xem danh sách";
    el.btnViewMode.classList.toggle("active", ui.viewMode === "single");
    el.btnRevealAll.classList.toggle("active", ui.revealAll);
    el.btnRevealAll.textContent = ui.revealAll ? "🙈 Ẩn đáp án" : "👁 Hiện tất cả đáp án";
    el.btnShuffleQ.classList.toggle("active", ui.shuffleQ);
    el.btnShuffleOpt.classList.toggle("active", ui.shuffleOpt);

    document.querySelectorAll(".mode-tab").forEach(t => {
      t.classList.toggle("active", t.dataset.mode === ui.mode);
    });

    renderChapters();
    renderStats(list);
    renderNavigator(list);
    renderQuestions(list);
  }

  // Event delegation on questions container
  el.questionsContainer.addEventListener("click", e => {
    const optBtn = e.target.closest(".option-btn");
    if (optBtn) {
      const qid = optBtn.dataset.qid;
      const origIdx = parseInt(optBtn.dataset.orig, 10);
      const store = getAnswersStore();
      if (store[qid] !== undefined) return; // already answered
      store[qid] = origIdx;
      if (ui.mode !== "exam") saveState();
      // Preserve scroll position in list mode
      const scrollY = window.scrollY;
      renderAll();
      if (ui.viewMode === "list") window.scrollTo(0, scrollY);
      return;
    }

    const retryBtn = e.target.closest("[data-retry]");
    if (retryBtn) {
      const qid = retryBtn.dataset.retry;
      const store = getAnswersStore();
      delete store[qid];
      if (ui.mode !== "exam") saveState();
      const scrollY = window.scrollY;
      renderAll();
      if (ui.viewMode === "list") window.scrollTo(0, scrollY);
      return;
    }

    const markBtn = e.target.closest("[data-mark]");
    if (markBtn) {
      const qid = markBtn.dataset.mark;
      saved.marked[qid] = !saved.marked[qid];
      if (!saved.marked[qid]) delete saved.marked[qid];
      saveState();
      const scrollY = window.scrollY;
      renderAll();
      if (ui.viewMode === "list") window.scrollTo(0, scrollY);
    }
  });

  // Mode tabs
  document.querySelectorAll(".mode-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      ui.mode = tab.dataset.mode;
      ui.singleIdx = 0;
      if (ui.mode === "exam" && ui.examIds.length === 0) {
        generateExam();
        return;
      }
      renderAll();
    });
  });

  // Toolbar controls
  el.searchInput.addEventListener("input", () => {
    ui.search = el.searchInput.value;
    ui.singleIdx = 0;
    renderAll();
  });

  el.sectionSelect.addEventListener("change", () => {
    ui.section = el.sectionSelect.value;
    ui.singleIdx = 0;
    renderAll();
  });

  el.btnViewMode.addEventListener("click", () => {
    ui.viewMode = ui.viewMode === "list" ? "single" : "list";
    ui.singleIdx = 0;
    renderAll();
  });

  el.btnRevealAll.addEventListener("click", () => {
    ui.revealAll = !ui.revealAll;
    renderAll();
  });

  el.btnShuffleQ.addEventListener("click", () => {
    ui.shuffleQ = !ui.shuffleQ;
    if (ui.shuffleQ) rebuildShuffledOrder();
    ui.singleIdx = 0;
    renderAll();
  });

  el.btnShuffleOpt.addEventListener("click", () => {
    ui.shuffleOpt = !ui.shuffleOpt;
    ui.optionOrderMap = {};
    renderAll();
  });

  el.btnReset.addEventListener("click", () => {
    const list = getFilteredQuestions();
    if (list.length === 0) return;
    if (!confirm(`Đặt lại câu trả lời của ${list.length} câu hỏi đang hiển thị?`)) return;
    const store = getAnswersStore();
    list.forEach(q => { delete store[q.id]; });
    if (ui.mode !== "exam") saveState();
    renderAll();
  });

  el.btnNewExam.addEventListener("click", generateExam);
  el.examCountSelect.addEventListener("change", generateExam);

  // Single view navigation
  function goPrev() {
    if (ui.singleIdx > 0) {
      ui.singleIdx--;
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }
  function goNext() {
    const list = getFilteredQuestions();
    if (ui.singleIdx < list.length - 1) {
      ui.singleIdx++;
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }
  el.btnPrevTop.addEventListener("click", goPrev);
  el.btnPrevBot.addEventListener("click", goPrev);
  el.btnNextTop.addEventListener("click", goNext);
  el.btnNextBot.addEventListener("click", goNext);
  el.btnRetryCurrent.addEventListener("click", () => {
    const list = getFilteredQuestions();
    const q = list[ui.singleIdx];
    if (!q) return;
    const store = getAnswersStore();
    delete store[q.id];
    if (ui.mode !== "exam") saveState();
    renderAll();
  });

  // Keyboard shortcuts in single view
  document.addEventListener("keydown", e => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA") return;
    if (ui.viewMode !== "single") return;
    const list = getFilteredQuestions();
    const q = list[ui.singleIdx];
    if (!q) return;

    if (e.key === "ArrowLeft") { e.preventDefault(); goPrev(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); goNext(); }
    else {
      const map = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
      const dispIdx = map[e.key.toLowerCase()];
      if (dispIdx !== undefined) {
        const store = getAnswersStore();
        if (store[q.id] !== undefined) return;
        const order = getOptionOrder(q);
        if (order[dispIdx] !== undefined) {
          store[q.id] = order[dispIdx];
          if (ui.mode !== "exam") saveState();
          renderAll();
        }
      }
    }
  });

  // Theme toggle
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", saved.theme);
    el.btnTheme.textContent = saved.theme === "dark" ? "☀️ Sáng" : "🌙 Tối";
  }
  el.btnTheme.addEventListener("click", () => {
    saved.theme = saved.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  });

  // Initial render
  applyTheme();
  updateSectionDropdown();
  renderAll();
})();
