// app.js — Central de Estudos TJSP (CE.app)
const STORAGE_KEY = 'ce_app_tjsp_2027_v1';

const DEFAULT_STATE = {
  xp: 0,
  streak: 1,
  lastActiveDate: null,
  brains: 0,
  inventory: [],
  answers: {},
  comments: {},
  highlights: {},
  sessions: [],
  elapsedSeconds: 0,
  lastRoute: '#/'
};

let state = loadState();
let activeColor = 'y';
let timerInterval = null;
let timerSeconds = Number(state.elapsedSeconds) || 0;
let timerRunning = false;
let timerSubject = '';
let selectedDeckFilter = 'all';
let deckIndex = 0;
let deckFlipped = false;
let activeScenario = 'equilibrado';

const AVATAR_PATHS = {
  base: 'assets/avatar-base.jpg',
  fase1: 'assets/avatars/fase1.jpg',
  fase2: 'assets/avatars/fase2.jpg',
  fase3: 'assets/avatars/fase3.jpg',
  fase4: 'assets/avatars/fase4.jpg'
};

const DECK_THEMES = {
  cf:  { dark: '#0f766e', bg: '#f0fdfa', text: '#042f2e' },
  adm: { dark: '#92400e', bg: '#fffbeb', text: '#451a03' },
  dp:  { dark: '#991b1b', bg: '#fef2f2', text: '#450a0a' },
  dpc: { dark: '#1e40af', bg: '#eff6ff', text: '#172554' },
  dpp: { dark: '#3730a3', bg: '#eef2ff', text: '#1e1b4b' },
  err: { dark: '#7c2d12', bg: '#fff7ed', text: '#431407' }
};

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      ...DEFAULT_STATE,
      ...parsed,
      inventory: Array.isArray(parsed.inventory) ? parsed.inventory : [],
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      comments: parsed.comments && typeof parsed.comments === 'object' ? parsed.comments : {},
      highlights: parsed.highlights && typeof parsed.highlights === 'object' ? parsed.highlights : {},
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : []
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function saveState() {
  state.elapsedSeconds = timerSeconds;
  state.lastActiveDate = todayKey();
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  updateTopStats();
}

function updateTopStats() {
  const xpEl = document.getElementById('stat-xp');
  const streakEl = document.getElementById('stat-streak');
  const brainsEl = document.getElementById('stat-brains');
  if (xpEl) xpEl.textContent = state.xp;
  if (streakEl) streakEl.textContent = state.streak;
  if (brainsEl) brainsEl.textContent = state.brains;
}

function ensureTimerLoop() {
  if (timerInterval) return;
  timerInterval = setInterval(() => {
    if (!timerRunning) return;
    timerSeconds++;
    if (timerSeconds % 15 === 0) {
      state.elapsedSeconds = timerSeconds;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
    }
    const el = document.getElementById('live-timer');
    if (el) el.textContent = formatTime(timerSeconds);
  }, 1000);
}

function startTimer(subject) {
  timerSubject = subject || timerSubject || 'Questões';
  timerRunning = true;
  ensureTimerLoop();
  syncTimerUI();
}

function pauseTimer() {
  timerRunning = false;
  saveState();
  syncTimerUI();
}

function syncTimerUI() {
  const live = document.getElementById('live-timer');
  const status = document.getElementById('timer-status');
  if (live) live.textContent = formatTime(timerSeconds);
  if (status) status.textContent = timerRunning ? 'Rodando (questões)' : 'Pausado';
}

function formatTime(sec) {
  const s = Math.max(0, Number(sec) || 0);
  return `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s`;
}

