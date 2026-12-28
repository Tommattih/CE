// data/decks/dpc.js — Deck completo e detalhado de Direito Processual Civil (DPC) para TJ-SP
window.DECK_ROUTES = window.DECK_ROUTES || {};

window.DECK_ROUTES.dpc = {
  id: 'dpc',
  sigla: 'DPC',
  nome: 'Direito Processual Civil',
  theme: 'theme-dpc',
  leiMae: 'Lei nº 13.105/2015 (CPC), Lei nº 9.099/1995 (JEC) e Lei nº 12.153/2009 (JEFP)',
  cards: [
    // =========================================================================
    // 1. PARTES, PROCURADORES, GRATUIDADE E LITIGÂNCIA DE MÁ-FÉ (Arts. 70 a 112)
    // =========================================================================
    {
      artigo: 'Arts. 70 a 76 — Capacidade Processual e Irregularidade',
      relevancia: 'Média',
      leiSeca: 'Art. 70 - Toda pessoa que se encontre no exercício de seus direitos tem capacidade para estar em juízo. Art. 72 - O juiz nomeará curador especial ao: I - incapaz, se não tiver representante legal ou se os interesses deste colidirem com os daquele; II - réu preso revel, bem como ao réu revel citado por edital ou com hora certa, enquanto não for constituído advogado. Art. 76 - Verificada a incapacidade processual ou a irregularidade da representação da parte, o juiz suspenderá o processo e designará prazo razoável para que seja sanado o vício.',
      regra: 'Incapaz sem representante, réu preso revel e réu revel citado por edital ou hora certa recebem curador especial (exercido pela Defensoria Pública). Vício na representação não extingue de plano: o juiz suspende e dá prazo para sanar.',
      exemplo: 'Réu citado por edital que não contesta (revel) tem direito a curador especial nomeado pelo juiz.',
      triggers: [
        { icon: '🛡️', text: 'Curador especial: incapaz, preso revel, edital/hora certa' },
        { icon: '⏸️', text: 'Vício de representação: suspende e dá prazo' }
      ]
    },
    {
      artigo: 'Arts. 77 a 81 — Deveres das Partes e Litigância de Má-Fé',
      relevancia: 'Alta',
      leiSeca: 'Art. 80 - Considera-se litigante de má-fé aquele que: I - deduzir pretensão ou defesa contra texto expresso de lei ou fato incontroverso; II - alterar a verdade dos fatos; III - usar do processo para conseguir objetivo ilegal; IV - opuser resistência injustificada ao andamento do processo; V - proceder de modo temerário em qualquer incidente ou ato do processo; VI - provocar incidente manifestamente infundado; VII - interpuser recurso com intuito manifestamente protelatório. Art. 81 - De ofício ou a requerimento, o juiz condenará o litigante de má-fé a pagar multa, que deverá ser superior a 1% e inferior a 10% do valor corrigido da causa.',
      regra: 'Multa por litigância de má-fé: > 1% e < 10% do valor corrigido da causa (além de indenização e honorários). Se o valor da causa for irrisório ou inestimável, pode ser fixada em até 10 salários mínimos (art. 81, § 2º).',
      exemplo: 'Parte que altera propositalmente a verdade dos fatos nos autos é condenada em multa de 5% do valor da causa.',
      triggers: [
        { icon: '💸', text: 'Multa: > 1% e < 10% do valor da causa' },
        { icon: '📊', text: 'Valor irrisório: até 10 salários mínimos' }
      ]
    },
    {
      artigo: 'Arts. 98 a 102 — Gratuidade da Justiça',
      relevancia: 'Alta',
      leiSeca: 'Art. 98 - A pessoa natural ou jurídica, brasileira ou estrangeira, com insuficiência de recursos para pagar as custas, as despesas processuais e os honorários advocatícios tem direito à gratuidade da justiça. Art. 99, § 3º - Presume-se verdadeira a alegação de insuficiência deduzida exclusivamente por pessoa natural. Art. 100 - Deferido o pedido, a parte contrária poderá oferecer impugnação na contestação, na réplica, nas contrarrazões de recurso ou em 15 dias.',
      regra: 'Presunção relativa de hipossuficiência vale APENAS para pessoa natural (PJ precisa comprovar!). A gratuidade não afasta a responsabilidade do beneficiário pelas despesas/honorários, mas deixa a obrigação sob condição suspensiva de exigibilidade por 5 anos (art. 98, § 3º).',
      exemplo: 'Pessoa natural pede gratuidade em ação; o juiz só pode indeferir se houver nos autos elementos que evidenciem a falta dos pressupostos.',
      triggers: [
        { icon: '✅', text: 'Presunção: só para pessoa natural' },
        { icon: '⏳', text: 'Condição suspensiva: 5 anos' }
      ]
    },

    // =========================================================================
    // 2. DO JUIZ, IMPEDIMENTO, SUSPEIÇÃO E AUXILIARES (Arts. 139 a 155)
    // =========================================================================
    {
      artigo: 'Arts. 139 a 143 — Poderes e Responsabilidade do Juiz',
      relevancia: 'Média',
      leiSeca: 'Art. 139 - O juiz dirigirá o processo conforme as disposições deste Código, incumbindo-lhe: I - assegurar às partes igualdade de tratamento; II - velar pela duração razoável do processo; III - prevenir ou reprimir qualquer ato contrário à dignidade da justiça; IV - determinar todas as medidas indutivas, coercitivas, mandamentais ou sub-rogatórias necessárias para assegurar o cumprimento de ordem judicial; VI - dilatar os prazos processuais e alterar a ordem de produção dos meios de prova. Art. 143 - O juiz responderá, civil e regressivamente, por perdas e danos quando: I - no exercício de suas funções, proceder com dolo ou fraude; II - recusar, omitir ou retardar, sem justo motivo, providência que deva ordenar de ofício ou a requerimento da parte.',
      regra: 'O juiz pode dilatar prazos (nunca reduzi-los sem anuência das partes). Na responsabilidade civil pessoal do juiz, exige-se dolo, fraude ou recusa/omissão/retardamento injustificado (não basta culpa simples).',
      exemplo: 'Juiz só responde regressivamente por perdas e danos se agir com dolo/fraude ou retardar ato sem justo motivo.',
      triggers: [
        { icon: '⚖️', text: 'Pode dilatar prazos e adequar rito' },
        { icon: '⚠️', text: 'Resp. pessoal: dolo, fraude ou omissão' }
      ]
    },
    {
      artigo: 'Art. 144 — Impedimento do Juiz (Critérios Objetivos)',
      relevancia: 'Alta',
      leiSeca: 'Art. 144 - Há impedimento do juiz, sendo-lhe vedado exercer suas funções no processo: I - em que interveio como mandatário da parte, oficiou como perito, funcionou como membro do MP ou prestou depoimento como testemunha; II - de que conheceu em outro grau de jurisdição, tendo proferido decisão; III - quando nele estiver postulando, como defensor público, advogado ou membro do MP, seu cônjuge ou companheiro, ou qualquer parente, consanguíneo ou afim, em linha reta ou colateral, até o 3º grau, inclusive; IV - quando for parte no processo ele próprio, seu cônjuge ou companheiro, ou parente até 3º grau; V - quando for sócio ou membro de direção/administração de PJ parte no processo; VI - quando for herdeiro presuntivo, donatário ou empregador de qualquer das partes; VII - em que figure como parte instituição de ensino com a qual tenha relação de emprego ou decorrente de contrato de prestação de serviços; VIII - em que figure como parte cliente do escritório de advocacia de seu cônjuge, companheiro ou parente até 3º grau, mesmo que patrocinado por advogado de outro escritório; IX - quando promover ação contra a parte ou seu advogado.',
      regra: 'Presunção absoluta de parcialidade (nulidade absoluta / cabe ação rescisória em até 2 anos — art. 966, II). Rol taxativo. Destaque VUNESP: inciso VIII (cliente do escritório do cônjuge/parente até 3º grau).',
      exemplo: 'Juiz é impedido de julgar ação em que o autor é cliente do escritório de advocacia de sua esposa, mesmo que outro advogado assine a petição.',
      triggers: [
        { icon: '🚫', text: 'Critério objetivo (nulidade absoluta)' },
        { icon: '👥', text: 'Parentesco até 3º grau (inclui afins)' },
        { icon: '⚠️', text: 'Cliente do escritório do cônjuge (VIII)' }
      ]
    },
    {
      artigo: 'Art. 145 — Suspeição do Juiz (Critérios Subjetivos)',
      relevancia: 'Alta',
      leiSeca: 'Art. 145 - Há suspeição do juiz: I - amigo íntimo ou inimigo de qualquer das partes ou de seus advogados; II - que receber presentes de pessoas que tiverem interesse na causa antes ou depois de iniciado o processo, que aconselhar alguma das partes acerca do objeto da causa ou que subministrar meios para atender às despesas do litígio; III - quando qualquer das partes for sua credora ou devedora, de seu cônjuge ou companheiro ou de parentes destes, em linha reta até o 3º grau, inclusive; IV - interessado no julgamento do processo em favor de qualquer das partes. § 1º Poderá o juiz declarar-se suspeito por motivo de foro íntimo, sem necessidade de declarar suas razões.',
      regra: 'Presunção relativa (preclui se não arguida em 15 dias do conhecimento do fato — art. 146). Não cabe se a parte provocou a suspeição ou praticou ato que signifique aceitação tácita (§ 2º).',
      exemplo: 'Juiz que é credor de uma das partes ou amigo íntimo do advogado dela deve declarar-se suspeito.',
      triggers: [
        { icon: '🤝', text: 'Amigo íntimo / inimigo (parte ou adv.)' },
        { icon: '💰', text: 'Credor, devedor, presentes, conselhos' },
        { icon: '🤫', text: 'Foro íntimo: dispensa fundamentação' }
      ]
    },
    {
      artigo: 'Arts. 146 e 148 — Arguição e Extensão aos Auxiliares',
      relevancia: 'Média',
      leiSeca: 'Art. 146 - No prazo de 15 dias, a contar do conhecimento do fato, a parte alegará o impedimento ou a suspeição, em petição específica dirigida ao juiz do processo. Art. 148 - Aplicam-se os motivos de impedimento e de suspeição: I - ao membro do MP; II - aos auxiliares da justiça; III - aos demais sujeitos imparciais do processo.',
      regra: 'Prazo para arguir: 15 dias da ciência do fato. Se o juiz não reconhecer, remete ao tribunal em 15 dias com suas razões. As mesmas causas valem para o MP e auxiliares da justiça (escreventes, peritos, oficiais).',
      exemplo: 'Escrevente parente até 3º grau do autor também sofre impedimento (art. 148, II).',
      triggers: [
        { icon: '⏳', text: 'Prazo de arguição: 15 dias' },
        { icon: '👥', text: 'Estende-se ao MP e auxiliares' }
      ]
    },
    {
      artigo: 'Arts. 149 a 155 — Auxiliares da Justiça (Escrivão e Oficial)',
      relevancia: 'Alta',
      leiSeca: 'Art. 152 - Incumbe ao escrivão ou ao chefe de secretaria: I - redigir, na forma legal, os ofícios, os mandados, as cartas precatórias e mais atos que pertencem ao seu ofício; II - efetivar as ordens judiciais, realizar citações e intimações, bem como praticar todos os demais atos que lhe forem atribuídos pelas normas de organização judiciária; III - comparecer às audiências ou, não podendo fazê-lo, designar servidor para substituí-lo; IV - manter sob sua guarda e responsabilidade os autos, não permitindo que saiam do cartório (salvo exceções); V - fornecer certidão de qualquer ato ou termo do processo, independentemente de despacho (observado segredo de justiça); VI - praticar, de ofício, os atos meramente ordinatórios.',
      regra: 'Atenção para prova de Escrevente: o escrivão fornece certidão de qualquer ato independentemente de despacho judicial (salvo segredo de justiça). Atos meramente ordinatórios independem de despacho.',
      exemplo: 'Advogado pede certidão de movimentação em processo público: escrivão expede sem precisar despachar com o juiz.',
      triggers: [
        { icon: '📜', text: 'Certidão independe de despacho' },
        { icon: '⚡', text: 'Atos meramente ordinatórios de ofício' }
      ]
    },

    // =========================================================================
    // 3. ATOS PROCESSUAIS: FORMA, TEMPO, PRAZOS E NULIDADES (Arts. 188 a 283)
    // =========================================================================
    {
      artigo: 'Arts. 188 a 192 — Forma, Publicidade e Segredo de Justiça',
      relevancia: 'Alta',
      leiSeca: 'Art. 189 - Os atos processuais são públicos, todavia tramitam em segredo de justiça os processos: I - em que o exija o interesse público ou social; II - que versem sobre casamento, separação de corpos, divórcio, separação, união estável, filiação, alimentos e guarda de crianças e adolescentes; III - em que constem dados protegidos pelo direito constitucional à intimidade; IV - que versem sobre arbitragem, inclusive sobre cumprimento de carta arbitral, desde que a confidencialidade estipulada na arbitragem seja comprovada perante o juízo.',
      regra: 'Regra: publicidade. Exceções (segredo de justiça): interesse público/social, família (divórcio, guarda, alimentos), intimidade e arbitragem com confidencialidade comprovada. Terceiro que demonstre interesse jurídico pode requerer certidão do dispositivo da sentença (§ 2º).',
      exemplo: 'Ação de divórcio e guarda tramita em segredo de justiça; partes e procuradores têm acesso integral.',
      triggers: [
        { icon: '🔒', text: 'Interesse público, família, intimidade, arbitragem' },
        { icon: '📄', text: 'Terceiro interessado: certidão do dispositivo' }
      ]
    },
    {
      artigo: 'Arts. 212 a 216 — Tempo e Feriados Forenses',
      relevancia: 'Alta',
      leiSeca: 'Art. 212 - Os atos processuais serão realizados em dias úteis, das 6 às 20 horas. § 1º Serão concluídos após as 20 horas os atos iniciados antes, quando o adiamento prejudicar a diligência ou causar grave dano. § 2º Independentemente de autorização judicial, as citações, intimações e penhoras poderão realizar-se no período de férias forenses, nos feriados ou em dias úteis fora do horário estabelecido, observado o art. 5º, XI, da CF (inviolabilidade do domicílio).',
      regra: 'Regra geral: dias úteis, das 6h às 20h. Citações, intimações e penhoras podem ser feitas em férias, feriados ou fora do horário SEM autorização judicial! Recesso de advogados: 20 de dezembro a 20 de janeiro (art. 220).',
      exemplo: 'Oficial de justiça pode cumprir citação no sábado às 10h sem precisar de autorização do juiz.',
      triggers: [
        { icon: '⏰', text: 'Dias úteis, das 6h às 20h' },
        { icon: '⚡', text: 'Citação/intimação/penhora: sem autorização' },
        { icon: '🏖️', text: 'Suspensão de prazos: 20/dez a 20/jan' }
      ]
    },
    {
      artigo: 'Arts. 219 a 224 — Contagem de Prazos (Dias Úteis!)',
      relevancia: 'Alta',
      leiSeca: 'Art. 219 - Na contagem de prazo em dias, estabelecido por lei ou pelo juiz, computar-se-ão somente os dias úteis. Art. 224 - Salvo disposição em contrário, os prazos serão contados excluindo o dia do começo e incluindo o dia do vencimento. § 1º Os dias do começo e do vencimento do prazo serão protraídos para o primeiro dia útil seguinte, se coincidirem com dia em que o expediente forense for encerrado antes ou iniciado depois da hora normal ou houver indisponibilidade da comunicação eletrônica.',
      regra: 'No CPC/2015, todos os prazos processuais em dias são em DIAS ÚTEIS (exclui o dia do começo, inclui o do vencimento). Data de publicação no DJe = 1º dia útil seguinte ao da disponibilização.',
      exemplo: 'Disponibilizado no DJe sexta-feira → publicado segunda → prazo começa a contar na terça-feira.',
      triggers: [
        { icon: '📅', text: 'Somente dias úteis (CPC)' },
        { icon: '➕', text: 'Exclui começo, inclui vencimento' }
      ]
    },
    {
      artigo: 'Arts. 228 e 229 — Prazo do Escrivão e Prazo em Dobro',
      relevancia: 'Média',
      leiSeca: 'Art. 228 - Incumbirá ao serventuário remeter os autos conclusos no prazo de 1 dia e executar os atos processuais no prazo de 5 dias, contados da data em que houver concluído o ato processual anterior ou tiver ciência da ordem. Art. 229 - Os litisconsortes que tiverem diferentes procuradores, de escritórios de advocacia distintos, terão prazos contados em dobro para todas as suas manifestações (§ 2º NÃO se aplica aos processos em autos eletrônicos!).',
      regra: 'Memorize: prazo do escrivão = 1 dia para conclusão / 5 dias para cumprir atos. Prazo em dobro do art. 229 vale apenas para autos físicos (NÃO vale no processo eletrônico — PJe).',
      exemplo: 'Dois réus com advogados de escritórios diferentes em processo digital: prazo é simples (não dobra).',
      triggers: [
        { icon: '⏳', text: 'Escrivão: 1d conclusão | 5d executar' },
        { icon: '🚫', text: 'Sem dobro em autos eletrônicos' }
      ]
    },
    {
      artigo: 'Arts. 238 a 246 — Citação: Conceito, Efeitos e Modalidades',
      relevancia: 'Alta',
      leiSeca: 'Art. 240 - A citação válida, ainda quando ordenada por juízo incompetente, induz litispendência, torna litigiosa a coisa e constitui em mora o devedor (interrompe a prescrição, retroagindo à data da propositura). Art. 246 - A citação será feita preferencialmente por meio eletrônico (Lei 14.195/2021). Não havendo confirmação em até 3 dias úteis, faz-se por correio, oficial de justiça, escrivão ou edital.',
      regra: 'Atenção à atualização da Lei 14.195/2021: citação preferencial é por MEIO ELETRÔNICO (confirmar em 3 dias úteis). Efeitos da citação válida ocorrem mesmo se ordenada por juiz incompetente!',
      exemplo: 'Empresa não confirma recebimento da citação eletrônica em 3 dias úteis: deve justificar na 1ª oportunidade ou paga multa de até 5% do valor da causa (art. 246, § 1º-C).',
      triggers: [
        { icon: '💻', text: 'Preferencial: meio eletrônico (3d úteis)' },
        { icon: '⚖️', text: 'Juiz incompetente também gera efeitos' }
      ]
    },
    {
      artigo: 'Art. 247 — Citação pelo Correio (Exceções)',
      relevancia: 'Alta',
      leiSeca: 'Art. 247 - A citação será feita por meio eletrônico ou pelo correio para qualquer comarca do País, exceto: I - nas ações de estado (ex.: divórcio, interdição, paternidade); II - quando o citando for incapaz; III - quando o citando for pessoa de direito público; IV - quando o citando residir em local não atendido pela entrega domiciliar de correspondência; V - quando o autor, justificadamente, a requerer de outra forma.',
      regra: 'A VUNESP adora cobrar as 5 exceções em que NÃO cabe citação pelo correio (ações de estado, incapaz, PJ de direito público, local sem correio, pedido justificado do autor).',
      exemplo: 'Ação de interdição ou contra a Fazenda Pública: vedada citação pelo correio.',
      triggers: [
        { icon: '🚫', text: 'Estado, incapaz, PJ dir. público' },
        { icon: '🚫', text: 'Local sem entrega / pedido justificado' }
      ]
    },
    {
      artigo: 'Arts. 252 a 256 — Citação por Hora Certa e por Edital',
      relevancia: 'Média',
      leiSeca: 'Art. 252 - Quando, por 2 vezes, o oficial de justiça houver procurado o citando em seu domicílio ou residência sem o encontrar, deverá, havendo suspeita de ocultação, intimar qualquer pessoa da família ou vizinho de que, no dia útil imediato, voltará a fim de efetuar a citação, na hora que designar. Art. 256 - Citação por edital: I - desconhecido ou incerto o citando; II - ignorado, incerto ou inacessível o lugar.',
      regra: 'Atenção ao número do CPC/2015: são 2 tentativas (e não 3 como no CPC/73!) para configurar suspeita de ocultação e fazer hora certa. Após a hora certa, o escrivão envia carta/telegrama em 10 dias (art. 254).',
      exemplo: 'Oficial vai duas vezes à casa do réu, suspeita de ocultação e avisa vizinho que voltará amanhã às 9h.',
      triggers: [
        { icon: '🔢', text: 'Hora certa: 2 tentativas + suspeita' },
        { icon: '✉️', text: 'Escrivão confirma por carta em 10d' }
      ]
    },
    {
      artigo: 'Arts. 260 a 268 — Cartas (Precatória, Rogatória, Ordem e Arbitral)',
      relevancia: 'Média',
      leiSeca: 'Art. 260 - São requisitos das cartas de ordem, precatória e rogatória: I - a indicação dos juízes de origem e de cumprimento do ato; II - o inteiro teor da petição, do despacho judicial e do instrumento do mandato conferido ao advogado; III - a menção do ato processual que lhe constitui o objeto; IV - o encerramento com a assinatura do juiz. Art. 267 - O juiz recusará cumprimento a carta precatória ou arbitral, devolvendo-a com decisão motivada quando: I - a carta não estiver revestida dos requisitos legais; II - faltar ao juiz competência em razão da matéria ou da hierarquia; III - o juiz tiver dúvida acerca de sua autenticidade.',
      regra: 'Carta precatória tem caráter itinerante (art. 262 — pode ser remetida a outro juízo se o ato precisar ser cumprido lá). O juiz pode recusar cumprimento se faltar requisito legal, competência absoluta ou autenticidade.',
      exemplo: 'Juiz deprecado recusa carta precatória sem assinatura do juiz deprecante.',
      triggers: [
        { icon: '✉️', text: 'Caráter itinerante (art. 262)' },
        { icon: '🚫', text: 'Recusa: sem requisito, comp. ou autenticidade' }
      ]
    },
    {
      artigo: 'Arts. 269 a 275 — Intimações (DJe, Pessoal e Carga)',
      relevancia: 'Alta',
      leiSeca: 'Art. 270 - As intimações realizam-se, sempre que possível, por meio eletrônico. Art. 272 - Quando não realizadas por meio eletrônico, consideram-se feitas as intimações pela publicação dos atos no órgão oficial. § 2º Sob pena de nulidade, é indispensável que da publicação constem os nomes das partes e de seus advogados, com o respectivo número de inscrição na OAB.',
      regra: 'A intimação da sociedade de advogados deve trazer o nome da sociedade + OAB. O advogado pode promover a intimação do advogado da outra parte pelo correio, com aviso de recebimento (art. 269, § 1º).',
      exemplo: 'Publicação no DJe sem o número da OAB ou sem o nome de uma das partes gera nulidade.',
      triggers: [
        { icon: '💻', text: 'Preferência: meio eletrônico' },
        { icon: '⚠️', text: 'DJe: nome partes + adv. + OAB' }
      ]
    },
    {
      artigo: 'Arts. 276 a 283 — Nulidades Processuais',
      relevancia: 'Média',
      leiSeca: 'Art. 277 - Quando a lei prescrever determinada forma, o juiz considerará válido o ato se, realizado de outro modo, lhe alcançar a finalidade. Art. 278 - A nulidade dos atos deve ser alegada na primeira oportunidade em que couber à parte falar nos autos, sob pena de preclusão. Art. 280 - As citações e as intimações serão nulas quando feitas sem observância das prescrições legais.',
      regra: 'Princípio da instrumentalidade das formas (art. 277): se atingiu a finalidade e não houve prejuízo, o ato é válido. A parte que deu causa à nulidade não pode requerê-la (art. 276).',
      exemplo: 'Citação feita sem forma rigorosa, mas o réu comparece espontaneamente e contesta: ato válido.',
      triggers: [
        { icon: '🎯', text: 'Instrumentalidade das formas (art. 277)' },
        { icon: '⏳', text: 'Alegar na 1ª oportunidade (preclusão)' }
      ]
    },

    // =========================================================================
    // 4. TUTELAS PROVISÓRIAS (Arts. 294 a 311)
    // =========================================================================
    {
      artigo: 'Arts. 294 e 300 — Tutela de Urgência (Antecipada e Cautelar)',
      relevancia: 'Alta',
      leiSeca: 'Art. 294 - A tutela provisória pode fundamentar-se em urgência ou evidência. Parágrafo único - A tutela provisória de urgência, cautelar ou antecipada, pode ser concedida em caráter antecedente ou incidental. Art. 300 - A tutela de urgência será concedida quando houver elementos que evidenciem a probabilidade do direito e o perigo de dano ou o risco ao resultado útil do processo.',
      regra: 'Requisitos da urgência: (1) probabilidade do direito + (2) perigo de dano ou risco ao resultado útil. Tutela antecipada satisfativa tem vedação se houver perigo de irreversibilidade dos efeitos (art. 300, § 3º).',
      exemplo: 'Pedido liminar para cirurgia de urgência: tutela provisória de urgência antecipada.',
      triggers: [
        { icon: '⚡', text: 'Probabilidade + perigo de dano' },
        { icon: '🚫', text: 'Antecipada: veda irreversibilidade' }
      ]
    },
    {
      artigo: 'Art. 311 — Tutela da Evidência (Sem Perigo de Dano!)',
      relevancia: 'Alta',
      leiSeca: 'Art. 311 - A tutela da evidência será concedida, independentemente da demonstração de perigo de dano ou de risco ao resultado útil do processo, quando: I - ficar caracterizado o abuso do direito de defesa ou o manifesto propósito protelatório da parte; II - as alegações de fato puderem ser comprovadas apenas documentalmente e houver tese firmada em julgamento de casos repetitivos ou em súmula vinculante; III - se tratar de pedido reipersecutório fundado em prova documental adequada do contrato de depósito; IV - a petição inicial for instruída com prova documental suficiente dos fatos constitutivos do direito do autor, a que o réu não oponha prova capaz de gerar dúvida razoável.',
      regra: 'Pegadinha clássica: tutela da evidência **dispensa** demonstração de perigo de dano! Nos incisos II e III, o juiz pode decidir **liminarmente** (antes de ouvir o réu — parágrafo único).',
      exemplo: 'Tese firmada em súmula vinculante + prova documental: juiz concede tutela da evidência liminarmente.',
      triggers: [
        { icon: '🚫', text: 'Dispensa perigo de dano' },
        { icon: '⚡', text: 'Liminar apenas nos incisos II e III' }
      ]
    },

    // =========================================================================
    // 5. PROCEDIMENTO COMUM: INICIAL, DEFESA, SANEAMENTO, PROVAS E SENTENÇA
    // =========================================================================
    {
      artigo: 'Arts. 319 e 321 — Petição Inicial e Emenda',
      relevancia: 'Alta',
      leiSeca: 'Art. 321 - O juiz, ao verificar que a petição inicial não preenche os requisitos dos arts. 319 e 320 ou que apresenta defeitos e irregularidades capazes de dificultar o julgamento de mérito, determinará que o autor, no prazo de 15 dias, a emende ou a complete, indicando com precisão o que deve ser corrigido ou completado.',
      regra: 'Prazo para emenda da inicial = 15 dias úteis. O juiz deve indicar com precisão o defeito antes de indeferir.',
      exemplo: 'Faltando o valor da causa, o juiz intima o autor para emendar em 15 dias.',
      triggers: [
        { icon: '⏳', text: 'Emenda da inicial: 15 dias' },
        { icon: '🎯', text: 'Juiz deve precisar o defeito' }
      ]
    },
    {
      artigo: 'Art. 332 — Improcedência Liminar do Pedido',
      relevancia: 'Alta',
      leiSeca: 'Art. 332 - Nas causas que dispensem a fase instrutória, o juiz, independentemente da citação do réu, julgará liminarmente improcedente o pedido que contrariar: I - enunciado de súmula do STF ou do STJ; II - acórdão proferido pelo STF ou STJ em julgamento de recursos repetitivos; III - entendimento firmado em IRDR ou IAC; IV - enunciado de súmula de tribunal de justiça sobre direito local. § 1º Também poderá julgar liminarmente improcedente se verificar a prescrição ou a decadência.',
      regra: 'Julga o MÉRITO contra o autor sem citar o réu. Da apelação do autor cabe juízo de retratação pelo juiz em 5 dias (§ 3º).',
      exemplo: 'Autor entra com ação contrariando súmula vinculante: juiz julga improcedente de plano.',
      triggers: [
        { icon: '⚡', text: 'Sem citar o réu (julga mérito)' },
        { icon: '📜', text: 'Súmula STF/STJ, repetitivo, IRDR, presc.' },
        { icon: '↩️', text: 'Retratação na apelação: 5 dias' }
      ]
    },
    {
      artigo: 'Art. 334 — Audiência de Conciliação ou Mediação',
      relevancia: 'Alta',
      leiSeca: 'Art. 334 - Se a petição inicial preencher os requisitos essenciais e não for o caso de improcedência liminar do pedido, o juiz designará audiência de conciliação ou de mediação com antecedência mínima de 30 dias, devendo ser citado o réu com pelo menos 20 dias de antecedência. § 4º A audiência não será realizada: I - se AMBAS as partes manifestarem, expressamente, desinteresse na composição consensual; II - quando não se admitir a autocomposição.',
      regra: 'Decore os 3 prazos do art. 334: designar com 30 dias de antecedência; citar o réu 20 dias antes; réu manifesta desinteresse até 10 dias antes (§ 5º). Ausência injustificada = multa até 2% (§ 8º).',
      exemplo: 'Se apenas o autor disser que não quer audiência, ela ACONTECE (precisa de desinteresse de AMBAS as partes).',
      triggers: [
        { icon: '📅', text: '30d designar | 20d citar | 10d recusar' },
        { icon: '🚫', text: 'Só cancela se AMBAS recusarem' },
        { icon: '💸', text: 'Ausência: multa até 2%' }
      ]
    },
    {
      artigo: 'Arts. 335 a 343 — Contestação e Reconvenção',
      relevancia: 'Alta',
      leiSeca: 'Art. 335 - O réu poderá oferecer contestação, por petição, no prazo de 15 dias, cujo termo inicial será a data: I - da audiência de conciliação/mediação (ou última sessão); II - do protocolo do pedido de cancelamento da audiência pelo réu (quando ambas recusaram). Art. 343 - Na contestação, é lícito ao réu propor reconvenção para manifestar pretensão própria, conexa com a ação principal ou com o fundamento da defesa.',
      regra: 'A reconvenção agora é apresentada DENTRO da própria contestação (não precisa de peça autônoma!). O réu pode propor reconvenção mesmo se não contestar (art. 343, § 6º).',
      exemplo: 'Autor cobra dívida; réu contesta e, na mesma peça, pede indenização por cobrança indevida (reconvenção).',
      triggers: [
        { icon: '⏳', text: 'Prazo da contestação: 15 dias' },
        { icon: '🔄', text: 'Reconvenção dentro da contestação' }
      ]
    },
    {
      artigo: 'Arts. 344 a 346 — Revelia e Seus Efeitos',
      relevancia: 'Alta',
      leiSeca: 'Art. 344 - Se o réu não contestar a ação, será considerado revel e presumir-se-ão verdadeiras as alegações de fato formuladas pelo autor. Art. 345 - A revelia NÃO produz o efeito mencionado no art. 344 se: I - havendo pluralidade de réus, algum deles contestar a ação; II - o litígio versar sobre direitos indisponíveis; III - a petição inicial não estiver acompanhada de instrumento que a lei considere indispensável à prova do ato; IV - as alegações de fato formuladas pelo autor forem inverossímeis ou estiverem em contradição com prova constante dos autos.',
      regra: 'Mesmo revel, o réu pode intervir no processo em qualquer fase, recebendo-o no estado em que se encontrar (art. 346, parágrafo único).',
      exemplo: 'Ação contra dois réus solidários: se um contesta os fatos comuns, afasta o efeito material da revelia para o outro.',
      triggers: [
        { icon: '⚠️', text: 'Presunção relativa de veracidade dos fatos' },
        { icon: '🚫', text: '4 exceções (pluralidade, indisponível...)' }
      ]
    },
    {
      artigo: 'Arts. 354 a 357 — Julgamento Antecipado e Saneamento',
      relevancia: 'Média',
      leiSeca: 'Art. 355 - O juiz julgará antecipadamente o pedido, proferindo sentença com resolução de mérito, quando: I - não houver necessidade de produção de outras provas; II - o réu for revel, ocorrer o efeito previsto no art. 344 e não houver requerimento de prova. Art. 357, § 1º - Realizado o saneamento, as partes têm o direito de pedir esclarecimentos ou solicitar ajustes, no prazo comum de 5 dias, findo o qual a decisão se torna estável.',
      regra: 'O saneamento fixa as questões de fato e de direito e distribui o ônus da prova. As partes têm 5 dias comuns para pedir esclarecimentos/ajustes. Rol de testemunhas: prazo comum não superior a 15 dias (§ 4º).',
      exemplo: 'Questão exclusivamente de direito dispensa audiência de instrução e permite julgamento antecipado do mérito.',
      triggers: [
        { icon: '⚡', text: 'Julgamento antecipado: dispensa provas' },
        { icon: '⏳', text: 'Ajustes no saneamento: 5d comuns' }
      ]
    },
    {
      artigo: 'Art. 373 — Ônus da Prova (Estático e Dinâmico)',
      relevancia: 'Alta',
      leiSeca: 'Art. 373 - O ônus da prova incumbe: I - ao autor, quanto ao fato constitutivo de seu direito; II - ao réu, quanto à existência de fato impeditivo, modificativo ou extintivo do direito do autor. § 1º Nos casos previstos em lei ou diante de peculiaridades da causa relacionadas à impossibilidade ou à excessiva dificuldade de cumprir o encargo, poderá o juiz atribuir o ônus da prova de modo diverso (distribuição dinâmica), mediante decisão fundamentada.',
      regra: 'Regra clássica: autor prova fato constitutivo; réu prova fato impeditivo, modificativo ou extintivo. Na distribuição dinâmica, o juiz deve dar oportunidade à parte de se desincumbir do ônus.',
      exemplo: 'Em ação de cobrança, o autor prova a dívida e o réu prova o pagamento (fato extintivo).',
      triggers: [
        { icon: '👤', text: 'Autor: constitutivo | Réu: imp./mod./ext.' },
        { icon: '🔄', text: 'Dinâmica: decisão fundamentada' }
      ]
    },
    {
      artigo: 'Arts. 385 a 395 — Depoimento Pessoal e Confissão',
      relevancia: 'Baixa/Média',
      observacao: 'Cobrança menos frequente na VUNESP, mas aparece em provas de letra de lei.',
      leiSeca: 'Art. 385 - Cabe à parte requerer o depoimento pessoal da outra parte, a fim de interrogá-la na audiência de instrução e julgamento. § 1º Se a parte, pessoalmente intimada para prestar depoimento pessoal e advertida da pena de confesso, não comparecer ou, comparecendo, se recusar a depor, o juiz aplicar-lhe-á a pena de confissão. Art. 389 - Há confissão, judicial ou extrajudicial, quando a parte admite a verdade de fato contrário ao seu interesse e favorável ao do adversário. Art. 395 - A confissão é, em regra, indivisível.',
      regra: 'Observação: cobra-se principalmente a pena de confesso (exige intimação pessoal + advertência prévia!). A confissão não vale em ações sobre direitos indisponíveis (art. 392) e é indivisível em regra (não pode aceitar só o que favorece e rejeitar o resto).',
      exemplo: 'Parte intimada pessoalmente com advertência que falta à audiência sem justificativa sofre pena de confissão quanto à matéria de fato.',
      triggers: [
        { icon: '⚠️', text: 'Pena de confesso: intimação pessoal + advertência' },
        { icon: '🚫', text: 'Não vale para direitos indisponíveis' },
        { icon: '📌', text: 'Obs.: baixa/média cobrança' }
      ]
    },
    {
      artigo: 'Arts. 396 a 438 — Prova Documental e Arguição de Falsidade',
      relevancia: 'Baixa/Média',
      observacao: 'Cobrança menos frequente; destaque para o prazo de 15 dias.',
      leiSeca: 'Art. 430 - A falsidade deve ser suscitada na contestação, na réplica ou no prazo de 15 dias, contado a partir da intimação da juntada do documento aos autos. Art. 437, § 1º - Sempre que uma das partes requerer a juntada de documento aos autos, o juiz ouvirá, a seu respeito, a outra parte, que disporá do prazo de 15 dias para adotar qualquer das posturas indicadas no art. 436 (impugnar admissibilidade, autenticidade ou conteúdo).',
      regra: 'Observação: o ponto mais cobrado desses artigos é o prazo unificado de 15 dias úteis tanto para se manifestar sobre documento novo juntado pela parte contrária quanto para arguir falsidade documental.',
      exemplo: 'Autor junta recibo na réplica: o réu tem 15 dias úteis para se manifestar ou arguir a falsidade do documento.',
      triggers: [
        { icon: '⏳', text: 'Manifestação / falsidade: 15 dias úteis' },
        { icon: '📌', text: 'Obs.: baixa/média cobrança' }
      ]
    },
    {
      artigo: 'Arts. 442 a 449 — Prova Testemunhal (Incapazes, Impedidos e Suspeitos)',
      relevancia: 'Média',
      leiSeca: 'Art. 447 - Podem depor como testemunhas todas as pessoas, exceto as incapazes, impedidas ou suspeitas. § 1º São incapazes: interdito por enfermidade mental, menor de 16 anos, cego/surdo quando a ciência depender do sentido que lhes falta. § 2º São impedidos: cônjuge, companheiro, ascendente, descendente e colateral até 3º grau. § 3º São suspeitos: inimigo da parte ou seu amigo íntimo; o que tiver interesse no litígio.',
      regra: 'Atenção: o juiz pode ouvir pessoas impedidas ou suspeitas como **informantes** (sem compromisso de dizer a verdade — § 4º e § 5º). Limite de testemunhas: 10 no total (máximo 3 por fato — art. 357, § 6º).',
      exemplo: 'Irmão da parte (2º grau) é testemunha impedida, mas pode ser ouvido como informante se estritamente necessário.',
      triggers: [
        { icon: '🚫', text: 'Incapaz (< 16 anos), impedido (até 3º), suspeito' },
        { icon: '🔢', text: 'Limite: 10 test. (máx. 3 por fato)' }
      ]
    },
    {
      artigo: 'Arts. 485 e 487 — Sentença Sem Mérito vs. Com Mérito',
      relevancia: 'Alta',
      leiSeca: 'Art. 485 (SEM resolução de mérito): indeferimento da inicial, abandono da causa pelo autor (> 30 dias), ausência de pressupostos, perempção/litispendência/coisa julgada, ausência de legitimidade/interesse, desistência da ação. Art. 487 (COM resolução de mérito): acolhe ou rejeita o pedido; decide sobre decadência ou prescrição; homologa reconhecimento do pedido, transação ou renúncia à pretensão.',
      regra: 'Decore a pegadinha clássica: **prescrição e decadência** = resolução **COM mérito** (art. 487, II)! Já **perempção, litispendência e coisa julgada** = **SEM mérito** (art. 485, V).',
      exemplo: 'Homologação de acordo (transação) e reconhecimento de prescrição são sentenças COM resolução de mérito.',
      triggers: [
        { icon: '❌', text: 'Art. 485 (sem mérito): perempção, desistência' },
        { icon: '✅', text: 'Art. 487 (com mérito): prescrição, decadência, acordo' }
      ]
    },
    {
      artigo: 'Arts. 502 a 508 — Coisa Julgada (Formal, Material e Eficácia Preclusiva)',
      relevancia: 'Baixa/Média',
      observacao: 'Cobrança pontual; atenção ao art. 508 (dedutíveis e não dedutíveis).',
      leiSeca: 'Art. 502 - Denomina-se coisa julgada material a autoridade que torna imutável e indiscutível a decisão de mérito não mais sujeita a recurso. Art. 504 - Não fazem coisa julgada: I - os motivos, ainda que importantes para determinar o alcance da parte dispositiva da sentença; II - a verdade dos fatos, estabelecida como fundamento da sentença. Art. 508 - Transitada em julgado a decisão de mérito, considerar-se-ão deduzidas e repelidas todas as alegações e as defesas que a parte poderia opor tanto ao acolhimento quanto à rejeição do pedido.',
      regra: 'Observação: coisa julgada formal = imutabilidade dentro do processo (vale para sentença sem mérito). Coisa julgada material = projeta efeitos para fora (só sentença de mérito). Motivos e verdade dos fatos NÃO fazem coisa julgada (art. 504).',
      exemplo: 'Após o trânsito em julgado da sentença de mérito, a parte não pode propor nova ação usando um argumento de defesa que esqueceu de alegar (art. 508).',
      triggers: [
        { icon: '🔒', text: 'Material: só mérito | Formal: dentro do processo' },
        { icon: '🚫', text: 'Motivos e fatos não fazem coisa julgada' },
        { icon: '📌', text: 'Obs.: baixa/média cobrança' }
      ]
    },
    {
      artigo: 'Arts. 523 a 525 — Cumprimento de Sentença (Pagar Quantia Certa)',
      relevancia: 'Alta',
      leiSeca: 'Art. 523 - No caso de condenação em quantia certa, o cumprimento definitivo da sentença far-se-á a requerimento do exequente, sendo o executado intimado para pagar o débito, no prazo de 15 dias. § 1º Não ocorrendo pagamento voluntário no prazo, o débito será acrescido de multa de 10% e, também, de honorários de advogado de 10%. Art. 525 - Transcorrido o prazo do art. 523 sem o pagamento voluntário, inicia-se o prazo de 15 dias para que o executado apresente impugnação.',
      regra: 'Sequência de prazos que despenca em prova: **15 dias úteis** para pagar voluntariamente → se não pagar, **+10% de multa + 10% de honorários** → abre mais **15 dias úteis** para impugnação ao cumprimento de sentença.',
      exemplo: 'Executado não paga em 15 dias: incidem multa de 10% e honorários de 10% sobre o valor devido.',
      triggers: [
        { icon: '⏳', text: '15d pagar → +10% multa + 10% honor.' },
        { icon: '⏳', text: 'Depois: 15d para impugnação' }
      ]
    },

    // =========================================================================
    // 6. RECURSOS NO CPC (Arts. 994 a 1.026)
    // =========================================================================
    {
      artigo: 'Arts. 994 e 1.003 — Rol de Recursos e Prazo Unificado',
      relevancia: 'Alta',
      leiSeca: 'Art. 994 - São cabíveis os seguintes recursos: I - apelação; II - agravo de instrumento; III - agravo interno; IV - embargos de declaração; V - recurso ordinário; VI - recurso especial; VII - recurso extraordinário; VIII - agravo em recurso especial ou extraordinário; IX - embargos de divergência. Art. 1.003, § 5º - Excetuados os embargos de declaração, o prazo para interpor os recursos e para responder-lhes é de 15 dias.',
      regra: 'Regra de ouro do CPC/2015: todos os recursos têm prazo de **15 dias úteis**, exceto os **Embargos de Declaração**, que têm prazo de **5 dias úteis**.',
      exemplo: 'Apelação, agravo de instrumento e agravo interno: todos 15 dias úteis.',
      triggers: [
        { icon: '⏳', text: 'Regra geral: 15 dias úteis' },
        { icon: '⏳', text: 'Exceção: Embargos = 5 dias úteis' }
      ]
    },
    {
      artigo: 'Arts. 1.009 a 1.012 — Apelação e Efeito Suspensivo',
      relevancia: 'Alta',
      leiSeca: 'Art. 1.009 - Da sentença cabe apelação. § 1º As questões resolvidas na fase de conhecimento, se a decisão a seu respeito não comportar agravo de instrumento, não são cobertas pela preclusão e devem ser suscitadas em preliminar de apelação. Art. 1.012 - A apelação terá efeito suspensivo. § 1º Começa a produzir efeitos imediatamente após a publicação a sentença que: I - homologa divisão/demarcação; II - condena a pagar alimentos; III - extingue sem resolução ou julga improcedente embargos do executado; IV - julga procedente pedido de instituição de arbitragem; V - confirma, concede ou revoga tutela provisória; VI - decreta interdição.',
      regra: 'O juiz de 1º grau não faz mais juízo de admissibilidade da apelação (art. 1.010, § 3º): intima o apelado para contrarrazões em 15 dias e remete direto ao Tribunal.',
      exemplo: 'Sentença que condena a pagar alimentos produz efeitos imediatamente (apelação sem efeito suspensivo).',
      triggers: [
        { icon: '⚖️', text: 'Regra: tem efeito suspensivo' },
        { icon: '⚠️', text: '6 exceções (alimentos, tutela, interdição...)' },
        { icon: '🚫', text: '1º grau não barra apelação' }
      ]
    },
    {
      artigo: 'Art. 1.015 — Agravo de Instrumento (Principais Hipóteses)',
      relevancia: 'Alta',
      leiSeca: 'Art. 1.015 - Cabe agravo de instrumento contra as decisões interlocutórias que versarem sobre: I - tutelas provisórias; II - mérito do processo; III - rejeição da alegação de convenção de arbitragem; IV - incidente de desconsideração da personalidade jurídica; V - rejeição do pedido de gratuidade da justiça ou acolhimento do pedido de sua revogação; VI - exibição ou posse de documento ou coisa; VII - exclusão de litisconsorte; VIII - rejeição do pedido de limitação do litisconsórcio; IX - admissão ou inadmissão de intervenção de terceiros; X - concessão, modificação ou revogação do efeito suspensivo aos embargos à execução; XI - redistribuição do ônus da prova; XIII - outros casos expressamente referidos em lei.',
      regra: 'STJ (Tema 988): o rol do art. 1.015 é de **taxatividade mitigada**, admitindo agravo de instrumento quando houver urgência decorrente da inutilidade do julgamento da questão apenas na apelação.',
      exemplo: 'Decisão que indefere gratuidade de justiça desafia agravo de instrumento (inciso V).',
      triggers: [
        { icon: '📌', text: 'Tutela, mérito, gratuidade, IDPJ' },
        { icon: '📜', text: 'STJ Tema 988: taxatividade mitigada' }
      ]
    },
    {
      artigo: 'Arts. 1.022 e 1.026 — Embargos de Declaração',
      relevancia: 'Alta',
      leiSeca: 'Art. 1.022 - Cabem embargos de declaração contra qualquer decisão judicial para: I - esclarecer obscuridade ou eliminar contradição; II - suprir omissão de ponto ou questão sobre o qual devia se pronunciar o juiz de ofício ou a requerimento; III - corrigir erro material. Art. 1.026 - Os embargos de declaração NÃO possuem efeito suspensivo e **interrompem** o prazo para a interposição de recurso.',
      regra: 'Prazo = 5 dias úteis. NÃO têm efeito suspensivo e **interrompem** (zeram e recomeçam!) o prazo para o próximo recurso. Embargos manifestamente protelatórios = multa de até 2% do valor atualizado da causa (§ 2º).',
      exemplo: 'Sentença omite pedido de honorários: embargos em 5 dias úteis interrompem o prazo da apelação.',
      triggers: [
        { icon: '⏳', text: 'Prazo: 5 dias úteis' },
        { icon: '🔄', text: 'Interrompem prazo (sem suspensivo)' },
        { icon: '💸', text: 'Protelatórios: multa até 2%' }
      ]
    },

    // =========================================================================
    // 7. JUIZADOS ESPECIAIS CÍVEIS — LEI 9.099/1995 (Arts. 1º a 59)
    // =========================================================================
    {
      artigo: 'Arts. 3º e 4º — Competência do JEC (Valor até 40 Sal. Mínimos)',
      relevancia: 'Alta',
      leiSeca: 'Art. 3º - O Juizado Especial Cível tem competência para conciliação, processo e julgamento das causas cíveis de menor complexidade, assim consideradas: I - as causas cujo valor não exceda a 40 vezes o salário mínimo; II - as enumeradas no art. 275, II, do CPC/73; III - a ação de despejo para uso próprio; IV - as ações possessórias sobre bens imóveis de valor não excedente a 40 salários mínimos.',
      regra: 'Até 20 salários mínimos: advogado facultativo (art. 9º). De 20 a 40 salários mínimos: advogado obrigatório. **Exclui** causas de natureza alimentar, falimentar, fiscal, interesse da Fazenda Pública, acidentes de trabalho, resíduos e estado/capacidade das pessoas.',
      exemplo: 'Ação de despejo para uso próprio tramita no JEC; ação de alimentos NÃO.',
      triggers: [
        { icon: '📊', text: 'Teto: 40 sal. mín. (≤ 20 sem adv.)' },
        { icon: '🚫', text: 'Exclui: alimentos, família, fazenda, falência' }
      ]
    },
    {
      artigo: 'Art. 8º — Quem Pode e Quem Não Pode Ser Parte no JEC',
      relevancia: 'Alta',
      leiSeca: 'Art. 8º - Não poderão ser partes, no processo instituído por esta Lei, o incapaz, o preso, as pessoas jurídicas de direito público, as empresas públicas da União, a massa falida e o insolvente civil. § 1º Somente serão admitidas a propor ação perante o JEC: I - as pessoas físicas capazes (excluídos os cessionários de direito de PJ); II - as microempresas e empresas de pequeno porte (ME/EPP); III - as OSCIPs; IV - as sociedades de crédito ao microempreendedor.',
      regra: 'Decore quem NÃO pode ser parte (nem autor nem réu): incapaz, preso, PJ de direito público, empresa pública da União, massa falida e insolvente civil.',
      exemplo: 'Pessoa jurídica de grande porte pode ser RÉ no JEC, mas NÃO pode ser autora.',
      triggers: [
        { icon: '🚫', text: 'Incapaz, preso, PJ dir. público, falida' },
        { icon: '✅', text: 'Autor: PF capaz, ME, EPP, OSCIP' }
      ]
    },
    {
      artigo: 'Arts. 18 a 20 — Citação (Vedado Edital!) e Revelia no JEC',
      relevancia: 'Alta',
      leiSeca: 'Art. 18, § 2º - Não se fará citação por edital. Art. 20 - Não comparecendo o demandado à sessão de conciliação ou à audiência de instrução e julgamento, reputar-se-ão verdadeiros os fatos alegados no pedido inicial, salvo se o contrário resultar da convicção do Juiz.',
      regra: 'Assim como no JECRIM, no JEC é **proibida** a citação por edital! Ausência do autor à audiência = extinção do processo sem mérito + pagamento de custas (art. 51, I).',
      exemplo: 'Réu não encontrado para citação no JEC: processo é extinto sem resolução do mérito.',
      triggers: [
        { icon: '🚫', text: 'NÃO cabe citação por edital' },
        { icon: '⚠️', text: 'Ausência do autor: extinção + custas' }
      ]
    },
    {
      artigo: 'Arts. 41 a 50 — Recursos no JEC (Inominado e Embargos)',
      relevancia: 'Alta',
      leiSeca: 'Art. 41 - Da sentença, excetuada a homologatória de conciliação ou laudo arbitral, caberá recurso para o próprio Juizado (julgado por Turma Recursal). Art. 42 - O recurso será interposto no prazo de 10 dias, contados da ciência da sentença, por petição escrita (preparo nas 48h seguintes!). Art. 48 - Embargos de declaração: prazo de 5 dias (interrompem o prazo).',
      regra: 'No JEC: **Recurso Inominado** = 10 dias úteis (julgado por Turma Recursal de 3 juízes de 1º grau; advogado obrigatório). Preparo em até **48 horas** após a interposição. **Embargos** = 5 dias úteis.',
      exemplo: 'Sem o recolhimento do preparo em 48h, o recurso inominado é julgado deserto (não cabe complementação).',
      triggers: [
        { icon: '⏳', text: 'Inominado: 10d (preparo em 48h)' },
        { icon: '⏳', text: 'Embargos: 5d (interrompe)' }
      ]
    },

    // =========================================================================
    // 8. JUIZADOS ESPECIAIS DA FAZENDA PÚBLICA — LEI 12.153/2009
    // =========================================================================
    {
      artigo: 'Arts. 2º a 5º — Competência e Teto do JEFP (60 Sal. Mínimos)',
      relevancia: 'Alta',
      leiSeca: 'Art. 2º - É de competência dos Juizados Especiais da Fazenda Pública processar, conciliar e julgar causas cíveis de interesse dos Estados, do Distrito Federal, dos Territórios e dos Municípios, até o valor de 60 salários mínimos. § 1º Não se incluem na competência: I - mandado de segurança, desapropriação, divisão e demarcação, populares, por improbidade administrativa, execuções fiscais e sobre direitos difusos e coletivos; II - causas sobre bens imóveis dos entes; III - ações que tenham como objeto a impugnação de pena de demissão ou sanções disciplinares.',
      regra: 'Atenção à diferença de tetos: **JEC = 40 salários mínimos** (facultativo) vs. **JEFP = 60 salários mínimos** (competência **absoluta** onde instalado!). Não abrange a União (a União é no JEF da Justiça Federal).',
      exemplo: 'Ação de servidor municipal contra o Município cobrando R$ 30 mil tramita obrigatoriamente no JEFP.',
      triggers: [
        { icon: '📊', text: 'Teto: 60 sal. mín. (comp. absoluta)' },
        { icon: '🚫', text: 'Não abrange a União nem demissão/MS' }
      ]
    },
    {
      artigo: 'Arts. 7º, 11 e 13 — Prazos, Provas, Remessa Necessária e RPV no JEFP',
      relevancia: 'Média',
      leiSeca: 'Art. 7º - Não haverá prazo diferenciado para a prática de qualquer ato processual pelas pessoas jurídicas de direito público, inclusive a interposição de recursos, devendo a citação para a audiência de conciliação ser efetuada com antecedência mínima de 30 dias. Art. 11 - Nas causas de que trata esta Lei, não haverá reexame necessário. Art. 13 - O pagamento de obrigação de pequeno valor (RPV) deverá ser efetuado no prazo máximo de 60 dias.',
      regra: 'Pegadinhas de ouro do JEFP: (1) Fazenda Pública **NÃO tem prazo em dobro**; (2) **NÃO há reexame necessário** (remessa necessária); (3) **RPV em até 60 dias**.',
      exemplo: 'No JEFP, o Estado de SP tem 10 dias úteis para recorrer (sem dobro) e sentença condenatória não sobe em reexame necessário.',
      triggers: [
        { icon: '🚫', text: 'Sem prazo em dobro e sem remessa nec.' },
        { icon: '⏳', text: 'Citação: 30d antes | RPV: até 60d' }
      ]
    }
  ]
};
