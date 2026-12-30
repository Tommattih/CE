// caderno-erros-module.js — Tela de Revisão de Erros (CE.app TJ-SP 2027)
// Persiste progresso em localStorage próprio (ce_app_caderno_erros_v1).

(function () {
  const CE_KEY = 'ce_app_caderno_erros_v1';
  let ceState = loadCeState();
  let filterStatus = 'all';
  let filterSubject = 'ALL';

  function loadCeState() {
    try {
      const raw = localStorage.getItem(CE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return { progress: parsed.progress && typeof parsed.progress === 'object' ? parsed.progress : {} };
    } catch {
      return { progress: {} };
    }
  }

  function saveCeState() {
    try { localStorage.setItem(CE_KEY, JSON.stringify(ceState)); } catch {}
  }

  function getErrProgress(errId) {
    if (!ceState.progress[errId]) {
      ceState.progress[errId] = { answers: {}, comment: '', updatedAt: '' };
    }
    return ceState.progress[errId];
  }

  function computeStatus(item) {
    const p = getErrProgress(item.id);
    const totalVars = (item.variacoes || []).length || 3;
    let acertos = 0, respondidas = 0;
    (item.variacoes || []).forEach((v, idx) => {
      if (p.answers[idx] !== undefined) {
        respondidas++;
        if (p.answers[idx] === v.correta) acertos++;
      }
    });
    if (acertos === totalVars && totalVars > 0) {
      return { code: 'reforcado', label: '✅ Reforçado', acertos, respondidas, totalVars };
    }
    if (respondidas > 0) {
      return { code: 'reforco', label: `🔄 Em reforço (${acertos}/${totalVars})`, acertos, respondidas, totalVars };
    }
    return {
      code: item.tipoInicial === 'deslize' ? 'deslize' : 'lacuna',
      label: item.tipoInicial === 'deslize' ? '⚡ Deslize' : '🧩 Lacuna',
      acertos, respondidas, totalVars
    };
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderErrorBlock(item) {
    const p = getErrProgress(item.id);
    const st = computeStatus(item);
    const dotsHtml = (item.variacoes || []).map((v, idx) => {
      const ans = p.answers[idx];
      let cls = '';
      if (ans !== undefined) cls = ans === v.correta ? 'ok' : 'wrong';
      return `<span class="ce-dot ${cls}" title="Variação ${idx + 1}"></span>`;
    }).join('');

    return `
      <article class="ce-err-block ${st.code === 'reforcado' ? 'is-reforcado' : ''}" id="ce-err-${esc(item.id)}">
        <div class="ce-err-head">
          <div class="ce-err-title">[${esc(item.id)}] ${esc(item.tema)}</div>
          <div class="ce-err-badges">
            <span class="ce-progress-dots">${dotsHtml}</span>
            <span class="ce-badge ${st.code}">${esc(st.label)}</span>
          </div>
        </div>

        <details class="ce-apoio-details">
          <summary>📌 Material de apoio compacto (clique para abrir)</summary>
          <div class="ce-apoio-grid">
            <div><strong>Micro-regra:</strong> ${esc(item.apoio.microRegra)}</div>
            <div><strong>Gatilho:</strong> ${esc(item.apoio.gatilho)}</div>
            <div><strong>Contraste:</strong> ${esc(item.apoio.contraste)}</div>
            ${item.notaOriginal ? `<div class="muted"><strong>Nota:</strong> "${esc(item.notaOriginal)}"</div>` : ''}
          </div>
        </details>

        <div class="ce-var-track">
          ${(item.variacoes || []).map((v, idx) => {
            const saved = p.answers[idx];
            const isAns = saved !== undefined;
            const isOk = isAns && saved === v.correta;
            return `
              <div class="ce-var-card ${isAns ? (isOk ? 'var-ok' : 'var-wrong') : ''}">
                <div class="ce-var-head">
                  <span>${esc(v.label)}</span>
                  <span>${isAns ? (isOk ? '✅ Acerto' : '❌ Erro') : 'Pendente'}</span>
                </div>
                <p class="ce-var-enunc">${esc(v.enunciado)}</p>
                <div class="ce-var-opts">
                  ${(v.opcoes || []).map((op, oi) => {
                    let oCls = '';
                    if (isAns) {
                      if (oi === v.correta) oCls = 'correct';
                      else if (oi === saved) oCls = 'wrong';
                    }
                    return `<button type="button" class="ce-var-opt ${oCls}" onclick="window.CE_ERROS.answer('${esc(item.id)}', ${idx}, ${oi})">${esc(op)}</button>`;
                  }).join('')}
                </div>
                ${isAns ? `<div class="ce-var-exp"><b>${isOk ? 'Boa!' : 'Atenção:'}</b> ${esc(v.explicacao)}</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <div class="ce-cmt-wrap">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn secondary" style="padding:5px 10px;font-size:0.76rem" onclick="window.CE_ERROS.toggleComment('${esc(item.id)}')">
              💬 ${p.comment ? 'Editar anotação' : 'Adicionar anotação'} (ocultável)
            </button>
            ${st.respondidas > 0 ? `<button type="button" class="btn secondary" style="padding:5px 10px;font-size:0.76rem" onclick="window.CE_ERROS.resetItem('${esc(item.id)}')">↺ Refazer 3 variações</button>` : ''}
          </div>
          <div class="ce-cmt-box" id="ce-cmt-box-${esc(item.id)}">
            <textarea id="ce-cmt-txt-${esc(item.id)}" placeholder="Por que errei de novo ou qual regra eu entendi?">${esc(p.comment || '')}</textarea>
            <button type="button" class="btn primary" style="align-self:flex-start;padding:5px 12px;font-size:0.78rem" onclick="window.CE_ERROS.saveComment('${esc(item.id)}')">Salvar nota</button>
          </div>
        </div>
      </article>
    `;
  }

  function buildErrorsReport(items) {
    const recovered = [], open = [];
    items.forEach(it => {
      const st = computeStatus(it);
      const p = getErrProgress(it.id);
      const note = p.comment ? ` — Nota: "${p.comment}"` : '';
      if (st.code === 'reforcado') recovered.push(`• [${it.id}] ${it.sigla} — ${it.tema} (3/3 ✅ Reforçado)${note}`);
      else open.push(`• [${it.id}] ${it.sigla} — ${it.tema} (${st.acertos}/${st.totalVars} • ${st.label})${note}`);
    });
    const lines = [
      '🩺 RELATÓRIO — CADERNO DE ERROS TJ-SP 2027',
      `Total: ${items.length} | Superados: ${recovered.length} | Pendentes: ${open.length}`, ''
    ];
    if (recovered.length) lines.push('✅ SUPERADOS (3/3):', ...recovered, '');
    if (open.length) lines.push('⏳ PENDENTES / EM REFORÇO:', ...open);
    return lines.join('\n');
  }

  function renderCadernoErros(containerId, forcedSubjectSigla = null) {
    const items = Array.isArray(window.CADERNO_ERROS_DATA) ? window.CADERNO_ERROS_DATA : [];
    const subjectActive = forcedSubjectSigla || filterSubject;
    const subjects = ['ALL', ...new Set(items.map(i => i.sigla))];
    const counts = { all: items.length, pending: 0, reforcado: 0 };
    items.forEach(i => { if (computeStatus(i).code === 'reforcado') counts.reforcado++; else counts.pending++; });

    const filtered = items.filter(i => {
      const st = computeStatus(i);
      const matchSubj = subjectActive === 'ALL' || i.sigla === subjectActive;
      const matchStatus = filterStatus === 'all' ? true : (filterStatus === 'reforcado' ? st.code === 'reforcado' : st.code !== 'reforcado');
      return matchSubj && matchStatus;
    });

    const html = `
      <section class="ce-erros-wrap">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <h2 style="margin:0">🩺 Caderno de Erros Interativo</h2>
          <button type="button" class="btn secondary" style="padding:5px 10px;font-size:0.78rem" onclick="window.CE_ERROS.copyReport()">📋 Copiar Relatório</button>
        </div>
        <p class="muted" style="margin:0;font-size:0.82rem">Deslize para o lado dentro de cada erro para responder as 3 variações (V/F + A–E curta + A–E longa). Fechou 3/3 → vira <b>Reforçado</b>.</p>

        <div class="ce-chips-scroll">
          <button type="button" class="ce-chip ${filterStatus === 'all' ? 'active' : ''}" onclick="window.CE_ERROS.setStatus('all')">Todos (${counts.all})</button>
          <button type="button" class="ce-chip status-pending ${filterStatus === 'pending' ? 'active' : ''}" onclick="window.CE_ERROS.setStatus('pending')">⏳ Pendentes (${counts.pending})</button>
          <button type="button" class="ce-chip status-ok ${filterStatus === 'reforcado' ? 'active' : ''}" onclick="window.CE_ERROS.setStatus('reforcado')">✅ Superados (${counts.reforcado})</button>
        </div>

        ${!forcedSubjectSigla ? `
          <div class="ce-chips-scroll">
            ${subjects.map(s => `<button type="button" class="ce-chip ${subjectActive === s ? 'active' : ''}" onclick="window.CE_ERROS.setSubject('${esc(s)}')">${s === 'ALL' ? 'Todas as matérias' : esc(s)}</button>`).join('')}
          </div>
        ` : ''}

        ${filtered.length ? filtered.map(renderErrorBlock).join('') : '<div class="ce-report-box"><p class="muted" style="margin:0">Nenhum erro neste filtro.</p></div>'}

        <div class="ce-report-box">
          <strong>📊 Evolução & Relatório do Caderno</strong>
          <pre>${esc(buildErrorsReport(items))}</pre>
        </div>
      </section>
    `;

    if (containerId) {
      const el = document.getElementById(containerId);
      if (el) el.innerHTML = html;
    }
    return html;
  }

  function rerender() {
    const app = document.getElementById('app');
    if (location.hash === '#/erros' && app) app.innerHTML = renderCadernoErros(null, null);
    else {
      const inline = document.getElementById('ce-erros-inline');
      if (inline) inline.innerHTML = renderCadernoErros(null, inline.getAttribute('data-sigla') || null);
    }
  }

  window.CE_ERROS = {
    render: renderCadernoErros,
    setStatus(status) { filterStatus = status; rerender(); },
    setSubject(sigla) { filterSubject = sigla; rerender(); },
    answer(errId, varIdx, chosenIdx) {
      const p = getErrProgress(errId);
      p.answers[varIdx] = chosenIdx;
      p.updatedAt = new Date().toLocaleString('pt-BR');
      saveCeState();
      rerender();
    },
    resetItem(errId) { getErrProgress(errId).answers = {}; saveCeState(); rerender(); },
    toggleComment(errId) {
      const box = document.getElementById(`ce-cmt-box-${errId}`);
      if (box) box.classList.toggle('open');
    },
    saveComment(errId) {
      const txt = document.getElementById(`ce-cmt-txt-${errId}`);
      if (txt) getErrProgress(errId).comment = txt.value.trim();
      saveCeState();
      rerender();
    },
    copyReport() {
      const text = buildErrorsReport(Array.isArray(window.CADERNO_ERROS_DATA) ? window.CADERNO_ERROS_DATA : []);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => alert('Relatório copiado!'));
      }
    }
  };
})();
