window.DATA_DIREITO_CF = {
  emoji: '🏛️',
  title: 'Constituição Federal',
  resumo: 'Art. 5º: direitos e garantias fundamentais, inviolabilidade domiciliar, remédios constitucionais e prazos.',
  leiSeca: [
    { id: 'cf-ls-1', text: 'Art. 5º, XI — A casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial.' },
    { id: 'cf-ls-2', text: 'Art. 5º, LXVIII — Conceder-se-á habeas corpus sempre que alguém sofrer ou se achar ameaçado de sofrer violência ou coação em sua liberdade de locomoção.' },
    { id: 'cf-ls-3', text: 'Art. 5º, LXIX — Conceder-se-á mandado de segurança para proteger direito líquido e certo, não amparado por habeas corpus ou habeas data.' }
  ],
  ritmo: [
    { id: 'CF-R1', tema: 'Inviolabilidade do Domicílio', enunciado: 'Por determinação judicial pode-se entrar na casa à noite sem consentimento?', opcoes: ['Certo', 'Errado'], correta: 1, explicacao: 'Determinação judicial somente durante o dia.' },
    { id: 'CF-R2', tema: 'Remédios Constitucionais', enunciado: 'Habeas corpus protege a liberdade de locomoção?', opcoes: ['Certo', 'Errado'], correta: 0, explicacao: 'Correto! Art. 5º, LXVIII da CF/88.' }
  ],
  foco: [
    {
      id: 'CF-01', tema: 'Art. 5º, XI — Domicílio',
      enunciado: 'Sem consentimento do morador, pode-se ingressar na casa durante a noite em caso de:',
      opcoes: ['Determinação judicial apenas', 'Flagrante delito, desastre ou prestar socorro', 'Cobrança de dívida', 'Ordem de delegado', 'Apenas flagrante delito'],
      correta: 1,
      explicacao: 'À noite (sem consentimento): flagrante delito, desastre ou prestar socorro. Ordem judicial só de dia.'
    }
  ],
  simulado: [
    {
      id: 'CF-S1', tema: 'Remédios (VUNESP)',
      enunciado: 'Para assegurar o conhecimento de informações relativas à pessoa do impetrante constantes de registros governamentais, cabe:',
      opcoes: ['Habeas corpus', 'Mandado de segurança', 'Habeas data', 'Ação popular', 'Mandado de injunção'],
      correta: 2,
      explicacao: 'Habeas data protege acesso e retificação de informações pessoais em bancos de dados públicos (Art. 5º, LXXII).'
    }
  ]
};

window.DATA_DIREITO_DP = {
  emoji: '⚖️',
  title: 'Direito Penal / Processual',
  resumo: 'Crimes contra a Administração Pública: peculato, concussão, corrupção passiva e prevaricação.',
  leiSeca: [
    { id: 'dp-ls-1', text: 'Art. 312 (Peculato): Apropriar-se o funcionário público de dinheiro, valor ou qualquer outro bem móvel, público ou particular, de que tem a posse em razão do cargo.' },
    { id: 'dp-ls-2', text: 'PEGADINHA: Concussão (Art. 316) = EXIGIR vantagem indevida. Corrupção passiva (Art. 317) = SOLICITAR, RECEBER ou ACEITAR promessa.' },
    { id: 'dp-ls-3', text: 'Art. 319 (Prevaricação): Retardar ou deixar de praticar, indevidamente, ato de ofício, para satisfazer interesse ou sentimento pessoal.' }
  ],
  ritmo: [
    { id: 'DP-R1', tema: 'Concussão x Corrupção', enunciado: 'Na concussão, o verbo nuclear é "EXIGIR"?', opcoes: ['Certo', 'Errado'], correta: 0, explicacao: 'Sim! Concussão = EXIGIR; Corrupção passiva = SOLICITAR, RECEBER ou ACEITAR promessa.' }
  ],
  foco: [
    {
      id: 'DP-01', tema: 'Prevaricação',
      enunciado: 'O funcionário público que retarda ato de ofício para satisfazer sentimento pessoal pratica:',
      opcoes: ['Peculato', 'Concussão', 'Corrupção passiva', 'Prevaricação', 'Condescendência criminosa'],
      correta: 3,
      explicacao: 'Prevaricação (Art. 319 do CP): interesse ou sentimento pessoal.'
    }
  ],
  simulado: []
};
