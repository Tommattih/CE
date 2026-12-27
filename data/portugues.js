window.DATA_PORTUGUES = {
  emoji: '📘',
  title: 'Língua Portuguesa',
  resumo: 'Foco VUNESP: concordância verbal (haver x existir, fazer tempo decorrido, tem/têm), crase obrigatória e proibida, voz passiva analítica e sintética, regência e pontuação.',
  leiSeca: [
    { id: 'pt-ls-1', text: 'REGRA: Haver no sentido de existir é impessoal — fica sempre no singular ("deve haver processos", "houve falhas").' },
    { id: 'pt-ls-2', text: 'REGRA: Existir é verbo pessoal — concorda normalmente com o sujeito ("devem existir soluções").' },
    { id: 'pt-ls-3', text: 'REGRA: Fazer indicando tempo decorrido ou fenômeno natural é impessoal ("faz dois anos", "deve fazer três meses").' },
    { id: 'pt-ls-4', text: 'PEGADINHA: Não ocorre crase antes de verbo ("a partir"), palavras masculinas ("a prazo"), pronomes indefinidos ("a todos") ou no singular antes de plural ("a pessoas").' },
    { id: 'pt-ls-5', text: 'REGRA: Na voz passiva analítica há verbo auxiliar (ser/foi) + particípio + agente da passiva (por/pelo). Ex.: "O réu foi intimado pelo oficial."' },
    { id: 'pt-ls-6', text: 'PRAZO/DICA: Ocorre crase nas locuções adverbiais femininas ("às pressas", "às vezes", "à medida que", "à noite").' }
  ],
  ritmo: [
    { id: 'PT-R1', tema: 'Haver x Existir', enunciado: 'A frase "Devem haver novas audiências amanhã" está correta?', opcoes: ['Certo', 'Errado'], correta: 1, explicacao: 'Haver no sentido de existir é impessoal: o correto é "Deve haver novas audiências".' },
    { id: 'PT-R2', tema: 'Crase', enunciado: 'Em "O prazo começa à partir de hoje", a crase é obrigatória?', opcoes: ['Certo', 'Errado'], correta: 1, explicacao: 'Nunca ocorre crase antes de verbo ("partir").' },
    { id: 'PT-R3', tema: 'Fazer (Tempo)', enunciado: 'A frase "Fazem cinco meses que o edital saiu" está de acordo com a norma-padrão?', opcoes: ['Certo', 'Errado'], correta: 1, explicacao: 'Fazer indicando tempo decorrido é impessoal: "Faz cinco meses".' },
    { id: 'PT-R4', tema: 'Crase antes de Plural', enunciado: 'Em "O ofício foi enviado a todas as varas", a ausência de crase está correta?', opcoes: ['Certo', 'Errado'], correta: 0, explicacao: 'Antes de "todas" (pronome indefinido feminino no plural) com "a" no singular, não ocorre crase.' },
    { id: 'PT-R5', tema: 'Acento Diferencial', enunciado: 'Em "Os servidores têm acesso ao sistema", o acento circunflexo em "têm" está correto?', opcoes: ['Certo', 'Errado'], correta: 0, explicacao: '"Tem" = singular (ele tem); "têm" = plural (eles têm).' }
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
    },
    {
      id: 'PT-12', tema: 'Crase',
      enunciado: 'Assinale a alternativa em que o uso do acento indicativo de crase está correto:',
      opcoes: ['O pagamento será feito à prazo.', 'A sessão começa à partir das 14h.', 'O servidor dirigiu-se à vara cível.', 'Entregou o processo à ele.', 'Os autos foram enviados à todos.'],
      correta: 2,
      explicacao: '"Dirigiu-se" exige preposição "a" + artigo "a" antes do substantivo feminino "vara cível".'
    },
    {
      id: 'PT-13', tema: 'Pontuação',
      enunciado: 'Assinale a frase corretamente pontuada:',
      opcoes: [
        'O juiz, determinou a expedição do mandado.',
        'Os servidores, entregaram os relatórios ontem.',
        'Ontem, os servidores entregaram os relatórios.',
        'A audiência foi marcada para, segunda-feira.',
        'O réu, e o advogado chegaram cedo.'
      ],
      correta: 2,
      explicacao: 'Não se separa sujeito de verbo nem verbo de complemento com vírgula. Adjunto adverbial deslocado no início aceita vírgula.'
    },
    {
      id: 'PT-14', tema: 'Regência Verbal',
      enunciado: 'Assinale a alternativa correta quanto à regência do verbo "assistir" (no sentido de ver/presenciar):',
      opcoes: ['O estagiário assistiu o julgamento.', 'O estagiário assistiu ao julgamento.', 'O estagiário assistiu-lhe.', 'O estagiário assistiu no julgamento.', 'O estagiário assistiu de julgamento.'],
      correta: 1,
      explicacao: 'No sentido de ver/presenciar, "assistir" é transitivo indireto e exige a preposição "a" (assistir ao julgamento).'
    }
  ],
  simulado: [
    {
      id: 'PT-S1', tema: 'Concordância + Crase (VUNESP)',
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
    },
    {
      id: 'PT-S2', tema: 'Vozes Verbais (VUNESP)',
      enunciado: 'Transpondo a frase "O escrivão lavrou o termo" para a voz passiva analítica, obtém-se:',
      opcoes: [
        'O termo é lavrado pelo escrivão.',
        'O termo fora lavrado pelo escrivão.',
        'O termo foi lavrado pelo escrivão.',
        'Lavrou-se o termo.',
        'O escrivão teria lavrado o termo.'
      ],
      correta: 2,
      explicacao: 'Pretérito perfeito ("lavrou") vira "foi" (auxiliar no mesmo tempo) + "lavrado" (particípio).'
    },
    {
      id: 'PT-S3', tema: 'Locuções (VUNESP)',
      enunciado: 'Assinale a alternativa em que a expressão destacada está corretamente empregada:',
      opcoes: [
        'À medida em que estudava, acertava mais.',
        'Na medida que estudava, acertava mais.',
        'À medida que estudava, acertava mais.',
        'Em medida que estudava, acertava mais.',
        'Na medida de que estudava, acertava mais.'
      ],
      correta: 2,
      explicacao: 'Locução proporcional correta é "à medida que" (com crase e sem "em").'
    }
  ]
};
