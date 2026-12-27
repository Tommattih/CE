window.DATA_INFORMATICA = {
  emoji: '💻',
  title: 'Informática',
  resumo: 'Atalhos Windows 11/10, Word, Excel (referência absoluta $, PROCV/PROCX, SOMA/MÉDIA) e conceitos de segurança.',
  leiSeca: [
    { id: 'inf-ls-1', text: 'ATALHO: Ctrl + Shift + Esc abre o Gerenciador de Tarefas diretamente.' },
    { id: 'inf-ls-2', text: 'ATALHO: Win + L bloqueia a tela do Windows imediatamente.' },
    { id: 'inf-ls-3', text: 'EXCEL: O símbolo $ trava linha ou coluna na cópia de fórmulas (ex.: $B$2).' },
    { id: 'inf-ls-4', text: 'EXCEL: Ponto e vírgula (;) separa argumentos; dois pontos (:) indica intervalo (ex.: A1:A10).' }
  ],
  ritmo: [
    { id: 'INF-R1', tema: 'Atalhos Windows', enunciado: 'Win + L bloqueia a tela do Windows?', opcoes: ['Certo', 'Errado'], correta: 0, explicacao: 'Win + L bloqueia a sessão imediatamente.' },
    { id: 'INF-R2', tema: 'Navegador', enunciado: 'Ctrl + Shift + T reabre a última aba fechada no navegador?', opcoes: ['Certo', 'Errado'], correta: 0, explicacao: 'Sim, reabre abas fechadas em ordem reversa.' },
    { id: 'INF-R3', tema: 'Excel', enunciado: 'A fórmula =SOMA(A1;A5) soma todas as células de A1 até A5?', opcoes: ['Certo', 'Errado'], correta: 1, explicacao: 'Ponto e vírgula (;) soma apenas A1 e A5. Para intervalo usa-se dois pontos (:).' }
  ],
  foco: [
    {
      id: 'INF-08', tema: 'Excel — Referência Absoluta',
      enunciado: 'No Excel, para travar coluna e linha da célula B2 ao arrastar a fórmula, usa-se:',
      opcoes: ['B2', '$B2', 'B$2', '$B$2', '#B#2'],
      correta: 3,
      explicacao: 'O cifrão antes da letra e do número ($B$2) fixa a célula inteira.'
    },
    {
      id: 'INF-09', tema: 'Windows 10/11',
      enunciado: 'Qual atalho abre o Explorador de Arquivos do Windows?',
      opcoes: ['Win + D', 'Win + E', 'Win + R', 'Win + I', 'Win + X'],
      correta: 1,
      explicacao: 'Win + E = Explorador; Win + D = Área de trabalho; Win + R = Executar; Win + I = Configurações.'
    },
    {
      id: 'INF-10', tema: 'Word 365',
      enunciado: 'No Microsoft Word, o atalho Ctrl + Enter realiza qual ação?',
      opcoes: ['Salva o documento', 'Insere uma quebra de página', 'Centraliza o texto', 'Abre a caixa de impressão', 'Justifica o parágrafo'],
      correta: 1,
      explicacao: 'Ctrl + Enter insere uma quebra de página imediata.'
    }
  ],
  simulado: [
    {
      id: 'INF-S1', tema: 'Excel (VUNESP)',
      enunciado: 'Considere A1=10, A2=20, A3=30 e B1=5. Qual o resultado de =SOMA(A1:A3)/B1?',
      opcoes: ['6', '10', '12', '15', '30'],
      correta: 2,
      explicacao: 'SOMA(A1:A3) = 10 + 20 + 30 = 60. Dividindo por B1 (5), resulta em 12.'
    }
  ]
};
