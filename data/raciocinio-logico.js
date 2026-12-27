window.DATA_RL = {
  emoji: '🧠',
  title: 'Raciocínio Lógico',
  resumo: 'Negação da condicional (MANÉ), equivalência contrapositiva, De Morgan, negação do TODO (PEA+NÃO), sequências e verdades/mentiras.',
  leiSeca: [
    { id: 'rl-ls-1', text: 'MANÉ: ¬(p → q) ≡ p ∧ ¬q (Mantém a 1ª E Nega a 2ª).' },
    { id: 'rl-ls-2', text: 'CONTRAPOSITIVA: p → q ≡ ¬q → ¬p (Inverte e nega ambas).' },
    { id: 'rl-ls-3', text: 'DE MORGAN: ¬(p ∧ q) ≡ ¬p ∨ ¬q e ¬(p ∨ q) ≡ ¬p ∧ ¬q (Nega tudo e troca E por OU).' },
    { id: 'rl-ls-4', text: 'EQUIVALÊNCIA NEYMAR: p → q ≡ ¬p ∨ q (Nega a 1ª OU Mantém a 2ª).' },
    { id: 'rl-ls-5', text: 'NEGAÇÃO DO TODO: Use PEA + NÃO (Pelo menos um / Existe / Algum ... não).' }
  ],
  ritmo: [
    { id: 'RL-R1', tema: 'Negação de TODO', enunciado: 'A negação de "Todo processo foi deferido" é "Nenhum processo foi deferido"?', opcoes: ['Certo', 'Errado'], correta: 1, explicacao: 'Use PEA + NÃO: "Existe pelo menos um processo que não foi deferido".' },
    { id: 'RL-R2', tema: 'De Morgan', enunciado: 'A negação de "João estuda E Maria trabalha" é "João não estuda OU Maria não trabalha"?', opcoes: ['Certo', 'Errado'], correta: 0, explicacao: 'Lei de De Morgan: nega ambas as partes e troca E por OU.' },
    { id: 'RL-R3', tema: 'Contrapositiva', enunciado: '"Se chove, então molha" equivale a "Se não molha, então não chove"?', opcoes: ['Certo', 'Errado'], correta: 0, explicacao: 'Equivalência contrapositiva: inverte a ordem e nega ambas.' }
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
      enunciado: 'Na sequência repetida J, U, S, T, I, C, A, J, U, S..., qual é a 50ª letra?',
      opcoes: ['J', 'U', 'S', 'T', 'A'],
      correta: 0,
      explicacao: 'O ciclo tem 7 letras. 50 ÷ 7 = 7 ciclos completos e resto 1 (1ª letra = J).'
    },
    {
      id: 'RL-07', tema: 'Equivalência Lógica',
      enunciado: 'Uma equivalência lógica para "Se estudo, então passo" é:',
      opcoes: [
        'Estudo e não passo.',
        'Não estudo ou passo.',
        'Estudo ou não passo.',
        'Se não estudo, então não passo.',
        'Passo e não estudo.'
      ],
      correta: 1,
      explicacao: 'Regra do OU (NEYMAR): nega a 1ª ("Não estudo") OU mantém a 2ª ("passo").'
    }
  ],
  simulado: [
    {
      id: 'RL-06', tema: 'Verdades e Mentiras (VUNESP)',
      enunciado: 'Pedro: "Foi o Lucas." | Lucas: "Não fui eu." | Marcos: "Não foi o Pedro." Apenas UMA afirmação é verdadeira. Quem foi?',
      opcoes: ['Pedro', 'Lucas', 'Marcos', 'Pedro e Lucas', 'Impossível determinar'],
      correta: 0,
      explicacao: 'Pedro e Lucas se contradizem, logo a única verdade está entre eles. Marcos mente, então foi o Pedro.'
    },
    {
      id: 'RL-S2', tema: 'Diagramas Lógicos (VUNESP)',
      enunciado: 'Se "Todo escrivão é servidor" e "Algum servidor é advogado", conclui-se necessariamente que:',
      opcoes: [
        'Todo escrivão é advogado.',
        'Algum escrivão é advogado.',
        'Nenhum escrivão é advogado.',
        'Existe pelo menos um servidor que é escrivão.',
        'Não é possível tirar qualquer conclusão.'
      ],
      correta: 3,
      explicacao: 'Se "Todo escrivão é servidor" (considerando conjunto não vazio), existe servidor que é escrivão; a interseção entre escrivão e advogado não é garantida.'
    }
  ]
};
