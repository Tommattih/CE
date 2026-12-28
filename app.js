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

function syncStreakOnLoad() {
  const today = todayKey();
  if (!state.lastActiveDate) {
    state.lastActiveDate = today;
    return;
  }
  if (state.lastActiveDate === today) return;

  const prev = new Date(`${state.lastActiveDate}T00:00:00`);
  const curr = new Date(`${today}T00:00:00`);
  const diffDays = Math.round((curr - prev) / 86400000);

  if (diffDays === 1) {
    state.streak = (state.streak || 1) + 1;
  } else if (diffDays > 1) {
    const freezeIdx = state.inventory.indexOf('streak_freeze');
    if (freezeIdx !== -1) {
      state.inventory.splice(freezeIdx, 1);
    } else {
      state.streak = 1;
    }
  }
  state.lastActiveDate = today;
}

function saveState() {
  state.elapsedSeconds = timerSeconds;
  state.lastActiveDate = todayKey();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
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

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('hidden');
}

function ensureTimerLoop() {
  if (timerInterval) return;
  timerInterval = setInterval(() => {
    if (timerRunning) {
      timerSeconds++;
      if (timerSeconds % 15 === 0) {
        state.elapsedSeconds = timerSeconds;
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
      }
      const liveEl = document.getElementById('live-timer');
      if (liveEl) liveEl.textContent = formatTime(timerSeconds);
    }
  }, 1000);
}

function startTimer(subject) {
  timerSubject = subject || timerSubject || 'Geral';
  timerRunning = true;
  ensureTimerLoop();
}

function pauseTimer() {
  timerRunning = false;
  saveState();
}

function resumeTimer() {
  timerRunning = true;
  ensureTimerLoop();
}

