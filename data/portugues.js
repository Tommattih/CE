window.DATA_PORTUGUES = {
  emoji: '📘',
  title: 'Língua Portuguesa',
  resumo: 'Foco VUNESP: concordância verbal (haver x existir, tem/têm), crase obrigatória/proibida e voz passiva.',
  leiSeca: [
    { id: 'pt-ls-1', text: 'REGRA: Haver no sentido de existir é impessoal (sempre no singular: "deve haver processos").' },
    { id: 'pt-ls-2', text: 'PEGADINHA: Não ocorre crase antes de verbo ("a partir"), palavras masculinas ("a prazo") ou no singular antes de plural.' },
    { id: 'pt-ls-3', text: 'REGRA: Na voz passiva analítica há verbo auxiliar (ser/foi) + particípio + agente da passiva (por/pelo).' }
  ],
  ritmo: [
    { id: 'PT-R1', tema: 'Haver x Existir', enunciado: 'A frase "Devem haver novas audiências amanhã" está correta?', opcoes: ['Certo', 'Errado'], correta: 1, explicacao: 'Haver no sentido de existir é impessoal: o correto é "Deve haver".' },
    { id: 'PT-R2', tema: 'Crase', enunciado: 'Em "O prazo começa à partir de hoje", a crase é obrigatória?', opcoes: ['Certo', 'Errado'], correta: 1, explicacao: 'Nunca ocorre crase antes de verbo ("partir").' }
  ],
  foco: [
    {
      id: 'PT-02', tema: 'Concordância Verbal',
      enunciado: 'Assinale a alternativa correta quanto à concordância verbal:',
      opcoes: ['Devem haver mais vagas.', 'Deve haver mais vagas.', 'Houveram problemas no sistema.', 'Fazem dois anos do edital.', 'Haviam muitos candidatos.'],
      correta: 1,
      explicacao: 'Haver (existir) e fazer (tempo decorrido) são impessoais: ficam sempre no singular.'
    },
    {
      id: 'PT-11', tema: 'Voz Passiva Analítica',
      enunciado: 'Em qual frase há voz passiva analítica?',
      opcoes: ['O oficial intimou o réu.', 'O réu foi intimado pelo oficial.', 'Intimou-se o réu.', 'O réu chegou cedo.', 'O juiz analisou o pedido.'],
      correta: 1,
      explicacao: 'Verbo auxiliar ("foi") + particípio ("intimado") + agente da passiva ("pelo oficial").'
    }
  ],
  simulado: [
    {
      id: 'PT-S1', tema: 'Concordância + Crase (Estilo VUNESP)',
      enunciado: 'Considerando a norma-padrão da língua portuguesa, assinale a frase inteiramente correta:',
      opcoes: [
        'Devem existir soluções rápidas às demandas do cartório.',
        'Deve existir soluções rápidas as demandas do cartório.',
        'Devem haver soluções rápidas às demandas do cartório.',
        'À medida em que o tempo passa, as pessoas tem mais pressa.',
        'O servidor entregou o ofício à todos os presentes.'
      ],
      correta: 0,
      explicacao: '"Existir" concorda no plural ("soluções"), e "rápidas às demandas" exige crase (preposição a + artigo as).'
    }
  ]
};
