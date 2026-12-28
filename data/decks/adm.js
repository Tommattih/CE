// data/decks/adm.js — Deck completo e detalhado de Direito Administrativo (ADM) para TJ-SP
window.DECK_ROUTES = window.DECK_ROUTES || {};

window.DECK_ROUTES.adm = {
  id: 'adm',
  sigla: 'ADM',
  nome: 'Direito Administrativo',
  theme: 'theme-adm',
  leiMae: 'Lei Estadual nº 10.261/1968 (Estatuto SP — arts. 239 a 323) e Lei nº 8.429/1992 (LIA atualizada pela Lei 14.230/2021)',
  cards: [
    // =========================================================================
    // 1. ESTATUTO DOS FUNCIONÁRIOS PÚBLICOS DE SP — LEI 10.261/68 (Arts. 239 a 250)
    // =========================================================================
    {
      artigo: 'Art. 239 — Direito de Petição e Prazos',
      relevancia: 'Média',
      leiSeca: 'Art. 239 - É assegurado a qualquer pessoa, física ou jurídica, independentemente de pagamento, o direito de petição contra ilegalidade ou abuso de poder e para defesa de direitos. § 1º Em nenhuma hipótese, a Administração poderá recusar-se a protocolar, encaminhar ou apreciar a petição, sob pena de responsabilidade do agente.',
      regra: 'Gratuito e aberto a qualquer pessoa (física ou jurídica). A Administração nunca pode recusar protocolo, sob pena de responsabilidade do agente.',
      exemplo: 'Servidor apresenta requerimento contestando desconto indevido sem pagar taxa; o protocolo é obrigatório.',
      triggers: [
        { icon: '🆓', text: 'Independentemente de pagamento' },
        { icon: '🚫', text: 'Vedado recusar protocolo' }
      ]
    },
    {
      artigo: 'Art. 240 — Pedido de Reconsideração e Recurso Hierárquico',
      relevancia: 'Média',
      leiSeca: 'Art. 240 - Ao servidor é assegurado o direito de requerer ou representar, bem como, nos termos desta lei complementar, pedir reconsideração e recorrer de decisões, no prazo de 30 dias, salvo previsão legal específica.',
      regra: 'Prazo padrão para pedir reconsideração ou recorrer = 30 dias (salvo prazo específico na lei).',
      exemplo: 'Indeferimento de pedido de licença: servidor tem 30 dias para pedir reconsideração ou recorrer.',
      triggers: [
        { icon: '⏳', text: 'Prazo padrão: 30 dias' },
        { icon: '📌', text: 'Salvo previsão legal específica' }
      ]
    },
    {
      artigo: 'Art. 241 — Deveres do Funcionário Público (Rol Completo)',
      relevancia: 'Alta',
      leiSeca: 'Art. 241 - São deveres do funcionário: I - ser assíduo e pontual; II - cumprir as ordens superiores, representando quando forem manifestamente ilegais; III - desempenhar com zelo e presteza os trabalhos; IV - guardar sigilo sobre assuntos da repartição e despachos; V - representar aos superiores sobre irregularidades; VI - tratar com urbanidade as pessoas; VII - residir no local onde exerce o cargo, ou onde autorizado; VIII - providenciar atualização da declaração de família; IX - manter espírito de cooperação; X - zelar pela economia do material; XI - apresentar-se convenientemente trajado ou uniformizado; XII - atender prontamente requisições para defesa da Fazenda Pública e expedição de certidões; XIII - cooperar e manter espírito de solidariedade; XIV - estar em dia com as leis, regulamentos, regimentos, instruções e ordens de serviço.',
      regra: 'Pegadinha clássica da VUNESP: ordem superior deve ser cumprida, EXCETO quando manifestamente ilegal (dever de representar). Outro ponto cobrado: residir no local do cargo ou onde autorizado.',
      exemplo: 'Superior ordena destruir documento oficial sem base legal: servidor deve representar em vez de cumprir.',
      triggers: [
        { icon: '⚠️', text: 'Ordem ilegal = representar' },
        { icon: '🏠', text: 'Residir no local (ou autorizado)' },
        { icon: '🤝', text: 'Urbanidade, sigilo, assiduidade' }
      ]
    },
    {
      artigo: 'Art. 242 — Proibições ao Funcionário Público',
      relevancia: 'Alta',
      leiSeca: 'Art. 242 - Ao funcionário é proibido: I - referir-se depreciativamente em informação/parecer às autoridades ou atos da Administração (pode criticar do ponto de vista doutrinário ou de organização); II - retirar sem prévia permissão documento/objeto da repartição; III - entreter-se durante horas de trabalho em palestras, leituras ou atividades estranhas ao serviço; IV - deixar de comparecer sem causa justificada; V - tratar de interesses particulares na repartição; VI - promover manifestações de apreço ou desapreço dentro da repartição; VII - exercer comércio entre companheiros de serviço ou subscrever listas de donativos; VIII - empregar material do serviço público em serviço particular.',
      regra: 'Atenção ao inciso I: a crítica doutrinária ou de organização do serviço em trabalho assinado é PERMITIDA!',
      exemplo: 'Vender produtos ou fazer rifas entre colegas na repartição infringe o art. 242, VII.',
      triggers: [
        { icon: '✅', text: 'Crítica doutrinária assinada = permitida' },
        { icon: '🚫', text: 'Sem comércio/listas na repartição' },
        { icon: '🚫', text: 'Sem retirar documento sem permissão' }
      ]
    },
    {
      artigo: 'Art. 243 — Proibições Específicas (Mais Graves)',
      relevancia: 'Alta',
      leiSeca: 'Art. 243 - É proibido ainda ao funcionário: I - fazer contratos de natureza comercial/industrial com o Governo; II - participar de gerência/administração de empresas bancárias ou industriais/comerciais que mantenham relações comerciais/administrativas com o Governo; III - exercer emprego/função em empresas que prestem serviço ao Governo; IV - requerer/promover concessão de privilégios ou garantias de juros; V - exercer comércio/participar de sociedade comercial (exceto acionista, quotista ou comanditário); VI - constituir-se procurador de partes ou servir de intermediário perante qualquer repartição pública (exceto interesse de cônjuge ou parente até 2º grau); VII - aceitar representação de Estado estrangeiro sem autorização do Presidente da República; VIII - comerciar ou ter parte em sociedades comerciais nas condições do item II; IX - praticar a usura; X - constituir-se procurador/intermediário... XI - receber estipêndios de firmas fornecedoras.',
      regra: 'Exceções que a VUNESP adora cobrar: (1) pode ser acionista, quotista ou comanditário; (2) pode ser procurador perante repartição para cônjuge ou parente até 2º grau (e NÃO 3º grau!).',
      exemplo: 'Servidor atua como despachante de primo (4º grau) ou tio (3º grau) na repartição: PROIBIDO.',
      triggers: [
        { icon: '✅', text: 'Acionista/quotista/comanditário: pode' },
        { icon: '👨‍👩‍👧', text: 'Procurador: só cônjuge ou até 2º grau' },
        { icon: '🚫', text: 'Usura e estipêndios de fornecedores' }
      ]
    },
    {
      artigo: 'Art. 244 — Proibição de Acumulação Remunerada',
      relevancia: 'Média',
      leiSeca: 'Art. 244 - É vedada a acumulação remunerada de cargos, empregos e funções públicas, exceto nos casos previstos na Constituição Federal.',
      regra: 'A vedação abrange autarquias, fundações, empresas públicas e sociedades de economia mista. As exceções constitucionais (com compatibilidade de horários) são: 2 cargos de professor; 1 de professor + 1 técnico/científico; 2 de saúde com profissões regulamentadas.',
      exemplo: 'Escrevente do TJ-SP não pode acumular com outro cargo administrativo estadual.',
      triggers: [
        { icon: '🚫', text: 'Regra: vedada a acumulação' },
        { icon: '✅', text: 'Exceções da CF + compatibilidade' }
      ]
    },
    {
      artigo: 'Arts. 245 a 248 — Responsabilidade Civil e Reposição ao Erário',
      relevancia: 'Alta',
      leiSeca: 'Art. 245 - O funcionário é responsável por todos os prejuízos que, nessa qualidade, causar à Fazenda Estadual, por dolo ou culpa, devidamente apurados. Art. 248 - A importância da indenização será descontada do vencimento ou remuneração, e o desconto não excederá à 10ª parte (10%) do valor destes. Parágrafo único - No caso de alcance (desfalque) ou omissão de efetuar recolhimentos nos prazos, o desconto será de uma só vez (parcela única).',
      regra: 'Pegadinha numérica clássica da VUNESP: regra geral (culpa/prejuízo comum) = desconto máximo de 10% ao mês; alcance (desfalque) ou falta de recolhimento = parcela única!',
      exemplo: 'Servidor bate viatura oficial por culpa: indenização descontada em parcelas de até 10% do vencimento.',
      triggers: [
        { icon: '💸', text: 'Regra: até 10% do vencimento' },
        { icon: '⚠️', text: 'Alcance/desfalque: de uma só vez' }
      ]
    },
    {
      artigo: 'Arts. 247 e 250 — Independência das Instâncias',
      relevancia: 'Alta',
      leiSeca: 'Art. 247 - A responsabilidade administrativa não exime o funcionário da responsabilidade civil ou criminal, nem o pagamento da indenização o exime da pena disciplinar. Art. 250 - A responsabilidade administrativa é independente da civil e da criminal.',
      regra: 'As esferas civil, penal e administrativa são independentes e cumuláveis. Exceção: absolvição criminal por inexistência do fato ou negativa de autoria vincula e afasta as outras esferas.',
      exemplo: 'Servidor absolvido no crime por falta de provas ainda pode ser demitido no PAD.',
      triggers: [
        { icon: '⚖️', text: 'Independentes e cumuláveis' },
        { icon: '🛡️', text: 'Absolvição por inexistência/autoria afasta' }
      ]
    },

    // =========================================================================
    // 2. PENALIDADES, COMPETÊNCIA E PRESCRIÇÃO (Arts. 251 a 263)
    // =========================================================================
    {
      artigo: 'Arts. 251 e 253 — Rol de Penalidades e Repreensão',
      relevancia: 'Alta',
      leiSeca: 'Art. 251 - São penas disciplinares: I - repreensão; II - suspensão; III - multa; IV - demissão; V - demissão a bem do serviço público; VI - cassação de aposentadoria ou disponibilidade. Art. 253 - A pena de repreensão será aplicada por escrito, nos casos de indisciplina ou falta de cumprimento dos deveres.',
      regra: 'Repreensão é SEMPRE por escrito (nunca verbal). Não existe "advertência" no Estatuto de SP — o termo correto é REPREENSÃO.',
      exemplo: 'Servidor com falta leve de pontualidade recebe repreensão escrita.',
      triggers: [
        { icon: '🔢', text: '6 penalidades (sem "advertência")' },
        { icon: '📝', text: 'Repreensão: sempre por escrito' }
      ]
    },
    {
      artigo: 'Art. 254 — Suspensão e Conversão em Multa',
      relevancia: 'Alta',
      leiSeca: 'Art. 254 - A pena de suspensão, que não excederá de 90 dias, será aplicada em caso de falta grave ou de reincidência. § 1º O funcionário suspenso perderá todas as vantagens e direitos decorrentes do exercício do cargo. § 2º A autoridade que aplicar a pena de suspensão poderá converter essa penalidade em multa, na base de 50% por dia de vencimento ou remuneração, sendo o funcionário, nesse caso, obrigado a permanecer em serviço.',
      regra: 'Prazo máximo da suspensão = 90 dias. Na conversão em multa: 50% do dia e trabalha normalmente!',
      exemplo: 'Suspensão de 10 dias convertida em multa: servidor trabalha os 10 dias recebendo metade da remuneração diária.',
      triggers: [
        { icon: '⏳', text: 'Suspensão máxima: 90 dias' },
        { icon: '💸', text: 'Multa: 50% do dia (permanece trabalhando)' }
      ]
    },
    {
      artigo: 'Art. 256 — Demissão Simples',
      relevancia: 'Alta',
      leiSeca: 'Art. 256 - Será aplicada a pena de demissão nos casos de: I - abandono de cargo (> 30 dias consecutivos); II - procedimento irregular, de natureza grave; III - ineficiência no serviço (quando não couber readaptação); IV - aplicação indevida de dinheiros públicos; V - ausência ao serviço, sem causa justificável, por mais de 45 dias, interpoladamente, durante 1 ano.',
      regra: 'Decore os números mágicos da VUNESP: abandono de cargo = mais de 30 dias consecutivos; ausência interpolada = mais de 45 dias no período de 1 ano.',
      exemplo: 'Servidor falta 46 dias sem justificativa de forma alternada durante um ano: demissão simples.',
      triggers: [
        { icon: '📅', text: 'Abandono: > 30 dias consecutivos' },
        { icon: '📅', text: 'Interpoladas: > 45 dias em 1 ano' }
      ]
    },
    {
      artigo: 'Art. 257 — Demissão a Bem do Serviço Público',
      relevancia: 'Alta',
      leiSeca: 'Art. 257 - Será aplicada a pena de demissão a bem do serviço público ao funcionário que: I - for convencido de incontinência pública e escandalosa e de vício de jogos proibidos; II - praticar ato definido como crime contra a administração pública, a fé pública e a Fazenda Estadual; III - revelar segredos de que tenha conhecimento em razão do cargo; IV - praticar insubordinação grave; V - praticar, em serviço, ofensas físicas contra funcionários ou particulares (salvo legítima defesa); VI - lesar o patrimônio ou os cofres públicos; VII - receber ou solicitar propinas, comissões, presentes ou vantagens; VIII - pedir, por empréstimo, dinheiro ou quaisquer valores a pessoas que tratem de interesses ou o tenham na repartição; IX - exercer advocacia administrativa; X - apresentar com dolo declaração falsa em matéria de salário-família; XI - praticar ato definido como crime hediondo, tortura, tráfico ou terrorismo.',
      regra: 'É a pena mais grave para servidor ativo. Atenção aos incisos mais cobrados: pedir empréstimo a quem tem interesse na repartição, insubordinação grave, advocacia administrativa e ofensas físicas (salvo legítima defesa).',
      exemplo: 'Servidor pede dinheiro emprestado a advogado que despacha no cartório: demissão a bem do serviço público.',
      triggers: [
        { icon: '🚫', text: 'Incontinência, propina, empréstimo' },
        { icon: '⚖️', text: 'Ofensa física (salvo legítima defesa)' }
      ]
    },
    {
      artigo: 'Art. 259 — Cassação de Aposentadoria ou Disponibilidade',
      relevancia: 'Média',
      leiSeca: 'Art. 259 - Será aplicada a pena de cassação de aposentadoria ou disponibilidade, se ficar provado que o inativo: I - praticou, quando em atividade, falta grave para a qual é cominada nesta lei a pena de demissão ou de demissão a bem do serviço público; II - aceitou ilegalmente cargo ou função pública; III - aceitou representação de Estado estrangeiro sem prévia autorização do Presidente da República; IV - praticou a usura em qualquer de suas formas.',
      regra: 'O inativo também sofre punição: perde a aposentadoria se cometeu falta demissória na ativa ou se praticar usura/aceitar cargo ilegal na inatividade.',
      exemplo: 'Servidor se aposenta e, depois, descobre-se que desviou verbas na ativa: cassação da aposentadoria.',
      triggers: [
        { icon: '👴', text: 'Falta demissória praticada na ativa' },
        { icon: '🚫', text: 'Usura, cargo ilegal ou Estado estrangeiro' }
      ]
    },
    {
      artigo: 'Art. 260 — Competência para Aplicação das Penalidades',
      relevancia: 'Média',
      leiSeca: 'Art. 260 - Para aplicação das penalidades previstas no art. 251, são competentes: I - o Governador; II - os Secretários de Estado, o Procurador Geral do Estado e os Superintendentes de Autarquia; III - os Chefes de Gabinete, até a de suspensão; IV - os Coordenadores, até a de suspensão limitada a 60 dias; V - os Diretores de Departamento e Divisão, até a de suspensão limitada a 30 dias.',
      regra: 'Escada de competência: Demissão/cassação = Governador, Secretários, PGE e Superintendentes. Suspensão até 90d = Chefe de Gabinete. Até 60d = Coordenadores. Até 30d = Diretores.',
      exemplo: 'Diretor de Divisão não pode aplicar suspensão de 45 dias (limite dele é 30 dias).',
      triggers: [
        { icon: '👑', text: 'Demissão/cassação: Gov./Secr./PGE' },
        { icon: '📊', text: 'Suspensão: 90d (Gab.) | 60d (Coord.) | 30d (Dir.)' }
      ]
    },
    {
      artigo: 'Arts. 261 a 263 — Prescrição das Penalidades Disciplinares',
      relevancia: 'Alta',
      leiSeca: 'Art. 261 - Extingue-se a punibilidade pela prescrição: I - da falta sujeita à pena de repreensão, suspensão ou multa, em 2 anos; II - da falta sujeita à pena de demissão, demissão a bem do serviço público e cassação de aposentadoria/disponibilidade, em 5 anos; III - da falta prevista em lei como infração penal, no prazo de prescrição em abstrato da pena criminal, se for superior a 5 anos. § 1º A prescrição começa a correr: I - do dia em que a falta for cometida; II - nas faltas continuadas ou permanentes, do dia em que tenha cessado a continuação ou permanência. § 2º Interrompem a prescrição a portaria que instaura sindicância e a que instaura processo administrativo.',
      regra: 'Prazo corre do DIA EM QUE A FALTA FOR COMETIDA (NÃO da ciência!). A portaria que instaura sindicância ou PAD INTERROMPE a prescrição (zera e recomeça).',
      exemplo: 'Repreensão/suspensão/multa = 2 anos. Demissão/cassação = 5 anos. Crime = prazo penal se > 5 anos.',
      triggers: [
        { icon: '⏳', text: '2 anos: repr./susp./multa | 5 anos: dem./cass.' },
        { icon: '⚠️', text: 'Corre da DATA DA FALTA' },
        { icon: '🔄', text: 'Portaria de sind./PAD interrompe' }
      ]
    },

    // =========================================================================
    // 3. PROCEDIMENTOS DISCIPLINARES, TAC E PAD (Arts. 264 a 323)
    // =========================================================================
    {
      artigo: 'Arts. 264 a 270 — Apuração Preliminar, Sindicância e PAD',
      relevancia: 'Alta',
      leiSeca: 'Art. 265 - A autoridade que tomar conhecimento de irregularidade deverá promover sua apuração imediata, mediante apuração preliminar (prazo de 30 dias), se não for caso de sindicância ou PAD. Art. 268 - A sindicância será instaurada quando a falta disciplinar puder determinar as penas de repreensão, suspensão ou multa. Art. 270 - Será obrigatório o PAD quando a falta disciplinar puder determinar demissão, demissão a bem do serviço público ou cassação de aposentadoria ou disponibilidade.',
      regra: 'Escada disciplinar de SP: (1) Apuração preliminar (30d, sem contraditório); (2) Sindicância (repreensão, suspensão ou multa — 60d); (3) PAD (demissão ou cassação — 90d).',
      exemplo: 'Falta punível com suspensão de 30 dias pode ser apurada em sindicância (não exige PAD).',
      triggers: [
        { icon: '🔍', text: 'Apuração preliminar: 30 dias' },
        { icon: '⚖️', text: 'Sindicância: repr./susp./multa' },
        { icon: '🏛️', text: 'PAD: demissão ou cassação' }
      ]
    },
    {
      artigo: 'Art. 266 — Afastamento Preventivo',
      relevancia: 'Alta',
      leiSeca: 'Art. 266 - Determinada a instauração de sindicância ou PAD, ou no seu curso, havendo conveniência para a instrução ou para o serviço, poderá o Chefe de Gabinete determinar o afastamento preventivo do servidor por até 180 dias, prorrogáveis uma única vez por igual período, sem prejuízo dos vencimentos ou vantagens.',
      regra: 'Atenção: o afastamento preventivo é SEM prejuízo da remuneração! Prazo: até 180 dias + 1 prorrogação de 180 dias (total até 360 dias).',
      exemplo: 'Servidor afastado preventivamente para não interferir em testemunhas continua recebendo salário integral.',
      triggers: [
        { icon: '⏳', text: '180 dias (+ 1 prorrogação de 180d)' },
        { icon: '💰', text: 'SEM prejuízo de vencimentos' }
      ]
    },
    {
      artigo: 'Arts. 267-A a 267-P — Práticas Restaurativas e TAC (LC 1.361/2021)',
      relevancia: 'Média',
      leiSeca: 'Art. 267-A - A autoridade poderá celebrar Termo de Ajustamento de Conduta (TAC) nos casos de infrações disciplinares de menor potencial ofensivo (repreensão ou suspensão até 10 dias). Não cabe TAC se: houve reincidência, conduta causou prejuízo ao erário não ressarcido, ou o servidor já celebrou TAC nos últimos 2 anos.',
      regra: 'Novidade da LC 1.361/2021: TAC aplica-se a infrações leves (até 10 dias de suspensão), exige não ter firmado outro TAC nos últimos 2 anos e ressarcimento se houver dano.',
      exemplo: 'Servidor primário com falta punível com repreensão assina TAC comprometendo-se a cumprir metas de assiduidade.',
      triggers: [
        { icon: '🤝', text: 'Infrações leves (repr. ou susp. ≤ 10d)' },
        { icon: '⏳', text: 'Vedado novo TAC em 2 anos' }
      ]
    },
    {
      artigo: 'Arts. 273 e 277 — Prazos de Conclusão da Sindicância e do PAD',
      relevancia: 'Alta',
      leiSeca: 'Art. 273 - A sindicância deverá ser concluída no prazo de 60 dias. Art. 277 - O processo administrativo deverá ser instaurado no prazo improrrogável de 8 dias do recebimento da determinação, e concluído no prazo de 90 dias da citação do acusado.',
      regra: 'Memorize: Sindicância = 60 dias (até 3 testemunhas por acusado). PAD = 8 dias para instaurar + 90 dias da CITAÇÃO para concluir (até 5 testemunhas por acusado — art. 283).',
      exemplo: 'O prazo de 90 dias do PAD conta da citação do acusado, e não da portaria de instauração.',
      triggers: [
        { icon: '⏳', text: 'Sindicância: 60d (até 3 test.)' },
        { icon: '⏳', text: 'PAD: 90d da citação (até 5 test.)' }
      ]
    },
    {
      artigo: 'Arts. 278 a 292 — Citação, Interrogatório, Revelia e Alegações Finais (PAD)',
      relevancia: 'Alta',
      leiSeca: 'Art. 278 - Citação do acusado com antecedência mínima de 2 dias do interrogatório. Se não encontrado: edital publicado por 3 vezes no Diário Oficial (mínimo de 10 dias entre publicação e interrogatório). Art. 281 - Se revel, será designado advogado dativo. Art. 292 - Encerrada a instrução, vista ao advogado para alegações finais em 7 dias.',
      regra: 'Prazos do PAD de SP (muito cobrados pela VUNESP): citação pessoal 2 dias antes; edital 3 publicações (10 dias antes); alegações finais = 7 dias; decisão final = 20 dias.',
      exemplo: 'Acusado citado não comparece ao interrogatório: decretada revelia e nomeado advogado dativo.',
      triggers: [
        { icon: '⏳', text: 'Citação: 2d antes | Edital: 3x (10d antes)' },
        { icon: '⏳', text: 'Alegações finais: 7 dias' }
      ]
    },
    {
      artigo: 'Arts. 298 a 306 — Decisão Final e Nulidades no PAD',
      relevancia: 'Média',
      leiSeca: 'Art. 298 - Recebidos os autos com o relatório, a autoridade competente proferirá decisão no prazo de 20 dias. Art. 305 - Não será declarada a nulidade de nenhum ato processual que não houver influído na apuração da verdade substancial ou diretamente na decisão do processo ou sindicância.',
      regra: 'Princípio do prejuízo (pas de nullité sans grief): nulidade só é declarada se influir na verdade substancial ou na decisão final. Prazo de decisão = 20 dias.',
      exemplo: 'Erro formal irrelevante que não prejudicou a defesa não anula o PAD.',
      triggers: [
        { icon: '⏳', text: 'Decisão final: 20 dias' },
        { icon: '🛡️', text: 'Sem prejuízo = sem nulidade' }
      ]
    },
    {
      artigo: 'Arts. 312 a 314 — Recurso e Prazo na Esfera Disciplinar',
      relevancia: 'Alta',
      leiSeca: 'Art. 312 - Caberá recurso, por uma única vez, da decisão que aplicar penalidade, no prazo de 30 dias. § 1º O recurso será dirigido à autoridade imediatamente superior à que aplicou a pena. Art. 313 - Não será admitida a reiteração do pedido de reconsideração. Art. 314 - Os recursos não têm efeito suspensivo.',
      regra: 'Recurso disciplinar em SP: cabe uma única vez, prazo de 30 dias e SEM efeito suspensivo.',
      exemplo: 'Servidor punido com suspensão recorre em 30 dias; como não há efeito suspensivo, a pena começa a ser cumprida salvo decisão expressa em contrário.',
      triggers: [
        { icon: '⏳', text: 'Recurso único: 30 dias' },
        { icon: '🚫', text: 'SEM efeito suspensivo' }
      ]
    },
    {
      artigo: 'Arts. 315 a 321 — Revisão de Punição Disciplinar',
      relevancia: 'Alta',
      leiSeca: 'Art. 315 - Admitir-se-á, a qualquer tempo, a revisão de punição disciplinar de que não caiba mais recurso, se surgirem fatos ou circunstâncias ainda não apreciados, ou vícios insanáveis de procedimento, que possam justificar redução ou anulação da pena aplicada. § 1º A simples alegação da injustiça da decisão não constitui fundamento do pedido. Art. 317 - Da revisão nunca poderá resultar agravação da pena.',
      regra: 'Atenção máxima: revisão disciplinar cabe a QUALQUER tempo, exige fato novo ou vício insanável, simples injustiça NÃO basta e é proibido agravar a pena (vedada reformatio in pejus).',
      exemplo: 'Três anos após a demissão, surge prova pericial inédita inocentando o servidor: cabe revisão.',
      triggers: [
        { icon: '♾️', text: 'A qualquer tempo (fatos novos/vícios)' },
        { icon: '🚫', text: 'Injustiça simples não basta' },
        { icon: '🛡️', text: 'Nunca agrava a pena' }
      ]
    },

    // =========================================================================
    // 4. LEI DE IMPROBIDADE ADMINISTRATIVA — LEI 8.429/1992 (PÓS-LEI 14.230/2021)
    // =========================================================================
    {
      artigo: 'Arts. 1º a 3º — Sujeitos, Dolo Específico e Fim da Culpa',
      relevancia: 'Alta',
      leiSeca: 'Art. 1º, § 1º - Consideram-se atos de improbidade administrativa as condutas DOLOSAS tipificadas nos arts. 9º, 10 e 11 desta Lei. § 2º Considera-se dolo a vontade livre e consciente de alcançar o resultado ilícito tipificado, não bastando a voluntariedade do agente. § 3º O mero exercício da função ou desempenho de competências públicas, sem comprovação de ato doloso com fim ilícito, afasta a responsabilidade.',
      regra: 'Mudança estrutural da Lei 14.230/2021: NÃO EXISTE MAIS improbidade culposa! Todos os atos (arts. 9º, 10 e 11) exigem DOLO ESPECÍFICO.',
      exemplo: 'Servidor comete erro grosseiro sem vontade livre e consciente de fim ilícito: não é improbidade administrativa.',
      triggers: [
        { icon: '🚫', text: 'NÃO existe improbidade culposa' },
        { icon: '🎯', text: 'Exige dolo específico (fim ilícito)' }
      ]
    },
    {
      artigo: 'Arts. 4º a 8º — Agente Público, Terceiro e Sucessor/Herdeiro',
      relevancia: 'Alta',
      leiSeca: 'Art. 2º - Agente público: todo aquele que exerce, ainda que transitoriamente ou sem remuneração, mandato, cargo, emprego ou função. Art. 3º - Aplica-se ao particular que induza ou concorra dolosamente para a prática do ato. Art. 8º - O sucessor ou o herdeiro daquele que causar dano ao erário ou se enriquecer ilicitamente estão sujeitos apenas à obrigação de repará-lo até o limite do valor da herança ou do patrimônio transferido.',
      regra: 'Atenção: particular responde junto (nunca sozinho — precisa do agente público!). Herdeiro responde APENAS para reparar o dano/enriquecimento e até o limite da herança (não herda multa nem perda de direitos políticos).',
      exemplo: 'Estagiário sem remuneração pode ser sujeito ativo de improbidade (art. 2º).',
      triggers: [
        { icon: '👥', text: 'Particular: só em concurso com agente' },
        { icon: '📜', text: 'Herdeiro: só ressarcimento (limite herança)' }
      ]
    },
    {
      artigo: 'Art. 9º — Enriquecimento Ilícito (Rol Exemplificativo)',
      relevancia: 'Alta',
      leiSeca: 'Art. 9º - Constitui ato de improbidade administrativa importando em enriquecimento ilícito auferir, mediante a prática de ato doloso, qualquer tipo de vantagem patrimonial indevida em razão do exercício de cargo, de mandato, de função, de emprego ou de atividade nas entidades referidas no art. 1º.',
      regra: 'O caput traz a cláusula geral e os incisos são rol EXEMPLIFICATIVO ("notadamente"). Exige vantagem patrimonial indevida + dolo.',
      exemplo: 'Receber propina, usar bens/servidores públicos em obra particular ou aceitar comissão para facilitar contrato.',
      triggers: [
        { icon: '💰', text: 'Vantagem patrimonial indevida' },
        { icon: '📋', text: 'Rol EXEMPLIFICATIVO ("notadamente")' }
      ]
    },
    {
      artigo: 'Art. 10 — Lesão ao Erário (Rol Exemplificativo)',
      relevancia: 'Alta',
      leiSeca: 'Art. 10 - Constitui ato de improbidade administrativa que causa lesão ao erário qualquer ação ou omissão DOLOSA, que enseje, efetiva e comprovadamente, perda patrimonial, desvio, apropriação, malbaratamento ou dilapidação dos bens ou haveres das entidades referidas no art. 1º.',
      regra: 'Exige dano efetivo e comprovado ao erário (não basta dano presumido) + DOLO. Rol EXEMPLIFICATIVO ("notadamente").',
      exemplo: 'Frustrar licitação acarretando perda patrimonial efetiva e comprovada aos cofres públicos.',
      triggers: [
        { icon: '📉', text: 'Perda patrimonial efetiva e comprovada' },
        { icon: '📋', text: 'Rol EXEMPLIFICATIVO ("notadamente")' }
      ]
    },
    {
      artigo: 'Art. 11 — Atentado aos Princípios da Administração (Rol TAXATIVO)',
      relevancia: 'Alta',
      leiSeca: 'Art. 11 - Constitui ato de improbidade administrativa que atenta contra os princípios da administração pública a ação ou omissão dolosa que viole os deveres de honestidade, de imparcialidade e de legalidade, caracterizada por UMA das seguintes condutas: III - revelar fato/circunstância sigilosa; IV - negar publicidade aos atos oficiais; V - frustrar licitude de concurso público; VI - deixar de prestar contas; VIII - descumprir normas de acessibilidade/celebração de parcerias; XI - nepotismo (nomear cônjuge/parente até 3º grau); XII - promoção pessoal com recursos públicos.',
      regra: 'Diferença crucial da Lei 14.230/2021: o art. 11 passou a ter ROL TAXATIVO ("caracterizada por uma das seguintes condutas").',
      exemplo: 'Nomear irmão (2º grau) ou sobrinho (3º grau) para cargo em comissão de direção = improbidade por nepotismo (art. 11, XI).',
      triggers: [
        { icon: '📌', text: 'Art. 11: Rol TAXATIVO' },
        { icon: '👨‍👩‍👧', text: 'Nepotismo: até 3º grau (inciso XI)' }
      ]
    },
    {
      artigo: 'Art. 12 — Sanções da Improbidade (Tabela de Ouro VUNESP)',
      relevancia: 'Alta',
      leiSeca: 'Art. 12: I (Art. 9º - Enriquecimento): perda dos bens/valores + perda da função + suspensão dos direitos políticos até 14 anos + multa civil até o valor do acréscimo + proibição de contratar até 14 anos. II (Art. 10 - Erário): ressarcimento integral + perda da função + suspensão até 12 anos + multa até o valor do dano + proibição até 12 anos. III (Art. 11 - Princípios): SEM perda da função e SEM suspensão de direitos políticos! Apenas multa até 24x a remuneração + proibição de contratar até 4 anos.',
      regra: 'Tabela que despenca em prova: 14 / 12 / 0! No art. 11 (princípios) NÃO há perda da função nem suspensão de direitos políticos.',
      exemplo: 'Condenado por ato do art. 11: paga multa até 24x remuneração e fica proibido de contratar por até 4 anos.',
      triggers: [
        { icon: '📊', text: 'Políticos/Proibição: 14 | 12 | 0' },
        { icon: '💸', text: 'Multa: acréscimo | dano | 24x remun.' },
        { icon: '⚠️', text: 'Art. 11: SEM perda função/dir. políticos' }
      ]
    },
    {
      artigo: 'Art. 16 — Indisponibilidade de Bens (Regras da Lei 14.230)',
      relevancia: 'Média',
      leiSeca: 'Art. 16 - Na ação por improbidade administrativa poderá ser formulado pedido de indisponibilidade de bens. § 3º Exige demonstração no caso concreto de perigo de dano irreparável ou de risco ao resultado útil do processo (periculum in mora NÃO é mais presumido). § 10 NÃO inclui o valor da multa civil. § 13 É vedada sobre quantia de até 40 salários mínimos depositados em poupança ou aplicações.',
      regra: 'Três pegadinhas diretas da Lei 14.230: (1) periculum in mora comprovado (não presumido); (2) exclui multa civil; (3) protege até 40 salários mínimos.',
      exemplo: 'Juiz não pode bloquear o valor estimado da multa civil na indisponibilidade cautelar.',
      triggers: [
        { icon: '⚠️', text: 'Perigo de dano: deve ser comprovado' },
        { icon: '🚫', text: 'Exclui multa civil e ≤ 40 sal. mínimos' }
      ]
    },
    {
      artigo: 'Art. 17 e 17-B — Ação de Improbidade, Legitimidade e ANPC',
      relevancia: 'Alta',
      leiSeca: 'Art. 17 - A ação será proposta pelo Ministério Público (STF nas ADIs 7042/7043 reconheceu legitimidade concorrente e disjuntiva da pessoa jurídica interessada!). Rito comum (CPC). Contestação em 30 dias. Art. 17-B - O MP poderá celebrar Acordo de Não Persecução Civil (ANPC), desde que advenham integral ressarcimento do dano e reversão da vantagem indevida.',
      regra: 'ANPC exige aprovação do órgão do MP competente e homologação judicial. Não é admitido se não houver ressarcimento integral + reversão da vantagem indevida.',
      exemplo: 'Município ou MP podem ajuizar a ação; réu pode celebrar ANPC devolvendo integralmente o dano.',
      triggers: [
        { icon: '🏛️', text: 'MP + PJ interessada (STF)' },
        { icon: '🤝', text: 'ANPC: ressarcimento + reversão' }
      ]
    },
    {
      artigo: 'Art. 23 — Prescrição da Ação de Improbidade',
      relevancia: 'Alta',
      leiSeca: 'Art. 23 - A ação para a aplicação das sanções previstas nesta Lei prescreve em 8 anos, contados a partir da ocorrência do fato ou, no caso de infrações permanentes, do dia em que cessou a permanência. § 5º Interrompida a prescrição, o prazo recomeça a correr do dia da interrupção, pela metade do prazo (4 anos — prescrição intercorrente).',
      regra: 'Memorize os novos prazos da Lei 14.230/2021: prazo geral = 8 anos da ocorrência do fato; prescrição intercorrente = 4 anos (metade do prazo).',
      exemplo: 'Fato ocorreu em 2022: prazo prescricional de 8 anos até 2030. Ajuizada a ação, corre intercorrente de 4 anos.',
      triggers: [
        { icon: '⏳', text: 'Geral: 8 anos (da ocorrência do fato)' },
        { icon: '⏳', text: 'Intercorrente: 4 anos (metade)' }
      ]
    }
  ]
};
