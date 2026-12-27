window.DATA_INFORMATICA = {
  emoji: '💻',
  title: 'Informática',
  resumo: 'Atalhos Windows 11/10, Word, Excel (referência absoluta $, PROCV/PROCX) e segurança.',
  leiSeca: [
    { id: 'inf-ls-1', text: 'ATALHO: Ctrl+Shift+Esc abre o Gerenciador de Tarefas diretamente.' },
    { id: 'inf-ls-2', text: 'EXCEL: O símbolo $ trava linha ou coluna na cópia de fórmulas (ex.: $A$1).' }
  ],
  ritmo: [
    { id: 'INF-R1', tema: 'Atalhos Windows', enunciado: 'Win + L bloqueia a tela do Windows?', opcoes: ['Certo', 'Errado'], correta: 0, explicacao: 'Win + L bloqueia a sessão imediatamente.' }
  ],
  foco: [
    {
      id: 'INF-08', tema: 'Excel — Referência Absoluta',
      enunciado: 'No Excel, para travar coluna e linha da célula B2 ao arrastar a fórmula, usa-se:',
      opcoes: ['B2', '$B2', 'B$2', '$B$2', '#B#2'],
      correta: 3,
      explicacao: 'O cifrão antes da letra e do número ($B$2) fixa a célula inteira.'
    }
  ],
  simulado: []
};
