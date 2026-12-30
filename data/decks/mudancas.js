// data/decks/mudancas.js — Deck: Últimas Mudanças na Lei (TJ-SP 2026/2027)
window.DECK_ROUTES = window.DECK_ROUTES || {};

const DECK_MUDANCAS_DATA = {
  key: 'mudancas',
  sigla: 'NOV',
  nome: 'Últimas Mudanças (2025/2026)',
  leiMae: 'Radar Edital TJ-SP 19/10/2026',
  cards: [
    {
      artigo: 'EC 141/2026 — CF, Art. 7º, XIII, §§ 1º a 3º',
      leiSeca: 'Duração do trabalho normal não superior a 8h diárias e 40h semanais (antes 44h), facultada compensação e redução mediante acordo/convenção coletiva.',
      regra: 'Jornada máxima constitucional caiu de 44h para 40h semanais (mantidas as 8h diárias).',
      exemplo: 'Questão cobrando 44h semanais como limite constitucional está desatualizada.',
      triggers: ['EC 141/2026', '40h semanais', '8h diárias']
    },
    {
      artigo: 'EC 138/2025 — CF, Art. 37, XVI, "b"',
      leiSeca: 'Acumulação remunerada de cargo de professor com outro de qualquer natureza, havendo compatibilidade de horários.',
      regra: 'Deixou de exigir cargo estritamente técnico/científico para acumular com professor.',
      exemplo: 'Professor pode acumular com cargo administrativo compatível.',
      triggers: ['EC 138/2025', 'Professor', 'Acumulação']
    },
    {
      artigo: 'EC 140/2026 — CF, Art. 40, § 5º-A',
      leiSeca: 'ACS e ACE com no mínimo 25 anos de contribuição e efetivo exercício: idade mínima de 57 anos (mulher) e 60 anos (homem).',
      regra: 'Exceção de idade mínima no RPPS para ACS/ACE.',
      exemplo: 'Atenção à troca de 25 anos ou inversão de 57/60.',
      triggers: ['EC 140/2026', 'ACS/ACE', '57M / 60H']
    }
  ]
};

window.DECK_MUDANCAS = DECK_MUDANCAS_DATA;
window.DECK_ROUTES.mudancas = DECK_MUDANCAS_DATA;
