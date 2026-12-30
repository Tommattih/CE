// app.js — Central de Estudos TJSP (CE.app v4 Consolidado e Compatível)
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
  hlLocked: true,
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
let activeModuleTab = 'teoria';
let selectedDeckFilter = 'all';
let deckIndex = 0;
let deckFlipped = false;

const AVATAR_PATHS = {
  fase1: 'assets/avatars/fase1.jpg?v=5',
  fase2: 'assets/avatars/fase2.jpg?v=5',
  fase3: 'assets/avatars/fase3.jpg?v=5',
  fase4: 'assets/avatars/fase4.jpg?v=5'
};

const LEVELS = [
  { fase: 1, nome: 'Fase 1 — Base do Edital', minXp: 0, maxXp: 249, avatar: AVATAR_PATHS.fase1 },
  { fase: 2, nome: 'Fase 2 — Consolidação', minXp: 250, maxXp: 599, avatar: AVATAR_PATHS.fase2 },
  { fase: 3, nome: 'Fase 3 — Ritmo de Prova', minXp: 600, maxXp: 1199, avatar: AVATAR_PATHS.fase3 },
  { fase: 4, nome: 'Fase 4 — Modo Aprovação', minXp: 1200, maxXp: 99999, avatar: AVATAR_PATHS.fase4 }
];

function getLevelInfo(xp) {
  const val = Math.max(0, Number(xp) || 0);
  let current = LEVELS[0];
  for (const lvl of LEVELS) {
    if (val >= lvl.minXp) current = lvl;
  }
  const next = LEVELS.find(l => l.fase === current.fase + 1);
  const pct = next ? Math.min(100, Math.round(((val - current.minXp) / (next.minXp - current.minXp)) * 100)) : 100;
  return { ...current, nextXp: next ? next.minXp : current.minXp, pct };
}

const MODULES = [
  { id: 'portugues', sigla: 'PT', path: '#/portugues', title: 'Língua Portuguesa', emoji: '📘', sub: 'Crase, Concordância, Vozes', dataKeys: ['DATA_PORTUGUES'], deckKey: null },
  { id: 'raciocinio', sigla: 'RLM', path: '#/raciocinio', title: 'Raciocínio Lógico', emoji: '🧠', sub: 'MANÉ, De Morgan, Sequências', dataKeys: ['DATA_RL', 'DATA_RACIOCINIO'], deckKey: null },
  { id: 'informatica', sigla: 'INF', path: '#/informatica', title: 'Informática', emoji: '💻', sub: 'Windows, Word, Excel', dataKeys: ['DATA_INFORMATICA'], deckKey: null },
  { id: 'direito/cf', sigla: 'CF', path: '#/direito/cf', title: 'Constituição Federal', emoji: '🏛️', sub: 'Art. 5º ao 16, 37–41, 92–135', dataKeys: ['DATA_DIREITO_CF', 'DATA_CF'], deckKey: 'cf' },
  { id: 'direito/dp', sigla: 'DP', path: '#/direito/dp', title: 'Direito Penal', emoji: '⚖️', sub: 'Crimes contra a Adm. e Justiça', dataKeys: ['DATA_DIREITO_DP', 'DATA_DP'], deckKey: 'dp' },
  { id: 'direito/dpp', sigla: 'DPP', path: '#/direito/dpp', title: 'Processo Penal', emoji: '📜', sub: 'Prazos, Inquérito e JECRIM', dataKeys: ['DATA_DIREITO_DPP', 'DATA_DPP'], deckKey: 'dpp' },
  { id: 'direito/dpc', sigla: 'DPC', path: '#/direito/dpc', title: 'Processo Civil', emoji: '📑', sub: 'Atos, Prazos, JEC e JEFP', dataKeys: ['DATA_DIREITO_DPC', 'DATA_DPC'], deckKey: 'dpc' },
  { id: 'direito/da', sigla: 'ADM', path: '#/direito/da', title: 'Direito Administrativo', emoji: '🏢', sub: 'Improbidade e Lei 10.261/68', dataKeys: ['DATA_DIREITO_ADM', 'DATA_ADM'], deckKey: 'adm' }
];

