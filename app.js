const STORAGE_KEY = 'ce_app_tjsp_2027_v1';

const DEFAULT_STATE = {
  xp: 0,
  streak: 1,
  brains: 0,
  inventory: [],
  answers: {},
  comments: {},
  highlights: {},
  sessions: [],
  lastRoute: '#/'
};

let state = loadState();
let activeColor = 'y';
let timerInterval = null;
let timerSeconds = 0;
let timerRunning = false;
let timerSubject = '';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULT_STATE, ...JSON.parse(raw) } : { ...DEFAULT_STATE };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateTopStats();
}

function updateTopStats() {
  document.getElementById('stat-xp').textContent = state.xp;
  document.getElementById('stat-streak').textContent = state.streak;
  document.getElementById('stat-brains').textContent = state.brains;
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

function startTimer(subject) {
  timerSubject = subject;
  if (timerInterval) clearInterval(timerInterval);
  timerRunning = true;
  timerInterval = setInterval(() => {
    if (timerRunning) timerSeconds++;
  }, 1000);
}

function pauseTimer() { timerRunning = false; }
function resumeTimer() { timerRunning = true; }

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}m ${String(s).padStart(2, '0')}s`;
}

function formatNow() {
  return new Date().toLocaleString('pt-BR');
}

function downloadBackup() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `ce_app_backup_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
}

function restoreBackup(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      state = { ...DEFAULT_STATE, ...data };
      saveState();
      renderRoute();
      closeModal('modal-backup');
      alert('Backup restaurado com sucesso!');
    } catch {
      alert('Arquivo JSON inválido.');
    }
  };
  reader.readAsText(file);
}

const MODULES = [
  { id: 'portugues', path: '#/portugues', title: 'Língua Portuguesa', emoji: '📘', sub: 'Crase, Concordância, Vozes' },
  { id: 'raciocinio', path: '#/raciocinio', title: 'Raciocínio Lógico', emoji: '🧠', sub: 'MANÉ, De Morgan, Sequências' },
  { id: 'informatica', path: '#/informatica', title: 'Informática', emoji: '💻', sub: 'Windows, Word, Excel' },
  { id: 'direito/cf', path: '#/direito/cf', title: 'Constituição Federal', emoji: '🏛️', sub: 'Art. 5º e Lei Seca' },
  { id: 'direito/dp', path: '#/direito/dp', title: 'Direito Penal', emoji: '⚖️', sub: 'Crimes contra a Adm.' },
  { id: 'direito/dpp', path: '#/direito/dpp', title: 'Processo Penal', emoji: '📜', sub: 'Prazos e Inquérito' },
  { id: 'direito/dpc', path: '#/direito/dpc', title: 'Processo Civil', emoji: '📑', sub: 'Atos e Prazos' },
  { id: 'direito/da', path: '#/direito/da', title: 'Direito Administrativo', emoji: '🏢', sub: 'Improbidade e Estatuto' }
];

const SHOP_ITEMS = [
  { id: 'streak_freeze', emoji: '🛡️', name: 'Bloqueio de Ofensiva', cost: 150, desc: 'Protege sua ofensiva se perder 1 dia.' },
  { id: 'skip_q', emoji: '⏭️', name: 'Pulo de Questão Difícil', cost: 40, desc: 'Registra revisão sem perder combo.' },
  { id: 'reward_break', emoji: '🎁', name: 'Vale-Pausa / Estímulo', cost: 100, desc: 'Recompensa pessoal desbloqueada.' },
  { id: 'gold_deck', emoji: '🎨', name: 'Borda Dourada no Deck', cost: 80, desc: 'Destaque visual nos flashcards.' }
];

function getDataForRoute(route) {
  if (route.startsWith('#/portugues')) return window.DATA_PORTUGUES;
  if (route.startsWith('#/raciocinio')) return window.DATA_RL;
  if (route.startsWith('#/informatica')) return window.DATA_INFORMATICA;
  if (route === '#/direito/cf') return window.DATA_DIREITO_CF;
  if (route.startsWith('#/direito/')) return window.DATA_DIREITO_DP;
  return null;
}

function renderHome() {
  return `
    <h2>Central de Estudos TJ-SP 2027</h2>
    <p class="muted">Escolha uma matéria ou continue de onde parou.</p>
    <div class="btn-row">
      <a class="btn primary" href="${state.lastRoute || '#/portugues'}">▶️ Continuar</a>
      <a class="btn secondary" href="#/decks">🃏 Deck de Erros (${(window.DATA_DECKS || []).length})</a>
    </div>
    <div class="grid">
      ${MODULES.map(m => `
        <a class="card" href="${m.path}">
          <span class="emoji">${m.emoji}</span>
          <strong>${m.title}</strong>
          <div class="sub">${m.sub}</div>
        </a>
      `).join('')}
    </div>
  `;
}