function formatTime(sec) {
  const safe = Math.max(0, Number(sec) || 0);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}m ${String(s).padStart(2, '0')}s`;
}

function formatNow() {
  return new Date().toLocaleString('pt-BR');
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function downloadBackup() {
  saveState();
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ce_app_backup_${todayKey()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function restoreBackup(event) {
  const file = event?.target?.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      state = {
        ...DEFAULT_STATE,
        ...data,
        inventory: Array.isArray(data.inventory) ? data.inventory : [],
        answers: data.answers && typeof data.answers === 'object' ? data.answers : {},
        comments: data.comments && typeof data.comments === 'object' ? data.comments : {},
        highlights: data.highlights && typeof data.highlights === 'object' ? data.highlights : {},
        sessions: Array.isArray(data.sessions) ? data.sessions : []
      };
      timerSeconds = Number(state.elapsedSeconds) || 0;
      saveState();
      renderRoute();
      alert('Backup restaurado com sucesso!');
    } catch {
      alert('Arquivo JSON inválido.');
    }
  };
  reader.readAsText(file);
}

const MODULES = [
  { id: 'portugues', path: '#/portugues', title: 'Língua Portuguesa', emoji: '📘', sub: 'Crase, Concordância, Vozes', deckKey: null },
  { id: 'raciocinio', path: '#/raciocinio', title: 'Raciocínio Lógico', emoji: '🧠', sub: 'MANÉ, De Morgan, Sequências', deckKey: null },
  { id: 'informatica', path: '#/informatica', title: 'Informática', emoji: '💻', sub: 'Windows, Word, Excel', deckKey: null },
  { id: 'direito/cf', path: '#/direito/cf', title: 'Constituição Federal', emoji: '🏛️', sub: 'Art. 5º ao 16, 37–41, 92–135', deckKey: 'cf' },
  { id: 'direito/dp', path: '#/direito/dp', title: 'Direito Penal', emoji: '⚖️', sub: 'Crimes contra a Adm. e Justiça', deckKey: 'dp' },
  { id: 'direito/dpp', path: '#/direito/dpp', title: 'Processo Penal', emoji: '📜', sub: 'Prazos, Inquérito e JECRIM', deckKey: 'dpp' },
  { id: 'direito/dpc', path: '#/direito/dpc', title: 'Processo Civil', emoji: '📑', sub: 'Atos, Prazos, JEC e JEFP', deckKey: 'dpc' },
  { id: 'direito/da', path: '#/direito/da', title: 'Direito Administrativo', emoji: '🏢', sub: 'Improbidade e Lei 10.261/68', deckKey: 'adm' }
];

const SHOP_ITEMS = [
  { id: 'streak_freeze', emoji: '🛡️', name: 'Bloqueio de Ofensiva', cost: 150, desc: 'Protege sua ofensiva se perder 1 dia.' },
  { id: 'skip_q', emoji: '⏭️', name: 'Pulo de Questão Difícil', cost: 40, desc: 'Registra revisão sem perder combo.' },
  { id: 'reward_break', emoji: '🎁', name: 'Vale-Pausa / Estímulo', cost: 100, desc: 'Recompensa pessoal desbloqueada.' },
  { id: 'gold_deck', emoji: '🎨', name: 'Borda Dourada no Deck', cost: 80, desc: 'Destaque visual nos flashcards.' }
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
      const list = Array.isArray(src[bucket]) ? src[bucket] : [];
      const found = list.find(q => q.id === id);
      if (found) return found;
    }
  }
  return null;
}

function getModuleStats(data) {
  if (!data) return { total: 0, answered: 0, correct: 0 };
  const all = [
    ...(Array.isArray(data.ritmo) ? data.ritmo : []),
    ...(Array.isArray(data.foco) ? data.foco : []),
    ...(Array.isArray(data.simulado) ? data.simulado : [])
  ];
  const answeredList = all.filter(q => state.answers[q.id] !== undefined);
  const correctList = answeredList.filter(q => state.answers[q.id] === q.correta);
  return { total: all.length, answered: answeredList.length, correct: correctList.length };
}

function renderHome() {
  const deckRoutes = getAllDecks();
  const totalDeckCards = deckRoutes.reduce((acc, d) => acc + d.cards.length, 0);
  const totalErrorCards = (window.DATA_DECKS || []).length;
  const totalAnswered = Object.keys(state.answers).length;
  const totalCorrect = Object.entries(state.answers).filter(([id, val]) => {
    const q = findQuestionById(id);
    return q && val === q.correta;
  }).length;

  return `
    <h2>Central de Estudos TJSP</h2>
    <p class="muted">Escolha uma matéria, acesse os 3 modos de questões ou abra os decks de Lei Seca.</p>
    <div class="btn-row">
      <a class="btn primary" href="${escapeHtml(state.lastRoute || '#/portugues')}">▶️ Continuar</a>
      <a class="btn secondary" href="#/decks">🃏 Decks & Erros (${totalDeckCards} lei seca • ${totalErrorCards} erros)</a>
    </div>
    <div class="q-card" style="padding:10px 14px;margin-bottom:12px">
      <span class="muted">Questões marcadas: <b>${totalAnswered}</b> | Acertos mapeados: <b>${totalCorrect}</b> | Tempo acumulado: <b id="live-timer">${formatTime(timerSeconds)}</b></span>
    </div>
    <div class="grid">
      ${MODULES.map(m => {
        const data = getDataForRoute(m.path);
        const st = getModuleStats(data);
        return `
          <a class="card" href="${m.path}">
            <span class="emoji">${m.emoji}</span>
            <strong>${escapeHtml(m.title)}</strong>
            <div class="sub">${escapeHtml(m.sub)}</div>
            <div class="sub" style="margin-top:6px">
              ${data ? `Questões: ${st.answered}/${st.total}` : 'Sem banco de questões carregado'}
              ${m.deckKey ? ` • Deck ${m.deckKey.toUpperCase()}` : ''}
            </div>
          </a>
        `;
      }).join('')}
    </div>
  `;
}

function renderModule(route, data, activeTab = 'teoria') {
  if (!data) {
    return `
      <h2>Módulo em preparação</h2>
      <p class="muted">Não há dados carregados para <code>${escapeHtml(route)}</code>.</p>
      <a class="btn primary" href="#/">Voltar à Home</a>
    `;
  }
  state.lastRoute = route;
  timerSubject = data.title || route;

  if (activeTab === 'teoria') {
    pauseTimer();
  } else {
    startTimer(timerSubject);
  }
  saveState();

  const ritmoCount = (data.ritmo || []).length;
  const focoCount = (data.foco || []).length;
  const simCount = (data.simulado || []).length;

  return `
    <h2>${escapeHtml(data.emoji || '📘')} ${escapeHtml(data.title || route)}</h2>
    <p class="muted">
      Cronômetro (${timerRunning ? 'ativo nas questões' : 'pausado na teoria'}):
      <b id="live-timer">${formatTime(timerSeconds)}</b>
      ${timerRunning ? ' • pausa ao abrir dúvida/comentário' : ' • inicia ao abrir Ritmo, Foco ou Simulado'}
    </p>
    <div class="tabs">
      <button class="tab-btn ${activeTab === 'teoria' ? 'active' : ''}" onclick="switchTab('${route}', 'teoria')">📖 Teoria & Lei Seca</button>
      <button class="tab-btn ${activeTab === 'ritmo' ? 'active' : ''}" onclick="switchTab('${route}', 'ritmo')">⚡ Ritmo (${ritmoCount})</button>
      <button class="tab-btn ${activeTab === 'foco' ? 'active' : ''}" onclick="switchTab('${route}', 'foco')">🎯 Foco (${focoCount})</button>
      <button class="tab-btn ${activeTab === 'simulado' ? 'active' : ''}" onclick="switchTab('${route}', 'simulado')">🏛️ Simulado (${simCount})</button>
    </div>
    <div id="module-body">
      ${activeTab === 'teoria' ? renderTeoria(route, data) : ''}
      ${activeTab === 'ritmo' ? renderQuestions(data.ritmo || [], 'ritmo', 2) : ''}
      ${activeTab === 'foco' ? renderQuestions(data.foco || [], 'foco', 5) : ''}
      ${activeTab === 'simulado' ? renderQuestions(data.simulado || [], 'simulado', 8) : ''}
    </div>
  `;
}

function switchTab(route, tab) {
  const data = getDataForRoute(route);
  const app = document.getElementById('app');
  if (app) app.innerHTML = renderModule(route, data, tab);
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
      ${!theoryText && !theoryItems.length ? `<p class="muted" style="margin-top:8px">Dica: use os flashcards de Lei Seca e as questões de Ritmo/Foco para fixar os pontos-chave deste módulo.</p>` : ''}
    </div>
    <div class="lei-seca">
      <details open>
        <summary>📜 Abrir Lei Seca (clique na linha para grifar)</summary>
        <div class="hl-toolbar">
          <button class="hl-btn hl-yellow" onclick="setHighlightTool('y')">Regra</button>
          <button class="hl-btn hl-red" onclick="setHighlightTool('r')">Pegadinha</button>
          <button class="hl-btn hl-green" onclick="setHighlightTool('g')">Prazo</button>
          <button class="hl-btn hl-clear ${activeColor === '' ? 'active-eraser' : ''}" onclick="setHighlightTool('')">Borracha</button>
          ${hasHighlights ? `<button class="btn secondary" onclick="clearModuleHighlights('${escapeHtml(route)}')">🧹 Limpar grifos</button>` : ''}
        </div>
        ${lines.map((item, idx) => {
          const id = item.id || `line-${idx}`;
          const c = state.highlights[id] || '';
          const cls = c ? `hl-${c}` : '';
          return `<div class="law-line ${cls}" onclick="toggleHighlight('${escapeHtml(id)}', this)">${escapeHtml(item.text || item)}</div>`;
        }).join('') || '<p class="muted" style="margin-top:8px">Sem trechos de Lei Seca cadastrados para este módulo.</p>'}
      </details>
    </div>
  `;
}