const SHOP_ITEMS = [
  { id: 'shield', nome: 'Escudo de Ofensiva', custo: 30, desc: 'Protege sua sequência por 1 dia sem estudo.' },
  { id: 'focus-boost', nome: 'Café Extra (XP +25)', custo: 20, desc: 'Bônus imediato de XP para destravar fase.' },
  { id: 'ink-pack', nome: 'Estojo Marca-Texto', custo: 15, desc: 'Desbloqueia revisão rápida de destaques.' }
];

function todayKey() { return new Date().toISOString().slice(0, 10); }
function formatTime(sec) {
  const s = Math.max(0, Number(sec) || 0);
  return `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s`;
}
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      ...DEFAULT_STATE,
      ...parsed,
      hlLocked: parsed.hlLocked !== undefined ? Boolean(parsed.hlLocked) : true,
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
  if (status) status.textContent = timerRunning ? `Rodando (${timerSubject || 'questões'})` : 'Pausado';
}

function resolveModuleData(mod) {
  for (const key of mod.dataKeys || []) {
    const raw = window[key];
    if (raw && typeof raw === 'object') {
      const ritmo = Array.isArray(raw.ritmo) ? raw.ritmo : [];
      const foco = Array.isArray(raw.foco) ? raw.foco : [];
      const simulado = Array.isArray(raw.simulado) ? raw.simulado : [];
      const questoes = Array.isArray(raw.questoes)
        ? raw.questoes
        : [...ritmo, ...foco, ...simulado];
      return {
        ...raw,
        teoria: Array.isArray(raw.teoria) ? raw.teoria : [],
        leiSeca: Array.isArray(raw.leiSeca) ? raw.leiSeca : [],
        ritmo,
        foco,
        simulado,
        questoes
      };
    }
  }
  return { teoria: [], leiSeca: [], ritmo: [], foco: [], simulado: [], questoes: [] };
}

function getAllDecks() {
  if (typeof window.getAllDeckRoutes === 'function') {
    const routes = window.getAllDeckRoutes();
    if (Array.isArray(routes) && routes.length) return routes;
  }
  const fallback = [];
  const map = {
    cf: window.DECK_CF,
    adm: window.DECK_ADM,
    dp: window.DECK_DP,
    dpc: window.DECK_DPC,
    dpp: window.DECK_DPP,
    mudancas: window.DECK_MUDANCAS || (window.DECK_ROUTES && window.DECK_ROUTES.mudancas)
  };
  for (const [key, d] of Object.entries(map)) {
    if (d && Array.isArray(d.cards)) {
      fallback.push({ key, sigla: d.sigla || key.toUpperCase(), nome: d.nome || key, cards: d.cards });
    }
  }
  return fallback;
}

function registerSession(mode, subject, deltaXp, deltaBrains) {
  state.xp = Math.max(0, Number(state.xp || 0) + (deltaXp || 0));
  state.brains = Math.max(0, Number(state.brains || 0) + (deltaBrains || 0));
  state.sessions.unshift({
    id: Date.now(),
    date: new Date().toLocaleString('pt-BR'),
    mode,
    subject,
    xp: deltaXp || 0,
    brains: deltaBrains || 0
  });
  if (state.sessions.length > 200) state.sessions.length = 200;
  saveState();
}

function answerQuestion(qid, chosenIdx, correctIdx, subject) {
  const isFirst = !Object.prototype.hasOwnProperty.call(state.answers, qid);
  const ok = Number(chosenIdx) === Number(correctIdx);
  state.answers[qid] = { chosen: chosenIdx, correct: correctIdx, ok, at: Date.now() };
  if (isFirst) {
    registerSession(activeModuleTab, subject, ok ? 15 : 5, ok ? 2 : 0);
  } else {
    saveState();
  }
  renderRoute();
}

function toggleHighlight(key, idx) {
  if (state.hlLocked) return;
  const map = state.highlights[key] || {};
  if (map[idx] === activeColor) {
    delete map[idx];
  } else {
    map[idx] = activeColor;
  }
  state.highlights[key] = map;
  saveState();
  renderRoute();
}

function saveComment(key, text) {
  pauseTimer();
  state.comments[key] = String(text || '').trim();
  saveState();
  renderRoute();
}

function buyShopItem(itemId) {
  const item = SHOP_ITEMS.find(i => i.id === itemId);
  if (!item || state.brains < item.custo) return;
  state.brains -= item.custo;
  state.inventory.push({ id: item.id, nome: item.nome, at: new Date().toLocaleString('pt-BR') });
  if (item.id === 'focus-boost') state.xp += 25;
  saveState();
  renderRoute();
}