function renderModule(route, data, activeTab = 'teoria') {
  if (!data) return renderHome();
  state.lastRoute = route;
  saveState();
  startTimer(data.title);

  return `
    <h2>${data.emoji} ${data.title}</h2>
    <div class="tabs">
      <button class="tab-btn ${activeTab === 'teoria' ? 'active' : ''}" onclick="switchTab('${route}', 'teoria')">📖 Teoria & Lei Seca</button>
      <button class="tab-btn ${activeTab === 'ritmo' ? 'active' : ''}" onclick="switchTab('${route}', 'ritmo')">⚡ Ritmo (2 alt)</button>
      <button class="tab-btn ${activeTab === 'foco' ? 'active' : ''}" onclick="switchTab('${route}', 'foco')">🎯 Foco (5 alt)</button>
      <button class="tab-btn ${activeTab === 'simulado' ? 'active' : ''}" onclick="switchTab('${route}', 'simulado')">🏛️ Simulado</button>
    </div>
    <div id="module-body">
      ${activeTab === 'teoria' ? renderTeoria(data) : ''}
      ${activeTab === 'ritmo' ? renderQuestions(data.ritmo || [], 'ritmo', 2) : ''}
      ${activeTab === 'foco' ? renderQuestions(data.foco || [], 'foco', 5) : ''}
      ${activeTab === 'simulado' ? renderQuestions(data.simulado || [], 'simulado', 8) : ''}
    </div>
  `;
}

function switchTab(route, tab) {
  const data = getDataForRoute(route);
  document.getElementById('app').innerHTML = renderModule(route, data, tab);
}