function formatNow() {
  return new Date().toLocaleString('pt-BR');
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const MODULES = [
  { id: 'portugues', path: '#/portugues', title: 'Língua Portuguesa', emoji: '📘', sub: 'Crase, Concordância, Vozes' },
  { id: 'raciocinio', path: '#/raciocinio', title: 'Raciocínio Lógico', emoji: '🧠', sub: 'MANÉ, De Morgan, Sequências' },
  { id: 'informatica', path: '#/informatica', title: 'Informática', emoji: '💻', sub: 'Windows, Word, Excel' },
  { id: 'direito/cf', path: '#/direito/cf', title: 'Constituição Federal', emoji: '🏛️', sub: 'Art. 5º ao 16, 37–41, 92–135' },
  { id: 'direito/dp', path: '#/direito/dp', title: 'Direito Penal', emoji: '⚖️', sub: 'Crimes contra a Adm. e Justiça' },
  { id: 'direito/dpp', path: '#/direito/dpp', title: 'Processo Penal', emoji: '📜', sub: 'Prazos, Inquérito e JECRIM' },
  { id: 'direito/dpc', path: '#/direito/dpc', title: 'Processo Civil', emoji: '📑', sub: 'Atos, Prazos, JEC e JEFP' },
  { id: 'direito/da', path: '#/direito/da', title: 'Direito Administrativo', emoji: '🏢', sub: 'Improbidade e Lei 10.261/68' }
];

const SHOP_ITEMS = [
  { id: 'streak_freeze', emoji: '🛡️', name: 'Bloqueio de Ofensiva', cost: 150, desc: 'Protege sua ofensiva se perder 1 dia.' },
  { id: 'skip_q', emoji: '⏭️', name: 'Pulo de Questão Difícil', cost: 40, desc: 'Registra revisão sem perder combo.' },
  { id: 'reward_break', emoji: '🎁', name: 'Vale-Pausa / Estímulo', cost: 100, desc: 'Recompensa pessoal desbloqueada.' },
  { id: 'gold_deck', emoji: '🎨', name: 'Borda Dourada', cost: 80, desc: 'Destaque dourado no avatar e nas cartas.' }
];

function getDataForRoute(route) {
  if (route.startsWith('#/portugues')) return window.DATA_PORTUGUES || null;
  if (route.startsWith('#/raciocinio')) return window.DATA_RL || null;
  if (route.startsWith('#/informatica')) return window.DATA_INFORMATICA || null;
  if (route === '#/direito/cf') return window.DATA_DIREITO_CF || null;
  if (route === '#/direito/dp') return window.DATA_DIREITO_DP || window.DATA_PENAL || null;
  if (route === '#/direito/dpp') return window.DATA_DIREITO_DPP || window.DATA_DPP || null;
  if (route === '#/direito/dpc') return window.DATA_DIREITO_DPC || window.DATA_DPC || null;
  if (route === '#/direito/da') return window.DATA_DIREITO_ADM || window.DATA_ADM || null;
  return null;
}

function getAllDecks() {
  if (typeof window.getAllDeckRoutes === 'function') return window.getAllDeckRoutes();
  const routes = window.DECK_ROUTES || {};
  return Object.entries(routes).map(([key, deck]) => ({
    key,
    sigla: deck.sigla || key.toUpperCase(),
    nome: deck.nome || key,
    leiMae: deck.leiMae || '',
    cards: Array.isArray(deck.cards) ? deck.cards : []
  }));
}

function findQuestionById(id) {
  const sources = [
    window.DATA_PORTUGUES, window.DATA_RL, window.DATA_INFORMATICA,
    window.DATA_DIREITO_CF, window.DATA_DIREITO_DP, window.DATA_DIREITO_DPP,
    window.DATA_DIREITO_DPC, window.DATA_DIREITO_ADM
  ].filter(Boolean);
  for (const src of sources) {
    for (const bucket of ['ritmo', 'foco', 'simulado']) {
      const found = (src[bucket] || []).find(q => q.id === id);
      if (found) return found;
    }
  }
  return null;
}

function getModuleStats(data) {
  if (!data) return { total: 0, answered: 0, correct: 0 };
  const all = [...(data.ritmo || []), ...(data.foco || []), ...(data.simulado || [])];
  const answered = all.filter(q => state.answers[q.id] !== undefined);
  const correct = answered.filter(q => state.answers[q.id] === q.correta);
  return { total: all.length, answered: answered.length, correct: correct.length };
}

function renderTimerReadout() {
  return `
    <div class="timer-bar">
      <div>⏱️ Cronômetro: <b id="live-timer">${formatTime(timerSeconds)}</b> • <span id="timer-status" class="muted">${timerRunning ? 'Rodando (questões)' : 'Pausado'}</span></div>
    </div>
  `;
}

function renderHome() {
  const deckRoutes = getAllDecks();
  const totalDeckCards = deckRoutes.reduce((acc, d) => acc + d.cards.length, 0);
  const totalErrorCards = (window.DATA_DECKS || []).length;
  const targetContinue = (state.lastRoute && state.lastRoute !== '#/' && state.lastRoute !== '') ? state.lastRoute : '#/portugues';
  return `
    <h2>Central de Estudos TJ-SP 2027</h2>
    <p class="muted">Escolha uma matéria ou retome de onde parou. O tempo só conta dentro das questões.</p>
    <div class="btn-row">
      <a class="btn primary" href="${escapeHtml(targetContinue)}">▶️ Continuar</a>
      <a class="btn secondary" href="#/decks">🃏 Decks (${totalDeckCards} lei seca • ${totalErrorCards} erros)</a>
    </div>
    ${renderTimerReadout()}
    <div class="grid">
      ${MODULES.map(m => {
        const st = getModuleStats(getDataForRoute(m.path));
        return `<a class="card" href="${m.path}"><span class="emoji">${m.emoji}</span><strong>${escapeHtml(m.title)}</strong><div class="sub">${escapeHtml(m.sub)}</div><div class="sub" style="margin-top:6px">${st.answered}/${st.total} questões</div></a>`;
      }).join('')}
    </div>
  `;
}

function renderModule(route, data, activeTab = 'teoria') {
  if (!data) {
    return `<h2>Módulo em preparação</h2><p class="muted">Sem dados carregados para <code>${escapeHtml(route)}</code>.</p>`;
  }
  state.lastRoute = route;
  timerSubject = data.title || route;
  if (activeTab === 'teoria') pauseTimer();
  else startTimer(timerSubject);
  saveState();

  return `
    <h2>${escapeHtml(data.emoji || '📘')} ${escapeHtml(data.title || route)}</h2>
    ${renderTimerReadout()}
    <div class="tabs">
      <button type="button" class="tab-btn ${activeTab === 'teoria' ? 'active' : ''}" onclick="switchTab('${route}','teoria')">📖 Teoria & Lei Seca</button>
      <button type="button" class="tab-btn ${activeTab === 'ritmo' ? 'active' : ''}" onclick="switchTab('${route}','ritmo')">⚡ Ritmo (${(data.ritmo || []).length})</button>
      <button type="button" class="tab-btn ${activeTab === 'foco' ? 'active' : ''}" onclick="switchTab('${route}','foco')">🎯 Foco (${(data.foco || []).length})</button>
      <button type="button" class="tab-btn ${activeTab === 'simulado' ? 'active' : ''}" onclick="switchTab('${route}','simulado')">🏛️ Simulado (${(data.simulado || []).length})</button>
    </div>
    ${activeTab === 'teoria' ? renderTeoria(route, data) : ''}
    ${activeTab === 'ritmo' ? renderQuestions(data.ritmo || [], 'ritmo', 2) : ''}
    ${activeTab === 'foco' ? renderQuestions(data.foco || [], 'foco', 5) : ''}
    ${activeTab === 'simulado' ? renderQuestions(data.simulado || [], 'simulado', 8) : ''}
  `;
}

function switchTab(route, tab) {
  const app = document.getElementById('app');
  if (app) app.innerHTML = renderModule(route, getDataForRoute(route), tab);
}

function renderTeoria(route, data) {
  const lines = Array.isArray(data.leiSeca) ? data.leiSeca : [];
  const theoryItems = Array.isArray(data.teoria) ? data.teoria : [];
  const theoryText = typeof data.teoria === 'string' ? data.teoria : '';
  const hasHighlights = lines.some((item, idx) => Boolean(state.highlights[item.id || `line-${idx}`]));
  return `
    <div class="theory-box">
      <h3>Micro-resumo</h3>
      <p class="muted">${escapeHtml(data.resumo || 'Em breve.')}</p>
      ${theoryText ? `<p style="margin-top:8px">${escapeHtml(theoryText)}</p>` : ''}
      ${theoryItems.length ? `<ul>${theoryItems.map(t => `<li>${escapeHtml(t)}</li>`).join('')}</ul>` : ''}
    </div>
    <div class="lei-seca">
      <details open>
        <summary>📜 Lei Seca (clique para grifar)</summary>
        <div class="hl-toolbar">
          <button type="button" class="hl-btn hl-yellow" onclick="setHighlightTool('y')">Regra</button>
          <button type="button" class="hl-btn hl-red" onclick="setHighlightTool('r')">Pegadinha</button>
          <button type="button" class="hl-btn hl-green" onclick="setHighlightTool('g')">Prazo</button>
          <button type="button" class="hl-btn hl-clear ${activeColor === '' ? 'active-eraser' : ''}" onclick="setHighlightTool('')">Borracha</button>
          ${hasHighlights ? `<button type="button" class="btn secondary" onclick="clearModuleHighlights('${escapeHtml(route)}')">🧹 Limpar grifos</button>` : ''}
        </div>
        ${lines.map((item, idx) => {
          const id = item.id || `line-${idx}`;
          const c = state.highlights[id] || '';
          return `<div class="law-line ${c ? `hl-${c}` : ''}" onclick="toggleHighlight('${escapeHtml(id)}', this)">${escapeHtml(item.text || item)}</div>`;
        }).join('') || '<p class="muted" style="margin-top:8px">Sem trechos cadastrados.</p>'}
      </details>
    </div>
  `;
}

function setHighlightTool(color) { activeColor = color; renderRoute(); }
function clearModuleHighlights(route) {
  const lines = getDataForRoute(route)?.leiSeca || [];
  lines.forEach((item, idx) => delete state.highlights[item.id || `line-${idx}`]);
  saveState(); renderRoute();
}
function toggleHighlight(id, el) {
  el.classList.remove('hl-y', 'hl-r', 'hl-g');
  if (activeColor) { state.highlights[id] = activeColor; el.classList.add(`hl-${activeColor}`); }
  else delete state.highlights[id];
  saveState();
}

function renderQuestions(list, mode, brainReward) {
  if (!list.length) return `<p class="muted">Sem questões neste modo ainda.</p>`;
  return list.map((q, idx) => {
    const saved = state.answers[q.id];
    const comment = state.comments[q.id] || '';
    const isAnswered = saved !== undefined;
    const isCorrect = isAnswered && saved === q.correta;
    const pauseBanner = (mode === 'simulado' && idx > 0 && idx % 5 === 0)
      ? `<div class="exp-box">⏸️ Checkpoint: questão ${idx + 1}.</div>` : '';
    return `
      ${pauseBanner}
      <div class="q-card" id="q-${escapeHtml(q.id)}">
        <div class="q-head"><span>${escapeHtml(q.id)} • ${escapeHtml(q.tema || mode.toUpperCase())}</span><span>+${brainReward} 🧠</span></div>
        <p>${escapeHtml(q.enunciado)}</p>
        <div class="q-opts">
          ${(q.opcoes || []).map((op, i) => {
            let cls = '';
            if (isAnswered) { if (i === q.correta) cls = 'correct'; else if (i === saved) cls = 'wrong'; }
            return `<button type="button" class="opt-btn ${cls}" onclick="answerQuestion('${escapeHtml(q.id)}', ${i}, ${q.correta}, ${brainReward}, '${escapeHtml(q.tema || mode)}')">${escapeHtml(op)}</button>`;
          }).join('')}
        </div>
        <div class="q-actions">
          ${isAnswered ? `<button type="button" class="btn secondary" onclick="toggleExp('${escapeHtml(q.id)}')">💡 Explicação</button>` : ''}
          <button type="button" class="btn secondary" onclick="toggleComment('${escapeHtml(q.id)}')">💬 Dúvida</button>
        </div>
        <div id="exp-${escapeHtml(q.id)}" class="exp-box" style="display:${isAnswered ? 'block' : 'none'}"><b>${isCorrect ? '✅ Acerto' : '❌ Erro'}:</b> ${escapeHtml(q.explicacao || 'Sem explicação.')}</div>
        <div id="cmt-${escapeHtml(q.id)}" class="comment-box">
          <textarea id="txt-${escapeHtml(q.id)}">${escapeHtml(comment)}</textarea>
          <button type="button" class="btn primary" style="margin-top:6px" onclick="saveComment('${escapeHtml(q.id)}')">Salvar anotação</button>
        </div>
      </div>
    `;
  }).join('');
}

function answerQuestion(id, chosen, correct, brainReward, tema) {
  if (state.answers[id] !== undefined) return;
  state.answers[id] = chosen;
  const isOk = chosen === correct;
  state.xp += isOk ? 20 : 5;
  if (isOk) state.brains += brainReward;
  state.sessions.push({ id, tema, materia: timerSubject || 'Geral', ok: isOk, time: formatTime(timerSeconds), dt: formatNow() });
  saveState(); renderRoute();
}
function toggleExp(id) { const el = document.getElementById(`exp-${id}`); if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none'; }
function toggleComment(id) {
  const box = document.getElementById(`cmt-${id}`); if (!box) return;
  const opening = !box.classList.contains('open');
  box.classList.toggle('open');
  if (opening) pauseTimer(); else startTimer(timerSubject || 'Questões');
}
function saveComment(id) {
  const txt = document.getElementById(`txt-${id}`);
  const box = document.getElementById(`cmt-${id}`);
  if (txt) state.comments[id] = txt.value.trim();
  if (box) box.classList.remove('open');
  saveState(); startTimer(timerSubject || 'Questões');
}

function renderTrilha() {
  return `<h2>🧭 Trilha TJ-SP 2027</h2><div class="grid">${MODULES.map(m => {
    const st = getModuleStats(getDataForRoute(m.path));
    return `<a class="card" href="${m.path}"><strong>${m.emoji} ${escapeHtml(m.title)}</strong><div class="sub">${escapeHtml(m.sub)}</div><div class="sub" style="margin-top:6px">${st.answered}/${st.total} feitas</div></a>`;
  }).join('')}</div>`;
}

function formatChips(val) {
  if (!val) return [];
  return Array.isArray(val) ? val : String(val).split(/[•,|]/).map(s => s.trim()).filter(Boolean);
}

function normalizeTriggers(c) {
  const out = [];
  if (Array.isArray(c.triggers)) {
    c.triggers.forEach(t => {
      if (!t) return;
      if (typeof t === 'string') out.push(t);
      else out.push(`${t.icon ? t.icon + ' ' : ''}${t.text || t.label || ''}`.trim());
    });
  }
  formatChips(c.gatilhos || c.chaves || c.palavrasChave || c.tags).forEach(s => out.push(`⚡ ${s}`));
  if (c.mnemonico || c.macete) out.push(`🧠 ${c.mnemonico || c.macete}`);
  if (c.pegadinha || c.armadilha) out.push(`🪤 ${c.pegadinha || c.armadilha}`);
  return [...new Set(out.filter(Boolean))];
}

function renderDecks() {
  const errorCards = (window.DATA_DECKS || []).map(c => ({
    themeKey: 'err',
    sigla: 'ERR',
    leiMae: c.materia || 'Recorrência',
    artigo: `${c.id} — ${c.titulo}`,
    leiSeca: '',
    regra: c.regra,
    exemplo: c.exemplo || '',
    chips: normalizeTriggers(c)
  }));
  const deckRoutes = getAllDecks();
  const activeDeck = selectedDeckFilter === 'all' ? null : deckRoutes.find(d => d.key === selectedDeckFilter);
  const cards = activeDeck ? activeDeck.cards.map(c => {
    const regraTxt = c.regra || '';
    const leiSecaTxt = c.leiSeca || '';
    return {
      themeKey: activeDeck.key,
      sigla: activeDeck.sigla,
      leiMae: activeDeck.leiMae || activeDeck.nome,
      artigo: c.artigo || c.titulo || '',
      leiSeca: leiSecaTxt,
      regra: regraTxt || leiSecaTxt,
      exemplo: c.exemplo || '',
      chips: normalizeTriggers(c)
    };
  }) : errorCards;

  if (deckIndex >= cards.length) deckIndex = 0;
  const card = cards[deckIndex] || null;
  const theme = DECK_THEMES[card?.themeKey] || DECK_THEMES.dpp;
  const hasGold = state.inventory.includes('gold_deck');

  return `
    <h2>🃏 Decks de Lei Seca & Erros</h2>
    <div class="tabs">
      <button type="button" class="tab-btn ${selectedDeckFilter === 'all' ? 'active' : ''}" onclick="selectDeck('all')">⚠️ Erros (${errorCards.length})</button>
      ${deckRoutes.map(d => `<button type="button" class="tab-btn ${selectedDeckFilter === d.key ? 'active' : ''}" onclick="selectDeck('${escapeHtml(d.key)}')">${escapeHtml(d.sigla)} (${d.cards.length})</button>`).join('')}
    </div>
    ${card ? `
      <div class="deck-meta-bar">
        <span>Carta ${deckIndex + 1} de ${cards.length}</span>
        <span>Toque na carta para virar</span>
      </div>
      <div class="scene" id="deck-scene">
        <div class="flip-card ${deckFlipped ? 'is-flipped' : ''}" id="active-flip-card" style="--deck-dark:${theme.dark};--deck-bg:${theme.bg};--deck-text:${theme.text};${hasGold ? 'outline:2px solid var(--warn);border-radius:18px;' : ''}" onclick="flipDeckCard()">
          <div class="face face-back">
            <div class="back-sigla">${escapeHtml(card.sigla)}</div>
            <div class="back-lei">${escapeHtml(card.leiMae)}</div>
            <div class="back-hint">Toque para revelar o artigo</div>
          </div>
          <div class="face face-front">
            <div>
              <div class="front-header">
                <div><span class="front-lei">${escapeHtml(card.leiMae)}</span><strong class="front-art">${escapeHtml(card.artigo)}</strong></div>
                <span class="flag-sigla">${escapeHtml(card.sigla)}</span>
              </div>
              ${card.leiSeca && card.leiSeca !== card.regra ? `<div class="block block-lei" style="margin-top:10px"><div class="block-label">📜 Lei Seca</div><div class="block-text">${escapeHtml(card.leiSeca)}</div></div>` : ''}
              <div class="block" style="margin-top:${card.leiSeca && card.leiSeca !== card.regra ? '0' : '10px'}"><div class="block-label">⚖️ Regra</div><div class="block-text">${escapeHtml(card.regra)}</div></div>
              ${card.exemplo ? `<div class="block"><div class="block-label">💡 Exemplo prático</div><div class="block-text">${escapeHtml(card.exemplo)}</div></div>` : ''}
            </div>
            ${card.chips.length ? `<div class="triggers-wrap"><div class="block-label" style="margin-bottom:4px">⚡ Gatilhos de prova</div><div class="triggers">${card.chips.map(ch => `<span class="trigger-chip">${escapeHtml(ch)}</span>`).join('')}</div></div>` : ''}
          </div>
        </div>
      </div>
      <div class="deck-nav">
        <button type="button" class="nav-btn" onclick="moveDeckCard(-1, ${cards.length})">← Anterior</button>
        <button type="button" class="nav-btn" onclick="flipDeckCard()">Virar carta</button>
        <button type="button" class="nav-btn" onclick="moveDeckCard(1, ${cards.length})">Próxima →</button>
      </div>
    ` : '<p class="muted">Nenhuma carta neste deck.</p>'}
  `;
}

function selectDeck(key) { selectedDeckFilter = key; deckIndex = 0; deckFlipped = false; renderRoute(); }
function flipDeckCard() {
  deckFlipped = !deckFlipped;
  const el = document.getElementById('active-flip-card');
  if (el) el.classList.toggle('is-flipped', deckFlipped);
}
function moveDeckCard(delta, len) { if (!len) return; deckIndex = (deckIndex + delta + len) % len; deckFlipped = false; renderRoute(); }

function renderWeeklySvg() {
  const counts = [0, 0, 0, 0, 0, 0, 0];
  (state.sessions || []).forEach(() => {
    const d = new Date();
    const day = (d.getDay() + 6) % 7;
    counts[day]++;
  });
  const hasReal = counts.some(c => c > 0);
  const data = hasReal ? counts : [15, 25, 65, 42, 18, 35, 0];
  const maxVal = Math.max(20, ...data);
  const xs = [48, 95, 142, 189, 236, 283, 330];
  const ys = data.map(v => Math.round(120 - (v / maxVal) * 86));
  const linePath = xs.map((x, i) => `${i === 0 ? 'M' : 'L'} ${x} ${ys[i]}`).join(' ');
  const areaPath = `${linePath} L 330 120 L 48 120 Z`;
  const labels = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
  const activeDays = data.filter(v => v > 0).length;

  return `
    <div class="theory-box">
      <div class="section-head">
        <span class="section-title">Progresso da Semana (Questões)</span>
        <span class="muted" style="font-size:0.75rem">${activeDays}/7 dias${hasReal ? '' : ' • exemplo'}</span>
      </div>
      <svg class="chart-svg" viewBox="0 0 360 152">
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.32" />
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.02" />
          </linearGradient>
        </defs>
        <g stroke="#2a3748" stroke-width="1" stroke-dasharray="3 3">
          <line x1="32" y1="120" x2="342" y2="120" />
          <line x1="32" y1="91" x2="342" y2="91" />
          <line x1="32" y1="62" x2="342" y2="62" />
          <line x1="32" y1="34" x2="342" y2="34" />
        </g>
        <path d="${areaPath}" fill="url(#areaGrad)" />
        <path d="${linePath}" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />
        ${xs.map((x, i) => `
          <circle cx="${x}" cy="${ys[i]}" r="4" fill="${data[i] === 0 ? '#ef4444' : '#38bdf8'}" />
          <text x="${x}" y="${ys[i] - 9}" fill="${data[i] === 0 ? '#ef4444' : '#cbd5e1'}" font-size="10" font-weight="700" text-anchor="middle">${data[i]}</text>
          <text x="${x}" y="141" fill="#94a3b8" font-size="10" font-weight="700" text-anchor="middle">${labels[i]}</text>
        `).join('')}
      </svg>
    </div>
  `;
}

function renderPerfil(faseFiltro = null) {
  const totalAnswered = Object.keys(state.answers).length;
  const totalCorrect = Object.entries(state.answers).filter(([id, v]) => { const q = findQuestionById(id); return q && v === q.correta; }).length;
  const accPct = totalAnswered ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
  const level = Math.floor((state.xp || 0) / 100) + 1;
  const pctNext = Math.min(100, (state.xp || 0) % 100);
  const hasGold = state.inventory.includes('gold_deck');
  const tmpqReal = totalAnswered ? `${Math.round((timerSeconds || 0) / totalAnswered)}s` : '—';

  const scenarios = {
    equilibrado: { label: 'Equilibrado', desc: 'Boa leitura e velocidade equilibrada para provas VUNESP.', color: 'var(--ok)', tmpq: totalAnswered ? tmpqReal : '44s', acc: totalAnswered ? `${accPct}%` : '82%' },
    desatento:    { label: 'Desatento',    desc: 'Resposta rápida demais com perda em pegadinhas. Vale desacelerar 15s.', color: 'var(--err)', tmpq: '22s', acc: '58%' },
    cauteloso:    { label: 'Cauteloso',    desc: 'Precisão alta, mas o tempo por questão pede leitura dinâmica.', color: 'var(--warn)', tmpq: '95s', acc: '84%' }
  };
  const sc = scenarios[activeScenario] || scenarios.equilibrado;

  const computedPhaseId = level >= 10 ? 4 : level >= 6 ? 3 : level >= 2 ? 2 : 1;
  const phases = [
    { id: 1, href: '#/perfil/fase-1', title: 'Fase 1', role: 'Aspirante', minLv: 1, img: AVATAR_PATHS.fase1 },
    { id: 2, href: '#/perfil/fase-2', title: 'Fase 2', role: 'Marujo', minLv: 2, img: AVATAR_PATHS.fase2 },
    { id: 3, href: '#/perfil/fase-3', title: 'Fase 3', role: 'Oficial', minLv: 6, img: AVATAR_PATHS.fase3 },
    { id: 4, href: '#/perfil/fase-4', title: 'Fase 4', role: 'Escrevente', minLv: 10, img: AVATAR_PATHS.fase4 }
  ].map(p => {
    const unlocked = level >= p.minLv;
    const isCurrent = p.id === computedPhaseId;
    const cls = isCurrent ? 'current' : unlocked ? 'done' : 'locked';
    const sub = isCurrent ? `${p.role} • Atual` : unlocked ? `${p.role} ✓` : `${p.role} (Lv ${p.minLv})`;
    return { ...p, unlocked, isCurrent, cls, sub };
  });
  const activePhase = phases.find(p => p.id === faseFiltro) || phases.find(p => p.isCurrent) || phases[0];
  const filledStars = Math.min(3, Math.max(1, ((level - 1) % 3) + 1));
  const stars = '⭐'.repeat(filledStars) + '☆'.repeat(3 - filledStars);

  return `
    <h2>👤 Perfil & Evolução</h2>
    <div class="theory-box profile-head">
      <img src="${activePhase.img}" alt="${escapeHtml(activePhase.role)}" class="avatar-img ${hasGold ? 'gold-frame' : ''}" onerror="this.src='${AVATAR_PATHS.fase1}'" />
      <div class="patente-box">
        <div class="patente-tag">${activePhase.title} • Nível ${level} • ${activePhase.isCurrent ? 'Patente Atual' : 'Visualizando Fase'}</div>
        <div class="patente-title">${escapeHtml(activePhase.role)} ${stars}</div>
        <div class="xp-bar-bg"><div class="xp-bar-fill" style="width:${pctNext}%"></div></div>
        <div class="xp-meta"><span>${state.xp} XP</span><span>Tempo total: ${formatTime(timerSeconds)}</span></div>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi"><div class="kpi-val">${state.xp}</div><div class="kpi-lbl">XP</div></div>
      <div class="kpi"><div class="kpi-val" style="color:${sc.color}">${sc.acc}</div><div class="kpi-lbl">Precisão</div></div>
      <div class="kpi"><div class="kpi-val" style="color:var(--accent)">${sc.tmpq}</div><div class="kpi-lbl">TMPQ</div></div>
      <div class="kpi"><div class="kpi-val">${totalAnswered}</div><div class="kpi-lbl">Questões</div></div>
    </div>

    <div class="theory-box">
      <div class="section-head"><span class="section-title">TMPQ × Precisão</span><span class="diag-badge" style="color:${sc.color}">${sc.label}</span></div>
      <div class="scenario-pills">
        ${Object.entries(scenarios).map(([k, v]) => `<button type="button" class="pill ${activeScenario === k ? 'active' : ''}" onclick="setScenario('${k}')">${v.label} (${v.tmpq} / ${v.acc})</button>`).join('')}
      </div>
      <p class="muted">${sc.desc}</p>
    </div>

    ${renderWeeklySvg()}

    <div class="theory-box">
      <div class="section-head"><span class="section-title">Ciclo de Estudos • Fases</span>${faseFiltro ? `<a href="#/perfil" style="font-size:0.78rem;color:var(--accent);text-decoration:none">Voltar à fase atual</a>` : ''}</div>
      <div class="phases-grid">
        ${phases.map(p => `
          <a class="phase-card ${p.cls} ${activePhase.id === p.id ? 'current' : ''}" href="${p.href}">
            <img src="${p.img}" alt="${p.title}" class="phase-avatar" onerror="this.src='${AVATAR_PATHS.fase1}'" />
            <div class="phase-name">${p.title}</div>
            <div class="phase-sub">${p.sub}</div>
          </a>
        `).join('')}
      </div>
    </div>

    <h3>Desempenho por Matéria</h3>
    <div class="grid">
      ${MODULES.map(m => {
        const st = getModuleStats(getDataForRoute(m.path));
        return `<a class="card" href="${m.path}"><strong>${m.emoji} ${escapeHtml(m.title)}</strong><div class="sub">${st.correct}/${st.total} acertos • ${st.answered}/${st.total} feitas</div></a>`;
      }).join('')}
    </div>

    <h3>Inventário</h3>
    <div class="theory-box">
      ${state.inventory.length ? `<ul>${state.inventory.map(i => `<li>${escapeHtml(i)}</li>`).join('')}</ul>` : '<p class="muted">Nenhum item comprado ainda. Clique no 🧠 no topo para acessar a Loja.</p>'}
    </div>
  `;
}

function setScenario(key) { activeScenario = key; renderRoute(); }

function renderLoja() {
  return `
    <h2>🛒 Loja de 🧠 Brains</h2>
    <p class="muted">Saldo atual: <b>${state.brains} 🧠</b></p>
    <div class="grid">
      ${SHOP_ITEMS.map(it => `<div class="card"><span class="emoji">${it.emoji}</span><strong>${escapeHtml(it.name)}</strong><div class="sub">${escapeHtml(it.desc)}</div><button type="button" class="btn primary" style="margin-top:8px;width:100%" onclick="buyItem('${it.id}',${it.cost})">Comprar (${it.cost} 🧠)</button></div>`).join('')}
    </div>
  `;
}

function buyItem(id, cost) {
  if (state.brains < cost) return alert('Brains insuficientes!');
  state.brains -= cost;
  state.inventory.push(id);
  saveState();
  renderRoute();
}

function downloadBackup() {
  saveState();
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `ce_app_backup_${todayKey()}.json`; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function restoreBackup(event) {
  const file = event?.target?.files?.[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const d = JSON.parse(e.target.result);
      state = {
        ...DEFAULT_STATE, ...d,
        inventory: Array.isArray(d.inventory) ? d.inventory : [],
        answers: d.answers || {}, comments: d.comments || {},
        highlights: d.highlights || {}, sessions: Array.isArray(d.sessions) ? d.sessions : []
      };
      timerSeconds = Number(state.elapsedSeconds) || 0;
      saveState(); renderRoute(); alert('Backup restaurado!');
    } catch { alert('JSON inválido.'); }
  };
  reader.readAsText(file);
}

function renderResumo() {
  const total = state.sessions.length;
  const ok = state.sessions.filter(s => s.ok).length;
  const pct = total ? Math.round((ok / total) * 100) : 0;
  return `
    <h2>📊 Resumo & Backup</h2>
    ${renderTimerReadout()}
    <div class="theory-box">
      <p><b>Respondidas:</b> ${total} | <b>Acertos:</b> ${ok} (${pct}%) | <b>XP:</b> ${state.xp} | <b>Brains:</b> ${state.brains}</p>
      <div class="btn-row">
        <button type="button" class="btn primary" onclick="copyReport()">📋 Copiar Relatório</button>
        <button type="button" class="btn secondary" onclick="downloadBackup()">⬇️ Baixar JSON</button>
        <label class="btn secondary file-label">⬆️ Restaurar JSON<input type="file" accept=".json" onchange="restoreBackup(event)" hidden /></label>
      </div>
    </div>
  `;
}

function copyReport() {
  const total = state.sessions.length;
  const ok = state.sessions.filter(s => s.ok).length;
  const txt = `📊 RELATÓRIO CE.app TJ-SP 2027\nXP: ${state.xp} | Brains: ${state.brains} | Respondidas: ${total} | Acertos: ${ok} | Tempo: ${formatTime(timerSeconds)}`;
  navigator.clipboard.writeText(txt).then(() => alert('Relatório copiado!'));
}

function renderRoute() {
  const route = location.hash || '#/';
  const app = document.getElementById('app');
  if (!app) return;
  pauseTimer();
  document.querySelectorAll('.bottom-nav a').forEach(a => a.classList.remove('active'));

  if (route === '#/' || route === '') {
    document.querySelector('[data-nav="home"]')?.classList.add('active');
    app.innerHTML = renderHome();
  } else if (route === '#/trilha') {
    document.querySelector('[data-nav="trilha"]')?.classList.add('active');
    app.innerHTML = renderTrilha();
  } else if (route === '#/decks') {
    document.querySelector('[data-nav="decks"]')?.classList.add('active');
    app.innerHTML = renderDecks();
  } else if (route === '#/perfil') {
    document.querySelector('[data-nav="perfil"]')?.classList.add('active');
    app.innerHTML = renderPerfil(null);
  } else if (route.startsWith('#/perfil/fase-')) {
    document.querySelector('[data-nav="perfil"]')?.classList.add('active');
    const n = Number(route.split('fase-')[1]) || null;
    app.innerHTML = renderPerfil(n);
  } else if (route === '#/loja') {
    app.innerHTML = renderLoja();
  } else if (route === '#/resumo') {
    document.querySelector('[data-nav="resumo"]')?.classList.add('active');
    app.innerHTML = renderResumo();
  } else {
    app.innerHTML = renderModule(route, getDataForRoute(route), 'teoria');
  }
}

document.getElementById('brand-home')?.addEventListener('click', () => { location.hash = '#/'; });
document.getElementById('brand-home')?.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') location.hash = '#/'; });
document.getElementById('btn-brains')?.addEventListener('click', () => { location.hash = '#/loja'; });
document.getElementById('btn-help')?.addEventListener('click', () => document.getElementById('modal-help')?.classList.remove('hidden'));
document.getElementById('btn-close-help')?.addEventListener('click', () => document.getElementById('modal-help')?.classList.add('hidden'));
document.getElementById('modal-help')?.addEventListener('click', e => { if (e.target.id === 'modal-help') e.target.classList.add('hidden'); });

window.addEventListener('hashchange', renderRoute);
window.addEventListener('beforeunload', saveState);
updateTopStats();
renderRoute();
