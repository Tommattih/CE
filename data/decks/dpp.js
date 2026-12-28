// data/decks/dpp.js — Deck completo e detalhado de Direito Processual Penal (DPP) para TJ-SP
window.DECK_ROUTES = window.DECK_ROUTES || {};

window.DECK_ROUTES.dpp = {
  id: 'dpp',
  sigla: 'DPP',
  nome: 'Direito Processual Penal',
  theme: 'theme-dpp',
  leiMae: 'Decreto-Lei nº 3.689/1941 (CPP) e Lei nº 9.099/1995 (JECRIM)',
  cards: [
    // =========================================================================
    // 1. SUJEITOS DO PROCESSO (Arts. 251 a 281)
    // =========================================================================
    {
      artigo: 'Art. 251 — Atribuições do Juiz (Poder de Polícia)',
      leiSeca: 'Art. 251 - Ao juiz incumbirá prover à regularidade do processo e manter a ordem no curso dos respectivos atos, podendo, para tal fim, requisitar a força pública.',
      regra: 'O juiz acumula a condução regular do feito e o poder de polícia nas audiências, podendo requisitar força pública diretamente.',
      exemplo: 'Determinar retirada de pessoa que tumultua a audiência e requisitar apoio policial.',
      triggers: [
        { icon: '⚖️', text: 'Regularidade do processo' },
        { icon: '🛡️', text: 'Polícia das audiências (força pública)' }
      ]
    },
    {
      artigo: 'Art. 252 — Impedimento do Juiz (Rol Taxativo / Objetivo)',
      leiSeca: 'Art. 252 - O juiz não poderá exercer jurisdição no processo em que: I - tiver funcionado seu cônjuge ou parente (consanguíneo ou afim, linha reta ou colateral até 3º grau) como defensor, advogado, MP, autoridade policial, auxiliar da justiça ou perito; II - ele próprio houver desempenhado qualquer dessas funções ou servido como testemunha; III - tiver funcionado como juiz de outra instância, pronunciando-se de fato ou de direito sobre a questão; IV - ele próprio ou seu cônjuge/parente até 3º grau for parte ou diretamente interessado no feito.',
      regra: 'Presunção absoluta de parcialidade (critérios objetivos). Gera nulidade absoluta e pode ser reconhecido de ofício ou a qualquer tempo.',
      exemplo: 'Juiz que atuou como promotor no inquérito ou cujo irmão é perito na ação está impedido.',
      triggers: [
        { icon: '🚫', text: 'Critério objetivo (nulidade absoluta)' },
        { icon: '👥', text: 'Parentesco até 3º grau (inclui afins)' },
        { icon: '📌', text: 'Rol taxativo (I a IV)' }
      ]
    },
    {
      artigo: 'Art. 253 — Impedimento em Juízos Coletivos',
      leiSeca: 'Art. 253 - Nos juízos coletivos, não poderão servir no mesmo processo os juízes que forem entre si parentes, consanguíneos ou afins, em linha reta ou colateral até o 3º grau, inclusive.',
      regra: 'Em órgãos colegiados (câmaras/turmas), dois parentes até 3º grau não podem julgar juntos o mesmo processo; prevalece o primeiro que lançou voto.',
      exemplo: 'Dois desembargadores cunhados não podem compor a mesma turma julgadora do processo.',
      triggers: [
        { icon: '🏛️', text: 'Órgãos colegiados / coletivos' },
        { icon: '👥', text: 'Parentes até 3º grau inclusive' }
      ]
    },
    {
      artigo: 'Art. 254 — Suspeição do Juiz (Critérios Subjetivos)',
      leiSeca: 'Art. 254 - O juiz dar-se-á por suspeito, e, se não o fizer, poderá ser recusado por qualquer das partes: I - se for amigo íntimo ou inimigo capital de qualquer deles; II - se ele, seu cônjuge, ascendente ou descendente estiver respondendo a processo por fato análogo; III - se ele, cônjuge ou parente até 3º grau sustentar demanda ou responder a processo julgado por qualquer das partes; IV - se tiver aconselhado qualquer das partes; V - se for credor, devedor, tutor ou curador; VI - se for sócio, acionista ou administrador de sociedade interessada.',
      regra: 'Presunção relativa de parcialidade. Ao contrário do impedimento, a doutrina e a jurisprudência admitem rol exemplificativo.',
      exemplo: 'Juiz aconselhou juridicamente uma das partes ou é inimigo capital do réu.',
      triggers: [
        { icon: '🤝', text: 'Amigo íntimo / inimigo capital' },
        { icon: '💰', text: 'Credor, devedor, tutor, curador, sócio' },
        { icon: '⚖️', text: 'Subjetiva (relativa)' }
      ]
    },
    {
      artigo: 'Art. 255 — Cessação por Dissolução do Casamento',
      leiSeca: 'Art. 255 - O impedimento ou suspeição decorrente de parentesco por afinidade cessará pela dissolução do casamento que lhe tiver dado causa, salvo sobrevindo descendentes; mas, ainda que dissolvido o casamento sem descendentes, não funcionará como juiz o sogro, o padrasto, o cunhado, o genro ou enteado de quem for parte no processo.',
      regra: 'Pegadinha de prova: mesmo sem descendentes e após o divórcio, sogro, padrasto, cunhado, genro e enteado CONTINUAM proibidos de atuar.',
      exemplo: 'Ex-cunhado não pode julgar ação em que o ex-parente seja parte, mesmo sem filhos no casamento desfeito.',
      triggers: [
        { icon: '💍', text: 'Divórcio cessa afinidade, SALVO filhos' },
        { icon: '⚠️', text: 'Sogro/padrasto/cunhado/genro/enteado: sempre vedados' }
      ]
    },
    {
      artigo: 'Art. 256 — Impedimento de Arguir Suspeição Provocada',
      leiSeca: 'Art. 256 - A suspeição não poderá ser declarada nem reconhecida, quando a parte injuriar o juiz ou de propósito der motivo para criá-la.',
      regra: 'Veda que a parte fabrique uma inimizade capital para forçar o afastamento do juiz natural.',
      exemplo: 'Réu ofende o juiz em audiência e em seguida apresenta exceção de suspeição.',
      triggers: [
        { icon: '🚫', text: 'Parte não pode provocar a suspeição' },
        { icon: '🛡️', text: 'Protege o juiz natural' }
      ]
    },
    {
      artigo: 'Arts. 257 e 258 — Ministério Público (Funções e Impedimentos)',
      leiSeca: 'Art. 257 - Ao Ministério Público cabe: I - promover, privativamente, a ação penal pública, na forma estabelecida neste Código; e II - fiscalizar a execução da lei. Art. 258 - Os órgãos do MP não funcionarão nos processos em que o juiz ou qualquer das partes for seu cônjuge, ou parente, consanguíneo ou afim, em linha reta ou colateral, até o 3º grau, inclusive, e a eles se estendem as prescrições relativas à suspeição e aos impedimentos dos juízes.',
      regra: 'MP atua como dominus litis na ação pública e fiscal da lei (custos legis) em todas as ações, inclusive privadas.',
      exemplo: 'Promotor não pode oficiar em ação penal em que o juiz ou o réu seja seu parente até 3º grau.',
      triggers: [
        { icon: '🏛️', text: 'Ação pública privativa + fiscal da lei' },
        { icon: '👥', text: 'Impedimento/suspeição até 3º grau' }
      ]
    },
    {
      artigo: 'Arts. 259 e 260 — Acusado e Condução Coercitiva',
      leiSeca: 'Art. 259 - A impossibilidade de identificação do acusado com o seu verdadeiro nome ou outros qualificativos não retardará a ação penal, quando certa a identidade física. Art. 260 - Se o acusado não atender à intimação para o interrogatório, reconhecimento ou qualquer outro ato que não possa ser realizado sem ele, a autoridade poderá mandar conduzi-lo à sua presença.',
      regra: 'Atenção: o STF (ADPF 395 e 444) vedou a condução coercitiva do réu para INTERROGATÓRIO (direito ao silêncio/não autoincriminação), mas segue válida para reconhecimento/outros atos.',
      exemplo: 'Certeza da identidade física permite prosseguir o processo mesmo sem RG ou nome civil exato.',
      triggers: [
        { icon: '🪪', text: 'Identidade física certa: processo segue' },
        { icon: '⚠️', text: 'STF: sem condução para interrogatório' }
      ]
    },
    {
      artigo: 'Arts. 261 a 267 — Defesa Técnica, Nomeação e Curador',
      leiSeca: 'Art. 261 - Nenhum acusado, ainda que ausente ou foragido, será processado ou julgado sem defensor. Art. 262 - Ao acusado menor dar-se-á curador (superado pelo CC/2002: maioridade aos 18 anos). Art. 263 - Se o acusado não o tiver, ser-lhe-á nomeado defensor pelo juiz, ressalvado seu direito de, a todo tempo, nomear outro. Parágrafo único: o acusado que não for pobre será obrigado a pagar os honorários do defensor dativo. Art. 265 - O defensor não poderá abandonar o processo senão por motivo imperioso, comunicado previamente ao juiz.',
      regra: 'Defesa técnica é obrigatória e irrenunciável. Súmula 523 STF: falta de defesa = nulidade absoluta; deficiência = nulidade relativa (exige prejuízo). Lei 14.752/2023 retirou a multa processual automática ao advogado que abandona o processo (apenas comunicação à OAB).',
      exemplo: 'Réu não pobre que não constitui advogado recebe dativo e deve arcar com os honorários.',
      triggers: [
        { icon: '🛡️', text: 'Obrigatória mesmo na revelia/fuga' },
        { icon: '📜', text: 'Súmula 523 STF: falta = absoluta' },
        { icon: '💰', text: 'Não pobre paga honorários do dativo' }
      ]
    },
    {
      artigo: 'Arts. 268 a 273 — Assistente de Acusação',
      leiSeca: 'Art. 268 - Em todos os termos da ação pública, poderá intervir, como assistente do MP, o ofendido ou seu representante legal, ou pessoas do art. 31 (CADI: cônjuge, ascendente, descendente ou irmão). Art. 269 - O assistente será admitido enquanto não passar em julgado a sentença e receberá a causa no estado em que se achar. Art. 270 - O corréu no mesmo processo não poderá intervir como assistente do MP. Art. 271 - Ao assistente será permitido propor meios de prova, requerer perguntas, aditar o libelo e articulados, participar do debate oral e arrazoar recursos. Art. 272 - O MP será ouvido previamente sobre a admissão. Art. 273 - Do despacho que admitir, ou não, o assistente, não caberá recurso.',
      regra: 'Não cabe no inquérito policial nem na ação privada. A admissão/indeferimento é irrecorrível (art. 273), cabendo apenas MS em caso de teratologia.',
      exemplo: 'Ofendido pede habilitação após a denúncia; o MP opina antes da decisão irrecorrível do juiz.',
      triggers: [
        { icon: '🚫', text: 'Proibido no IP e para corréu' },
        { icon: '⏳', text: 'Até trânsito em julgado (no estado atual)' },
        { icon: '🔒', text: 'Art. 273: decisão irrecorrível' }
      ]
    },
    {
      artigo: 'Art. 274 — Suspeição dos Serventuários e Funcionários',
      leiSeca: 'Art. 274 - As prescrições sobre suspeição dos juízes estendem-se aos serventuários e funcionários da justiça, no que lhes for aplicável.',
      regra: 'Escreventes e oficiais de justiça devem abster-se de atuar quando presentes causas de suspeição compatíveis com a função.',
      exemplo: 'Escrevente inimigo capital do réu não deve certificar atos decisivos no feito.',
      triggers: [
        { icon: '👤', text: 'Serventuários e funcionários' },
        { icon: '⚖️', text: 'Regras de suspeição do juiz' }
      ]
    },
    {
      artigo: 'Arts. 275 a 281 — Peritos e Intérpretes',
      leiSeca: 'Art. 275 - O perito, ainda quando não oficial, estará sujeito à disciplina judiciária. Art. 279 - Não poderão ser peritos: I - os que estiverem sujeitos à interdição de direito; II - os que tiverem prestado depoimento no processo ou opinado anteriormente sobre o objeto da perícia; III - os analfabetos e os menores de 21 anos. Art. 280 - É extensivo aos peritos, no que lhes for aplicável, o disposto sobre suspeição dos juízes. Art. 281 - Os intérpretes são equiparados aos peritos.',
      regra: 'Pegadinha clássica: menor de 21 anos e analfabeto NÃO podem ser peritos (mesmo após o CC/2002, a literalidade do art. 279, III ainda cai na VUNESP).',
      exemplo: 'Testemunha que já depôs no processo não pode depois atuar como perito nele.',
      triggers: [
        { icon: '🚫', text: 'Vedado: analfabeto e menor de 21 anos' },
        { icon: '🔁', text: 'Intérpretes = equiparados aos peritos' }
      ]
    },

    // =========================================================================
    // 2. CITAÇÕES E INTIMAÇÕES (Arts. 351 a 372)
    // =========================================================================
    {
      artigo: 'Arts. 351 e 352 — Citação por Mandado e Requisitos',
      leiSeca: 'Art. 351 - A citação inicial far-se-á por mandado, quando o réu estiver no território sujeito à jurisdição do juiz. Art. 352 - O mandado indicará: I - o nome do juiz; II - o nome do querelante (ações privadas); III - o nome do réu, ou seus sinais característicos; IV - a residência do réu; V - o fim para que é feita a citação; VI - o juízo e o lugar, o dia e a hora em que o réu deverá comparecer; VII - a subscrição do escrivão e a rubrica do juiz.',
      regra: 'Regra geral: citação pessoal por mandado na comarca do juízo. O mandado contém 7 requisitos legais.',
      exemplo: 'Oficial de justiça cumpre mandado indicando juiz, fim, local, data e hora.',
      triggers: [
        { icon: '📜', text: 'Regra: pessoal por mandado' },
        { icon: '✍️', text: 'Subscrição do escrivão + rubrica do juiz' }
      ]
    },
    {
      artigo: 'Arts. 353 a 356 — Citação por Carta Precatória',
      leiSeca: 'Art. 353 - Quando o réu estiver fora do território da jurisdição do juiz processante, será citado mediante precatória. Art. 354 - A precatória indicará: I - o juiz deprecado e o deprecante; II - a sede da jurisdição de ambos; III - o fim; IV - o juízo, lugar, dia e hora. Art. 355 - Se o réu for encontrado no território do juiz deprecado, este o citará.',
      regra: 'Réu em outra comarca do Brasil = precatória. Art. 355, § 1º: se verificada a urgência, a precatória pode ser expedida por via telegráfica/eletrônica. Se o réu estiver em outra comarca diversa da deprecada, admite-se precatória itinerante.',
      exemplo: 'Ação na Capital/SP e réu em Campinas/SP: expede-se carta precatória.',
      triggers: [
        { icon: '🗺️', text: 'Outra comarca no Brasil' },
        { icon: '✉️', text: 'Admite precatória itinerante' }
      ]
    },
    {
      artigo: 'Art. 357 — Citação no Exterior (Carta Rogatória)',
      leiSeca: 'Art. 357 - Estando o acusado no estrangeiro, em lugar sabido, será citado mediante carta rogatória, suspendendo-se o curso do prazo de prescrição até o seu cumprimento.',
      regra: 'Atenção: não confunda! Rogatória suspende APENAS a prescrição (e não o processo inteiro, embora a instrução aguarde). Se estiver em lugar NÃO sabido no exterior = edital.',
      exemplo: 'Réu com endereço conhecido em Portugal: rogatória + suspensão da prescrição.',
      triggers: [
        { icon: '🌍', text: 'Exterior em lugar sabido' },
        { icon: '⏸️', text: 'Suspende o prazo de prescrição' }
      ]
    },
    {
      artigo: 'Arts. 358 e 359 — Citação de Militar e Funcionário Público',
      leiSeca: 'Art. 358 - A citação do militar far-se-á por intermédio do chefe do respectivo serviço. Art. 359 - O dia designado para funcionário público comparecer em juízo será notificado assim a ele como ao chefe de sua repartição.',
      regra: 'Militar: via chefe do serviço (intermediação). Servidor público: citação pessoal a ele + notificação da data à chefia da repartição.',
      exemplo: 'Escrevente réu é citado pessoalmente e o juízo notifica o diretor do cartório sobre a data.',
      triggers: [
        { icon: '🎖️', text: 'Militar: via chefe do serviço' },
        { icon: '🏛️', text: 'Servidor: ele + chefe da repartição' }
      ]
    },
    {
      artigo: 'Art. 360 — Citação do Réu Preso',
      leiSeca: 'Art. 360 - Se o réu estiver preso, será pessoalmente citado.',
      regra: 'Súmula 351 STF: é nula a citação por edital de réu preso na mesma unidade da federação em que o juiz exerce a jurisdição (a jurisprudência estende mesmo para outro estado se o juízo souber).',
      exemplo: 'Réu recolhido em CDP deve ser citado pessoalmente por mandado ou precatória.',
      triggers: [
        { icon: '🔒', text: 'Sempre citação pessoal' },
        { icon: '📜', text: 'Súmula 351 STF: nula por edital' }
      ]
    },
    {
      artigo: 'Art. 361 e Art. 365 — Citação por Edital',
      leiSeca: 'Art. 361 - Se o réu não for encontrado, será citado por edital, com o prazo de 15 dias. Art. 365 - O edital de citação indicará: I - o nome do juiz; II - o nome do réu ou sinais; III - o dispositivo legal; IV - o juízo e o dia, hora e lugar; V - o prazo (15 dias), contados da publicação única.',
      regra: 'Prazo padrão do edital = 15 dias. Súmula 366 STF: não é nula a citação por edital que indica o dispositivo da lei penal, embora não transcreva a denúncia ou queixa.',
      exemplo: 'Réu não localizado após esgotadas tentativas pessoais: edital de 15 dias.',
      triggers: [
        { icon: '⏳', text: 'Prazo do edital: 15 dias' },
        { icon: '📜', text: 'Súmula 366 STF: basta indicar o dispositivo' }
      ]
    },
    {
      artigo: 'Art. 362 — Citação por Hora Certa',
      leiSeca: 'Art. 362 - Verificando que o réu se oculta para não ser citado, o oficial de justiça certificará a ocorrência e procederá à citação com hora certa, na forma dos arts. 252 a 254 do CPC.',
      regra: 'Ocorre por ocultação intencional. Não suspende processo nem prescrição: se não comparecer nem constituir advogado, nomeia-se defensor dativo (parágrafo único).',
      exemplo: 'Vizinhos confirmam que o réu evita atender o oficial de justiça.',
      triggers: [
        { icon: '🕵️', text: 'Ocultação dolosa do réu' },
        { icon: '⚠️', text: 'NÃO aplica art. 366 (nomeia dativo)' }
      ]
    },
    {
      artigo: 'Arts. 363 e 366 — Suspensão do Processo e da Prescrição',
      leiSeca: 'Art. 366 - Se o acusado, citado por edital, não comparecer, nem constituir advogado, ficarão suspensos o processo e o curso do prazo prescricional, podendo o juiz determinar a produção antecipada das provas consideradas urgentes e, se for o caso, decretar prisão preventiva.',
      regra: 'Súmula 415 STJ: o período de suspensão da prescrição é regulado pelo máximo da pena cominada em abstrato. Súmula 455 STJ: a decisão que determina produção antecipada de provas deve ser concretamente fundamentada (mero decurso do tempo não basta).',
      exemplo: 'Réu citado por edital não comparece nem tem advogado: suspende tudo + juiz pode decretar preventiva se presentes requisitos.',
      triggers: [
        { icon: '⏸️', text: 'Suspende processo + prescrição' },
        { icon: '📜', text: 'Súmula 415 STJ: teto = pena máxima' },
        { icon: '📜', text: 'Súmula 455 STJ: urgência concreta' }
      ]
    },
    {
      artigo: 'Art. 367 — Revelia no Processo Penal',
      leiSeca: 'Art. 367 - O processo seguirá sem a presença do acusado que, citado ou intimado pessoalmente para qualquer ato, deixar de comparecer sem motivo justo, ou, no caso de mudança de residência, não comunicar o novo endereço ao juízo.',
      regra: 'Diferente do Processo Civil, a revelia penal NÃO produz confissão ficta nem presunção de veracidade dos fatos.',
      exemplo: 'Réu citado pessoalmente muda de endereço sem avisar: feito segue sem nova intimação pessoal.',
      triggers: [
        { icon: '🚫', text: 'Sem confissão ficta' },
        { icon: '🏠', text: 'Dever de comunicar novo endereço' }
      ]
    },
    {
      artigo: 'Arts. 368 e 369 — Legação Estrangeira e Militar em Serviço',
      leiSeca: 'Art. 368 - Estando o acusado no estrangeiro, em lugar sabido, será citado mediante carta rogatória... (regra atualizada). Art. 369 - As citações que houverem de ser feitas em legações estrangeiras serão efetuadas mediante carta rogatória.',
      regra: 'Citação em embaixada/consulado (legação estrangeira) exige obrigatoriamente carta rogatória.',
      exemplo: 'Réu abrigado em embaixada estrangeira: citação por carta rogatória.',
      triggers: [
        { icon: '🏢', text: 'Legação estrangeira = rogatória' }
      ]
    },
    {
      artigo: 'Arts. 370 a 372 — Intimações e Notificações',
      leiSeca: 'Art. 370 - Nas intimações dos acusados, das testemunhas e demais pessoas, observar-se-á, no que for aplicável, o disposto no Capítulo anterior. § 1º Advogado constituído: publicação no órgão oficial, sob pena de nulidade (deve incluir o nome do acusado). § 2º Onde não houver órgão oficial: intimação por escrivão ou mandado. § 4º Intimação do MP e do defensor nomeado será pessoal.',
      regra: 'Regra de ouro: MP, Defensoria Pública e defensor dativo = intimação PESSOAL. Advogado constituído = DJe (com nome do acusado e do advogado).',
      exemplo: 'Publicação no DJe sem o nome do acusado gera nulidade da intimação.',
      triggers: [
        { icon: '📰', text: 'Advogado constituído: DJe' },
        { icon: '👤', text: 'MP / Defensoria / Dativo: pessoal' }
      ]
    },

    // =========================================================================
    // 3. PROCEDIMENTOS COMUM, ORDINÁRIO, SUMÁRIO (Arts. 394 a 405)
    // =========================================================================
    {
      artigo: 'Art. 394 — Espécies de Procedimento',
      leiSeca: 'Art. 394 - O procedimento será comum ou especial. § 1º Comum: I - ordinário (pena máxima ≥ 4 anos); II - sumário (pena máxima < 4 anos); III - sumaríssimo (infrações de menor potencial ofensivo, ≤ 2 anos).',
      regra: 'Critério: pena máxima cominada em abstrato. § 4º: os arts. 395 a 398 (rejeição, resposta à acusação e absolvição sumária) aplicam-se a todos os procedimentos de 1º grau.',
      exemplo: 'Furto simples (máx. 4 anos) segue rito ordinário; ameaça (máx. 6 meses) segue rito sumaríssimo.',
      triggers: [
        { icon: '📊', text: 'Ordinário: ≥ 4 anos' },
        { icon: '📉', text: 'Sumário: < 4 anos (e > 2)' },
        { icon: '⚡', text: 'Sumaríssimo: ≤ 2 anos' }
      ]
    },
    {
      artigo: 'Art. 395 — Rejeição Liminar da Denúncia ou Queixa',
      leiSeca: 'Art. 395 - A denúncia ou queixa será rejeitada quando: I - for manifestamente inepta; II - faltar pressuposto processual ou condição para o exercício da ação penal; III - faltar justa causa para o exercício da ação penal.',
      regra: 'Contra a decisão que REJEITA a denúncia ou queixa cabe RESE (art. 581, I). No JECRIM (Lei 9.099/95, art. 82), cabe APELAÇÃO em 10 dias.',
      exemplo: 'Falta de lastro probatório mínimo (justa causa) leva à rejeição liminar.',
      triggers: [
        { icon: '🚫', text: 'Inepcia, condição ou justa causa' },
        { icon: '↩️', text: 'CPP: RESE | JECRIM: Apelação (10d)' }
      ]
    },
    {
      artigo: 'Arts. 396 e 396-A — Resposta à Acusação',
      leiSeca: 'Art. 396 - Recebida a denúncia ou queixa, o juiz ordenará a citação do acusado para responder à acusação, por escrito, no prazo de 10 dias. Art. 396-A - Na resposta, o acusado poderá arguir preliminares e alegar tudo o que interesse à sua defesa, oferecer documentos e justificações, especificar as provas pretendidas e arrolar testemunhas.',
      regra: 'Se não apresentada resposta no prazo (ou não constituir defensor), o juiz nomeará defensor para oferecê-la em 10 dias (§ 2º). É o momento preclusivo para arrolar testemunhas.',
      exemplo: 'Defesa perde o prazo de 10 dias: juiz nomeia Defensoria/dativo com novo prazo de 10 dias.',
      triggers: [
        { icon: '⏳', text: 'Prazo: 10 dias por escrito' },
        { icon: '👥', text: 'Arrolar testemunhas (preclusivo)' }
      ]
    },
    {
      artigo: 'Art. 397 — Absolvição Sumária (Comum)',
      leiSeca: 'Art. 397 - Cumprido o art. 396-A, o juiz deverá absolver sumariamente o acusado quando verificar: I - a existência manifesta de causa excludente da ilicitude do fato; II - a existência manifesta de causa excludente da culpabilidade do agente, salvo inimputabilidade; III - que o fato narrado evidentemente não constitui crime; ou IV - extinta a punibilidade do agente.',
      regra: 'Pegadinha nº 1 da VUNESP: INIMPUTABILIDADE não permite absolvição sumária (pois exige imposição de medida de segurança ao final do processo).',
      exemplo: 'Prescrição reconhecida após a resposta à acusação = absolvição sumária (inciso IV).',
      triggers: [
        { icon: '✅', text: 'Ilicitude, culpabilidade*, atipicidade, extinção' },
        { icon: '⚠️', text: '*SALVO inimputabilidade' }
      ]
    },
    {
      artigo: 'Arts. 400 a 402 — AIJ, Testemunhas e Diligências',
      leiSeca: 'Art. 400 - AIJ em até 60 dias (ordinário) ou 30 dias (sumário — art. 531). Ordem: ofendido → testemunhas acusação → defesa → peritos → acareações → reconhecimentos → interrogatório do acusado. Art. 401 - Até 8 testemunhas (ordinário) ou 5 (sumário), não compreendidas as que não prestem compromisso e as referidas. Art. 402 - Diligências ao final da audiência.',
      regra: 'Interrogatório é sempre o último ato. Testemunhas que não prestam compromisso (parentes/menores) e referidas NÃO entram no limite de 8 ou 5.',
      exemplo: 'Em processo ordinário com 6 testemunhas + 2 informantes, ainda cabem mais 2 testemunhas compromissadas.',
      triggers: [
        { icon: '📅', text: 'Ordinário: 60d / 8 test.' },
        { icon: '📅', text: 'Sumário: 30d / 5 test.' },
        { icon: '🗣️', text: 'Interrogatório por último' }
      ]
    },
    {
      artigo: 'Arts. 403 e 404 — Alegações Finais e Sentença',
      leiSeca: 'Art. 403 - Alegações finais orais por 20 minutos, respectivamente, pela acusação e pela defesa, prorrogáveis por mais 10 minutos, proferindo o juiz, a seguir, sentença. § 3º Considerada a complexidade do caso ou o número de acusados, o juiz poderá conceder às partes o prazo de 5 dias sucessivamente para apresentação de memoriais, tendo o juiz 10 dias para proferir a sentença.',
      regra: 'Regra = oral na audiência (20 + 10 min). Exceção = memoriais escritos em 5 dias sucessivos + sentença em 10 dias.',
      exemplo: 'Havendo assistente de acusação, este fala por 10 minutos após o MP, prorrogando-se o tempo da defesa em igual período.',
      triggers: [
        { icon: '⏱️', text: 'Oral: 20 min (+10 min)' },
        { icon: '📝', text: 'Memoriais: 5 dias | Sentença: 10 dias' }
      ]
    },

    // =========================================================================
    // 4. PROCEDIMENTO DO JÚRI (Arts. 406 a 497)
    // =========================================================================
    {
      artigo: 'Arts. 406 a 412 — 1ª Fase do Júri (Sumário da Culpa)',
      leiSeca: 'Art. 406 - Recebida a denúncia/queixa, cita-se o acusado para responder em 10 dias. Art. 409 - Vista ao MP/querelante por 5 dias sobre preliminares e documentos. Art. 412 - Prazo máximo de conclusão da 1ª fase: 90 dias.',
      regra: 'Procedimento bifásico: 1ª fase (judicium accusationis, até 90 dias) e 2ª fase (judicium causae, plenário).',
      exemplo: 'No júri, após a resposta à acusação com preliminares, o MP é ouvido em 5 dias.',
      triggers: [
        { icon: '⏳', text: 'Conclusão da 1ª fase: 90 dias' },
        { icon: '👥', text: 'Até 8 testemunhas na 1ª fase' }
      ]
    },
    {
      artigo: 'Art. 413 — Pronúncia',
      leiSeca: 'Art. 413 - O juiz, fundamentadamente, pronunciará o acusado, se convencido da materialidade do fato e da existência de indícios suficientes de autoria ou de participação.',
      regra: 'Decisão interlocutória mista não terminativa. Encaminha o réu ao Tribunal do Júri. Não exige juízo de certeza (apenas materialidade + indícios). Recurso cabível: RESE (art. 581, IV).',
      exemplo: 'Juiz se limita a indicar materialidade e indícios, sem excesso de linguagem.',
      triggers: [
        { icon: '⚖️', text: 'Materialidade + indícios de autoria' },
        { icon: '↩️', text: 'Recurso: RESE (5 dias)' }
      ]
    },
    {
      artigo: 'Art. 414 — Impronúncia',
      leiSeca: 'Art. 414 - Não se convencendo da materialidade do fato ou da existência de indícios suficientes de autoria ou de participação, o juiz, fundamentadamente, impronunciará o acusado. Parágrafo único: enquanto não ocorrer a extinção da punibilidade, poderá ser formulada nova denúncia ou queixa se houver prova nova.',
      regra: 'Faz coisa julgada formal (rebus sic stantibus): admite nova denúncia se surgir prova nova antes da extinção da punibilidade. Recurso cabível: APELAÇÃO (art. 416).',
      exemplo: 'Sem indícios mínimos de autoria, o juiz impronuncia; nova prova permite reabrir.',
      triggers: [
        { icon: '📄', text: 'Admite nova denúncia (prova nova)' },
        { icon: '↩️', text: 'Recurso: APELAÇÃO (art. 416)' }
      ]
    },
    {
      artigo: 'Art. 415 — Absolvição Sumária no Júri',
      leiSeca: 'Art. 415 - O juiz, fundamentadamente, absolverá desde logo o acusado, quando: I - provada a inexistência do fato; II - provado não ser ele autor ou partícipe do fato; III - o fato não constituir infração penal; IV - demonstrada causa de isenção de pena ou de exclusão do crime. Parágrafo único: não se aplica o inciso IV aos casos de inimputabilidade, salvo quando esta for a única tese defensiva.',
      regra: 'Diferença crucial para o art. 397 (comum): no Júri, a inimputabilidade PODE gerar absolvição sumária se for a ÚNICA tese defensiva. Recurso: APELAÇÃO (art. 416).',
      exemplo: 'Réu inimputável que não alega outra tese é absolvido sumariamente com medida de segurança.',
      triggers: [
        { icon: '↩️', text: 'Recurso: APELAÇÃO (art. 416)' },
        { icon: '⚠️', text: 'Inimputabilidade: só se ÚNICA tese' }
      ]
    },
    {
      artigo: 'Arts. 419 e 420 — Desclassificação e Intimação da Pronúncia',
      leiSeca: 'Art. 419 - Quando o juiz se convencer, em discordância com a acusação, da existência de crime diverso dos referidos no art. 74, § 1º (não doloso contra a vida), remeterá os autos ao juiz competente. Art. 420 - Intimação da pronúncia: I - pessoalmente ao acusado, defensor nomeado e MP; II - defensor constituído e querelante pelo órgão oficial. Parágrafo único: acusado solto não encontrado = edital.',
      regra: 'Da desclassificação cabe RESE (art. 581, II). Acusado solto não encontrado pode ser intimado da pronúncia por edital.',
      exemplo: 'Juiz desclassifica tentativa de homicídio para lesão corporal e remete à vara comum.',
      triggers: [
        { icon: '🔄', text: 'Desclassificação → RESE' },
        { icon: '👤', text: 'Pronúncia: réu/MP/dativo pessoal' }
      ]
    },
    {
      artigo: 'Arts. 422 a 428 — Preparação e Desaforamento',
      leiSeca: 'Art. 422 - Preclusa a pronúncia, partes têm 5 dias para arrolar até 5 testemunhas para plenário. Art. 427 - Desaforamento (deslocar o julgamento para outra comarca da mesma região): interesse da ordem pública, dúvida sobre imparcialidade do júri, segurança pessoal do acusado ou comprovado excesso de serviço (> 6 meses após trânsito da pronúncia — art. 428).',
      regra: 'Atenção: na 2ª fase do júri são até 5 testemunhas (na 1ª fase eram 8). Desaforamento não pode ser pedido para prejudicar o réu sem oitiva prévia da defesa (Súmula 712 STF).',
      exemplo: 'Risco real à segurança do réu na comarca justifica desaforamento pelo Tribunal.',
      triggers: [
        { icon: '👥', text: 'Plenário: até 5 testemunhas (5 dias)' },
        { icon: '🗺️', text: 'Excesso de serviço: > 6 meses' }
      ]
    },
    {
      artigo: 'Arts. 447 a 468 — Composição do Júri e Recusas',
      leiSeca: 'Art. 447 - Tribunal do Júri = 1 juiz togado + 25 jurados sorteados (mínimo de 15 presentes para instalar a sessão — art. 463), dos quais 7 formarão o Conselho de Sentença. Art. 468 - Defesa e MP podem recusar imotivadamente até 3 jurados cada.',
      regra: 'Memorize a escada numérica do Júri: 25 sorteados → 15 quórum mínimo → 7 Conselho de Sentença → 3 recusas imotivadas por parte.',
      exemplo: 'Comparecendo apenas 14 jurados, a sessão não pode ser instalada.',
      triggers: [
        { icon: '🔢', text: '25 sorteados | 15 quórum | 7 conselho' },
        { icon: '🚫', text: '3 recusas imotivadas cada lado' }
      ]
    },

    // =========================================================================
    // 5. LEI 9.099/1995 — JECRIM (Arts. 60 a 92)
    // =========================================================================
    {
      artigo: 'Arts. 60 e 61 — Competência e Menor Potencial Ofensivo',
      leiSeca: 'Art. 61 - Consideram-se infrações penais de menor potencial ofensivo as contravenções penais e os crimes a que a lei comine pena máxima não superior a 2 anos, cumulada ou não com multa.',
      regra: 'Não há exclusão por procedimento especial. Em concurso material/formal ou crime continuado, soma-se ou majora-se a pena: se ultrapassar 2 anos, sai do JECRIM.',
      exemplo: 'Todas as contravenções penais vão para o JECRIM, independentemente da pena.',
      triggers: [
        { icon: '⚡', text: 'Pena máxima ≤ 2 anos' },
        { icon: '📌', text: 'TODAS as contravenções penais' }
      ]
    },
    {
      artigo: 'Art. 66 — Citação no JECRIM (Vedado Edital)',
      leiSeca: 'Art. 66 - A citação será pessoal e far-se-á no próprio Juizado, sempre que possível, ou por mandado. Parágrafo único: não encontrado o acusado para ser citado, o juiz encaminhará as peças existentes ao Juízo comum.',
      regra: 'Regra de ouro da VUNESP: no JECRIM NÃO existe citação por edital nem por hora certa! Se não achar o réu, remete ao juízo comum.',
      exemplo: 'Réu em local incerto no JECRIM: autos seguem para a vara criminal comum (onde cabe edital).',
      triggers: [
        { icon: '🚫', text: 'NÃO cabe citação por edital' },
        { icon: '➡️', text: 'Remete ao Juízo comum' }
      ]
    },
    {
      artigo: 'Arts. 72 a 75 — Audiência Preliminar e Composição Civil',
      leiSeca: 'Art. 74 - A composição dos danos civis será reduzida a escrito e, homologada pelo juiz mediante sentença irrecorrível, terá eficácia de título a ser executado no juízo civil competente. Parágrafo único: tratando-se de ação penal de iniciativa privada ou pública condicionada à representação, o acordo homologado acarreta a renúncia ao direito de queixa ou representação.',
      regra: 'Atenção: na ação penal pública INCONDICIONADA, a composição civil NÃO extingue a punibilidade (o processo continua para transação penal).',
      exemplo: 'Em crime de lesão corporal leve (condicionada), vítima e autor fazem acordo: extingue a punibilidade.',
      triggers: [
        { icon: '🔒', text: 'Sentença homologatória irrecorrível' },
        { icon: '🤝', text: 'Privada/condicionada = renúncia' }
      ]
    },
    {
      artigo: 'Art. 76 — Transação Penal',
      leiSeca: 'Art. 76 - Havendo representação ou tratando-se de crime de ação penal pública incondicionada, o MP poderá propor a aplicação imediata de pena restritiva de direitos ou multas. § 2º Não se admitirá a proposta se ficar comprovado: I - ter sido o autor condenado pela prática de crime, à pena privativa de liberdade, por sentença definitiva; II - ter sido o agente beneficiado anteriormente, no prazo de 5 anos; III - não indicarem os antecedentes, conduta social e personalidade.',
      regra: 'Não gera reincidência, não consta em certidão de antecedentes (salvo para impedir novo benefício em 5 anos). Súmula Vinculante 35: descumprimento da transação permite ao MP retomar a persecução penal.',
      exemplo: 'Autor aceita pagar cestas básicas; se descumprir, MP oferece denúncia (SV 35).',
      triggers: [
        { icon: '⏳', text: 'Novo benefício: só após 5 anos' },
        { icon: '📜', text: 'SV 35: descumprimento retoma ação' }
      ]
    },
    {
      artigo: 'Arts. 82 e 83 — Recursos no JECRIM (Prazos Diferentes!)',
      leiSeca: 'Art. 82 - Da decisão de rejeição da denúncia ou queixa e da sentença caberá apelação, interposta no prazo de 10 dias, com razões, perante o próprio Juizado (julgada pela Turma Recursal). Art. 83 - Embargos de declaração: prazo de 5 dias (interrompem o prazo para o recurso).',
      regra: 'Quadro comparativo obrigatório para prova: Apelação no CPP = 5d (+8d razões) vs JECRIM = 10d (já com razões). Embargos no CPP = 2d vs JECRIM = 5d.',
      exemplo: 'Rejeição de denúncia no JECRIM desafia apelação em 10 dias para a Turma Recursal (não RESE).',
      triggers: [
        { icon: '⏳', text: 'Apelação: 10 dias (com razões)' },
        { icon: '⏳', text: 'Embargos: 5 dias (interrompe prazo)' }
      ]
    },
    {
      artigo: 'Art. 89 — Suspensão Condicional do Processo (Sursis Processual)',
      leiSeca: 'Art. 89 - Nos crimes em que a pena mínima cominada for igual ou inferior a 1 ano, abrangidas ou não por esta Lei, o MP, ao oferecer a denúncia, poderá propor a suspensão do processo, por 2 a 4 anos.',
      regra: 'Aplica-se a QUALQUER crime (mesmo fora do JECRIM) com pena mínima ≤ 1 ano. Durante o período de prova, não corre a prescrição (§ 6º).',
      exemplo: 'Furto simples (mínima 1 ano) admite sursis processual mesmo tramitando na vara comum.',
      triggers: [
        { icon: '📊', text: 'Pena mínima ≤ 1 ano (qualquer crime)' },
        { icon: '⏱️', text: 'Período de prova: 2 a 4 anos' }
      ]
    },

    // =========================================================================
    // 6. RECURSOS E AÇÕES AUTÔNOMAS (Arts. 574 a 667)
    // =========================================================================
    {
      artigo: 'Arts. 574 a 580 — Regras Gerais e Efeito Extensivo',
      leiSeca: 'Art. 574 - Os recursos serão voluntários, excetuando-se os casos em que deverão ser interpostos, de ofício, pelo juiz (sentença que conceder HC e absolvição sumária antiga/reexame). Art. 576 - O MP não poderá desistir de recurso que haja interposto. Art. 578 - Recurso interposto por petição ou por termo nos autos. Art. 580 - No concurso de agentes, a decisão do recurso interposto por um dos réus, se fundado em motivos que não sejam de caráter exclusivamente pessoal, aproveitará aos outros.',
      regra: 'Princípio da indisponibilidade: MP não pode desistir de recurso. Efeito extensivo (art. 580) beneficia corréu inerte por motivo objetivo.',
      exemplo: 'Um corréu recorre e prova que o fato não ocorreu: o benefício estende-se ao corréu que não recorreu.',
      triggers: [
        { icon: '🚫', text: 'MP não pode desistir de recurso' },
        { icon: '🤝', text: 'Art. 580: efeito extensivo (motivo objetivo)' }
      ]
    },
    {
      artigo: 'Art. 581 — RESE (Principais Hipóteses de Cobrança)',
      leiSeca: 'Art. 581 - Caberá recurso, no sentido estrito, da decisão, despacho ou sentença: I - que não receber a denúncia ou a queixa; II - que concluir pela incompetência do juízo; III - que julgar procedentes as exceções, salvo a de suspeição; IV - que pronunciar o réu; V - que conceder, negar, arbitrar, cassar ou julgar inidônea a fiança; VIII - que decretar a prescrição ou julgar extinta a punibilidade; IX - que indeferir pedido de reconhecimento da prescrição.',
      regra: 'Rol taxativo (embora admita interpretação extensiva em casos pontuais). Atenção: da IMPRONÚNCIA e da ABSOLVIÇÃO SUMÁRIA no Júri cabe Apelação (art. 416), e não RESE.',
      exemplo: 'Rejeição da denúncia ou decisão de pronúncia → RESE.',
      triggers: [
        { icon: '📌', text: 'Rejeição denúncia, incompetência, pronúncia' },
        { icon: '⏳', text: 'Prazo: 5 dias (+ 2d razões)' }
      ]
    },
    {
      artigo: 'Arts. 586 a 591 — Prazos e Retratação do RESE',
      leiSeca: 'Art. 586 - O recurso voluntário poderá ser interposto no prazo de 5 dias (exceção: 20 dias no caso de inclusão/exclusão de jurado — revogado/hoje art. 581, XIV = 20 dias). Art. 588 - Razões em 2 dias. Art. 589 - Juiz reformará ou sustentará o despacho (juízo de retratação / efeito regressivo) em 2 dias.',
      regra: 'O RESE é o recurso típico com juízo de retratação (efeito regressivo): o juiz pode voltar atrás na decisão em 2 dias.',
      exemplo: 'Após contrarrazões, o juiz reconhece o erro e revoga a rejeição da denúncia.',
      triggers: [
        { icon: '⏳', text: 'Interposição: 5d | Razões: 2d' },
        { icon: '↩️', text: 'Art. 589: juízo de retratação (2d)' }
      ]
    },
    {
      artigo: 'Arts. 593 e 600 — Apelação e Prazos',
      leiSeca: 'Art. 593 - Caberá apelação no prazo de 5 dias: I - das sentenças definitivas de condenação ou absolvição (juiz singular); II - das decisões definitivas, ou com força de definitivas, quando não couber RESE; III - das decisões do Tribunal do Júri (nulidade posterior à pronúncia; sentença contrária à lei expressa/decisão dos jurados; erro/injustiça na pena; decisão manifestamente contrária à prova dos autos). Art. 600 - Razões em 8 dias (3 dias nas contravenções).',
      regra: 'Súmula 713 STF: o efeito devolutivo da apelação contra decisões do Júri é adstrito aos fundamentos da sua interposição.',
      exemplo: 'Apelação do Júri pela alínea "d" (contrária à prova dos autos) só é admitida uma única vez pelo mesmo motivo.',
      triggers: [
        { icon: '⏳', text: '5d interposição | 8d razões (3d contrav.)' },
        { icon: '📜', text: 'Súmula 713 STF: vinculada às alíneas' }
      ]
    },
    {
      artigo: 'Arts. 619 e 620 — Embargos de Declaração (CPP)',
      leiSeca: 'Art. 619 - Aos acórdãos proferidos pelos Tribunais de Apelação, câmaras ou turmas, poderão ser opostos embargos de declaração, no prazo de 2 dias, contados da publicação, quando houver ambiguidade, obscuridade, contradição ou omissão.',
      regra: 'No CPP, os embargos de declaração também se aplicam às sentenças de 1º grau (art. 382) no mesmo prazo de 2 dias. Atenção: não confunda com JECRIM (5 dias).',
      exemplo: 'Sentença contraditória na dosimetria da pena: embargos em 2 dias.',
      triggers: [
        { icon: '⏳', text: 'CPP: 2 dias | JECRIM: 5 dias' },
        { icon: '🔍', text: 'Ambiguidade, obscuridade, contradição, omissão' }
      ]
    },
    {
      artigo: 'Arts. 621 a 631 — Revisão Criminal',
      leiSeca: 'Art. 621 - A revisão dos processos findos será admitida: I - quando a sentença condenatória for contrária ao texto expresso da lei penal ou à evidência dos autos; II - quando a sentença condenatória se fundar em depoimentos, exames ou documentos comprovadamente falsos; III - quando, após a sentença, se descobrirem novas provas de inocência do condenado ou de circunstância que determine ou autorize diminuição especial da pena.',
      regra: 'Ação autônoma de impugnação exclusiva da defesa (pro reo). Pode ser ajuizada a qualquer tempo (mesmo após extinção da pena ou morte do condenado, pelo CADI). Não exige recolhimento à prisão (Súmula 393 STF).',
      exemplo: 'Após morte do condenado, seu filho ajuíza revisão criminal para reabilitar a memória e buscar indenização.',
      triggers: [
        { icon: '🛡️', text: 'Exclusiva da defesa (nunca pro societate)' },
        { icon: '♾️', text: 'Sem prazo (mesmo após morte / CADI)' }
      ]
    },
    {
      artigo: 'Arts. 639 a 646 — Carta Testemunhável',
      leiSeca: 'Art. 639 - Dar-se-á carta testemunhável: I - da decisão que denegar o recurso; II - da que, admitindo embora o recurso, obstar à sua expedição e seguimento para o juízo ad quem. Art. 640 - Requerida ao escrivão no prazo de 48 horas.',
      regra: 'Recurso subsidiário voltado a destrancar RESE ou Agravo em Execução (não cabe contra denegação de apelação, pois aí cabe RESE). Prazo curtíssimo: 48 horas!',
      exemplo: 'Juiz nega seguimento a RESE tempestivo: defesa requer carta testemunhável ao escrivão em 48h.',
      triggers: [
        { icon: '⏳', text: 'Prazo: 48 horas (ao escrivão)' },
        { icon: '🔓', text: 'Destranca RESE e Agravo em Execução' }
      ]
    },
    {
      artigo: 'Arts. 647 a 667 — Habeas Corpus',
      leiSeca: 'Art. 647 - Dar-se-á habeas corpus sempre que alguém sofrer ou se achar na iminência de sofrer violência ou coação ilegal na sua liberdade de ir e vir, salvo nos casos de punição disciplinar. Art. 654 - O HC poderá ser impetrado por qualquer pessoa, em seu favor ou de outrem, bem como pelo MP.',
      regra: 'Gratuito, dispensa advogado, não exige forma rígida e protege exclusivamente a liberdade de locomoção. Súmula 693 STF: não cabe HC contra decisão condenatória a pena de multa.',
      exemplo: 'Qualquer cidadão (mesmo sem OAB) pode impetrar HC em favor de terceiro preso ilegalmente.',
      triggers: [
        { icon: '🆓', text: 'Gratuito e sem advogado (qualquer pessoa)' },
        { icon: '📜', text: 'Súmula 693 STF: não cabe só para multa' }
      ]
    }
  ]
};
