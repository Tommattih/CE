// caderno-erros-data.js — Dados consolidados do Caderno de Erros Interativo (CE.app TJ-SP 2027)
// Contém os 10 erros encontrados (5 das sessões recentes + 5 dos resumos anteriores / planilha).
// Cada erro possui: micro-regra, gatilho, contraste e 3 variações (V/F + A-E curta + A-E longa).

window.CADERNO_ERROS_DATA = [
  {
    id: 'INF-R8',
    materia: 'Informática',
    sigla: 'INF',
    tema: 'Excel — Função MÉDIA',
    tipoInicial: 'lacuna',
    dataErro: '28/12/2026',
    notaOriginal: 'Atenção à diferença entre células vazias e células com valor zero na função MÉDIA.',
    apoio: {
      microRegra: 'A função =MÉDIA(intervalo) soma os valores numéricos e divide apenas pela quantidade de células que contêm números (incluindo o zero). Células vazias e textos são IGNORADOS no divisor.',
      gatilho: 'Célula vazia ≠ célula com 0 (zero).',
      contraste: 'Se A1=10, A2=vazia, A3=0, A4=20: a MÉDIA é (10+0+20)/3 = 10, e NÃO (10+20)/2 nem /4.',
      deckKey: null
    },
    variacoes: [
      {
        label: '1/3 • V/F (Original)',
        formato: 'VF',
        enunciado: 'Julgue o item (V ou F): No Microsoft Excel, ao calcular =MÉDIA(A1:A4), uma célula completamente vazia no intervalo é contabilizada como zero no denominador da divisão.',
        opcoes: ['Certo (V)', 'Errado (F)'],
        correta: 1,
        explicacao: 'FALSO. Células vazias (e textos) são totalmente ignoradas pela função MÉDIA. Apenas células com o número 0 explícito entram no divisor.'
      },
      {
        label: '2/3 • Espelho (A–E curta)',
        formato: 'AE_CURTA',
        enunciado: 'Considere: A1=6, A2=(vazia), A3=0, A4=6. Qual o resultado de =MÉDIA(A1:A4)?',
        opcoes: ['A) 3', 'B) 4', 'C) 6', 'D) #DIV/0!', 'E) 12'],
        correta: 1,
        explicacao: 'A soma é 6 + 0 + 6 = 12. Como A2 está vazia, é ignorada. Sobram 3 células numéricas (A1, A3 e A4). Logo: 12 / 3 = 4.'
      },
      {
        label: '3/3 • Inversa (A–E longa)',
        formato: 'AE_LONGA',
        enunciado: 'Um servidor do TJ-SP montou uma planilha de controle de audiências com os seguintes valores no intervalo B1:B5: B1=10, B2="N/A", B3=0, B4=20, B5=(vazia). Ao digitar =MÉDIA(B1:B5), o resultado correto exibido pelo Excel e o critério técnico aplicado são:',
        opcoes: [
          'A) 6, pois o Excel divide a soma 30 pelo total de 5 células do intervalo.',
          'B) 7,5, pois o Excel ignora o texto "N/A", mas considera a célula vazia B5 como zero.',
          'C) 10, pois o Excel ignora o texto "N/A" e a célula vazia B5, dividindo 30 por 3 (B1, B3 e B4).',
          'D) 15, pois o Excel ignora tanto o zero em B3 quanto o texto e a célula vazia.',
          'E) #VALOR!, pois não é permitido misturar texto com números dentro do argumento de MÉDIA.'
        ],
        correta: 2,
        explicacao: 'Correta: C. Na função MÉDIA(intervalo), textos ("N/A") e células vazias (B5) são ignorados sem gerar erro. O zero explícito em B3 conta: (10 + 0 + 20) / 3 = 10.'
      }
    ]
  },
  {
    id: 'INF-03',
    materia: 'Informática',
    sigla: 'INF',
    tema: 'Word PT-BR — Localizar e Substituir',
    tipoInicial: 'deslize',
    dataErro: '28/12/2026',
    notaOriginal: 'Não confundir o atalho de Localizar (Ctrl+L) com o de Substituir (Ctrl+U) no Word em português.',
    apoio: {
      microRegra: 'No Word em PORTUGUÊS: Ctrl+L abre o painel de Navegação/Localizar; Ctrl+U abre a caixa Substituir. (Em inglês seriam Ctrl+F e Ctrl+H).',
      gatilho: 'Word PT-BR: L = Localizar | U = sUbstituir.',
      contraste: 'Ctrl+S no Word em PT-BR é SUBLINHADO (não Salvar!). Salvar é Ctrl+B.',
      deckKey: null
    },
    variacoes: [
      {
        label: '1/3 • V/F (Original)',
        formato: 'VF',
        enunciado: 'Julgue o item (V ou F): No Microsoft Word em português, pressionar Ctrl + U abre diretamente a janela de Localizar e Substituir na guia Substituir.',
        opcoes: ['Certo (V)', 'Errado (F)'],
        correta: 0,
        explicacao: 'VERDADEIRO. No Word PT-BR, o atalho Ctrl + U abre a caixa "Localizar e Substituir" já na aba Substituir.'
      },
      {
        label: '2/3 • Espelho (A–E curta)',
        formato: 'AE_CURTA',
        enunciado: 'No Word em português, quais atalhos abrem, respectivamente, Localizar e Substituir?',
        opcoes: ['A) Ctrl+F e Ctrl+H', 'B) Ctrl+L e Ctrl+U', 'C) Ctrl+L e Ctrl+S', 'D) Ctrl+B e Ctrl+U', 'E) Ctrl+N e Ctrl+I'],
        correta: 1,
        explicacao: 'Ctrl+L (Localizar) e Ctrl+U (Substituir). Ctrl+F/Ctrl+H são do Word em inglês (e navegadores).'
      },
      {
        label: '3/3 • Inversa (A–E longa)',
        formato: 'AE_LONGA',
        enunciado: 'Durante a revisão de uma sentença no Microsoft Word (versão em português), o escrevente precisa trocar todas as ocorrências de "Réu" por "Executado" e, em seguida, salvar o arquivo. A sequência correta de atalhos de teclado é:',
        opcoes: [
          'A) Ctrl+S para substituir e Ctrl+B para salvar.',
          'B) Ctrl+H para substituir e Ctrl+S para salvar.',
          'C) Ctrl+U para substituir e Ctrl+B para salvar.',
          'D) Ctrl+L para substituir e Ctrl+U para salvar.',
          'E) Ctrl+U para substituir e Ctrl+S para salvar.'
        ],
        correta: 2,
        explicacao: 'Correta: C. No Word PT-BR: Ctrl+U abre Substituir e Ctrl+B salva o documento (Ctrl+S aplica sublinhado).'
      }
    ]
  },
  {
    id: 'INF-MD',
    materia: 'Informática',
    sigla: 'INF',
    tema: 'Excel — Matriz Dinâmica (=A1:A3)',
    tipoInicial: 'lacuna',
    dataErro: 's/d',
    notaOriginal: 'Anotação anterior: =A1:A3 projeta o intervalo em vez de somar.',
    apoio: {
      microRegra: 'No Excel 365, digitar apenas =A1:A3 cria uma matriz dinâmica (spill/despejo) que projeta os valores nas células adjacentes; NÃO realiza soma.',
      gatilho: 'Dois pontos (:) sem função = despejo/projeção, não soma.',
      contraste: 'Para somar o intervalo, é obrigatório envolver em =SOMA(A1:A3).',
      deckKey: null
    },
    variacoes: [
      {
        label: '1/3 • V/F (Original)',
        formato: 'VF',
        enunciado: 'Julgue o item (V ou F): No Microsoft Excel 365, inserir a fórmula =A1:A3 em uma célula soma automaticamente os valores de A1, A2 e A3.',
        opcoes: ['Certo (V)', 'Errado (F)'],
        correta: 1,
        explicacao: 'FALSO. =A1:A3 apenas despeja (projeta) o intervalo nas células abaixo. Para somar, usa-se =SOMA(A1:A3).'
      },
      {
        label: '2/3 • Espelho (A–E curta)',
        formato: 'AE_CURTA',
        enunciado: 'Qual fórmula soma corretamente os valores do intervalo A1 até A3?',
        opcoes: ['A) =A1:A3', 'B) =A1;A3', 'C) =SOMA(A1:A3)', 'D) =TOTAL(A1:A3)', 'E) =ADICIONAR(A1:A3)'],
        correta: 2,
        explicacao: 'A função nativa de soma no Excel em português é =SOMA(A1:A3).'
      },
      {
        label: '3/3 • Inversa (A–E longa)',
        formato: 'AE_LONGA',
        enunciado: 'Ao digitar =B1:B3 em D1 no Excel 365, estando D2 ocupada por um texto qualquer, o que ocorre?',
        opcoes: [
          'A) O Excel exibe a soma de B1, B2 e B3 em D1.',
          'B) O Excel calcula a média automaticamente.',
          'C) O Excel retorna o erro #DESPEJAR! (#SPILL!) porque não há células livres para projetar a matriz dinâmica.',
          'D) O Excel apaga o texto de D2 sem avisar.',
          'E) O Excel converte D1 em texto.'
        ],
        correta: 2,
        explicacao: 'Correta: C. Como a matriz dinâmica tenta despejar 3 células (D1:D3) e D2 está ocupada, o Excel exibe o erro #DESPEJAR!.'
      }
    ]
  },
  {
    id: 'INF-REF',
    materia: 'Informática',
    sigla: 'INF',
    tema: 'Excel — Referências Absolutas e Mistas ($)',
    tipoInicial: 'lacuna',
    dataErro: 's/d',
    notaOriginal: 'Anotação anterior: revisar travamento de linha e coluna com $.',
    apoio: {
      microRegra: 'O cifrão ($) trava o elemento imediatamente à sua direita: $A1 trava só a coluna A; A$1 trava só a linha 1; $A$1 trava coluna e linha (referência absoluta).',
      gatilho: 'Antes da letra = trava COLUNA | Antes do número = trava LINHA.',
      contraste: 'Sem $ (ex.: A1) é referência relativa: muda tanto ao arrastar para o lado quanto para baixo.',
      deckKey: null
    },
    variacoes: [
      {
        label: '1/3 • V/F (Original)',
        formato: 'VF',
        enunciado: 'Julgue o item (V ou F): Na fórmula =A$1+B1, ao copiar a célula uma linha para baixo, a referência A$1 muda para A$2.',
        opcoes: ['Certo (V)', 'Errado (F)'],
        correta: 1,
        explicacao: 'FALSO. O cifrão antes do 1 trava a linha 1. Mesmo arrastando para baixo, continua A$1.'
      },
      {
        label: '2/3 • Espelho (A–E curta)',
        formato: 'AE_CURTA',
        enunciado: 'Em D2 há a fórmula =$B$1*C2. Ao copiar para D3, ela se torna:',
        opcoes: ['A) =$B$2*C3', 'B) =$B$1*C3', 'C) =$B$1*C2', 'D) =$C$1*C3', 'E) =B1*C3'],
        correta: 1,
        explicacao: '$B$1 é absoluta (não muda). C2 é relativa e desce uma linha para C3.'
      },
      {
        label: '3/3 • Inversa (A–E longa)',
        formato: 'AE_LONGA',
        enunciado: 'Um usuário digitou =$A2+B$1 em C2 e copiou a fórmula para a célula E4 (2 colunas à direita e 2 linhas abaixo). A nova fórmula em E4 será:',
        opcoes: [
          'A) =$A4+D$1',
          'B) =$C4+D$3',
          'C) =$A2+B$1',
          'D) =$C2+B$3',
          'E) =$A4+B$3'
        ],
        correta: 0,
        explicacao: 'Correta: A. Em $A2, a coluna A é travada e a linha sobe +2 ($A4). Em B$1, a coluna avança +2 (D) e a linha 1 é travada (D$1).'
      }
    ]
  },
  {
    id: 'INF-WIN',
    materia: 'Informática',
    sigla: 'INF',
    tema: 'Windows — Caracteres Proibidos em Arquivos',
    tipoInicial: 'deslize',
    dataErro: 's/d',
    notaOriginal: 'Anotação anterior: revisar caracteres proibidos em nomes de arquivo/pasta.',
    apoio: {
      microRegra: 'O Windows proíbe 9 caracteres em nomes de arquivos e pastas: \\ / : * ? " < > |',
      gatilho: 'Barras, dois pontos, aspas, asterisco, interrogação, maior/menor e pipe.',
      contraste: 'Hífen (-), underline (_), ponto (.), vírgula (,) e parênteses () são PERMITIDOS.',
      deckKey: null
    },
    variacoes: [
      {
        label: '1/3 • V/F (Original)',
        formato: 'VF',
        enunciado: 'Julgue o item (V ou F): No Windows 11, é permitido nomear uma pasta como "Relatório: 2026".',
        opcoes: ['Certo (V)', 'Errado (F)'],
        correta: 1,
        explicacao: 'FALSO. O caractere dois pontos (:) é proibido pelo Windows em nomes de arquivos e pastas.'
      },
      {
        label: '2/3 • Espelho (A–E curta)',
        formato: 'AE_CURTA',
        enunciado: 'Qual nome de arquivo é VÁLIDO no Windows?',
        opcoes: ['A) ata_10/12.docx', 'B) processo?01.pdf', 'C) edital_2026-v2.pdf', 'D) lista<A>.xlsx', 'E) notas|tjsp.txt'],
        correta: 2,
        explicacao: 'Apenas C usa caracteres permitidos (underline, hífen e ponto).'
      },
      {
        label: '3/3 • Inversa (A–E longa)',
        formato: 'AE_LONGA',
        enunciado: 'Ao tentar renomear um arquivo PDF com o texto "Certidão*TJ-SP", o Windows impedirá a ação porque:',
        opcoes: [
          'A) O hífen (-) não é aceito em arquivos PDF.',
          'B) O asterisco (*) é um caractere reservado/proibido pelo sistema de arquivos do Windows.',
          'C) Letras maiúsculas não podem ser misturadas com ç.',
          'D) O nome ultrapassa o limite de 10 caracteres.',
          'E) Não é permitido usar espaço ou acento no Windows 11.'
        ],
        correta: 1,
        explicacao: 'Correta: B. O asterisco (*) faz parte da lista dos 9 caracteres proibidos (\\ / : * ? " < > |).'
      }
    ]
  },
  {
    id: 'INF-NAV',
    materia: 'Informática',
    sigla: 'INF',
    tema: 'Navegadores — Ctrl+H vs. Ctrl+J',
    tipoInicial: 'deslize',
    dataErro: 's/d',
    notaOriginal: 'Anotação anterior: não confundir histórico com downloads.',
    apoio: {
      microRegra: 'Nos principais navegadores (Chrome, Edge, Firefox): Ctrl+H abre o HISTÓRICO; Ctrl+J abre os DOWNLOADS.',
      gatilho: 'H = Histórico | J = downloads (Joga pra baixo).',
      contraste: 'Ctrl+T abre nova aba; Ctrl+Shift+T reabre a última aba fechada; Ctrl+D adiciona aos favoritos.',
      deckKey: null
    },
    variacoes: [
      {
        label: '1/3 • V/F (Original)',
        formato: 'VF',
        enunciado: 'Julgue o item (V ou F): No Google Chrome e no Microsoft Edge, o atalho Ctrl+J exibe o histórico de navegação.',
        opcoes: ['Certo (V)', 'Errado (F)'],
        correta: 1,
        explicacao: 'FALSO. Ctrl+J abre os Downloads. O Histórico é aberto por Ctrl+H.'
      },
      {
        label: '2/3 • Espelho (A–E curta)',
        formato: 'AE_CURTA',
        enunciado: 'Qual atalho abre a lista de Downloads no Chrome?',
        opcoes: ['A) Ctrl+D', 'B) Ctrl+H', 'C) Ctrl+J', 'D) Ctrl+L', 'E) Ctrl+N'],
        correta: 2,
        explicacao: 'Ctrl+J abre Downloads; Ctrl+H abre Histórico; Ctrl+D adiciona favorito.'
      },
      {
        label: '3/3 • Inversa (A–E longa)',
        formato: 'AE_LONGA',
        enunciado: 'Um usuário fechou sem querer uma guia importante e também quer conferir o arquivo PDF que baixou mais cedo no Edge. Os atalhos corretos são, respectivamente:',
        opcoes: [
          'A) Ctrl+H e Ctrl+D',
          'B) Ctrl+Shift+T e Ctrl+J',
          'C) Ctrl+T e Ctrl+H',
          'D) Ctrl+W e Ctrl+J',
          'E) Ctrl+Shift+N e Ctrl+H'
        ],
        correta: 1,
        explicacao: 'Correta: B. Ctrl+Shift+T reabre a última guia fechada; Ctrl+J abre a página de Downloads.'
      }
    ]
  },
  {
    id: 'PT-HV',
    materia: 'Língua Portuguesa',
    sigla: 'PT',
    tema: 'Concordância Verbal — Haver vs. Existir',
    tipoInicial: 'lacuna',
    dataErro: 's/d',
    notaOriginal: 'Anotação anterior: revisar impessoalidade do verbo haver vs. existir.',
    apoio: {
      microRegra: 'O verbo HAVER (= existir, ocorrer ou tempo decorrido) é IMPESSOAL e fica SEMPRE no singular (mesmo em locução verbal). O verbo EXISTIR é pessoal e concorda com o sujeito.',
      gatilho: 'Haver = singular obrigatório ("Havia processos") | Existir = concorda ("Existiam processos").',
      contraste: 'Locução: "Deve haver motivos" (singular) vs. "Devem existir motivos" (plural).',
      deckKey: null
    },
    variacoes: [
      {
        label: '1/3 • V/F (Original)',
        formato: 'VF',
        enunciado: 'Julgue o item (V ou F): Na frase "Haviam muitos recursos pendentes de julgamento", a concordância verbal está correta.',
        opcoes: ['Certo (V)', 'Errado (F)'],
        correta: 1,
        explicacao: 'FALSO. Haver no sentido de existir é impessoal: o correto é "HAVIA muitos recursos pendentes".'
      },
      {
        label: '2/3 • Espelho (A–E curta)',
        formato: 'AE_CURTA',
        enunciado: 'Assinale a alternativa CORRETA quanto à concordância verbal:',
        opcoes: [
          'A) Houveram problemas no sistema.',
          'B) Devem haver soluções.',
          'C) Existia várias provas nos autos.',
          'D) Deve haver soluções rápidas.',
          'E) Fazem dois anos que estudo.'
        ],
        correta: 3,
        explicacao: 'Em locução com haver impessoal, o verbo auxiliar também fica no singular: "Deve haver soluções".'
      },
      {
        label: '3/3 • Inversa (A–E longa)',
        formato: 'AE_LONGA',
        enunciado: 'Substituindo "haver" por "existir" na frase "Ainda pode haver falhas no edital", a única reescrita que preserva a correção gramatical é:',
        opcoes: [
          'A) Ainda pode existir falhas no edital.',
          'B) Ainda podem existir falhas no edital.',
          'C) Ainda pode existirem falhas no edital.',
          'D) Ainda podem existirem falhas no edital.',
          'E) Ainda poderá existir falhas no edital.'
        ],
        correta: 1,
        explicacao: 'Correta: B. "Existir" é pessoal e "falhas" é sujeito no plural → "Ainda podem existir falhas".'
      }
    ]
  },
  {
    id: 'PT-R7',
    materia: 'Língua Portuguesa',
    sigla: 'PT',
    tema: 'Crase — Pronome Demonstrativo',
    tipoInicial: 'deslize',
    dataErro: '29/12/2026',
    notaOriginal: 'Fui desatento',
    apoio: {
      microRegra: 'Ocorre crase nos pronomes demonstrativos "aquele(s), aquela(s), aquilo" quando o termo anterior exigir a preposição "a". Teste: troque por "a este(s) / a esta(s) / a isto".',
      gatilho: 'Deu "a este(s)" → crase em "àquele(s)".',
      contraste: 'Antes de "esta / essa / isso" NÃO ocorre crase (não começam com vogal "a").',
      deckKey: null
    },
    variacoes: [
      {
        label: '1/3 • V/F (Original)',
        formato: 'VF',
        enunciado: 'Julgue o item (V ou F): Na frase "O juiz referiu-se àquela petição protocolada ontem", o sinal indicativo de crase está empregado corretamente.',
        opcoes: ['Certo (V)', 'Errado (F)'],
        correta: 0,
        explicacao: 'VERDADEIRO. Quem se refere, refere-se "a" alguma coisa. Preposição "a" + "aquela" = "àquela".'
      },
      {
        label: '2/3 • Espelho (A–E curta)',
        formato: 'AE_CURTA',
        enunciado: 'Assinale a alternativa em que a crase é OBRIGATÓRIA:',
        opcoes: [
          'A) Entreguei o processo aquela hora.',
          'B) Não vi aquela testemunha.',
          'C) Obedeço aquilo que a lei determina.',
          'D) Ela comprou aquele código.',
          'E) Chegamos a esta conclusão.'
        ],
        correta: 2,
        explicacao: 'Quem obedece, obedece "a" algo → "Obedeço àquilo que a lei determina".'
      },
      {
        label: '3/3 • Inversa (A–E longa)',
        formato: 'AE_LONGA',
        enunciado: 'Em relação ao uso do acento grave em pronomes demonstrativos segundo a norma culta exigida pela VUNESP, assinale a frase CORRETA:',
        opcoes: [
          'A) O servidor encaminhou o ofício à essa vara cível.',
          'B) O magistrado aludiu àquele artigo do Regimento Interno revogado.',
          'C) Ele prefere àquele processo antigo ao novo sistema eletrônico.',
          'D) A advogada consultou àquela certidão antes da audiência.',
          'E) Dirijo-me à esta doutora com todo respeito.'
        ],
        correta: 1,
        explicacao: 'Correta: B. Aludir exige preposição "a" → "aludiu àquele". Em A/E é proibido; em C/D não há preposição antes de VTD.'
      }
    ]
  },
  {
    id: 'PT-R9',
    materia: 'Língua Portuguesa',
    sigla: 'PT',
    tema: 'Concordância Nominal',
    tipoInicial: 'lacuna',
    dataErro: '29/12/2026',
    notaOriginal: 'Revisar concordância de anexo, bastante, meio, menos e é proibido.',
    apoio: {
      microRegra: '"Anexo/incluso/obrigado/quite" concordam com o substantivo ("em anexo" é invariável). "É proibido/bom/necessário" só concordam se houver determinante ("a/uma"). "Bastante" = muitos (varia). "Menos/alerta" = sempre invariáveis.',
      gatilho: 'Sem artigo: invariável ("É proibido entrada"). Com artigo: varia ("É proibida a entrada").',
      contraste: 'NUNCA existe "menas" nem "em anexos".',
      deckKey: null
    },
    variacoes: [
      {
        label: '1/3 • V/F (Original)',
        formato: 'VF',
        enunciado: 'Julgue o item (V ou F): A frase "Seguem anexo as cópias dos autos solicitadas pelo magistrado" está em conformidade com a norma culta.',
        opcoes: ['Certo (V)', 'Errado (F)'],
        correta: 1,
        explicacao: 'FALSO. "Anexo" é adjetivo e concorda com "as cópias": o correto é "Seguem ANEXAS as cópias" (ou "em anexo").'
      },
      {
        label: '2/3 • Espelho (A–E curta)',
        formato: 'AE_CURTA',
        enunciado: 'Assinale a frase com concordância nominal CORRETA:',
        opcoes: [
          'A) Havia menas pessoas na sala.',
          'B) É proibida entrada sem crachá.',
          'C) Ela está meia cansada hoje.',
          'D) Há bastantes motivos para revisar.',
          'E) Os autos seguem em anexos.'
        ],
        correta: 3,
        explicacao: '"Bastantes" = "muitos" (adjetivo, concorda com motivos).'
      },
      {
        label: '3/3 • Inversa (A–E longa)',
        formato: 'AE_LONGA',
        enunciado: 'No texto de uma portaria administrativa do tribunal, todas as regras de concordância nominal foram respeitadas na alternativa:',
        opcoes: [
          'A) É necessário a apresentação de documento oficial e seguem anexo as certidões.',
          'B) É necessária a apresentação de documento oficial e seguem anexas as certidões.',
          'C) É necessário a apresentação de documento oficial e os servidores estão bastantes atentos.',
          'D) É proibida a permanência após o expediente e havia menas filas no balcão.',
          'E) Os plantonistas permaneceram alertas durante a noite e as guias foram enviadas em anexas.'
        ],
        correta: 1,
        explicacao: 'Correta: B. Com o determinante "a", usa-se "É necessária a apresentação". Sem "em", o adjetivo concorda: "anexas as certidões".'
      }
    ]
  },
  {
    id: 'PT-R13',
    materia: 'Língua Portuguesa',
    sigla: 'PT',
    tema: 'Regência — Implicar',
    tipoInicial: 'lacuna',
    dataErro: '29/12/2026',
    notaOriginal: 'Jurava que "implicava em algo"',
    apoio: {
      microRegra: 'No sentido de "acarretar / ter como consequência", o verbo IMPLICAR é transitivo direto (VTD) — PROIBIDO usar a preposição "em" na norma culta.',
      gatilho: 'Acarretar algo → Implicar algo (ZERO "em").',
      contraste: 'Só existe "em" no sentido raro de "envolver-se/enredar-se". Em prova VUNESP, corte o "em".',
      deckKey: null
    },
    variacoes: [
      {
        label: '1/3 • V/F (Original)',
        formato: 'VF',
        enunciado: 'Julgue o item (V ou F): De acordo com a norma culta, a frase "O atraso na entrega dos autos implicará em prejuízo às partes" está correta.',
        opcoes: ['Certo (V)', 'Errado (F)'],
        correta: 1,
        explicacao: 'FALSO. No sentido de acarretar, "implicar" é VTD: o correto é "implicará prejuízo às partes" (sem "em").'
      },
      {
        label: '2/3 • Espelho (A–E curta)',
        formato: 'AE_CURTA',
        enunciado: 'Assinale a alternativa que obedece à regência culta:',
        opcoes: [
          'A) A decisão implica em multa.',
          'B) O erro implicou na anulação.',
          'C) A falta de prova implica absolvição.',
          'D) A mudança implicará em custos.',
          'E) O ato implicou no indeferimento.'
        ],
        correta: 2,
        explicacao: 'Apenas C usa "implica absolvição" sem a preposição "em".'
      },
      {
        label: '3/3 • Inversa (A–E longa)',
        formato: 'AE_LONGA',
        enunciado: 'Considerando a regência verbal de "implicar" e "assistir" na norma padrão, assinale a frase integralmente CORRETA:',
        opcoes: [
          'A) A perda do prazo implica em preclusão, e o advogado assistiu o julgamento atento.',
          'B) A perda do prazo implica preclusão, e o advogado assistiu ao julgamento atento.',
          'C) A perda do prazo implica em preclusão, e o advogado assistiu ao julgamento atento.',
          'D) A perda do prazo implica preclusão, e o advogado assistiu o julgamento no plenário.',
          'E) A perda do prazo implicou na preclusão, pois assistimos a tudo no plenário.'
        ],
        correta: 1,
        explicacao: 'Correta: B. "Implicar" (acarretar) = VTD sem "em"; "Assistir" (ver/presenciar) = VTI com "a".'
      }
    ]
  }
];