function exportJson() {
  const payload = JSON.stringify({ exportedAt: new Date().toISOString(), state }, null, 2);
  const blob = new Blob([payload], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ce-app-backup-${todayKey()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function importJson(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || '{}'));
      const incoming = parsed.state && typeof parsed.state === 'object' ? parsed.state : parsed;
      state = {
        ...DEFAULT_STATE,
        ...incoming,
        hlLocked: incoming.hlLocked !== undefined ? Boolean(incoming.hlLocked) : true,
        inventory: Array.isArray(incoming.inventory) ? incoming.inventory : [],
        answers: incoming.answers && typeof incoming.answers === 'object' ? incoming.answers : {},
        comments: incoming.comments && typeof incoming.comments === 'object' ? incoming.comments : {},
        highlights: incoming.highlights && typeof incoming.highlights === 'object' ? incoming.highlights : {},
        sessions: Array.isArray(incoming.sessions) ? incoming.sessions : []
      };
      timerSeconds = Number(state.elapsedSeconds) || 0;
      saveState();
      renderRoute();
    } catch {
      alert('Arquivo JSON inválido.');
    }
  };
  reader.readAsText(file);
}

function buildReportText() {
  const lvl = getLevelInfo(state.xp);
  const answers = Object.values(state.answers || {});
  const total = answers.length;
  const hits = answers.filter(a => a.ok).length;
  const acc = total ? Math.round((hits / total) * 100) : 0;
  return [
    `CE.app — Resumo (${new Date().toLocaleDateString('pt-BR')})`,
    `Fase: ${lvl.nome} | XP: ${state.xp} | Ofensiva: ${state.streak}d | Brains: ${state.brains}`,
    `Questões: ${hits}/${total} (${acc}%) | Tempo acumulado: ${formatTime(timerSeconds)}`
  ].join('\n');
}

function renderHome(app) {
  const lvl = getLevelInfo(state.xp);
  const answers = Object.values(state.answers || {});
  const total = answers.length;
  const hits = answers.filter(a => a.ok).length;
  const acc = total ? Math.round((hits / total) * 100) : 0;

  app.innerHTML = `
    <section class="card hero-card">
      <div>
        <span class="badge">${escapeHtml(lvl.nome)}</span>
        <h2>Central de Estudos — CE.app</h2>
        <p class="muted">XP ${state.xp} / ${lvl.nextXp} (${lvl.pct}%) • Precisão: ${acc}% (${hits}/${total}) • Tempo: ${formatTime(timerSeconds)}</p>
      </div>
      <img src="${lvl.avatar}" alt="${escapeHtml(lvl.nome)}" class="avatar-lg" />
    </section>
    <section class="grid-modules">
      ${MODULES.map(m => {
        const data = resolveModuleData(m);
        const count = data.questoes.length;
        return `
          <a href="${m.path}" class="card module-card">
            <div class="module-top"><span>${m.emoji} <b>${m.sigla}</b></span><span class="pill">${count}q</span></div>
            <div class="module-title">${escapeHtml(m.title)}</div>
            <div class="muted small">${escapeHtml(m.sub)}</div>
          </a>
        `;
      }).join('')}
    </section>
  `;
}