function renderTeoria(data) {
  const lines = data.leiSeca || [];
  return `
    <div class="q-card">
      <h3>Micro-resumo</h3>
      <p class="muted">${data.resumo || 'Em breve.'}</p>
    </div>
    <div class="lei-seca">
      <details open>
        <summary>📜 Abrir Lei Seca (clique na linha para grifar)</summary>
        <div class="hl-toolbar">
          <button class="hl-btn hl-yellow" onclick="activeColor='y'">Regra</button>
          <button class="hl-btn hl-red" onclick="activeColor='r'">Pegadinha</button>
          <button class="hl-btn hl-green" onclick="activeColor='g'">Prazo</button>
          <button class="hl-btn hl-clear" onclick="activeColor=''">Limpar</button>
        </div>
        ${lines.map(item => {
          const c = state.highlights[item.id] || '';
          const cls = c ? `hl-${c}` : '';
          return `<div class="law-line ${cls}" onclick="toggleHighlight('${item.id}', this)">${item.text}</div>`;
        }).join('')}
      </details>
    </div>
  `;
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
  if (!list.length) return `<p class="muted">Sem questões neste modo ainda. Adicione no arquivo <code>data/</code>.</p>`;
  return list.map((q, idx) => {
    const saved = state.answers[q.id];
    const comment = state.comments[q.id] || '';
    const pauseBanner = (mode === 'simulado' && idx > 0 && idx % 5 === 0)
      ? `<div class="exp-box">⏸️ Checkpoint: você chegou à questão ${idx + 1}. Faça uma pausa rápida se precisar!</div>` : '';
    return `
      ${pauseBanner}
      <div class="q-card" id="q-${q.id}">
        <div class="q-head">
          <span>${q.id} • ${q.tema || mode.toUpperCase()}</span>
          <span>+${brainReward} 🧠</span>
        </div>
        <p>${q.enunciado}</p>
        <div class="q-opts">
          ${q.opcoes.map((op, i) => {
            let cls = '';
            if (saved !== undefined) {
              if (i === q.correta) cls = 'correct';
              else if (i === saved) cls = 'wrong';
            }
            return `<button class="opt-btn ${cls}" onclick="answerQuestion('${q.id}', ${i}, ${q.correta}, ${brainReward}, '${q.tema || mode}')">${op}</button>`;
          }).join('')}
        </div>
        <div class="q-actions">
          ${saved !== undefined ? `<button class="btn secondary" onclick="toggleExp('${q.id}')">💡 Ver/Ocultar explicação</button>` : ''}
          <button class="btn secondary" onclick="toggleComment('${q.id}')">💬 Dúvida / Comentário</button>
        </div>
        <div id="exp-${q.id}" class="exp-box" style="display:none">${q.explicacao || ''}</div>
        <div id="cmt-${q.id}" class="comment-box">
          <textarea id="txt-${q.id}" placeholder="Anote sua dúvida (o cronômetro pausa enquanto edita)...">${comment}</textarea>
          <button class="btn primary" style="margin-top:6px" onclick="saveComment('${q.id}')">Salvar anotação</button>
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
    if (exp) exp.style.display = 'block';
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
      ${MODULES.map(m => `<a class="card" href="${m.path}"><strong>${m.emoji} ${m.title}</strong><div class="sub">${m.sub}</div></a>`).join('')}
    </div>
  `;
}

function renderDecks() {
  const cards = window.DATA_DECKS || [];
  return `
    <h2>🃏 Deck de Erros & Recorrência</h2>
    <p class="muted">${cards.length} cartas carregadas (Armadilha = pegadinha | Magia = macete).</p>
    ${cards.map(c => `
      <div class="flashcard">
        <div style="margin-bottom:6px">
          <span class="badge ${c.raridade === 'Ultra Rara' ? 'badge-ultra' : 'badge-rara'}">${c.raridade}</span>
          <span class="badge ${c.tipo === 'Armadilha' ? 'badge-armadilha' : 'badge-magia'}">${c.tipo}</span>
          <span class="muted">${c.id} • ${c.materia}</span>
        </div>
        <strong>${c.titulo}</strong>
        <p class="muted" style="margin-top:4px">${c.regra}</p>
      </div>
    `).join('')}
  `;
}

function renderLoja() {
  return `
    <h2>🛒 Loja de 🧠 Brains</h2>
    <p class="muted">Saldo atual: <b>${state.brains} 🧠</b></p>
    <div class="grid">
      ${SHOP_ITEMS.map(it => `
        <div class="card">
          <span class="emoji">${it.emoji}</span>
          <strong>${it.name}</strong>
          <div class="sub">${it.desc}</div>
          <button class="btn primary" style="margin-top:8px;width:100%" onclick="buyItem('${it.id}', ${it.cost})">Comprar (${it.cost} 🧠)</button>
        </div>
      `).join('')}
    </div>
    <h3 style="margin-top:16px">Inventário</h3>
    <p class="muted">${state.inventory.length ? state.inventory.join(', ') : 'Nenhum item comprado ainda.'}</p>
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
    <h2>📊 Resumo & Exportação</h2>
    <div class="q-card">
      <p><b>Respondidas:</b> ${total} | <b>Acertos:</b> ${ok} | <b>Erros:</b> ${err} (${pct}%)</p>
      <p><b>XP:</b> ${state.xp} | <b>Brains:</b> ${state.brains} 🧠 | <b>Tempo:</b> ${formatTime(timerSeconds)}</p>
      <button class="btn primary" style="margin-top:8px" onclick="copyReport()">📋 Copiar Relatório para Planilha</button>
    </div>
    <h3>Histórico</h3>
    ${state.sessions.slice(-15).reverse().map(s => `
      <div class="q-card" style="padding:10px;font-size:0.85rem">
        ${s.ok ? '✅' : '❌'} <b>${s.id}</b> (${s.materia}) — ${s.dt}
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
  document.querySelectorAll('.bottom-nav a').forEach(a => a.classList.remove('active'));
  if (route === '#/' || route === '') {
    document.querySelector('[data-nav="home"]').classList.add('active');
    app.innerHTML = renderHome();
  } else if (route === '#/trilha') {
    document.querySelector('[data-nav="trilha"]').classList.add('active');
    app.innerHTML = renderTrilha();
  } else if (route === '#/decks') {
    document.querySelector('[data-nav="decks"]').classList.add('active');
    app.innerHTML = renderDecks();
  } else if (route === '#/loja') {
    document.querySelector('[data-nav="loja"]').classList.add('active');
    app.innerHTML = renderLoja();
  } else if (route === '#/resumo') {
    document.querySelector('[data-nav="resumo"]').classList.add('active');
    app.innerHTML = renderResumo();
  } else {
    app.innerHTML = renderModule(route, getDataForRoute(route), 'teoria');
  }
}

document.getElementById('btn-help').onclick = () => document.getElementById('modal-help').classList.remove('hidden');
document.getElementById('btn-backup').onclick = () => document.getElementById('modal-backup').classList.remove('hidden');
window.addEventListener('hashchange', renderRoute);
updateTopStats();
renderRoute();
