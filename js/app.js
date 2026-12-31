/* ==========================================================================
   《矿床学》期末复习工作台 - 主控逻辑 (js/app.js)
   纯静态零依赖，支持 file:// 双击离线运行、本地 HTTP 与 GitHub Pages
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_THEME = 'ore_review_theme_v1';
  const STORAGE_MASTERED = 'ore_review_mastered_v1';
  const STORAGE_FLASH = 'ore_review_flash_v1';
  const STORAGE_WRONG = 'ore_review_wrong_v1';
  const STORAGE_EXAM_STATE = 'ore_review_exam_state_v1';

  const OVERVIEW = window.OVERVIEW_DATA || {};
  const DIAGRAMS = window.DIAGRAMS_DATA || {};
  const CHAPTERS = window.CHAPTERS_DATA || [];
  const TOPICS = window.TOPICS_DATA || {};
  const FLASHCARDS = window.FLASHCARDS_DATA || [];
  const MOCK_EXAMS = window.MOCK_EXAMS_DATA || [];

  const CHAPTER_MAP = {};
  CHAPTERS.forEach(c => { CHAPTER_MAP[c.id] = c; });

  const ALL_CONCEPTS = [];
  CHAPTERS.forEach(ch => {
    ch.concepts.forEach(c => { ALL_CONCEPTS.push(Object.assign({ chapterId: ch.id, chapterTitle: ch.title }, c)); });
  });

  function loadJSON(key, fallback) {
    try {
      const s = localStorage.getItem(key);
      return s ? JSON.parse(s) : fallback;
    } catch (e) { return fallback; }
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const state = {
    route: 'overview',
    activeChapter: 'ch6',
    theme: localStorage.getItem(STORAGE_THEME) || 'light',
    mastered: loadJSON(STORAGE_MASTERED, {}),
    flashStatus: loadJSON(STORAGE_FLASH, {}), // { fcId: 'good' | 'fuzzy' | 'again' }
    wrongBook: loadJSON(STORAGE_WRONG, {}),   // { qId: { type, examId, ch, q, ans, explain } }
    examData: loadJSON(STORAGE_EXAM_STATE, {}), // per-exam saved answers/rubrics/pickedEssays
    // 视图子状态
    routeTab: '7d',
    chOnlyHot: false,
    chOnlyTodo: false,
    chKeyword: '',
    chSubFilter: 'all',
    topicCat: '全部',
    topicKw: '',
    topicSubTab: 'table', // 'table' | 'minerals' | 'compare'
    flashCh: 'all',
    flashFilter: 'all', // 'all' | 'todo' | 'fuzzy' | 'again' | 'good'
    flashIdx: 0,
    flashFlipped: false,
    flashOrder: null,
    examMode: 'exam-a', // 'exam-a' | 'exam-b' | 'wrong'
    examRevealed: {},
    examShowSummaryQs: false
  };

  // ---------------------- 初始化默认试卷状态 ----------------------
  function getExamState(examId) {
    if (!state.examData[examId]) {
      const ex = MOCK_EXAMS.find(e => e.id === examId);
      const defaultEssays = ex ? ex.essays.slice(0, 2).map(e => e.id) : [];
      state.examData[examId] = {
        tf: {},        // qId: true/false
        blanks: {},    // qId: string
        blankCheck: {},// qId: true/false
        textAns: {},   // qId: string
        rubrics: {},   // qId: { idx: true }
        pickedEssays: defaultEssays
      };
    }
    return state.examData[examId];
  }
  function saveExamState() { saveJSON(STORAGE_EXAM_STATE, state.examData); }

  function saveWrong(entry) {
    state.wrongBook[entry.id] = entry;
    saveJSON(STORAGE_WRONG, state.wrongBook);
    updateMetaBadges();
  }
  function removeWrong(qId) {
    delete state.wrongBook[qId];
    saveJSON(STORAGE_WRONG, state.wrongBook);
    updateMetaBadges();
  }

  // ---------------------- 主题与进度 ----------------------
  function applyTheme(t) {
    state.theme = t;
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem(STORAGE_THEME, t); } catch (e) {}
    const icon = document.getElementById('themeIcon');
    const lbl = document.getElementById('themeLabel');
    if (icon) icon.textContent = t === 'dark' ? '☀️' : '🌙';
    if (lbl) lbl.textContent = t === 'dark' ? '浅色' : '深色';
  }

  function updateMetaBadges() {
    const total = ALL_CONCEPTS.length;
    const done = ALL_CONCEPTS.filter(c => state.mastered[c.id]).length;
    const pct = total ? Math.round(done / total * 100) : 0;
    const txt = document.getElementById('sidebarMasteryText');
    const fill = document.getElementById('sidebarMasteryFill');
    if (txt) txt.textContent = `${done} / ${total} (${pct}%)`;
    if (fill) fill.style.width = `${pct}%`;

    const wrongCnt = Object.keys(state.wrongBook).length;
    const wm = document.getElementById('navWrongMeta');
    if (wm) wm.textContent = wrongCnt ? `错${wrongCnt}` : '2套卷';

    const fm = document.getElementById('navFlashMeta');
    const fGood = FLASHCARDS.filter(f => state.flashStatus[f.id] === 'good').length;
    if (fm) fm.textContent = fGood ? `${fGood}/${FLASHCARDS.length}` : `${FLASHCARDS.length}卡`;
  }

  function setBreadcrumb(parts) {
    const bc = document.getElementById('topbarBreadcrumb');
    if (!bc) return;
    bc.innerHTML = parts.map((p, i) => i === parts.length - 1 ? `<strong>${esc(p)}</strong>` : `<span>${esc(p)}</span><span class="bc-sep">/</span>`).join('');
  }

  function closeMobileDrawer() {
    document.getElementById('appShell').classList.remove('mobile-menu-open');
  }

  function syncNavHighlight() {
    document.querySelectorAll('.sidebar-nav .nav-item').forEach(btn => {
      const r = btn.dataset.route;
      const ch = btn.dataset.chapter;
      const active = (r === state.route) && (r !== 'chapter' || ch === state.activeChapter);
      btn.classList.toggle('active', active);
    });
    document.querySelectorAll('#mobileBottomNav .mb-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.route === state.route);
    });
  }

  // ---------------------- Hash History 路由 ----------------------
  const VALID_TOPIC_TABS = new Set(['table', 'minerals', 'compare']);

  function buildHash(route, opts = {}) {
    if (route === 'chapter') {
      const ch = opts.chapter || state.activeChapter || 'ch6';
      return opts.scrollId ? `#/chapter/${ch}/${opts.scrollId}` : `#/chapter/${ch}`;
    }
    if (route === 'topics') {
      const sub = opts.topicSubTab || state.topicSubTab || 'table';
      return sub === 'table' ? '#/topics' : `#/topics/${sub}`;
    }
    if (route === 'mock-exam') {
      const mode = opts.examMode || state.examMode || 'exam-a';
      return mode === 'exam-a' ? '#/mock-exam' : `#/mock-exam/${mode}`;
    }
    if (route === 'flashcards') return '#/flashcards';
    return '#/overview';
  }

  function parseHash(rawHash) {
    const cleaned = String(rawHash || '').replace(/^#\/?/, '').trim();
    if (!cleaned || cleaned === 'overview') {
      return { route: 'overview' };
    }
    const parts = cleaned.split('/').filter(Boolean);
    const head = parts[0];
    if (head === 'chapter') {
      const ch = parts[1] && CHAPTER_MAP[parts[1]] ? parts[1] : 'ch6';
      return { route: 'chapter', chapter: ch, scrollId: parts[2] || null };
    }
    if (head === 'topics') {
      const sub = parts[1] && VALID_TOPIC_TABS.has(parts[1]) ? parts[1] : 'table';
      return { route: 'topics', topicSubTab: sub };
    }
    if (head === 'flashcards') {
      return { route: 'flashcards' };
    }
    if (head === 'mock-exam') {
      const validExam = parts[1] === 'wrong' || MOCK_EXAMS.some(e => e.id === parts[1]);
      return { route: 'mock-exam', examMode: validExam ? parts[1] : 'exam-a' };
    }
    return { route: 'overview' };
  }

  function syncHash(nextHash, replace = false) {
    if (window.location.hash === nextHash) return;
    if (replace && typeof history !== 'undefined' && history.replaceState) {
      history.replaceState(null, '', nextHash);
    } else {
      window.location.hash = nextHash;
    }
  }

  // ---------------------- 导航 ----------------------
  function go(route, opts = {}) {
    state.route = route;
    if (opts.chapter && CHAPTER_MAP[opts.chapter]) {
      state.activeChapter = opts.chapter;
      state.chSubFilter = 'all';
    }
    if (opts.examMode) state.examMode = opts.examMode;
    if (opts.topicSubTab && VALID_TOPIC_TABS.has(opts.topicSubTab)) state.topicSubTab = opts.topicSubTab;

    if (!opts.fromHash) {
      syncHash(buildHash(route, {
        chapter: state.activeChapter,
        scrollId: opts.scrollId || null,
        topicSubTab: state.topicSubTab,
        examMode: state.examMode
      }), Boolean(opts.replace));
    }

    closeMobileDrawer();
    syncNavHighlight();
    render();
    if (opts.scrollId) {
      setTimeout(() => {
        const el = document.getElementById(opts.scrollId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  // ---------------------- 图示组件 ----------------------
  function renderDiagramBox(diagId) {
    const d = DIAGRAMS[diagId];
    if (!d) return '';
    return `
      <div class="diagram-box" data-zoom-diagram="${esc(diagId)}" role="button" tabindex="0" title="点击放大查看图示">
        <div class="diagram-box-head">
          <span>📊 ${esc(d.title)}</span>
          <span class="diagram-zoom-hint">放大 ⤢</span>
        </div>
        <div class="diagram-svg-wrap">${d.svg}</div>
        <div class="diagram-caption">${d.caption}</div>
        <div class="diagram-source">出处：${esc(d.source)}</div>
      </div>`;
  }

  // ---------------------- 视图 1：备考方向总览 ----------------------
  function renderOverview() {
    setBreadcrumb(['矿床学', '备考方向总览']);
    const m = OVERVIEW.examMeta;
    const routes = OVERVIEW.studyRoutes || [];
    const curRoute = routes.find(r => r.id === state.routeTab) || routes[0];
    const hotDone = ALL_CONCEPTS.filter(c => c.hot && state.mastered[c.id]).length;
    const hotTotal = ALL_CONCEPTS.filter(c => c.hot).length;

    return `
      <div class="hero-card">
        <div class="hero-meta-row" style="margin-bottom:10px;">
          <span class="pill pill-hot">以复习总结 PPTX 为纲</span>
          <span class="pill pill-blue">${esc(m.totalHours)}</span>
          <span class="pill pill-gray">考试参考：${esc(m.examDate)}</span>
        </div>
        <h1 class="hero-title">${esc(m.title)}</h1>
        <p class="hero-desc">${esc(m.gradeRatio)} ｜ ${esc(m.textbook)}<br>${esc(m.coreFocus)}</p>
        <div class="hero-meta-row">
          <button type="button" class="icon-btn btn-primary" data-quick-go="chapter" data-ch="ch6">先啃第一大头：第6章 热液矿床 →</button>
          <button type="button" class="icon-btn" data-quick-go="topics">18类矿床对比大表</button>
          <button type="button" class="icon-btn" data-quick-go="mock-exam" data-exam="exam-a">直接做模拟卷 A</button>
          <span class="pill pill-green">标红重点已掌握 ${hotDone}/${hotTotal}</span>
        </div>
      </div>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title">一、考试题型与分值分布（复习总结 Slide 3）</h2>
          <span class="section-sub">总分 100 分，论述题「3 选 2」占 30 分大头</span>
        </div>
        <div class="score-grid">
          ${OVERVIEW.questionTypes.map(qt => `
            <div class="score-box ${qt.hot ? 'highlight-box' : ''}">
              <div class="score-type">${esc(qt.name)} · ${esc(qt.count)}</div>
              <div class="score-num">${qt.total}<span style="font-size:13px;font-weight:600"> 分</span></div>
              <div class="score-detail"><strong>${esc(qt.unit)}</strong>｜${esc(qt.chapters)}</div>
              <div class="score-detail" style="margin-top:4px;color:var(--text-muted)">${esc(qt.tip)}</div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title">二、11 章学时权重与题型映射（复习总结 Slide 4）</h2>
          <span class="section-sub">点击任意一行直接进入该章图文复习</span>
        </div>
        <div class="weight-list">
          ${OVERVIEW.chapterWeights.map(w => {
            const pct = Math.round(w.total / 22 * 100);
            const chObjs = CHAPTER_MAP[w.id]?.concepts || [];
            const chDone = chObjs.filter(c => state.mastered[c.id]).length;
            return `
              <div class="weight-row" data-quick-go="chapter" data-ch="${w.id}">
                <div>
                  <div class="weight-ch">${w.num} ${esc(w.title)}<span>${esc(w.part)}</span></div>
                  <div style="font-size:11.5px;color:var(--text-muted)">已掌握 ${chDone}/${chObjs.length}</div>
                </div>
                <div>
                  <div class="weight-bar-wrap">
                    <div class="weight-bar-bg"><div class="weight-bar-fill ${w.level.startsWith('hot') ? 'hot-fill' : ''}" style="width:${pct}%"></div></div>
                    <div class="weight-hours">${w.theory}+${w.lab}=${w.total}h</div>
                  </div>
                  <div style="font-size:11.8px;color:var(--text-secondary);margin-top:3px;">${esc(w.note)}</div>
                </div>
                <div class="weight-types">
                  ${w.types.map(t => `<span class="pill ${t === '论述' ? 'pill-hot' : 'pill-blue'}">${esc(t)}</span>`).join('')}
                </div>
                <div class="weight-action">去复习 →</div>
              </div>`;
          }).join('')}
        </div>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title">三、按剩余时间的复习路线</h2>
          <span class="section-sub">根据距离 2027-01-16 考试时间一键切换</span>
        </div>
        <div class="route-tabs">
          ${routes.map(r => `<button type="button" class="tab-btn ${r.id === state.routeTab ? 'active' : ''}" data-route-tab="${r.id}">${esc(r.label)}</button>`).join('')}
        </div>
        <p style="font-size:13.2px;color:var(--text-secondary);margin-bottom:12px;">${esc(curRoute.desc)}</p>
        <div class="route-steps">
          ${curRoute.steps.map(s => `
            <div class="route-step-card ${s.hot ? 'hot-step' : ''}">
              <div class="route-day">${esc(s.day)}</div>
              <h4>${esc(s.title)}</h4>
              <p>${esc(s.text)}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title">四、老师复习总结标红重点清单（${OVERVIEW.hotChecklist.length} 项一键直达）</h2>
          <span class="section-sub">与各章标红重点卡片 1:1 严格对应 · 提取自 20 第十一章 2复习总结.pptx</span>
        </div>
        <div class="hot-jump-grid">
          ${OVERVIEW.hotChecklist.map(h => `
            <button type="button" class="hot-jump-item" data-jump-ch="${h.ch}" data-jump-id="${h.target}">
              <span class="hot-jump-ch">${h.ch.toUpperCase()}</span>
              <span>${esc(h.text)}</span>
            </button>
          `).join('')}
        </div>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title">五、极易混淆点避坑速查（12 组 · 判断/名解防翻车）</h2>
        </div>
        <div class="table-hint">← 左右滑动查看完整表格 →</div>
        <div class="table-scroll-wrap">
          <table class="data-table">
            <thead><tr><th style="width:210px;">易混淆概念对</th><th>核心区别（考场采分点）</th></tr></thead>
            <tbody>
              ${OVERVIEW.confusingPairs.map(p => `<tr><td><strong>${esc(p.pair)}</strong></td><td>${p.diff}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title">六、必背概念总清单</h2>
        </div>
        <div class="mineral-grid">
          ${OVERVIEW.mustKnowGroups.map(g => `
            <div class="mineral-card">
              <h4>${esc(g.group)}</h4>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${g.items.map(it => `<span class="pill pill-gray">${esc(it)}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  // ---------------------- 视图 2：分章精学（图文并排） ----------------------
  function renderChapter() {
    const ch = CHAPTER_MAP[state.activeChapter] || CHAPTERS[0];
    setBreadcrumb(['矿床学', ch.part, ch.title]);
    const chIdx = CHAPTERS.findIndex(c => c.id === ch.id);
    const prev = chIdx > 0 ? CHAPTERS[chIdx - 1] : null;
    const next = chIdx < CHAPTERS.length - 1 ? CHAPTERS[chIdx + 1] : null;

    const subs = Array.from(new Set(ch.concepts.map(c => c.sub)));
    const kw = state.chKeyword.trim().toLowerCase();
    const list = ch.concepts.filter(c => {
      if (state.chOnlyHot && !c.hot) return false;
      if (state.chOnlyTodo && state.mastered[c.id]) return false;
      if (state.chSubFilter !== 'all' && c.sub !== state.chSubFilter) return false;
      if (kw) {
        const blob = [c.title, c.plain, c.standard, (c.points || []).join(' '), (c.examples || []).join(' '), c.mnemonic || ''].join(' ').toLowerCase();
        if (!blob.includes(kw)) return false;
      }
      return true;
    });

    const doneCnt = ch.concepts.filter(c => state.mastered[c.id]).length;

    return `
      <div class="hero-card">
        <div class="hero-meta-row" style="margin-bottom:8px;">
          <span class="pill ${ch.hotLevel.startsWith('hot') ? 'pill-hot' : 'pill-blue'}">${esc(ch.weightTag)}</span>
          <span class="pill pill-gray">${esc(ch.part)} · ${esc(ch.hours)}</span>
          <span class="pill pill-green">本章已掌握 ${doneCnt}/${ch.concepts.length}</span>
        </div>
        <h1 class="hero-title">${esc(ch.title)}</h1>
        <div style="margin-top:8px;">
          <button type="button" class="icon-btn btn-xs" id="toggleSummaryQsBtn">
            ${state.examShowSummaryQs ? '收起' : '展开'} 老师复习总结本章原题（${ch.summaryQuestions.length}项）
          </button>
          ${state.examShowSummaryQs ? `
            <div class="summary-q-list">
              ${ch.summaryQuestions.map(sq => `
                <div class="summary-q-item ${sq.hot ? 'is-hot' : ''}">
                  ${sq.hot ? '<span class="pill pill-hot">红字重点</span>' : '<span class="pill pill-gray">原题</span>'}
                  <span>${esc(sq.text)}</span>
                </div>
              `).join('')}
            </div>` : ''}
        </div>
      </div>

      ${subs.length > 1 ? `
        <div class="subsec-nav">
          <button type="button" class="tab-btn ${state.chSubFilter === 'all' ? 'active' : ''}" data-ch-sub="all">全部小节 (${ch.concepts.length})</button>
          ${subs.map(s => `<button type="button" class="tab-btn ${state.chSubFilter === s ? 'active' : ''}" data-ch-sub="${esc(s)}">${esc(s)}</button>`).join('')}
        </div>` : ''}

      <div class="filter-bar">
        <input type="text" class="filter-input" id="chSearchInput" value="${esc(state.chKeyword)}" placeholder="在本章内筛选关键词（如：海绵陨铁、五层楼、蚀变）..." />
        <button type="button" class="chip-toggle ${state.chOnlyHot ? 'active' : ''}" id="toggleHotBtn">🔥 只看标红重点</button>
        <button type="button" class="chip-toggle ${state.chOnlyTodo ? 'active-blue' : ''}" id="toggleTodoBtn">○ 只看未掌握</button>
      </div>

      <div class="concept-list">
        ${list.length ? list.map(c => {
          const isMastered = !!state.mastered[c.id];
          const hasDiag = c.diagram && DIAGRAMS[c.diagram];
          return `
            <article class="concept-card ${c.hot ? 'is-hot' : ''} ${isMastered ? 'is-mastered' : ''} ${hasDiag ? 'has-diagram' : ''}" id="${c.id}">
              <div class="concept-head">
                <div class="concept-title-wrap">
                  <div class="concept-badges">
                    <span class="pill pill-gray">${esc(c.sub)}</span>
                    ${c.hot ? '<span class="pill pill-hot">★ 老师标红重点</span>' : ''}
                    ${(c.tags || []).filter(t => !(c.hot && t === '老师标红')).map(t => `<span class="pill pill-blue">${esc(t)}</span>`).join('')}
                  </div>
                  <h3 class="concept-title">${esc(c.title)}</h3>
                </div>
                <button type="button" class="master-btn ${isMastered ? 'checked' : ''}" data-toggle-master="${c.id}">
                  ${isMastered ? '✓ 已掌握' : '标记已掌握'}
                </button>
              </div>
              <div class="concept-body-grid">
                <div class="concept-text-col">
                  <div class="block-plain">
                    <div class="block-label">💡 大白话 + 类比（先听懂）</div>
                    <div>${c.plain}</div>
                  </div>
                  <div class="block-std">
                    <div class="block-label">📝 考场标准表述（考试要写的）</div>
                    <div>${c.standard}</div>
                    ${c.points && c.points.length ? `<ul class="block-points">${c.points.map(p => `<li>${p}</li>`).join('')}</ul>` : ''}
                  </div>
                  ${c.mnemonic ? `<div class="block-mnemonic"><strong>🧠 记忆口诀：</strong>${esc(c.mnemonic)}</div>` : ''}
                  ${c.examples && c.examples.length ? `<div class="block-examples"><strong>典型实例：</strong>${c.examples.map(e => `<span class="pill pill-cyan">${esc(e)}</span>`).join('')}</div>` : ''}
                </div>
                ${hasDiag ? `<div>${renderDiagramBox(c.diagram)}</div>` : ''}
              </div>
            </article>`;
        }).join('') : '<div class="empty-state">没有匹配的考点，请清空筛选关键词再试。</div>'}
      </div>

      <div class="chapter-pager">
        ${prev ? `<button type="button" class="icon-btn" data-quick-go="chapter" data-ch="${prev.id}">← 上一章：${esc(prev.title)}</button>` : '<span></span>'}
        ${next ? `<button type="button" class="icon-btn btn-primary" data-quick-go="chapter" data-ch="${next.id}">下一章：${esc(next.title)} →</button>` : '<button type="button" class="icon-btn btn-primary" data-quick-go="topics">进入矿床对比大表 →</button>'}
      </div>
    `;
  }

  // ---------------------- 视图 3：重点矿床专题与对比大表 ----------------------
  function renderTopics() {
    setBreadcrumb(['矿床学', '重点矿床专题与大表']);
    const kw = state.topicKw.trim().toLowerCase();
    const filtered = (TOPICS.megaTable || []).filter(r => {
      if (state.topicCat !== '全部' && r.cat !== state.topicCat) return false;
      if (kw && !Object.values(r).join(' ').toLowerCase().includes(kw)) return false;
      return true;
    });

    return `
      <div class="hero-card">
        <div class="hero-meta-row" style="margin-bottom:8px;">
          <span class="pill pill-hot">复习总结 Slide 8–9 专题</span>
          <span class="pill pill-blue">横向串联 18 类重点矿床</span>
        </div>
        <h1 class="hero-title">重点矿床类型全景专题</h1>
        <p class="hero-desc">一张表横向对比岩浆、伟晶岩、热液、风化、沉积、变质全部主力矿床，外加四大必考矿种（Fe / Au / Cu / W）论述框架与 8 组高频辨析。</p>
        <div class="route-tabs" style="margin-bottom:0;">
          <button type="button" class="tab-btn ${state.topicSubTab === 'table' ? 'active' : ''}" data-topic-tab="table">📊 18类矿床横向大表</button>
          <button type="button" class="tab-btn ${state.topicSubTab === 'minerals' ? 'active' : ''}" data-topic-tab="minerals">🥇 四大矿种专题 (Fe/Au/Cu/W)</button>
          <button type="button" class="tab-btn ${state.topicSubTab === 'compare' ? 'active' : ''}" data-topic-tab="compare">⚖️ 8组高频对比辨析</button>
        </div>
      </div>

      ${state.topicSubTab === 'table' ? `
        <div class="filter-bar">
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${TOPICS.categories.map(cat => `<button type="button" class="chip-toggle ${state.topicCat === cat ? 'active-blue' : ''}" data-topic-cat="${cat}">${cat}</button>`).join('')}
          </div>
          <input type="text" class="filter-input" id="topicSearchInput" value="${esc(state.topicKw)}" placeholder="搜矿床、蚀变、矿物或矿山（如：紫金山、白钨矿、海绵陨铁）..." />
        </div>
        <div class="section-card" style="padding:14px;">
          <div class="table-hint">← 手机端左右滑动大表（首列矿床名称已固定）→</div>
          <div class="table-scroll-wrap">
            <table class="data-table mega-table">
              <thead>
                <tr>
                  <th>矿床类型</th><th>大类 / 成因机制</th><th>大地构造背景</th><th>母岩 / 围岩</th><th>矿体形态产状</th><th>特征矿物组合</th><th>围岩蚀变特征</th><th>典型矿床实例</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map(r => `
                  <tr>
                    <td><span class="pill pill-gray" style="margin-bottom:4px;">${esc(r.cat)}</span><br>${esc(r.name)}</td>
                    <td>${esc(r.genesis)}</td>
                    <td>${esc(r.setting)}</td>
                    <td>${esc(r.host)}</td>
                    <td>${esc(r.form)}</td>
                    <td>${esc(r.minerals)}</td>
                    <td>${esc(r.alteration)}</td>
                    <td>${esc(r.examples)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          <div style="font-size:11.5px;color:var(--text-muted);margin-top:8px;line-height:1.6;">
            当前显示 ${filtered.length} / ${TOPICS.megaTable.length} 类矿床；表内个别补充示例已标明【补充】。<br>
            *注：经核对原课件，第6章浅成低温（紫金山）与第8章沉积铁矿（宣龙式）在老师 PPT 原稿中均写作“实验十”，第9章弓长岭写作“实验十一”，实际实验序号请以实验指导书为准。
          </div>
        </div>
      ` : ''}

      ${state.topicSubTab === 'minerals' ? `
        <div class="concept-list">
          ${TOPICS.fourMinerals.map(m => `
            <section class="section-card">
              <div class="section-head">
                <h2 class="section-title"><span class="pill pill-hot">${esc(m.symbol)}</span>${esc(m.name)}</h2>
              </div>
              <div class="block-plain" style="margin-bottom:12px;">
                <div class="block-label">💡 备考提示</div>
                <div>${esc(m.tip)}</div>
              </div>
              <div class="table-scroll-wrap" style="margin-bottom:12px;">
                <table class="data-table">
                  <thead><tr><th style="width:220px;">成因类型</th><th>核心特征与典型实例</th></tr></thead>
                  <tbody>
                    ${m.types.map(t => `<tr><td><strong>${esc(t.type)}</strong></td><td>${esc(t.feat)}</td></tr>`).join('')}
                  </tbody>
                </table>
              </div>
              <div class="block-std">
                <div class="block-label">📝 15 分论述答题框架</div>
                <div>${esc(m.essayOutline)}</div>
              </div>
            </section>
          `).join('')}
        </div>
      ` : ''}

      ${state.topicSubTab === 'compare' ? `
        <div class="compare-grid">
          ${TOPICS.compareCards.map(cc => `
            <div class="compare-card">
              <h4>${esc(cc.title)}</h4>
              <div class="table-scroll-wrap">
                <table class="data-table">
                  <thead><tr>${cc.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead>
                  <tbody>
                    ${cc.rows.map(row => `<tr>${row.map((cell, i) => `<td>${i === 0 ? `<strong>${esc(cell)}</strong>` : esc(cell)}</td>`).join('')}</tr>`).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          `).join('')}
        </div>
      ` : ''}
    `;
  }

  // ---------------------- 视图 4：速记翻卡 ----------------------
  function getFilteredFlashcards() {
    let arr = FLASHCARDS.filter(f => {
      if (state.flashCh !== 'all' && f.ch !== state.flashCh) return false;
      const st = state.flashStatus[f.id] || 'todo';
      if (state.flashFilter !== 'all' && st !== state.flashFilter) return false;
      return true;
    });
    if (state.flashOrder) {
      const idxMap = {};
      state.flashOrder.forEach((id, i) => { idxMap[id] = i; });
      arr = arr.slice().sort((a, b) => (idxMap[a.id] ?? 999) - (idxMap[b.id] ?? 999));
    }
    return arr;
  }

  function renderFlashcards() {
    setBreadcrumb(['矿床学', '速记翻卡自测']);
    const counts = { good: 0, fuzzy: 0, again: 0, todo: 0 };
    FLASHCARDS.forEach(f => {
      const s = state.flashStatus[f.id] || 'todo';
      counts[s] = (counts[s] || 0) + 1;
    });
    const list = getFilteredFlashcards();
    if (state.flashIdx >= list.length) state.flashIdx = 0;
    const card = list[state.flashIdx];
    const chOptions = [{ id: 'all', label: '全部章节' }].concat(CHAPTERS.map(c => ({ id: c.id, label: `${c.num} ${c.title.replace(/^第.*?·\s*/, '')}` })));

    return `
      <div class="hero-card">
        <div class="hero-meta-row" style="margin-bottom:8px;">
          <span class="pill pill-blue">共 ${FLASHCARDS.length} 张核心概念卡</span>
          <span class="pill pill-gray">本地浏览器自动保存进度</span>
        </div>
        <h1 class="hero-title">速记翻卡自测</h1>
        <p class="hero-desc">点击卡片翻转查看“考场标准定义 + 大白话”。标记掌握状态后，可一键专刷“模糊 / 待重背”卡片。</p>
        <div class="flash-stats">
          <div class="flash-stat-pill">🟢 已掌握<strong>${counts.good}</strong></div>
          <div class="flash-stat-pill">🟡 模糊<strong>${counts.fuzzy}</strong></div>
          <div class="flash-stat-pill">🔴 待重背<strong>${counts.again}</strong></div>
          <div class="flash-stat-pill">⚪ 未背<strong>${counts.todo}</strong></div>
        </div>
        <div class="filter-bar" style="margin-bottom:0;">
          <select id="flashChSelect" class="filter-input" style="max-width:220px;">
            ${chOptions.map(o => `<option value="${o.id}" ${o.id === state.flashCh ? 'selected' : ''}>${esc(o.label)}</option>`).join('')}
          </select>
          <button type="button" class="chip-toggle ${state.flashFilter === 'all' ? 'active-blue' : ''}" data-flash-filter="all">全部</button>
          <button type="button" class="chip-toggle ${state.flashFilter === 'todo' ? 'active-blue' : ''}" data-flash-filter="todo">未背</button>
          <button type="button" class="chip-toggle ${state.flashFilter === 'again' ? 'active' : ''}" data-flash-filter="again">待重背</button>
          <button type="button" class="chip-toggle ${state.flashFilter === 'fuzzy' ? 'active-blue' : ''}" data-flash-filter="fuzzy">模糊</button>
          <button type="button" class="chip-toggle ${state.flashFilter === 'good' ? 'active-blue' : ''}" data-flash-filter="good">已掌握</button>
          <button type="button" class="icon-btn btn-xs" id="flashShuffleBtn">🔀 乱序</button>
          <button type="button" class="icon-btn btn-xs" id="flashResetBtn">↺ 重置</button>
        </div>
      </div>

      ${card ? `
        <div class="flash-stage">
          <div class="flashcard ${state.flashFlipped ? 'flipped' : ''}" id="flashcardEl" role="button" tabindex="0">
            <div class="flash-face flash-front">
              <div class="flash-meta-row">
                <span class="pill pill-blue">${card.ch.toUpperCase()}</span>
                <span style="display:flex;gap:6px;">
                  ${card.hot ? '<span class="pill pill-hot">★ 标红重点</span>' : ''}
                  <span class="pill pill-gray">${state.flashIdx + 1} / ${list.length}</span>
                </span>
              </div>
              <div>
                <div class="flash-front-title">${esc(card.term)}</div>
                <div class="flash-front-hint">提示：${esc(card.hint)}</div>
              </div>
              <div class="flash-flip-tip">点击卡片翻转看答案（或按空格键）</div>
            </div>
            <div class="flash-face flash-back">
              <div class="flash-meta-row">
                <span class="pill pill-green">${esc(card.term)}</span>
                <span class="pill pill-gray">${card.ch.toUpperCase()} · ${state.flashIdx + 1}/${list.length}</span>
              </div>
              <div>
                <div class="flash-std"><strong>【考场标准表述】</strong>${esc(card.std)}</div>
                <div class="flash-plain"><strong>💡 大白话：</strong>${esc(card.plain)}</div>
              </div>
              <div class="flash-flip-tip">在下方标记掌握程度，自动进入下一张</div>
            </div>
          </div>
        </div>
        <div class="flash-controls">
          <button type="button" class="icon-btn" id="flashPrevBtn">← 上一张</button>
          <div class="rate-group">
            <button type="button" class="rate-btn rate-again" data-flash-rate="again">待重背</button>
            <button type="button" class="rate-btn rate-fuzzy" data-flash-rate="fuzzy">模糊</button>
            <button type="button" class="rate-btn rate-good" data-flash-rate="good">已掌握</button>
          </div>
          <button type="button" class="icon-btn" id="flashNextBtn">下一张 →</button>
        </div>
      ` : '<div class="empty-state">当前筛选条件下没有卡片啦 🎉 切换筛选条件继续复习。</div>'}
    `;
  }

  // ---------------------- 视图 5：模拟考试与错题本 ----------------------
  function computeExamScore(exam) {
    const es = getExamState(exam.id);
    let termScore = 0, blankScore = 0, judgeScore = 0, shortScore = 0, essayScore = 0;

    exam.terms.forEach(t => {
      const r = es.rubrics[t.id] || {};
      const cnt = t.rubric.length;
      const got = Object.keys(r).filter(k => r[k]).length;
      termScore += cnt ? (got / cnt) * 2 : 0;
    });
    exam.blanks.forEach(b => {
      if (es.blankCheck[b.id] === true) blankScore += 1;
    });
    exam.judges.forEach(j => {
      if (es.tf[j.id] === j.ans) judgeScore += 1;
    });
    exam.shorts.forEach(s => {
      const r = es.rubrics[s.id] || {};
      const cnt = s.rubric.length;
      const got = Object.keys(r).filter(k => r[k]).length;
      shortScore += cnt ? (got / cnt) * 5 : 0;
    });
    const picked = (es.pickedEssays || []).slice(0, 2);
    exam.essays.forEach(e => {
      if (!picked.includes(e.id)) return;
      const r = es.rubrics[e.id] || {};
      const cnt = e.rubric.length;
      const got = Object.keys(r).filter(k => r[k]).length;
      essayScore += cnt ? (got / cnt) * 15 : 0;
    });

    const total = Math.round((termScore + blankScore + judgeScore + shortScore + essayScore) * 10) / 10;
    return {
      term: Math.round(termScore * 10) / 10,
      blank: blankScore,
      judge: judgeScore,
      short: Math.round(shortScore * 10) / 10,
      essay: Math.round(essayScore * 10) / 10,
      total
    };
  }

  function renderWrongBook() {
    const entries = Object.values(state.wrongBook);
    return `
      <div class="section-card">
        <div class="section-head">
          <h2 class="section-title">错题本（${entries.length} 题）</h2>
          ${entries.length ? '<button type="button" class="icon-btn btn-xs" id="clearWrongBtn">清空全部错题</button>' : ''}
        </div>
        ${entries.length ? entries.map(e => `
          <div class="q-card is-wrong">
            <div class="q-head">
              <div class="q-stem"><span class="pill pill-hot" style="margin-right:6px;">${esc(e.type)}</span><span class="pill pill-gray" style="margin-right:6px;">${esc((e.ch || '').toUpperCase())}</span>${esc(e.q)}</div>
              <button type="button" class="icon-btn btn-xs" data-remove-wrong="${esc(e.id)}">移出错题本</button>
            </div>
            <div class="q-answer-box">
              <div><strong>标准答案：</strong>${esc(e.ans)}</div>
              ${e.explain ? `<div style="margin-top:4px;color:var(--text-muted)"><strong>解析：</strong>${esc(e.explain)}</div>` : ''}
            </div>
          </div>
        `).join('') : '<div class="empty-state">目前没有错题 🎉 在模拟卷中答错的填空/判断题会自动收录到这里，主观题也可手动点击“加入错题本”。</div>'}
      </div>`;
  }

  function renderMockExam() {
    const wrongCnt = Object.keys(state.wrongBook).length;
    setBreadcrumb(['矿床学', '模拟考试与错题本']);
    const headerTabs = `
      <div class="hero-card">
        <div class="hero-meta-row" style="margin-bottom:8px;">
          <span class="pill pill-hot">严格 1:1 对标总结 Slide 3 题型分值</span>
          <span class="pill pill-blue">含真实论述题「3 选 2」计分</span>
        </div>
        <h1 class="hero-title">全真期末模拟考试</h1>
        <p class="hero-desc">名词解释(20) + 填空(15) + 判断(15) + 简答(20) + 论述3选2(30) = 100分。判断与填空自动判分并收错题，主观题按采分点勾选自评。</p>
        <div class="route-tabs" style="margin-bottom:0;">
          ${MOCK_EXAMS.map(ex => `<button type="button" class="tab-btn ${state.examMode === ex.id ? 'active' : ''}" data-exam-mode="${ex.id}">${esc(ex.title)}</button>`).join('')}
          <button type="button" class="tab-btn ${state.examMode === 'wrong' ? 'active' : ''}" data-exam-mode="wrong">📕 错题本 (${wrongCnt})</button>
        </div>
      </div>`;

    if (state.examMode === 'wrong') return headerTabs + renderWrongBook();

    const exam = MOCK_EXAMS.find(e => e.id === state.examMode) || MOCK_EXAMS[0];
    const es = getExamState(exam.id);
    const sc = computeExamScore(exam);
    const pickedEssays = es.pickedEssays || [];

    return `
      ${headerTabs}
      <div class="exam-score-bar">
        <div>
          <span style="font-size:12.5px;color:var(--text-muted);">当前自评总分：</span>
          <span class="exam-total-num">${sc.total} / 100</span>
          <span style="font-size:11.5px;color:var(--text-muted);margin-left:8px;">
            名解 ${sc.term}/20 · 填空 ${sc.blank}/15 · 判断 ${sc.judge}/15 · 简答 ${sc.short}/20 · 论述 ${sc.essay}/30
          </span>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="icon-btn btn-xs btn-primary" id="gradeBlanksBtn">判分填空题</button>
          <button type="button" class="icon-btn btn-xs" id="revealAllExamBtn">展开全部解析</button>
          <button type="button" class="icon-btn btn-xs" id="printExamBtn">🖨 打印</button>
          <button type="button" class="icon-btn btn-xs" id="resetExamBtn">↺ 重置本卷</button>
        </div>
      </div>

      <!-- 一、名词解释 -->
      <div class="exam-sec-header"><h3>一、名词解释（10 小题，每题 2 分，共 20 分）</h3><span class="pill pill-blue">已得 ${sc.term}/20</span></div>
      ${exam.terms.map((t, idx) => {
        const rev = !!state.examRevealed[t.id];
        const rMap = es.rubrics[t.id] || {};
        const inWrong = !!state.wrongBook[t.id];
        return `
          <div class="q-card">
            <div class="q-head">
              <div class="q-stem">${idx + 1}. ${esc(t.q)} <span class="pill pill-gray">${t.ch.toUpperCase()}</span></div>
            </div>
            <textarea class="q-textarea" data-text-q="${t.id}" placeholder="写下你的定义要点（考场建议写清本质属性+特征/意义）...">${esc(es.textAns[t.id] || '')}</textarea>
            <div class="q-actions">
              <button type="button" class="icon-btn btn-xs" data-toggle-rev="${t.id}">${rev ? '隐藏答案' : '查看答案与采分点'}</button>
              <button type="button" class="icon-btn btn-xs" data-toggle-wrong-manual="${t.id}" data-wrong-type="名词解释" data-wrong-ch="${t.ch}">${inWrong ? '✓ 已在错题本' : '+ 加入错题本'}</button>
            </div>
            ${rev ? `
              <div class="q-answer-box">
                <div><strong>参考答案：</strong>${esc(t.ans)}</div>
                <div class="rubric-list">
                  ${t.rubric.map((rb, ri) => `<label class="rubric-item"><input type="checkbox" data-rubric-q="${t.id}" data-rubric-i="${ri}" ${rMap[ri] ? 'checked' : ''} /><span>踩中：${esc(rb)}</span></label>`).join('')}
                </div>
              </div>` : ''}
          </div>`;
      }).join('')}

      <!-- 二、填空题 -->
      <div class="exam-sec-header"><h3>二、填空题（15 空格，每空 1 分，共 15 分）</h3><span class="pill pill-blue">已得 ${sc.blank}/15</span></div>
      ${exam.blanks.map((b, idx) => {
        const val = es.blanks[b.id] || '';
        const chk = es.blankCheck[b.id];
        const rev = !!state.examRevealed[b.id] || chk !== undefined;
        return `
          <div class="q-card ${chk === true ? 'is-right' : chk === false ? 'is-wrong' : ''}">
            <div class="q-head">
              <div class="q-stem">${idx + 1}. ${esc(b.q)} <span class="pill pill-gray">${b.ch.toUpperCase()}</span></div>
            </div>
            <div class="blank-inputs">
              <input type="text" class="blank-input ${chk === true ? 'ok' : chk === false ? 'bad' : ''}" data-blank-q="${b.id}" value="${esc(val)}" placeholder="填写答案..." />
              <button type="button" class="icon-btn btn-xs" data-check-blank="${b.id}">核对</button>
              <button type="button" class="icon-btn btn-xs" data-toggle-rev="${b.id}">${rev ? '隐藏' : '看答案'}</button>
            </div>
            ${rev ? `<div class="q-answer-box"><strong>标准答案：</strong>${esc(b.ans)} <span style="color:var(--text-muted);margin-left:8px;">（${esc(b.explain)}）</span></div>` : ''}
          </div>`;
      }).join('')}

      <!-- 三、判断题 -->
      <div class="exam-sec-header"><h3>三、判断题（15 小题，每题 1 分，共 15 分）</h3><span class="pill pill-blue">已得 ${sc.judge}/15</span></div>
      ${exam.judges.map((j, idx) => {
        const picked = es.tf[j.id];
        const answered = picked !== undefined;
        const ok = answered && picked === j.ans;
        return `
          <div class="q-card ${answered ? (ok ? 'is-right' : 'is-wrong') : ''}">
            <div class="q-head">
              <div class="q-stem">${idx + 1}. ${esc(j.q)} <span class="pill pill-gray">${j.ch.toUpperCase()}</span></div>
            </div>
            <div class="tf-group">
              <button type="button" class="tf-btn ${picked === true ? (j.ans === true ? 'picked-right' : 'picked-wrong') : ''}" data-tf-q="${j.id}" data-tf-val="true">✓ 对</button>
              <button type="button" class="tf-btn ${picked === false ? (j.ans === false ? 'picked-right' : 'picked-wrong') : ''}" data-tf-q="${j.id}" data-tf-val="false">✗ 错</button>
            </div>
            ${answered ? `<div class="q-answer-box"><strong>${ok ? '✅ 回答正确！' : '❌ 回答有误（已自动收录错题本）！'} 正确答案：${j.ans ? '对' : '错'}</strong><div style="margin-top:3px;">${esc(j.explain)}</div></div>` : ''}
          </div>`;
      }).join('')}

      <!-- 四、简答题 -->
      <div class="exam-sec-header"><h3>四、简答题（4 小题，每题 5 分，共 20 分）</h3><span class="pill pill-blue">已得 ${sc.short}/20</span></div>
      ${exam.shorts.map((s, idx) => {
        const rev = !!state.examRevealed[s.id];
        const rMap = es.rubrics[s.id] || {};
        const inWrong = !!state.wrongBook[s.id];
        return `
          <div class="q-card">
            <div class="q-head">
              <div class="q-stem">${idx + 1}. ${esc(s.q)} <span class="pill pill-gray">${s.ch.toUpperCase()}</span></div>
            </div>
            <textarea class="q-textarea" style="min-height:92px;" data-text-q="${s.id}" placeholder="建议分点 ①②③④⑤ 作答...">${esc(es.textAns[s.id] || '')}</textarea>
            <div class="q-actions">
              <button type="button" class="icon-btn btn-xs" data-toggle-rev="${s.id}">${rev ? '隐藏解析' : '查看采分点解析'}</button>
              <button type="button" class="icon-btn btn-xs" data-toggle-wrong-manual="${s.id}" data-wrong-type="简答题" data-wrong-ch="${s.ch}">${inWrong ? '✓ 已在错题本' : '+ 加入错题本'}</button>
            </div>
            ${rev ? `
              <div class="q-answer-box">
                <div><strong>参考答案：</strong>${esc(s.ans)}</div>
                <div class="rubric-list">
                  ${s.rubric.map((rb, ri) => `<label class="rubric-item"><input type="checkbox" data-rubric-q="${s.id}" data-rubric-i="${ri}" ${rMap[ri] ? 'checked' : ''} /><span>踩中：${esc(rb)}</span></label>`).join('')}
                </div>
              </div>` : ''}
          </div>`;
      }).join('')}

      <!-- 五、论述题（3 选 2） -->
      <div class="exam-sec-header">
        <h3>五、论述题（3 选 2 作答，每题 15 分，共 30 分）</h3>
        <span class="pill pill-hot">已选 ${pickedEssays.length}/2 题计分 · 已得 ${sc.essay}/30</span>
      </div>
      ${exam.essays.map((e, idx) => {
        const isSel = pickedEssays.includes(e.id);
        const rev = !!state.examRevealed[e.id];
        const rMap = es.rubrics[e.id] || {};
        const inWrong = !!state.wrongBook[e.id];
        return `
          <div class="q-card ${isSel ? 'is-selected' : 'is-dimmed'}">
            <div class="q-head">
              <div class="q-stem">${idx + 1}. ${esc(e.q)} <span class="pill pill-gray">${e.ch.toUpperCase()}</span></div>
              <button type="button" class="chip-toggle ${isSel ? 'active-blue' : ''}" data-pick-essay="${e.id}">
                ${isSel ? '✓ 已选计分' : '改选此题'}
              </button>
            </div>
            <textarea class="q-textarea" style="min-height:110px;" data-text-q="${e.id}" placeholder="列出你的总-分-总论述提纲（背景/机理/分带或分类/典型实例/找矿意义）...">${esc(es.textAns[e.id] || '')}</textarea>
            <div class="q-actions">
              <button type="button" class="icon-btn btn-xs" data-toggle-rev="${e.id}">${rev ? '隐藏答案' : '查看高分骨架与采分点'}</button>
              <button type="button" class="icon-btn btn-xs" data-toggle-wrong-manual="${e.id}" data-wrong-type="论述题" data-wrong-ch="${e.ch}">${inWrong ? '✓ 已在错题本' : '+ 加入错题本'}</button>
            </div>
            ${rev ? `
              <div class="q-answer-box">
                <div>${esc(e.ans)}</div>
                <div class="rubric-list">
                  ${e.rubric.map((rb, ri) => `<label class="rubric-item"><input type="checkbox" data-rubric-q="${e.id}" data-rubric-i="${ri}" ${rMap[ri] ? 'checked' : ''} /><span>踩中：${esc(rb)}</span></label>`).join('')}
                </div>
              </div>` : ''}
          </div>`;
      }).join('')}
    `;
  }

  // ---------------------- 总渲染器 ----------------------
  function render() {
    const main = document.getElementById('mainContent');
    if (!main) return;
    if (state.route === 'overview') main.innerHTML = renderOverview();
    else if (state.route === 'chapter') main.innerHTML = renderChapter();
    else if (state.route === 'topics') main.innerHTML = renderTopics();
    else if (state.route === 'flashcards') main.innerHTML = renderFlashcards();
    else if (state.route === 'mock-exam') main.innerHTML = renderMockExam();
    updateMetaBadges();
    bindMainEvents();
  }

  function findQuestionById(exam, qId) {
    return [].concat(exam.terms, exam.blanks, exam.judges, exam.shorts, exam.essays).find(x => x.id === qId);
  }

  function normalizeBlank(s) {
    return String(s || '').trim().toLowerCase().replace(/\s+/g, '').replace(/[～—–\-到至]/g, '~');
  }

  function checkOneBlank(exam, b) {
    const es = getExamState(exam.id);
    const val = normalizeBlank(es.blanks[b.id] || '');
    if (!val) { delete es.blankCheck[b.id]; return; }
    const candidates = [b.ans].concat(b.alt || []).map(normalizeBlank);
    const ok = candidates.some(c => val === c || (c.length >= 2 && val.includes(c)));
    es.blankCheck[b.id] = ok;
    if (!ok) {
      saveWrong({ id: b.id, type: '填空题', ch: b.ch, q: b.q, ans: b.ans, explain: b.explain });
    } else {
      removeWrong(b.id);
    }
  }

  function bindMainEvents() {
    const main = document.getElementById('mainContent');
    if (!main) return;

    main.querySelectorAll('[data-quick-go]').forEach(el => {
      el.addEventListener('click', () => {
        go(el.dataset.quickGo, { chapter: el.dataset.ch, examMode: el.dataset.exam });
      });
    });

    main.querySelectorAll('[data-route-tab]').forEach(el => {
      el.addEventListener('click', () => { state.routeTab = el.dataset.routeTab; render(); });
    });

    main.querySelectorAll('[data-jump-ch]').forEach(el => {
      el.addEventListener('click', () => {
        state.chOnlyHot = false; state.chOnlyTodo = false; state.chKeyword = ''; state.chSubFilter = 'all';
        go('chapter', { chapter: el.dataset.jumpCh, scrollId: el.dataset.jumpId });
      });
    });

    main.querySelectorAll('[data-zoom-diagram]').forEach(el => {
      el.addEventListener('click', () => openLightbox(el.dataset.zoomDiagram));
      el.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openLightbox(el.dataset.zoomDiagram); } });
    });

    // 章节筛选
    const sqBtn = document.getElementById('toggleSummaryQsBtn');
    if (sqBtn) sqBtn.addEventListener('click', () => { state.examShowSummaryQs = !state.examShowSummaryQs; render(); });

    main.querySelectorAll('[data-ch-sub]').forEach(el => {
      el.addEventListener('click', () => { state.chSubFilter = el.dataset.chSub; render(); });
    });
    const chInput = document.getElementById('chSearchInput');
    if (chInput) {
      chInput.addEventListener('input', e => {
        state.chKeyword = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const ni = document.getElementById('chSearchInput');
        if (ni) { ni.focus(); ni.setSelectionRange(pos, pos); }
      });
    }
    const hotBtn = document.getElementById('toggleHotBtn');
    if (hotBtn) hotBtn.addEventListener('click', () => { state.chOnlyHot = !state.chOnlyHot; render(); });
    const todoBtn = document.getElementById('toggleTodoBtn');
    if (todoBtn) todoBtn.addEventListener('click', () => { state.chOnlyTodo = !state.chOnlyTodo; render(); });

    main.querySelectorAll('[data-toggle-master]').forEach(el => {
      el.addEventListener('click', () => {
        const id = el.dataset.toggleMaster;
        state.mastered[id] = !state.mastered[id];
        if (!state.mastered[id]) delete state.mastered[id];
        saveJSON(STORAGE_MASTERED, state.mastered);
        render();
      });
    });

    // 专题
    main.querySelectorAll('[data-topic-tab]').forEach(el => {
      el.addEventListener('click', () => {
        state.topicSubTab = el.dataset.topicTab;
        syncHash(buildHash('topics', { topicSubTab: state.topicSubTab }));
        render();
      });
    });
    main.querySelectorAll('[data-topic-cat]').forEach(el => {
      el.addEventListener('click', () => { state.topicCat = el.dataset.topicCat; render(); });
    });
    const tInput = document.getElementById('topicSearchInput');
    if (tInput) {
      tInput.addEventListener('input', e => {
        state.topicKw = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const ni = document.getElementById('topicSearchInput');
        if (ni) { ni.focus(); ni.setSelectionRange(pos, pos); }
      });
    }

    // 翻卡
    const fcSel = document.getElementById('flashChSelect');
    if (fcSel) fcSel.addEventListener('change', e => { state.flashCh = e.target.value; state.flashIdx = 0; state.flashFlipped = false; render(); });
    main.querySelectorAll('[data-flash-filter]').forEach(el => {
      el.addEventListener('click', () => { state.flashFilter = el.dataset.flashFilter; state.flashIdx = 0; state.flashFlipped = false; render(); });
    });
    const shBtn = document.getElementById('flashShuffleBtn');
    if (shBtn) shBtn.addEventListener('click', () => {
      const ids = FLASHCARDS.map(f => f.id);
      for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
      state.flashOrder = ids; state.flashIdx = 0; state.flashFlipped = false; render();
    });
    const frBtn = document.getElementById('flashResetBtn');
    if (frBtn) frBtn.addEventListener('click', () => {
      if (confirm('确定清空全部速记卡掌握记录？')) {
        state.flashStatus = {}; state.flashOrder = null; state.flashIdx = 0; state.flashFlipped = false;
        saveJSON(STORAGE_FLASH, state.flashStatus); render();
      }
    });
    const cardEl = document.getElementById('flashcardEl');
    if (cardEl) {
      cardEl.addEventListener('click', () => { state.flashFlipped = !state.flashFlipped; cardEl.classList.toggle('flipped', state.flashFlipped); });
    }
    const prevBtn = document.getElementById('flashPrevBtn');
    if (prevBtn) prevBtn.addEventListener('click', () => {
      const list = getFilteredFlashcards();
      if (!list.length) return;
      state.flashIdx = (state.flashIdx - 1 + list.length) % list.length;
      state.flashFlipped = false; render();
    });
    const nextBtn = document.getElementById('flashNextBtn');
    if (nextBtn) nextBtn.addEventListener('click', () => {
      const list = getFilteredFlashcards();
      if (!list.length) return;
      state.flashIdx = (state.flashIdx + 1) % list.length;
      state.flashFlipped = false; render();
    });
    main.querySelectorAll('[data-flash-rate]').forEach(el => {
      el.addEventListener('click', () => {
        const list = getFilteredFlashcards();
        const cur = list[state.flashIdx];
        if (!cur) return;
        state.flashStatus[cur.id] = el.dataset.flashRate;
        saveJSON(STORAGE_FLASH, state.flashStatus);
        state.flashFlipped = false;
        state.flashIdx = Math.min(state.flashIdx + 1, Math.max(0, getFilteredFlashcards().length - 1));
        render();
      });
    });

    // 模拟考
    main.querySelectorAll('[data-exam-mode]').forEach(el => {
      el.addEventListener('click', () => {
        state.examMode = el.dataset.examMode;
        syncHash(buildHash('mock-exam', { examMode: state.examMode }));
        render();
      });
    });
    main.querySelectorAll('[data-remove-wrong]').forEach(el => {
      el.addEventListener('click', () => { removeWrong(el.dataset.removeWrong); render(); });
    });
    const clrW = document.getElementById('clearWrongBtn');
    if (clrW) clrW.addEventListener('click', () => {
      if (confirm('清空全部错题？')) { state.wrongBook = {}; saveJSON(STORAGE_WRONG, {}); render(); }
    });

    if (state.route === 'mock-exam' && state.examMode !== 'wrong') {
      const exam = MOCK_EXAMS.find(e => e.id === state.examMode) || MOCK_EXAMS[0];
      const es = getExamState(exam.id);

      main.querySelectorAll('[data-text-q]').forEach(ta => {
        ta.addEventListener('input', e => { es.textAns[ta.dataset.textQ] = e.target.value; saveExamState(); });
      });
      main.querySelectorAll('[data-blank-q]').forEach(inp => {
        inp.addEventListener('input', e => { es.blanks[inp.dataset.blankQ] = e.target.value; saveExamState(); });
      });
      main.querySelectorAll('[data-check-blank]').forEach(btn => {
        btn.addEventListener('click', () => {
          const b = exam.blanks.find(x => x.id === btn.dataset.checkBlank);
          if (b) { checkOneBlank(exam, b); saveExamState(); render(); }
        });
      });
      main.querySelectorAll('[data-tf-q]').forEach(btn => {
        btn.addEventListener('click', () => {
          const qId = btn.dataset.tfQ;
          const val = btn.dataset.tfVal === 'true';
          const j = exam.judges.find(x => x.id === qId);
          es.tf[qId] = val;
          saveExamState();
          if (j) {
            if (val !== j.ans) saveWrong({ id: j.id, type: '判断题', ch: j.ch, q: j.q, ans: j.ans ? '对' : '错', explain: j.explain });
            else removeWrong(j.id);
          }
          render();
        });
      });
      main.querySelectorAll('[data-toggle-rev]').forEach(btn => {
        btn.addEventListener('click', () => { state.examRevealed[btn.dataset.toggleRev] = !state.examRevealed[btn.dataset.toggleRev]; render(); });
      });
      main.querySelectorAll('[data-rubric-q]').forEach(cb => {
        cb.addEventListener('change', () => {
          const qId = cb.dataset.rubricQ;
          const ri = cb.dataset.rubricI;
          if (!es.rubrics[qId]) es.rubrics[qId] = {};
          es.rubrics[qId][ri] = cb.checked;
          saveExamState();
          render();
        });
      });
      main.querySelectorAll('[data-pick-essay]').forEach(btn => {
        btn.addEventListener('click', () => {
          const eId = btn.dataset.pickEssay;
          let arr = (es.pickedEssays || []).slice();
          if (arr.includes(eId)) {
            if (arr.length > 1) arr = arr.filter(x => x !== eId);
          } else {
            if (arr.length >= 2) arr.shift();
            arr.push(eId);
          }
          es.pickedEssays = arr;
          saveExamState();
          render();
        });
      });
      main.querySelectorAll('[data-toggle-wrong-manual]').forEach(btn => {
        btn.addEventListener('click', () => {
          const qId = btn.dataset.toggleWrongManual;
          if (state.wrongBook[qId]) removeWrong(qId);
          else {
            const qObj = findQuestionById(exam, qId);
            if (qObj) saveWrong({ id: qId, type: btn.dataset.wrongType, ch: btn.dataset.wrongCh, q: qObj.q, ans: qObj.ans, explain: '' });
          }
          render();
        });
      });

      const gb = document.getElementById('gradeBlanksBtn');
      if (gb) gb.addEventListener('click', () => {
        exam.blanks.forEach(b => checkOneBlank(exam, b));
        saveExamState(); render();
      });
      const ra = document.getElementById('revealAllExamBtn');
      if (ra) ra.addEventListener('click', () => {
        [].concat(exam.terms, exam.blanks, exam.shorts, exam.essays).forEach(x => { state.examRevealed[x.id] = true; });
        render();
      });
      const pr = document.getElementById('printExamBtn');
      if (pr) pr.addEventListener('click', () => window.print());
      const rs = document.getElementById('resetExamBtn');
      if (rs) rs.addEventListener('click', () => {
        if (confirm('确定清空本套模拟卷的作答记录？')) {
          delete state.examData[exam.id];
          [].concat(exam.terms, exam.blanks, exam.shorts, exam.essays).forEach(x => { delete state.examRevealed[x.id]; });
          saveExamState(); render();
        }
      });
    }
  }

  // ---------------------- 全局搜索与灯箱 ----------------------
  function openSearch() {
    document.getElementById('searchModalBackdrop').classList.add('open');
    const inp = document.getElementById('globalSearchInput');
    inp.value = '';
    renderSearchResults('');
    setTimeout(() => inp.focus(), 40);
  }
  function closeSearch() {
    document.getElementById('searchModalBackdrop').classList.remove('open');
  }
  function renderSearchResults(q) {
    const box = document.getElementById('globalSearchResults');
    const kw = String(q || '').trim().toLowerCase();
    const hits = [];

    ALL_CONCEPTS.forEach(c => {
      const hay = [c.title, c.plain, c.standard, (c.points || []).join(' '), c.mnemonic || '', (c.examples || []).join(' ')].join(' ').toLowerCase();
      if (!kw || (c.hot && hay.includes(kw)) || (kw && hay.includes(kw))) {
        hits.push({ kind: c.hot ? '标红考点' : '章节考点', title: c.title, meta: `${c.chapterTitle} · ${c.sub}`, go: () => go('chapter', { chapter: c.chapterId, scrollId: c.id }) });
      }
    });
    if (kw) {
      (TOPICS.megaTable || []).forEach(r => {
        if (Object.values(r).join(' ').toLowerCase().includes(kw)) {
          hits.push({ kind: '对比大表', title: r.name, meta: `${r.cat} · ${r.examples}`, go: () => { state.topicCat = '全部'; state.topicKw = q; go('topics', { topicSubTab: 'table' }); } });
        }
      });
      FLASHCARDS.forEach(f => {
        if ((f.term + f.std + f.plain).toLowerCase().includes(kw)) {
          hits.push({ kind: '速记卡', title: f.term, meta: `${f.ch.toUpperCase()} · ${f.plain}`, go: () => { state.flashCh = 'all'; state.flashFilter = 'all'; state.flashOrder = null; state.flashIdx = Math.max(0, FLASHCARDS.findIndex(x => x.id === f.id)); state.flashFlipped = false; go('flashcards'); } });
        }
      });
    }

    const shown = hits.slice(0, 24);
    box.innerHTML = shown.length ? shown.map((h, i) => `
      <button type="button" class="sr-item" data-sr-i="${i}">
        <span class="sr-title"><span class="pill ${h.kind === '标红考点' ? 'pill-hot' : 'pill-blue'}" style="margin-right:6px;">${esc(h.kind)}</span>${esc(h.title)}</span>
        <span class="sr-meta">${esc(h.meta)}</span>
      </button>
    `).join('') : '<div class="empty-state" style="padding:22px;">未找到相关内容</div>';

    box.querySelectorAll('[data-sr-i]').forEach(btn => {
      btn.addEventListener('click', () => { closeSearch(); shown[Number(btn.dataset.srI)].go(); });
    });
  }

  function openLightbox(diagId) {
    const d = DIAGRAMS[diagId];
    if (!d) return;
    document.getElementById('lightboxTitle').textContent = d.title;
    document.getElementById('lightboxSource').textContent = '出处：' + d.source;
    document.getElementById('lightboxBody').innerHTML = d.svg;
    document.getElementById('lightboxCaption').innerHTML = d.caption;
    document.getElementById('lightboxBackdrop').classList.add('open');
  }
  function closeLightbox() {
    document.getElementById('lightboxBackdrop').classList.remove('open');
  }

  // ---------------------- 启动绑定 ----------------------
  function init() {
    applyTheme(state.theme);

    document.querySelectorAll('.sidebar-nav .nav-item').forEach(btn => {
      btn.addEventListener('click', () => go(btn.dataset.route, { chapter: btn.dataset.chapter }));
    });
    document.querySelectorAll('#mobileBottomNav .mb-btn').forEach(btn => {
      btn.addEventListener('click', () => go(btn.dataset.route, { chapter: btn.dataset.chapter }));
    });

    const shell = document.getElementById('appShell');
    document.getElementById('toggleSidebarBtn').addEventListener('click', () => {
      if (window.innerWidth <= 860) shell.classList.toggle('mobile-menu-open');
      else shell.classList.toggle('sidebar-collapsed');
    });
    document.getElementById('closeSidebarBtn').addEventListener('click', closeMobileDrawer);
    document.getElementById('sidebarOverlay').addEventListener('click', closeMobileDrawer);
    let lastIsMobile = window.innerWidth <= 860;
    window.addEventListener('resize', () => {
      const isMobile = window.innerWidth <= 860;
      if (isMobile !== lastIsMobile) {
        shell.classList.remove('mobile-menu-open');
        if (isMobile) shell.classList.remove('sidebar-collapsed');
        lastIsMobile = isMobile;
      }
    }, { passive: true });

    document.getElementById('themeToggleBtn').addEventListener('click', () => applyTheme(state.theme === 'dark' ? 'light' : 'dark'));
    document.getElementById('openSearchBtn').addEventListener('click', openSearch);
    document.getElementById('topbarSearchBtn').addEventListener('click', openSearch);
    document.getElementById('closeSearchBtn').addEventListener('click', closeSearch);
    document.getElementById('searchModalBackdrop').addEventListener('click', e => { if (e.target.id === 'searchModalBackdrop') closeSearch(); });
    document.getElementById('globalSearchInput').addEventListener('input', e => renderSearchResults(e.target.value));

    document.getElementById('closeLightboxBtn').addEventListener('click', closeLightbox);
    document.getElementById('lightboxBackdrop').addEventListener('click', e => { if (e.target.id === 'lightboxBackdrop') closeLightbox(); });

    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
      if (e.key === 'Escape') { closeSearch(); closeLightbox(); closeMobileDrawer(); }
      if (state.route === 'flashcards' && e.code === 'Space' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        const el = document.getElementById('flashcardEl');
        if (el) { state.flashFlipped = !state.flashFlipped; el.classList.toggle('flipped', state.flashFlipped); }
      }
    });

    window.addEventListener('scroll', () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? Math.min(100, Math.round(window.scrollY / h * 100)) : 0;
      const fill = document.getElementById('readingProgressFill');
      if (fill) fill.style.width = pct + '%';
    }, { passive: true });

    window.addEventListener('hashchange', () => {
      const parsed = parseHash(window.location.hash);
      go(parsed.route, Object.assign({}, parsed, { fromHash: true }));
    });

    // 启动时优先解析 URL hash（支持深链分享、刷新恢复与浏览器返回）
    const rawHash = window.location.hash;
    if (rawHash && rawHash !== '#') {
      const parsed = parseHash(rawHash);
      go(parsed.route, Object.assign({}, parsed, { fromHash: true }));
    } else {
      syncHash('#/overview', true);
      syncNavHighlight();
      render();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