function renderTrilha(app) {
  app.innerHTML = `
    <section class="card">
      <h2>Trilha de Estudos</h2>
      <div class="trilha-list">
        ${MODULES.map(m => {
          const data = resolveModuleData(m);
          const qList = data.questoes;
          const done = qList.filter(q => state.answers[q.id || `${m.id}-${qList.indexOf(q)}`]).length;
          const pct = qList.length ? Math.round((done / qList.length) * 100) : 0;
          return `
            <a href="${m.path}" class="trilha-item">
              <div><b>${m.emoji} ${escapeHtml(m.title)}</b><div class="muted small">${done}/${qList.length} respondidas</div></div>
              <span class="pill">${pct}%</span>
            </a>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

function renderModule(app, mod) {
  const data = resolveModuleData(mod);
  const tabQuestions = activeModuleTab === 'ritmo'
    ? data.ritmo
    : activeModuleTab === 'foco'
      ? data.foco
      : activeModuleTab === 'simulado'
        ? (data.simulado.length ? data.simulado : data.questoes)
        : [];
  const hlKey = `hl:${mod.id}`;
  const commentKey = `cmt:${mod.id}`;
  const hlMap = state.highlights[hlKey] || {};

  app.innerHTML = `
    <section class="card">
      <div class="module-header">
        <div>
          <h2>${mod.emoji} ${escapeHtml(mod.title)}</h2>
          <p class="muted small">${escapeHtml(mod.sub)}</p>
        </div>
        <div class="timer-box">
          <b id="live-timer">${formatTime(timerSeconds)}</b>
          <span id="timer-status" class="muted small">${timerRunning ? 'Rodando' : 'Pausado'}</span>
          <button type="button" class="btn sm" id="btn-timer-toggle">${timerRunning ? 'Pausar' : 'Iniciar'}</button>
        </div>
      </div>
      <div class="tabs">
        ${['teoria', 'lei', 'ritmo', 'foco', 'simulado'].map(t => `
          <button type="button" class="tab ${activeModuleTab === t ? 'active' : ''}" data-tab="${t}">${t.toUpperCase()}</button>
        `).join('')}
      </div>
    </section>

    ${activeModuleTab === 'teoria' ? `
      <section class="card">
        <h3>Teoria Essencial</h3>
        ${(data.teoria || []).length ? data.teoria.map(item => `
          <article class="block">
            <h4>${escapeHtml(item.titulo || item.topico || 'Tópico')}</h4>
            <p>${escapeHtml(item.resumo || item.texto || '')}</p>
          </article>
        `).join('') : '<p class="muted">Sem tópicos teóricos cadastrados neste módulo.</p>'}
      </section>
    ` : ''}

    ${activeModuleTab === 'lei' ? `
      <section class="card">
        <div class="row-between">
          <h3>Lei Seca</h3>
          <div class="hl-toolbar">
            <button type="button" class="btn sm" id="btn-hl-lock">${state.hlLocked ? '🔒 Destravar marca-texto' : '🔓 Travar marca-texto'}</button>
            ${['y', 'g', 'b', 'p'].map(c => `<button type="button" class="color-dot hl-${c} ${activeColor === c ? 'selected' : ''}" data-color="${c}"></button>`).join('')}
          </div>
        </div>
        ${(data.leiSeca || []).length ? data.leiSeca.map((line, i) => {
          const text = typeof line === 'string' ? line : (line.texto || line.artigo || '');
          const hlClass = hlMap[i] ? `hl-${hlMap[i]}` : '';
          return `<p class="lei-line ${hlClass} ${state.hlLocked ? 'locked' : ''}" data-hl-idx="${i}">${escapeHtml(text)}</p>`;
        }).join('') : '<p class="muted">Sem dispositivos de Lei Seca cadastrados.</p>'}
      </section>
    ` : ''}

    ${['ritmo', 'foco', 'simulado'].includes(activeModuleTab) ? `
      <section class="card">
        <h3>Questões — ${activeModuleTab.toUpperCase()}</h3>
        ${tabQuestions.length ? tabQuestions.map((q, idx) => {
          const qid = q.id || `${mod.id}-${activeModuleTab}-${idx}`;
          const saved = state.answers[qid];
          const opts = Array.isArray(q.alternativas) ? q.alternativas : (Array.isArray(q.opcoes) ? q.opcoes : []);
          const correct = Number(q.gabarito ?? q.correta ?? 0);
          return `
            <article class="question-card">
              <p><b>${idx + 1}.</b> ${escapeHtml(q.enunciado || q.pergunta || '')}</p>
              <div class="opts">
                ${opts.map((opt, oi) => {
                  const cls = saved ? (oi === correct ? 'ok' : (oi === saved.chosen ? 'err' : '')) : '';
                  return `<button type="button" class="opt-btn ${cls}" data-qid="${escapeHtml(qid)}" data-chosen="${oi}" data-correct="${correct}">${escapeHtml(opt)}</button>`;
                }).join('')}
              </div>
              ${saved && q.comentario ? `<p class="muted small">💬 ${escapeHtml(q.comentario)}</p>` : ''}
            </article>
          `;
        }).join('') : '<p class="muted">Nenhuma questão cadastrada nesta aba.</p>'}
      </section>
    ` : ''}

    <section class="card">
      <h3>💬 Dúvida / Anotação (pausa o cronômetro)</h3>
      <textarea id="comment-box" rows="3" placeholder="Escreva sua dúvida ou mnemônico...">${escapeHtml(state.comments[commentKey] || '')}</textarea>
      <button type="button" class="btn sm" id="btn-save-comment">Salvar anotação</button>
    </section>
  `;

  document.getElementById('btn-timer-toggle')?.addEventListener('click', () => {
    if (timerRunning) pauseTimer();
    else startTimer(mod.sigla);
  });

  app.querySelectorAll('[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeModuleTab = btn.getAttribute('data-tab') || 'teoria';
      if (['ritmo', 'foco', 'simulado'].includes(activeModuleTab)) startTimer(mod.sigla);
      else pauseTimer();
      renderRoute();
    });
  });

  document.getElementById('btn-hl-lock')?.addEventListener('click', () => {
    state.hlLocked = !state.hlLocked;
    saveState();
    renderRoute();
  });

  app.querySelectorAll('[data-color]').forEach(dot => {
    dot.addEventListener('click', () => {
      activeColor = dot.getAttribute('data-color') || 'y';
      renderRoute();
    });
  });

  app.querySelectorAll('[data-hl-idx]').forEach(el => {
    el.addEventListener('click', () => {
      const idx = Number(el.getAttribute('data-hl-idx'));
      toggleHighlight(hlKey, idx);
    });
  });

  app.querySelectorAll('.opt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      answerQuestion(
        btn.getAttribute('data-qid'),
        Number(btn.getAttribute('data-chosen')),
        Number(btn.getAttribute('data-correct')),
        mod.sigla
      );
    });
  });

  document.getElementById('btn-save-comment')?.addEventListener('click', () => {
    const val = document.getElementById('comment-box')?.value || '';
    saveComment(commentKey, val);
  });
}

