window.DATA_RL = {
  emoji: '🧠',
  title: 'Raciocínio Lógico',
  resumo: 'Negação da condicional (MANÉ), equivalência contrapositiva, De Morgan, negação do TODO (PEA+NÃO) e sequências.',
  leiSeca: [
    { id: 'rl-ls-1', text: 'MANÉ: ¬(p → q) ≡ p ∧ ¬q (Mantém a 1ª E Nega a 2ª).' },
    { id: 'rl-ls-2', text: 'CONTRAPOSITIVA: p → q ≡ ¬q → ¬p (Inverte e nega ambas).' },
    { id: 'rl-ls-3', text: 'DE MORGAN: ¬(p ∧ q) ≡ ¬p ∨ ¬q (Nega tudo e troca E por OU).' }
  ],
  ritmo: [
    { id: 'RL-R1', tema: 'Negação de TODO', enunciado: 'A negação de "Todo processo foi deferido" é "Nenhum processo foi deferido"?', opcoes: ['Certo', 'Errado'], correta: 1, explicacao: 'Use PEA + NÃO: "Existe pelo menos um processo que não foi deferido".' }
  ],
  foco: [
    {
      id: 'RL-01', tema: 'Negação da Condicional (MANÉ)',
      enunciado: 'A negação de "Se o réu for intimado, então a audiência será realizada" é:',
      opcoes: [
        'Se o réu não for intimado, então a audiência não será realizada.',
        'O réu não foi intimado e a audiência não será realizada.',
        'O réu foi intimado e a audiência não será realizada.',
        'Se a audiência não for realizada, então o réu não foi intimado.',
        'O réu não foi intimado ou a audiência será realizada.'
      ],
      correta: 2,
      explicacao: 'Regra MANÉ: mantém p ("O réu foi intimado") + E + nega q ("a audiência não será realizada").'
    },
    {
      id: 'RL-05', tema: 'Sequência Lógica',
      enunciado: 'Na sequência repetida J, U, S, T, I, C, A..., qual é a 50ª letra?',
      opcoes: ['J', 'U', 'S', 'T', 'A'],
      correta: 0,
      explicacao: 'O ciclo tem 7 letras. 50 ÷ 7 = 7 ciclos completos e resto 1 (1ª letra = J).'
    }
  ],
  simulado: [
    {
      id: 'RL-06', tema: 'Verdades e Mentiras',
      enunciado: 'Pedro: "Foi o Lucas." | Lucas: "Não fui eu." | Marcos: "Não foi o Pedro." Apenas UMA afirmação é verdadeira. Quem foi?',
      opcoes: ['Pedro', 'Lucas', 'Marcos', 'Pedro e Lucas', 'Impossível determinar'],
      correta: 0,
      explicacao: 'Pedro e Lucas se contradizem, logo a única verdade está entre eles. Marcos mente, então foi o Pedro.'
    }
  ]
};