function setHighlightTool(color) {
  activeColor = color;
  renderRoute();
}

function clearModuleHighlights(route) {
  const data = getDataForRoute(route);
  const lines = Array.isArray(data?.leiSeca) ? data.leiSeca : [];
  lines.forEach((item, idx) => {
    const id = item.id || `line-${idx}`;
    delete state.highlights[id];
  });
  saveState();
  renderRoute();
}

function toggleHighlight(id, el) {
  el.classList.remove('hl-y', 'hl-r', 'hl-g');
  if (activeColor) {
    state.highlights[id] = activeColor;
    el.classList.add(`hl-${activeColor}`);
  } else {
    delete state.highlights[id];
  }
  saveState();
}

function renderQuestions(list, mode, brainReward) {
  if (!Array.isArray(list) || !list.length) {
    return `<p class="muted">Sem questões neste modo ainda. Adicione no arquivo <code>data/</code>.</p>`;
  }
  return list.map((q, idx) => {
    const saved = state.answers[q.id];
    const comment = state.comments[q.id] || '';
    const isAnswered = saved !== undefined;
    const isCorrect = isAnswered && saved === q.correta;
    const pauseBanner = (mode === 'simulado' && idx > 0 && idx % 5 === 0)
      ? `<div class="exp-box">⏸️ Checkpoint: você chegou à questão ${idx + 1}. Faça uma pausa rápida se precisar!</div>` : '';

    return `
      ${pauseBanner}
      <div class="q-card" id="q-${escapeHtml(q.id)}">
        <div class="q-head">
          <span>${escapeHtml(q.id)} • ${escapeHtml(q.tema || mode.toUpperCase())}</span>
          <span>+${brainReward} 🧠</span>
        </div>
        <p>${escapeHtml(q.enunciado)}</p>
        <div class="q-opts">
          ${(q.opcoes || []).map((op, i) => {
            let cls = '';
            if (isAnswered) {
              if (i === q.correta) cls = 'correct';
              else if (i === saved) cls = 'wrong';
            }
            return `<button class="opt-btn ${cls}" onclick="answerQuestion('${escapeHtml(q.id)}', ${i}, ${q.correta}, ${brainReward}, '${escapeHtml(q.tema || mode)}')">${escapeHtml(op)}</button>`;
          }).join('')}
        </div>
        <div class="q-actions">
          ${isAnswered ? `<button class="btn secondary" onclick="toggleExp('${escapeHtml(q.id)}')">💡 Ver/Ocultar explicação</button>` : ''}
          <button class="btn secondary" onclick="toggleComment('${escapeHtml(q.id)}')">💬 Dúvida / Comentário</button>
        </div>
        <div id="exp-${escapeHtml(q.id)}" class="exp-box" style="display:${isAnswered ? 'block' : 'none'}">
          <b>${isCorrect ? '✅ Acerto' : '❌ Erro'}:</b> ${escapeHtml(q.explicacao || 'Sem explicação cadastrada.')}
        </div>
        <div id="cmt-${escapeHtml(q.id)}" class="comment-box">
          <textarea id="txt-${escapeHtml(q.id)}" placeholder="Anote sua dúvida (o cronômetro pausa enquanto edita)...">${escapeHtml(comment)}</textarea>
          <button class="btn primary" style="margin-top:6px" onclick="saveComment('${escapeHtml(q.id)}')">Salvar anotação</button>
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
  state.sessions.push({
    id, tema, materia: timerSubject || 'Geral',
    ok: isOk, time: formatTime(timerSeconds), dt: formatNow()
  });
  saveState();
  const card = document.getElementById(`q-${id}`);
  if (card) {
    card.querySelectorAll('.opt-btn').forEach((btn, i) => {
      if (i === correct) btn.classList.add('correct');
      else if (i === chosen) btn.classList.add('wrong');
    });
    const exp = document.getElementById(`exp-${id}`);
    if (exp) {
      const q = findQuestionById(id);
      exp.innerHTML = `<b>${isOk ? '✅ Acerto' : '❌ Erro'}:</b> ${escapeHtml(q?.explicacao || 'Sem explicação cadastrada.')}`;
      exp.style.display = 'block';
    }
  }
}

function toggleExp(id) {
  const el = document.getElementById(`exp-${id}`);
  if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
}

function toggleComment(id) {
  const box = document.getElementById(`cmt-${id}`);
  if (!box) return;
  const opening = !box.classList.contains('open');
  box.classList.toggle('open');
  if (opening) pauseTimer();
  else resumeTimer();
}

function saveComment(id) {
  const txt = document.getElementById(`txt-${id}`);
  const box = document.getElementById(`cmt-${id}`);
  if (txt) state.comments[id] = txt.value.trim();
  if (box) box.classList.remove('open');
  saveState();
  resumeTimer();
}

function renderTrilha() {
  return `
    <h2>🧭 Trilha TJ-SP 2027</h2>
    <p class="muted">Progresso salvo localmente no navegador.</p>
    <div class="grid">
      ${MODULES.map(m => {
        const st = getModuleStats(getDataForRoute(m.path));
        return `<a class="card" href="${m.path}"><strong>${m.emoji} ${escapeHtml(m.title)}</strong><div class="sub">${escapeHtml(m.sub)}</div><div class="sub" style="margin-top:6px">${st.answered}/${st.total} respondidas</div></a>`;
      }).join('')}
    </div>
  `;
}

function formatDeckChips(val) {
  if (!val) return '';
  if (Array.isArray(val)) return val.join(' • ');
  return String(val);
}

function renderDecks() {
  const errorCards = window.DATA_DECKS || [];
  const deckRoutes = getAllDecks();
  const hasGold = state.inventory.includes('gold_deck');
  const activeDeck = selectedDeckFilter === 'all' ? null : deckRoutes.find(d => d.key === selectedDeckFilter) || null;
  const cardsToShow = activeDeck ? activeDeck.cards : [];

  return `
    <h2>🃏 Decks de Lei Seca & Erros</h2>
    <div class="tabs">
      <button class="tab-btn ${selectedDeckFilter === 'all' ? 'active' : ''}" onclick="setDeckFilter('all')">⚠️ Erros (${errorCards.length})</button>
      ${deckRoutes.map(d => `
        <button class="tab-btn ${selectedDeckFilter === d.key ? 'active' : ''}" onclick="setDeckFilter('${escapeHtml(d.key)}')">
          ${escapeHtml(d.sigla)} (${d.cards.length})
        </button>
      `).join('')}
    </div>
    ${selectedDeckFilter === 'all' ? `
      <p class="muted">${errorCards.length} cartas de erro/recorrência (Armadilha = pegadinha | Magia = macete).</p>
      ${errorCards.map(c => `
        <div class="flashcard ${hasGold ? 'gold-border' : ''}">
          <div class="deck-head">
            <span class="deck-icon">${escapeHtml(c.icone || (c.tipo === 'Armadilha' ? '🪤' : '✨'))}</span>
            <span class="badge ${c.raridade === 'Ultra Rara' ? 'badge-ultra' : 'badge-rara'}">${escapeHtml(c.raridade)}</span>
            <span class="badge ${c.tipo === 'Armadilha' ? 'badge-armadilha' : 'badge-magia'}">${escapeHtml(c.tipo)}</span>
            <span class="muted">${escapeHtml(c.id)} • ${escapeHtml(c.materia)}</span>
          </div>
          <strong>${escapeHtml(c.titulo)}</strong>
          <div class="deck-meta">
            <div><b>Regra:</b> ${escapeHtml(c.regra)}</div>
            ${c.chaves ? `<div><b>🔑 Chaves:</b> ${escapeHtml(formatDeckChips(c.chaves))}</div>` : ''}
            ${c.mnemonico ? `<div><b>🧠 Mnemônico:</b> ${escapeHtml(c.mnemonico)}</div>` : ''}
          </div>
        </div>
      `).join('')}
    ` : `
      <p class="muted"><b>${escapeHtml(activeDeck?.nome || '')}</b> — ${escapeHtml(activeDeck?.leiMae || '')}</p>
      ${cardsToShow.map(c => {
        const chaves = c.chaves || c.palavrasChave || c.tags;
        const mnemonico = c.mnemonico || c.macete;
        const pegadinha = c.pegadinha || c.armadilha;
        return `
          <div class="flashcard ${hasGold ? 'gold-border' : ''}">
            <div class="deck-head">
              <span class="deck-icon">${escapeHtml(c.icone || '📜')}</span>
              <span class="badge badge-rara">${escapeHtml(c.relevancia || 'Alta')}</span>
              <strong>${escapeHtml(c.artigo || '')}</strong>
            </div>
            <p style="margin:6px 0">${escapeHtml(c.leiSeca || '')}</p>
            <div class="deck-meta">
              <div><b>Regra:</b> ${escapeHtml(c.regra || '')}</div>
              ${c.exemplo ? `<div><b>Exemplo:</b> ${escapeHtml(c.exemplo)}</div>` : ''}
              ${chaves ? `<div><b>🔑 Chaves:</b> ${escapeHtml(formatDeckChips(chaves))}</div>` : ''}
              ${mnemonico ? `<div><b>🧠 Mnemônico:</b> ${escapeHtml(mnemonico)}</div>` : ''}
              ${pegadinha ? `<div><b>🪤 Pegadinha:</b> ${escapeHtml(pegadinha)}</div>` : ''}
            </div>
          </div>
        `;
      }).join('') || '<p class="muted">Nenhuma carta neste deck.</p>'}
    `}
  `;
}

function setDeckFilter(key) {
  selectedDeckFilter = key;
  renderRoute();
}

function renderPerfil() {
  const totalAnswered = Object.keys(state.answers).length;
  const totalCorrect = Object.entries(state.answers).filter(([id, val]) => {
    const q = findQuestionById(id);
    return q && val === q.correta;
  }).length;
  const accPct = totalAnswered ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
  const level = Math.floor((state.xp || 0) / 100) + 1;

  return `
    <h2>👤 Perfil & Detalhes</h2>
    <div class="q-card">
      <p><b>Nível:</b> ${level} • <b>XP:</b> ${state.xp} • <b>Ofensiva:</b> 🔥 ${state.streak} dia(s)</p>
      <p style="margin-top:6px"><b>Saldo de Brains:</b> 🧠 ${state.brains} <a class="btn secondary" style="margin-left:8px" href="#/loja">🛒 Abrir Loja</a></p>
      <p style="margin-top:6px"><b>Precisão mapeada:</b> ${totalCorrect}/${totalAnswered} (${accPct}%) • <b>Tempo total:</b> <span id="live-timer">${formatTime(timerSeconds)}</span></p>
    </div>
    <h3>Inventário</h3>
    <div class="q-card">
      ${state.inventory.length ? `<ul>${state.inventory.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : '<p class="muted">Nenhum item comprado ainda. Use seus 🧠 Brains na Loja.</p>'}
    </div>
    <h3>Desempenho por Matéria</h3>
    <div class="grid">
      ${MODULES.map(m => {
        const st = getModuleStats(getDataForRoute(m.path));
        return `<a class="card" href="${m.path}"><strong>${m.emoji} ${escapeHtml(m.title)}</strong><div class="sub">${st.correct}/${st.total} acertos • ${st.answered}/${st.total} feitas</div></a>`;
      }).join('')}
    </div>
  `;
}

function renderLoja() {
  return `
    <h2>🛒 Loja de 🧠 Brains</h2>
    <p class="muted">Saldo atual: <b>${state.brains} 🧠</b> • <a href="#/perfil">Voltar ao Perfil</a></p>
    <div class="grid">
      ${SHOP_ITEMS.map(it => {
        const owned = state.inventory.includes(it.id);
        return `
          <div class="card">
            <span class="emoji">${it.emoji}</span>
            <strong>${escapeHtml(it.name)}</strong>
            <div class="sub">${escapeHtml(it.desc)}</div>
            <button class="btn primary" style="margin-top:8px;width:100%" onclick="buyItem('${it.id}', ${it.cost})">
              ${owned && it.id === 'gold_deck' ? 'Ativo' : `Comprar (${it.cost} 🧠)`}
            </button>
          </div>
        `;
      }).join('')}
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

function renderResumo() {
  const total = state.sessions.length;
  const ok = state.sessions.filter(s => s.ok).length;
  const err = total - ok;
  const pct = total ? Math.round((ok / total) * 100) : 0;
  return `
    <h2>📊 Resumo, Planilha & Backup</h2>
    <div class="q-card">
      <p><b>Respondidas:</b> ${total} | <b>Acertos:</b> ${ok} | <b>Erros:</b> ${err} (${pct}%)</p>
      <p><b>XP:</b> ${state.xp} | <b>Brains:</b> ${state.brains} 🧠 | <b>Tempo:</b> <span id="live-timer">${formatTime(timerSeconds)}</span></p>
      <div class="btn-row">
        <button class="btn primary" onclick="copyReport()">📋 Copiar Relatório para Planilha</button>
        <button class="btn secondary" onclick="downloadBackup()">⬇️ Baixar Backup JSON</button>
        <label class="btn secondary file-label">
          ⬆️ Restaurar JSON
          <input type="file" id="input-restore" accept=".json" onchange="restoreBackup(event)" hidden />
        </label>
      </div>
      <p class="muted">Use o JSON no fim da sessão para preservar respostas, grifos, anotações e inventário.</p>
    </div>
    <h3>Histórico</h3>
    ${state.sessions.slice(-15).reverse().map(s => `
      <div class="q-card" style="padding:10px;font-size:0.85rem">
        ${s.ok ? '✅' : '❌'} <b>${escapeHtml(s.id)}</b> (${escapeHtml(s.materia)}) — ${escapeHtml(s.dt)}
      </div>
    `).join('') || '<p class="muted">Nenhuma resposta registrada ainda.</p>'}
  `;
}

function copyReport() {
  const total = state.sessions.length;
  const ok = state.sessions.filter(s => s.ok).length;
  const err = total - ok;
  const pct = total ? Math.round((ok / total) * 100) : 0;
  const notes = Object.entries(state.comments).filter(([, v]) => v).map(([k, v]) => `- [${k}]: ${v}`).join('\n');
  const txt = `📊 RELATÓRIO CE.app TJ-SP 2027\nData/Hora: ${formatNow()}\nXP: ${state.xp} | Brains: ${state.brains} | Ofensiva: ${state.streak}\nRespondidas: ${total} | Acertos: ${ok} | Erros: ${err} (${pct}%)\nTempo: ${formatTime(timerSeconds)}${notes ? '\n\n📝 ANOTAÇÕES:\n' + notes : ''}`;
  navigator.clipboard.writeText(txt).then(() => alert('Relatório copiado!'));
}

function renderRoute() {
  const route = location.hash || '#/';
  const app = document.getElementById('app');
  if (!app) return;
  document.querySelectorAll('.bottom-nav a').forEach(a => a.classList.remove('active'));
  if (route === '#/' || route === '') {
    pauseTimer();
    document.querySelector('[data-nav="home"]')?.classList.add('active');
    app.innerHTML = renderHome();
  } else if (route === '#/trilha') {
    pauseTimer();
    document.querySelector('[data-nav="trilha"]')?.classList.add('active');
    app.innerHTML = renderTrilha();
  } else if (route === '#/decks') {
    pauseTimer();
    document.querySelector('[data-nav="decks"]')?.classList.add('active');
    app.innerHTML = renderDecks();
  } else if (route === '#/perfil') {
    pauseTimer();
    document.querySelector('[data-nav="perfil"]')?.classList.add('active');
    app.innerHTML = renderPerfil();
  } else if (route === '#/loja') {
    pauseTimer();
    app.innerHTML = renderLoja();
  } else if (route === '#/resumo') {
    pauseTimer();
    document.querySelector('[data-nav="resumo"]')?.classList.add('active');
    app.innerHTML = renderResumo();
  } else {
    app.innerHTML = renderModule(route, getDataForRoute(route), 'teoria');
  }
}

document.getElementById('btn-help')?.addEventListener('click', () => document.getElementById('modal-help')?.classList.remove('hidden'));
window.addEventListener('hashchange', renderRoute);
window.addEventListener('beforeunload', saveState);
syncStreakOnLoad();
updateTopStats();
renderRoute();