function renderDecks(app) {
  const decks = getAllDecks();
  const filtered = selectedDeckFilter === 'all'
    ? decks.flatMap(d => (d.cards || []).map(c => ({ ...c, _sigla: d.sigla, _nome: d.nome })))
    : (decks.find(d => d.key === selectedDeckFilter)?.cards || []).map(c => ({ ...c, _sigla: selectedDeckFilter.toUpperCase() }));

  if (deckIndex >= filtered.length) deckIndex = 0;
  const current = filtered[deckIndex];

  app.innerHTML = `
    <section class="card">
      <h2>Decks de Lei Seca</h2>
      <div class="tabs">
        <button type="button" class="tab ${selectedDeckFilter === 'all' ? 'active' : ''}" data-deck="all">Todos</button>
        ${decks.map(d => `<button type="button" class="tab ${selectedDeckFilter === d.key ? 'active' : ''}" data-deck="${d.key}">${escapeHtml(d.sigla)}</button>`).join('')}
      </div>
      ${current ? `
        <div class="flashcard ${deckFlipped ? 'flipped' : ''}" id="flashcard">
          <div class="badge">${escapeHtml(current._sigla || '')} • ${escapeHtml(current.artigo || '')}</div>
          <p>${escapeHtml(deckFlipped ? (current.regra || current.exemplo || '') : (current.leiSeca || ''))}</p>
          ${deckFlipped && current.exemplo ? `<p class="muted small">Ex.: ${escapeHtml(current.exemplo)}</p>` : ''}
        </div>
        <div class="row-gap">
          <button type="button" class="btn" id="btn-prev-card">Anterior</button>
          <button type="button" class="btn primary" id="btn-flip-card">${deckFlipped ? 'Ver Lei Seca' : 'Virar Card'}</button>
          <button type="button" class="btn" id="btn-next-card">Próximo</button>
        </div>
      ` : '<p class="muted">Nenhum card encontrado.</p>'}
    </section>
  `;

  app.querySelectorAll('[data-deck]').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedDeckFilter = btn.getAttribute('data-deck') || 'all';
      deckIndex = 0;
      deckFlipped = false;
      renderRoute();
    });
  });
  document.getElementById('btn-flip-card')?.addEventListener('click', () => { deckFlipped = !deckFlipped; renderRoute(); });
  document.getElementById('btn-prev-card')?.addEventListener('click', () => { deckIndex = (deckIndex - 1 + filtered.length) % filtered.length; deckFlipped = false; renderRoute(); });
  document.getElementById('btn-next-card')?.addEventListener('click', () => { deckIndex = (deckIndex + 1) % filtered.length; deckFlipped = false; renderRoute(); });
}

function renderErros(app) {
  if (window.CadernoErros && typeof window.CadernoErros.render === 'function') {
    window.CadernoErros.render(app);
    return;
  }
  app.innerHTML = '<section class="card"><h2>Caderno de Erros</h2><p class="muted">Módulo indisponível.</p></section>';
}

function renderPerfil(app) {
  const lvl = getLevelInfo(state.xp);
  app.innerHTML = `
    <section class="card hero-card">
      <div>
        <h2>Perfil e Fases</h2>
        <p>${escapeHtml(lvl.nome)} • XP: ${state.xp} • Brains: ${state.brains}</p>
        <p class="muted small">Itens no inventário: ${state.inventory.length}</p>
      </div>
      <img src="${lvl.avatar}" alt="${escapeHtml(lvl.nome)}" class="avatar-lg" />
    </section>
    <section class="card">
      <h3>Loja de Brains</h3>
      <div class="shop-grid">
        ${SHOP_ITEMS.map(item => `
          <div class="shop-item">
            <b>${escapeHtml(item.nome)}</b>
            <p class="muted small">${escapeHtml(item.desc)}</p>
            <button type="button" class="btn sm primary" data-buy="${item.id}" ${state.brains < item.custo ? 'disabled' : ''}>Comprar (${item.custo} 🧠)</button>
          </div>
        `).join('')}
      </div>
    </section>
  `;
  app.querySelectorAll('[data-buy]').forEach(btn => {
    btn.addEventListener('click', () => buyShopItem(btn.getAttribute('data-buy')));
  });
}

function renderResumo(app) {
  const report = buildReportText();
  app.innerHTML = `
    <section class="card">
      <h2>Resumo e Backup</h2>
      <textarea id="report-text" rows="5" readonly>${escapeHtml(report)}</textarea>
      <div class="row-gap">
        <button type="button" class="btn" id="btn-copy-report">Copiar relatório</button>
        <button type="button" class="btn primary" id="btn-export-json">Exportar JSON</button>
        <label class="btn">Restaurar JSON <input type="file" id="input-import-json" accept="application/json" hidden /></label>
      </div>
    </section>
  `;
  document.getElementById('btn-copy-report')?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(report); alert('Relatório copiado.'); }
    catch { alert('Não foi possível copiar automaticamente.'); }
  });
  document.getElementById('btn-export-json')?.addEventListener('click', exportJson);
  document.getElementById('input-import-json')?.addEventListener('change', e => importJson(e.target.files?.[0]));
}

function renderRoute() {
  const hash = window.location.hash || '#/';
  state.lastRoute = hash;
  saveState();

  const app = document.getElementById('app');
  if (!app) return;

  const navKey = hash === '#/' ? 'home'
    : hash.startsWith('#/trilha') ? 'trilha'
    : hash.startsWith('#/decks') ? 'decks'
    : hash.startsWith('#/erros') ? 'erros'
    : hash.startsWith('#/perfil') ? 'perfil'
    : hash.startsWith('#/resumo') ? 'resumo'
    : 'module';

  document.querySelectorAll('.bottom-nav a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('data-nav') === navKey);
  });

  if (hash === '#/' || hash === '') renderHome(app);
  else if (hash.startsWith('#/trilha')) renderTrilha(app);
  else if (hash.startsWith('#/decks')) renderDecks(app);
  else if (hash.startsWith('#/erros')) renderErros(app);
  else if (hash.startsWith('#/perfil')) renderPerfil(app);
  else if (hash.startsWith('#/resumo')) renderResumo(app);
  else {
    const mod = MODULES.find(m => hash.startsWith(m.path)) || MODULES[0];
    renderModule(app, mod);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  updateTopStats();
  document.getElementById('brand-home')?.addEventListener('click', () => { window.location.hash = '#/'; });
  document.getElementById('btn-brains')?.addEventListener('click', () => { window.location.hash = '#/perfil'; });
  const modal = document.getElementById('modal-help');
  document.getElementById('btn-help')?.addEventListener('click', () => modal?.classList.remove('hidden'));
  document.getElementById('btn-close-help')?.addEventListener('click', () => modal?.classList.add('hidden'));
  window.addEventListener('hashchange', renderRoute);
  renderRoute();
});
