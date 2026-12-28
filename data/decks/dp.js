// data/decks/dp.js — Deck completo de Direito Penal (DP) para TJ-SP
window.DECK_ROUTES = window.DECK_ROUTES || {};

window.DECK_ROUTES.dp = {
  id: 'dp',
  sigla: 'DP',
  nome: 'Direito Penal',
  theme: 'theme-dp',
  leiMae: 'Decreto-Lei nº 2.848/1940 (CP)',
  cards: [
    // =========================================================================
    // FÉ PÚBLICA (Arts. 293 a 311-A)
    // =========================================================================
    {
      artigo: 'Art. 293 — Falsificação de Papéis Públicos',
      leiSeca: 'Art. 293 - Falsificar, fabricando-os ou alterando-os, selo tributário, papel de crédito público, vale postal, cautela de penhor, talão/recibo/guia/alvará ou bilhete/passe. Pena: reclusão de 2 a 8 anos e multa.',
      regra: 'Abrange fabricar do zero ou adulterar papéis públicos oficiais (não inclui moeda de curso legal). A mesma pena atinge quem usa, guarda, adquire, vende ou importa o papel falsificado.',
      exemplo: 'Adulterar guia de recolhimento tributário ou selo fiscal para burlar arrecadação.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 2 a 8 anos + multa' },
        { icon: '📄', text: 'Não é moeda de curso legal' },
        { icon: '🔄', text: '§ 2º: suprimir inutilização = 1 a 4 anos' }
      ]
    },
    {
      artigo: 'Art. 294 — Petrechos de Falsificação',
      leiSeca: 'Art. 294 - Fabricar, adquirir, fornecer, possuir ou guardar objeto especialmente destinado à falsificação de qualquer dos papéis referidos no art. 293. Pena: reclusão de 1 a 3 anos e multa.',
      regra: 'Pune atos preparatórios autônomos relacionados a equipamentos voltados especificamente à falsificação dos papéis públicos do art. 293.',
      exemplo: 'Guardar matriz ou impressora adaptada exclusivamente para fabricar selos fiscais falsos.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 1 a 3 anos + multa' },
        { icon: '🛠️', text: 'Ato preparatório punido autonomamente' },
        { icon: '🎯', text: 'Objeto "especialmente destinado"' }
      ]
    },
    {
      artigo: 'Art. 295 — Causa de Aumento (Arts. 293 e 294)',
      leiSeca: 'Art. 295 - Se o agente é funcionário público e comete o crime prevalecendo-se do cargo, aumenta-se a pena de sexta parte.',
      regra: 'Exige que o agente seja funcionário público e se valha das facilidades do cargo para praticar os crimes dos arts. 293 ou 294.',
      exemplo: 'Servidor da repartição utiliza acesso interno para falsificar guias oficiais (+1/6 na pena).',
      triggers: [
        { icon: '⬆️', text: 'Aumento de 1/6 (sexta parte)' },
        { icon: '👤', text: 'Funcionário prevalecendo-se do cargo' }
      ]
    },
    {
      artigo: 'Art. 296 — Falsificação de Selo ou Sinal Público',
      leiSeca: 'Art. 296 - Falsificar, fabricando-os ou alterando-os, selo público destinado a autenticar atos oficiais ou selo/sinal atribuído por lei a entidade de direito público ou autoridade. Pena: reclusão de 2 a 6 anos e multa.',
      regra: 'Protege selos e sinais de autenticação oficial. O § 1º, III equipara marcas, logotipos e siglas identificadoras de órgãos públicos.',
      exemplo: 'Replicar carimbo ou selo de cartório/órgão público para autenticar cópia.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 2 a 6 anos + multa' },
        { icon: '🏷️', text: '§ 1º, III: marcas e siglas oficiais' },
        { icon: '⬆️', text: '§ 2º: funcionário = +1/6' }
      ]
    },
    {
      artigo: 'Art. 297 — Falsificação de Documento Público',
      leiSeca: 'Art. 297 - Falsificar, no todo ou em parte, documento público, ou alterar documento público verdadeiro. Pena: reclusão de 2 a 6 anos e multa.',
      regra: 'Falsidade material na estrutura/forma do documento público. § 2º equipara documentos como testamento particular, títulos ao portador, ações de sociedade comercial e livros mercantis.',
      exemplo: 'Adulterar assinatura ou dados em certidão judicial expedida pelo tribunal.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 2 a 6 anos + multa' },
        { icon: '📜', text: '§ 2º: equipara testamento particular' },
        { icon: '⬆️', text: '§ 1º: funcionário = +1/6' }
      ]
    },
    {
      artigo: 'Art. 298 — Falsificação de Documento Particular',
      leiSeca: 'Art. 298 - Falsificar, no todo ou em parte, documento particular ou alterar documento particular verdadeiro. Pena: reclusão de 1 a 5 anos e multa.',
      regra: 'Falsidade material em documento privado. O parágrafo único equipara o cartão de crédito ou débito a documento particular.',
      exemplo: 'Forjar contrato privado de locação com assinatura falsa de terceiro.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 1 a 5 anos + multa' },
        { icon: '💳', text: 'Parágrafo único: cartão equiparado' }
      ]
    },
    {
      artigo: 'Art. 299 — Falsidade Ideológica',
      leiSeca: 'Art. 299 - Omitir declaração que devia constar em documento público ou particular, ou nele inserir/fazer inserir declaração falsa, para prejudicar direito, criar obrigação ou alterar verdade juridicamente relevante.',
      regra: 'O documento é verdadeiro na forma, mas o conteúdo (a ideia) é falso. Crime formal (independe de prejuízo efetivo).',
      exemplo: 'Servidor registra em certidão presença de parte que não compareceu à audiência.',
      triggers: [
        { icon: '⏳', text: 'Público: 1–5 anos | Particular: 1–3 anos' },
        { icon: '⬆️', text: 'Parágrafo único: funcionário = +1/6' },
        { icon: '🎯', text: 'Crime formal (conteúdo falso)' }
      ]
    },
    {
      artigo: 'Art. 300 — Falso Reconhecimento de Firma ou Letra',
      leiSeca: 'Art. 300 - Reconhecer, como verdadeira, no exercício de função pública, firma ou letra que não o seja. Pena: reclusão de 1 a 5 anos (público) ou 1 a 3 anos (particular), e multa.',
      regra: 'Crime próprio de quem exerce função pública (como tabelião/escrevente autorizado) que atesta falsamente autenticidade de firma ou letra.',
      exemplo: 'Escrevente de cartório reconhece firma sabendo que a assinatura foi falsificada.',
      triggers: [
        { icon: '⏳', text: 'Público: 1–5 anos | Particular: 1–3 anos' },
        { icon: '✍️', text: 'No exercício de função pública' }
      ]
    },
    {
      artigo: 'Art. 301 — Certidão ou Atestado Ideologicamente Falso',
      leiSeca: 'Art. 301 - Atestar ou certificar falsamente, em razão de função pública, fato ou circunstância que habilite alguém a obter cargo público, isenção de ônus/serviço ou vantagem. Pena: detenção de 2 meses a 1 ano.',
      regra: 'Crime próprio de funcionário público voltado a habilitar vantagem específica. O § 1º trata da falsidade material de atestado/certidão (pena de 3 meses a 2 anos).',
      exemplo: 'Emitir certidão falsa de tempo de serviço para garantir vantagem funcional.',
      triggers: [
        { icon: '⏳', text: 'Caput: detenção 2 meses a 1 ano' },
        { icon: '📄', text: '§ 1º (material): 3 meses a 2 anos' },
        { icon: '💰', text: '§ 2º (com lucro): + multa' }
      ]
    },
    {
      artigo: 'Art. 302 — Falso Atestado Médico',
      leiSeca: 'Art. 302 - Dar o médico, no exercício da sua profissão, atestado falso. Pena: detenção de 1 mês a 1 ano. Se com fim de lucro, aplica-se também multa.',
      regra: 'Crime próprio de médico no exercício profissional. Sem fim de lucro: apenas detenção. Com fim de lucro: detenção + multa.',
      exemplo: 'Médico emite atestado de afastamento sem patologia para justificar falta ao trabalho.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 1 mês a 1 ano' },
        { icon: '💰', text: 'Fim de lucro: soma multa' }
      ]
    },
    {
      artigo: 'Art. 303 — Reprodução ou Adulteração de Selo ou Peça Filatélica',
      leiSeca: 'Art. 303 - Reproduzir ou alterar selo ou peça filatélica que tenha valor para coleção, salvo quando a reprodução/alteração está visivelmente anotada na face ou verso. Pena: detenção de 1 a 3 anos e multa.',
      regra: 'Protege a fé pública de selos e peças de coleção. Exclui o crime se houver anotação visível indicando que é reprodução.',
      exemplo: 'Adulterar selo raro para venda a colecionadores sem indicar tratar-se de réplica.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 1 a 3 anos + multa' },
        { icon: '✅', text: 'Anotação visível afasta o crime' }
      ]
    },
    {
      artigo: 'Art. 304 — Uso de Documento Falso',
      leiSeca: 'Art. 304 - Fazer uso de qualquer dos papéis falsificados ou alterados a que se referem os arts. 297 a 302. Pena: a cominada à falsificação ou alteração.',
      regra: 'Crime remetido e instantâneo: basta usar/apresentar o documento falso. Não admite forma culposa.',
      exemplo: 'Apresentar documento de identidade falsificado em cartório ou abordagem.',
      triggers: [
        { icon: '🔗', text: 'Pena da falsificação correspondente' },
        { icon: '⚡', text: 'Consuma-se no ato de uso' }
      ]
    },
    {
      artigo: 'Art. 305 — Supressão de Documento',
      leiSeca: 'Art. 305 - Destruir, suprimir ou ocultar, em benefício próprio ou de outrem, ou em dano alheio, documento público ou particular verdadeiro, de que não podia dispor.',
      regra: 'Recai obrigatoriamente sobre documento VERDADEIRO do qual o agente não tinha disponibilidade.',
      exemplo: 'Ocultar contrato original de terceiro para inviabilizar cobrança judicial.',
      triggers: [
        { icon: '⏳', text: 'Público: 2–6 anos | Particular: 1–5 anos' },
        { icon: '✅', text: 'Documento verdadeiro' }
      ]
    },
    {
      artigo: 'Art. 306 — Falsificação do Sinal no Contraste de Metal Precioso',
      leiSeca: 'Art. 306 - Falsificar, fabricando-o ou alterando-o, marca ou sinal empregado pelo poder público no contraste de metal precioso ou na fiscalização alfandegária. Pena: reclusão de 2 a 6 anos e multa.',
      regra: 'Atinge marca/sinal oficial de fiscalização alfandegária ou contraste de metais preciosos.',
      exemplo: 'Falsificar selo alfandegário ou marca oficial de fiscalização em mercadoria.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 2 a 6 anos + multa' },
        { icon: '🛃', text: 'Fiscalização alfandegária / metais' }
      ]
    },
    {
      artigo: 'Art. 307 — Falsa Identidade',
      leiSeca: 'Art. 307 - Atribuir-se ou atribuir a terceiro falsa identidade para obter vantagem, em proveito próprio ou alheio, ou para causar dano a outrem. Pena: detenção de 3 meses a 1 ano, ou multa.',
      regra: 'Atribuir identidade falsa perante autoridade policial configura crime mesmo sob alegação de autodefesa (Súmula 522 STJ).',
      exemplo: 'Dizer nome e RG de outra pessoa ao ser abordado para evitar cumprimento de mandado.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 3 meses a 1 ano, ou multa' },
        { icon: '🪪', text: 'Súmula 522 STJ: é típico na autodefesa' }
      ]
    },
    {
      artigo: 'Art. 308 — Uso de Documento de Identidade Alheia',
      leiSeca: 'Art. 308 - Usar, como próprio, passaporte, título de eleitor, caderneta de reservista ou qualquer documento de identidade alheia, ou ceder o próprio a outrem para uso indevido. Pena: detenção de 4 meses a 2 anos e multa.',
      regra: 'Pune tanto quem usa o documento de identidade verdadeiro de terceiro quanto quem cede o próprio documento.',
      exemplo: 'Emprestar RG próprio para amigo acessar prédio restrito.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 4 meses a 2 anos + multa' },
        { icon: '🤝', text: 'Pune uso e cessão' }
      ]
    },
    {
      artigo: 'Art. 309 — Fraude de Lei sobre Estrangeiro',
      leiSeca: 'Art. 309 - Usar o estrangeiro, para entrar ou permanecer no território nacional, nome que não é o seu. Pena: detenção de 1 a 3 anos e multa.',
      regra: 'Crime próprio de estrangeiro que usa nome falso para ingresso ou permanência no Brasil.',
      exemplo: 'Estrangeiro utiliza nome falso no controle migratório para entrar no país.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 1 a 3 anos + multa' },
        { icon: '🌍', text: 'Crime próprio de estrangeiro' }
      ]
    },
    {
      artigo: 'Art. 310 — Atribuição de Falsa Qualidade a Estrangeiro',
      leiSeca: 'Art. 310 - Atribuir a estrangeiro falsa qualidade para promover-lhe a entrada em território nacional. Pena: reclusão de 1 a 4 anos e multa.',
      regra: 'Crime comum: qualquer pessoa pode praticar atribuindo falsa qualidade ao estrangeiro.',
      exemplo: 'Forjar vínculo ou qualidade profissional inexistente para permitir entrada de estrangeiro.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 1 a 4 anos + multa' },
        { icon: '👤', text: 'Crime comum' }
      ]
    },
    {
      artigo: 'Art. 311 — Adulteração de Sinal Identificador de Veículo',
      leiSeca: 'Art. 311 - Adulterar, remarcar ou suprimir número de chassi, monobloco, motor, placa de identificação ou qualquer sinal identificador de veículo automotor, elétrico, híbrido, reboque ou semirreboque.',
      regra: 'A Lei 14.562/2023 ampliou o alcance para reboques/semirreboques e incluiu o verbo "suprimir".',
      exemplo: 'Trocar placa ou raspar numeração de chassi de automóvel.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 3 a 6 anos + multa' },
        { icon: '🚗', text: 'Inclui placa, chassi, motor e reboque' },
        { icon: '⬆️', text: '§ 1º: funcionário = +1/3' }
      ]
    },
    {
      artigo: 'Art. 311-A — Fraudes em Certames de Interesse Público',
      leiSeca: 'Art. 311-A - Utilizar ou divulgar indevidamente, para beneficiar a si/outrem ou comprometer a credibilidade do certame, conteúdo sigiloso de concurso público, avaliação ou exame público.',
      regra: 'Protege a credibilidade de certames públicos (inclui vestibular e ENEM). O § 3º aumenta a pena em 1/3 se cometido por funcionário público.',
      exemplo: 'Vazar gabarito ou questões sigilosas antes da aplicação de concurso.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 1 a 4 anos + multa' },
        { icon: '⬆️', text: '§ 3º: funcionário = +1/3' },
        { icon: '🛡️', text: 'Tutela a credibilidade do certame' }
      ]
    },

    // =========================================================================
    // ADMINISTRAÇÃO PÚBLICA — FUNCIONÁRIOS (Arts. 312 a 327)
    // =========================================================================
    {
      artigo: 'Art. 312 (Caput) — Peculato-Apropriação e Peculato-Desvio',
      leiSeca: 'Art. 312 - Apropriar-se o funcionário público de dinheiro, valor ou qualquer outro bem móvel, público ou particular, de que tem a posse em razão do cargo, ou desviá-lo em proveito próprio ou alheio.',
      regra: 'Na apropriação, o servidor age como dono; no desvio, dá destinação diversa. Pressupõe posse prévia lícita em razão do cargo.',
      exemplo: 'Escrevente recebe depósito judicial em razão da função e transfere para sua conta.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 2 a 12 anos + multa' },
        { icon: '🔑', text: 'Exige posse em razão do cargo' },
        { icon: '📦', text: 'Bem móvel (público ou particular)' }
      ]
    },
    {
      artigo: 'Art. 312, § 1º — Peculato-Furto',
      leiSeca: 'Art. 312, § 1º - Aplica-se a mesma pena se o funcionário público, embora não tendo a posse do dinheiro, valor ou bem, o subtrai, ou concorre para que seja subtraído, valendo-se de facilidade do cargo.',
      regra: 'Diferença-chave para o caput: aqui o servidor NÃO tem a posse do bem, mas usa a facilidade da condição de funcionário para subtrair.',
      exemplo: 'Servidor usa crachá funcional para entrar em setor alheio e levar notebook da repartição.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 2 a 12 anos + multa' },
        { icon: '🚪', text: 'SEM posse prévia (facilidade do cargo)' }
      ]
    },
    {
      artigo: 'Art. 312, §§ 2º e 3º — Peculato Culposo e Reparação',
      leiSeca: 'Art. 312, § 2º - Se o funcionário concorre culposamente para o crime de outrem: detenção de 3 meses a 1 ano. § 3º - No peculato culposo, a reparação do dano antes da sentença irrecorrível extingue a punibilidade; se posterior, reduz a pena pela metade.',
      regra: 'Atenção clássica da VUNESP: a extinção da punibilidade / redução de 1/2 do § 3º aplica-se EXCLUSIVAMENTE ao peculato culposo.',
      exemplo: 'Servidor deixa senha anotada na mesa por negligência e terceiro desvia valor; se reparar antes do trânsito em julgado, extingue a punibilidade.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 3 meses a 1 ano' },
        { icon: '⚖️', text: 'Antes da sentença irrecorrível: extingue' },
        { icon: '📉', text: 'Após sentença irrecorrível: reduz 1/2' }
      ]
    },
    {
      artigo: 'Art. 313 — Peculato Mediante Erro de Outrem (Peculato-Estelionato)',
      leiSeca: 'Art. 313 - Apropriar-se de dinheiro ou qualquer utilidade que, no exercício do cargo, recebeu por erro de outrem. Pena: reclusão de 1 a 4 anos e multa.',
      regra: 'O funcionário não provoca o erro (se provocasse, seria estelionato); apenas recebe por equívoco espontâneo e se apropria.',
      exemplo: 'Cidadão paga guia em duplicidade e o servidor incorpora o excedente.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 1 a 4 anos + multa' },
        { icon: '↩️', text: 'Erro espontâneo de terceiro' }
      ]
    },
    {
      artigo: 'Art. 313-A — Inserção de Dados Falsos em Sistema',
      leiSeca: 'Art. 313-A - Inserir ou facilitar, o funcionário autorizado, a inserção de dados falsos, alterar ou excluir indevidamente dados corretos nos sistemas ou bancos de dados da Administração, para obter vantagem ou causar dano.',
      regra: 'Crime próprio de funcionário autorizado a operar o sistema. Crime formal (independe de obtenção efetiva da vantagem ou dano).',
      exemplo: 'Alterar indevidamente certidão ou baixa processual no sistema eletrônico do tribunal.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 2 a 12 anos + multa' },
        { icon: '💻', text: 'Apenas funcionário autorizado' },
        { icon: '🎯', text: 'Dolo específico (vantagem ou dano)' }
      ]
    },
    {
      artigo: 'Art. 313-B — Modificação ou Alteração Não Autorizada de Sistema',
      leiSeca: 'Art. 313-B - Modificar ou alterar, o funcionário, sistema de informações ou programa de informática sem autorização ou solicitação de autoridade competente. Pena: detenção de 3 meses a 2 anos e multa.',
      regra: 'Aqui não se trata de inserir dado falso, mas de mexer na estrutura do programa/sistema sem autorização. Se houver dano à Administração, pena aumenta de 1/3 até 1/2.',
      exemplo: 'Servidor altera rotina de software interno da repartição por conta própria.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 3 meses a 2 anos + multa' },
        { icon: '⬆️', text: 'Parágrafo único: se há dano = +1/3 a 1/2' }
      ]
    },
    {
      artigo: 'Art. 314 — Extravio, Sonegação ou Inutilização de Livro ou Documento',
      leiSeca: 'Art. 314 - Extraviar livro oficial ou qualquer documento, de que tem a guarda em razão do cargo; sonegá-lo ou inutilizá-lo, total ou parcialmente. Pena: reclusão de 1 a 4 anos, se não constitui crime mais grave.',
      regra: 'Crime próprio (exige guarda em razão do cargo) e subsidiário ("se o fato não constitui crime mais grave").',
      exemplo: 'Escrevente extravia propositalmente documento sob sua guarda funcional.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 1 a 4 anos' },
        { icon: '📁', text: 'Exige guarda em razão do cargo' },
        { icon: '⚖️', text: 'Subsidiário (art. 314 vs art. 337)' }
      ]
    },
    {
      artigo: 'Art. 315 — Emprego Irregular de Verbas ou Rendas Públicas',
      leiSeca: 'Art. 315 - Dar às verbas ou rendas públicas aplicação diversa da estabelecida em lei. Pena: detenção de 1 a 3 meses, ou multa.',
      regra: 'O agente não se apropria do dinheiro; apenas viola a destinação legal (orçamentária) da verba.',
      exemplo: 'Aplicar verba vinculada legalmente à educação para reformar prédio administrativo.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 1 a 3 meses, ou multa' },
        { icon: '📊', text: 'Violação de destinação legal' }
      ]
    },
    {
      artigo: 'Art. 316 (Caput) — Concussão',
      leiSeca: 'Art. 316 - Exigir, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida. Pena: reclusão de 2 a 12 anos e multa.',
      regra: 'Verbo nuclear: EXIGIR (ordem/intimidação). Crime formal: consuma-se com a exigência, mesmo sem recebimento.',
      exemplo: 'Agente fiscal exige propina para não lavrar autuação indevida.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 2 a 12 anos + multa' },
        { icon: '📢', text: 'Verbo: EXIGIR' },
        { icon: '⚡', text: 'Crime formal' }
      ]
    },
    {
      artigo: 'Art. 316, §§ 1º e 2º — Excesso de Exação',
      leiSeca: 'Art. 316, § 1º - Se o funcionário exige tributo ou contribuição social que sabe ou deveria saber indevido, ou emprega na cobrança meio vexatório ou gravoso não autorizado em lei. Pena: reclusão de 3 a 8 anos e multa.',
      regra: 'Modalidade de concussão ligada à cobrança de tributos. No § 2º (desvio do tributo para proveito próprio/alheio): reclusão de 2 a 12 anos.',
      exemplo: 'Agente cobra imposto sabidamente extinto ou expõe contribuinte a constrangimento ilegal.',
      triggers: [
        { icon: '⏳', text: '§ 1º: reclusão 3 a 8 anos + multa' },
        { icon: '💰', text: '§ 2º (desvio): 2 a 12 anos + multa' }
      ]
    },
    {
      artigo: 'Art. 317 (Caput e § 1º) — Corrupção Passiva',
      leiSeca: 'Art. 317 - Solicitar ou receber, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida, ou aceitar promessa de tal vantagem.',
      regra: 'Verbos: solicitar, receber ou aceitar promessa. Crime formal. § 1º: aumenta pena de 1/3 se o servidor retarda/deixa de praticar ato ou pratica infringindo dever.',
      exemplo: 'Servidor solicita valor para acelerar andamento de processo.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 2 a 12 anos + multa' },
        { icon: '🤝', text: 'Solicitar, receber ou aceitar promessa' },
        { icon: '⬆️', text: '§ 1º: +1/3 se ato funcional ocorre' }
      ]
    },
    {
      artigo: 'Art. 317, § 2º — Corrupção Passiva Privilegiada',
      leiSeca: 'Art. 317, § 2º - Se o funcionário pratica, deixa de praticar ou retarda ato de ofício, com infração de dever funcional, cedendo a pedido ou influência de outrem. Pena: detenção de 3 meses a 1 ano, ou multa.',
      regra: 'Aqui NÃO há vantagem indevida nem sentimento pessoal (diferença da prevaricação): o servidor cede a pedido ou influência de terceiro.',
      exemplo: 'Servidor atende pedido de conhecido para furar fila de atendimento, sem pedir dinheiro.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 3 meses a 1 ano, ou multa' },
        { icon: '🗣️', text: 'Cedendo a pedido ou influência' }
      ]
    },
    {
      artigo: 'Art. 318 — Facilitação de Contrabando ou Descaminho',
      leiSeca: 'Art. 318 - Facilitar, com infração de dever funcional, a prática de contrabando ou descaminho. Pena: reclusão de 3 a 8 anos e multa.',
      regra: 'Crime próprio de funcionário público que viola dever funcional para facilitar entrada/saída ilegal de mercadorias.',
      exemplo: 'Agente libera carga irregular sem recolher tributos.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 3 a 8 anos + multa' },
        { icon: '🛃', text: 'Violação de dever funcional' }
      ]
    },
    {
      artigo: 'Art. 319 — Prevaricação',
      leiSeca: 'Art. 319 - Retardar ou deixar de praticar, indevidamente, ato de ofício, ou praticá-lo contra disposição expressa de lei, para satisfazer interesse ou sentimento pessoal.',
      regra: 'O motor do crime é interesse ou sentimento pessoal (amizade, ódio, preguiça/comodidade segundo STJ/doutrina exige interesse específico).',
      exemplo: 'Engavetar processo de inimigo para prejudicá-lo.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 3 meses a 1 ano + multa' },
        { icon: '❤️', text: 'Interesse ou sentimento pessoal' }
      ]
    },
    {
      artigo: 'Art. 319-A — Prevaricação Imprópria (Celular em Presídio)',
      leiSeca: 'Art. 319-A - Deixar o diretor de penitenciária e/ou agente público de cumprir seu dever de vedar ao preso o acesso a aparelho telefônico, de rádio ou similar. Pena: detenção de 3 meses a 1 ano.',
      regra: 'Crime próprio omissivo. Não exige interesse ou sentimento pessoal (diferente do art. 319).',
      exemplo: 'Agente penitenciário deixa conscientemente de impedir uso de celular por detento.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 3 meses a 1 ano' },
        { icon: '📱', text: 'Não exige sentimento pessoal' }
      ]
    },
    {
      artigo: 'Art. 320 — Condescendência Criminosa',
      leiSeca: 'Art. 320 - Deixar o funcionário, por indulgência, de responsabilizar subordinado que cometeu infração no exercício do cargo ou, se incompetente, não levar o fato ao conhecimento da autoridade.',
      regra: 'Exige hierarquia (subordinado) e motivação exclusiva de INDULGÊNCIA (pena, clemência, tolerância).',
      exemplo: 'Chefe deixa de comunicar falta funcional grave de subordinado por pena da família dele.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 15 dias a 1 mês, ou multa' },
        { icon: '📉', text: 'Indulgência com subordinado' }
      ]
    },
    {
      artigo: 'Art. 321 — Advocacia Administrativa',
      leiSeca: 'Art. 321 - Patrocinar, direta ou indiretamente, interesse privado perante a Administração Pública, valendo-se da qualidade de funcionário. Pena: detenção de 1 a 3 meses, ou multa.',
      regra: 'Defender interesse alheio dentro da própria máquina pública usando o cargo. Se o interesse for ilegítimo (parágrafo único): detenção de 3 meses a 1 ano e multa.',
      exemplo: 'Servidor atua nos bastidores para acelerar alvará de empresa de amigo.',
      triggers: [
        { icon: '⏳', text: 'Legítimo: 1–3 meses | Ilegítimo: 3m–1a' },
        { icon: '⚖️', text: 'Valendo-se da qualidade de servidor' }
      ]
    },
    {
      artigo: 'Art. 322 — Violência Arbitrária',
      leiSeca: 'Art. 322 - Praticar violência, no exercício de função ou a pretexto de exercê-la. Pena: detenção de 6 meses a 3 anos, além da pena correspondente à violência.',
      regra: 'Atenção: há debate sobre revogação tácita pela Lei de Abuso de Autoridade (Lei 13.869/19), mas segue literal no CP e em cobranças pontuais.',
      exemplo: 'Agressão física praticada por agente a pretexto de cumprir função pública.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 6 meses a 3 anos + lesão' },
        { icon: '⚠️', text: 'Cuidado com concurso com Abuso' }
      ]
    },
    {
      artigo: 'Art. 323 — Abandono de Função',
      leiSeca: 'Art. 323 - Abandonar cargo público, fora dos casos permitidos em lei. Pena: detenção de 15 dias a 1 mês, ou multa.',
      regra: 'Se resultar prejuízo público: 3 meses a 1 ano + multa. Se ocorrer em lugar compreendido na faixa de fronteira: 1 a 3 anos + multa.',
      exemplo: 'Servidor abandona posto essencial sem autorização legal.',
      triggers: [
        { icon: '⏳', text: 'Simples: 15d–1m | Prejuízo: 3m–1a' },
        { icon: '🗺️', text: 'Faixa de fronteira: 1 a 3 anos' }
      ]
    },
    {
      artigo: 'Art. 324 — Exercício Funcional Ilegalmente Antecipado ou Prolongado',
      leiSeca: 'Art. 324 - Entrar no exercício de função pública antes de satisfeitas as exigências legais, ou continuar a exercê-la, sem autorização, depois de exonerado, removido, substituído ou suspenso.',
      regra: 'Pune quem inicia o exercício antes da posse/requisitos ou segue atuando após desligamento/suspensão.',
      exemplo: 'Servidor exonerado continua assinando despachos na repartição sem autorização.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 15 dias a 1 mês, ou multa' },
        { icon: '⏰', text: 'Antes de assumir ou após sair' }
      ]
    },
    {
      artigo: 'Art. 325 — Violação de Sigilo Funcional',
      leiSeca: 'Art. 325 - Revelar fato de que tem ciência em razão do cargo e que deva permanecer em segredo, ou facilitar-lhe a revelação. Pena: detenção de 6 meses a 2 anos, ou multa.',
      regra: 'O § 1º equipara quem permite acesso indevido ou empresta senha de sistemas restritos. O § 2º qualifica se houver dano (reclusão de 2 a 6 anos).',
      exemplo: 'Emprestar senha pessoal de sistema judicial a terceiro não autorizado.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 6 meses a 2 anos, ou multa' },
        { icon: '🔐', text: '§ 1º: empréstimo de senha' },
        { icon: '⚠️', text: '§ 2º (dano): reclusão 2 a 6 anos' }
      ]
    },
    {
      artigo: 'Art. 326 — Violação do Sigilo de Proposta de Concorrência',
      leiSeca: 'Art. 326 - Devassar o sigilo de proposta de concorrência pública, ou proporcionar a terceiro o ensejo de devassá-lo. Pena: detenção de 3 meses a 1 ano e multa.',
      regra: 'Atenção à revogação/substituição pelas normas penais da Lei de Licitações (art. 337-J do CP), mantendo-se relevante para revisão sistemática.',
      exemplo: 'Revelar conteúdo de proposta sigilosa em certame licitatório.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 3 meses a 1 ano + multa' },
        { icon: '📜', text: 'Comparar com art. 337-J do CP' }
      ]
    },
    {
      artigo: 'Art. 327 — Conceito de Funcionário Público',
      leiSeca: 'Art. 327 - Considera-se funcionário público quem, embora transitoriamente ou sem remuneração, exerce cargo, emprego ou função pública. § 1º Equipara-se quem exerce cargo em entidade paraestatal ou empresa prestadora de serviço público contratada.',
      regra: 'Conceito amplo (inclui estagiários, jurados, mesários). § 2º: pena aumentada de 1/3 para ocupantes de cargos em comissão, direção ou assessoramento.',
      exemplo: 'Mesário eleitoral é funcionário público para fins penais durante o serviço.',
      triggers: [
        { icon: '👤', text: 'Mesmo transitório ou sem remuneração' },
        { icon: '⬆️', text: '§ 2º (comissão/direção): +1/3' }
      ]
    },

    // =========================================================================
    // PARTICULARES CONTRA A ADMINISTRAÇÃO (Arts. 328 a 337-A)
    // =========================================================================
    {
      artigo: 'Art. 328 — Usurpação de Função Pública',
      leiSeca: 'Art. 328 - Usurpar o exercício de função pública. Pena: detenção de 3 meses a 2 anos e multa. Parágrafo único: se o agente aufere vantagem, reclusão de 2 a 5 anos e multa.',
      regra: 'O agente não é servidor e assume indevidamente a execução de função pública.',
      exemplo: 'Indivíduo se passa por oficial de justiça para cumprir diligência.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 3 meses a 2 anos + multa' },
        { icon: '💰', text: 'Com vantagem: reclusão 2 a 5 anos' }
      ]
    },
    {
      artigo: 'Art. 329 — Resistência',
      leiSeca: 'Art. 329 - Opor-se à execução de ato legal, mediante violência ou ameaça a funcionário competente para executá-lo ou a quem lhe preste auxílio. Pena: detenção de 2 meses a 2 anos.',
      regra: 'Exige violência ou grave ameaça contra ato LEGAL. Fuga ou resistência passiva (deitar no chão) não configura o crime.',
      exemplo: 'Ameaçar ou empurrar oficial de justiça para impedir cumprimento de penhora.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 2 meses a 2 anos' },
        { icon: '⚠️', text: '§ 1º (ato não se executa): 1 a 3 anos' }
      ]
    },
    {
      artigo: 'Art. 330 — Desobediência',
      leiSeca: 'Art. 330 - Desobedecer a ordem legal de funcionário público. Pena: detenção de 15 dias a 6 meses e multa.',
      regra: 'Descumprimento de ordem legal direta e individualizada. Não se configura se há sanção administrativa/civil específica sem ressalva legal de cumulação.',
      exemplo: 'Recusar-se a sair de área interditada após ordem legal de autoridade.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 15 dias a 6 meses + multa' },
        { icon: '📋', text: 'Ordem deve ser legal e direta' }
      ]
    },
    {
      artigo: 'Art. 331 — Desacato',
      leiSeca: 'Art. 331 - Desacatar funcionário público no exercício da função ou em razão dela. Pena: detenção de 6 meses a 2 anos, ou multa.',
      regra: 'Ofensa ou menosprezo dirigido ao funcionário na presença dele (entendimento majoritário exige presença). Constitucionalidade confirmada pelo STF.',
      exemplo: 'Insultar servidor no balcão do fórum durante atendimento.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 6 meses a 2 anos, ou multa' },
        { icon: '🗣️', text: 'Na presença do funcionário' }
      ]
    },
    {
      artigo: 'Art. 332 — Tráfico de Influência',
      leiSeca: 'Art. 332 - Solicitar, exigir, cobrar ou obter vantagem ou promessa de vantagem, a pretexto de influir em ato praticado por funcionário público no exercício da função. Pena: reclusão de 2 a 5 anos e multa.',
      regra: 'Diferença para exploração de prestígio (art. 357): o art. 332 refere-se a funcionário público em geral; o art. 357 refere-se a atores da Justiça.',
      exemplo: 'Cobrar dinheiro dizendo ter influência sobre fiscal para cancelar multa.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 2 a 5 anos + multa' },
        { icon: '⬆️', text: 'Parágrafo único: +1/2 se alega influência' }
      ]
    },
    {
      artigo: 'Art. 333 — Corrupção Ativa',
      leiSeca: 'Art. 333 - Oferecer ou prometer vantagem indevida a funcionário público, para determiná-lo a praticar, omitir ou retardar ato de ofício. Pena: reclusão de 2 a 12 anos e multa.',
      regra: 'Crime comum e formal. Consuma-se ao oferecer ou prometer, mesmo que o servidor recuse. Aumenta de 1/3 se o servidor efetivamente pratica/retarda o ato.',
      exemplo: 'Oferecer propina a guarda de trânsito para evitar autuação.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 2 a 12 anos + multa' },
        { icon: '⚡', text: 'Independe de aceitação' },
        { icon: '⬆️', text: 'Parágrafo único: +1/3 se ato ocorre' }
      ]
    },
    {
      artigo: 'Art. 334 — Descaminho',
      leiSeca: 'Art. 334 - Iludir, no todo ou em parte, o pagamento de direito ou imposto devido pela entrada, pela saída ou pelo consumo de mercadoria. Pena: reclusão de 1 a 4 anos.',
      regra: 'Mercadoria PERMITIDA, porém entra/sai sem pagamento de tributo. Cabe princípio da insignificância (teto federal de R$ 20 mil).',
      exemplo: 'Importar eletrônicos permitidos burlando a tributação aduaneira.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 1 a 4 anos' },
        { icon: '💰', text: 'Mercadoria permitida sem imposto' },
        { icon: '✅', text: 'Admite insignificância (STJ/STF)' }
      ]
    },
    {
      artigo: 'Art. 334-A — Contrabando',
      leiSeca: 'Art. 334-A - Importar ou exportar mercadoria proibida. Pena: reclusão de 2 a 5 anos.',
      regra: 'Mercadoria PROIBIDA (cigarro estrangeiro ilegal, medicamentos sem registro etc.). Em regra, NÃO admite insignificância.',
      exemplo: 'Introduzir no país produto cuja importação é proibida por lei.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 2 a 5 anos' },
        { icon: '🚫', text: 'Mercadoria PROIBIDA' },
        { icon: '⚠️', text: 'Regra: não cabe insignificância' }
      ]
    },
    {
      artigo: 'Art. 335 — Impedimento, Perturbação ou Fraude de Concorrência',
      leiSeca: 'Art. 335 - Impedir, perturbar ou fraudar concorrência pública ou venda em hasta pública promovida pela Administração. Pena: detenção de 6 meses a 2 anos, ou multa.',
      regra: 'Foco em proteger a lisura de hastas públicas e leilões promovidos pelo poder público.',
      exemplo: 'Afastar licitantes de hasta pública mediante ameaça ou fraude.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 6 meses a 2 anos, ou multa' },
        { icon: '🔨', text: 'Hasta pública / venda judicial' }
      ]
    },
    {
      artigo: 'Art. 336 — Inutilização de Edital ou de Sinal',
      leiSeca: 'Art. 336 - Rasgar ou, de qualquer forma, inutilizar ou conspurcar edital afixado por ordem de funcionário público; violar ou inutilizar selo ou sinal empregado para identificar ou cerrar objeto.',
      regra: 'Pune quem rasga edital oficial ou rompe lacre/selo colocado por autoridade para cerrar ou identificar bem.',
      exemplo: 'Romper lacre judicial afixado em estabelecimento interditado.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 1 mês a 1 ano, ou multa' },
        { icon: '🔒', text: 'Lacre/selo oficial ou edital' }
      ]
    },
    {
      artigo: 'Art. 337 — Subtração ou Inutilização de Livro ou Documento',
      leiSeca: 'Art. 337 - Subtrair ou inutilizar, total ou parcialmente, livro oficial, processo ou documento confiado à custódia de funcionário em razão de ofício, ou de particular em serviço público.',
      regra: 'Crime comum (pode ser praticado por particular ou servidor sem guarda específica). Pena: reclusão de 2 a 5 anos.',
      exemplo: 'Particular subtrai folhas de processo no balcão do cartório.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 2 a 5 anos' },
        { icon: '📁', text: 'Crime comum (diferença do art. 314)' }
      ]
    },
    {
      artigo: 'Art. 337-A — Sonegação de Contribuição Previdenciária',
      leiSeca: 'Art. 337-A - Suprimir ou reduzir contribuição social previdenciária e qualquer acessório mediante omissão em folha de pagamento, documento contábil ou declaração.',
      regra: 'Crime material (Súmula Vinculante 24). Pena: reclusão de 2 a 5 anos e multa.',
      exemplo: 'Omitir propositalmente remuneração de empregados em folha para reduzir INSS.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 2 a 5 anos + multa' },
        { icon: '📜', text: 'Crime material (SV 24)' }
      ]
    },

    // =========================================================================
    // ADMINISTRAÇÃO DA JUSTIÇA (Arts. 339 a 359)
    // =========================================================================
    {
      artigo: 'Art. 339 — Denunciação Caluniosa',
      leiSeca: 'Art. 339 - Dar causa à instauração de inquérito policial, procedimento investigatório criminal, processo judicial, PAD ou ação de improbidade contra alguém, imputando-lhe crime, infração ético-disciplinar ou ato ímprobo de que o sabe inocente.',
      regra: 'Exige DOLO DIRETO (saber que a pessoa é inocente) e pessoa determinada. Aumenta 1/6 se usar anonimato ou nome suposto.',
      exemplo: 'Registrar boletim falso acusando vizinho inocente de furto.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 2 a 8 anos + multa' },
        { icon: '🎯', text: 'Pessoa determinada + dolo direto' },
        { icon: '⬆️', text: '§ 1º: anonimato = +1/6' }
      ]
    },
    {
      artigo: 'Art. 340 — Comunicação Falsa de Crime ou Contravenção',
      leiSeca: 'Art. 340 - Provocar a ação de autoridade, comunicando-lhe a ocorrência de crime ou contravenção que sabe não se ter verificado. Pena: detenção de 1 a 6 meses, ou multa.',
      regra: 'Não acusa nenhuma pessoa determinada; inventa fato criminoso inexistente movimentando a polícia/autoridade.',
      exemplo: 'Fazer ocorrência inventando roubo de celular próprio para acionar seguro.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 1 a 6 meses, ou multa' },
        { icon: '🚫', text: 'SEM pessoa determinada' }
      ]
    },
    {
      artigo: 'Art. 341 — Autoacusação Falsa',
      leiSeca: 'Art. 341 - Acusar-se, perante a autoridade, de crime inexistente ou praticado por outrem. Pena: detenção de 3 meses a 2 anos, ou multa.',
      regra: 'Crime de mão própria (só o próprio agente se autoacusa; não admite coautoria). Não abrange contravenção penal.',
      exemplo: 'Assumir perante a polícia autoria de crime cometido pelo filho.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 3 meses a 2 anos, ou multa' },
        { icon: '✋', text: 'Crime de mão própria (só CRIME)' }
      ]
    },
    {
      artigo: 'Art. 342 — Falso Testemunho ou Falsa Perícia',
      leiSeca: 'Art. 342 - Fazer afirmação falsa, negar ou calar a verdade como testemunha, perito, contador, tradutor ou intérprete em processo judicial, administrativo, inquérito policial ou juízo arbitral.',
      regra: 'Crime de mão própria. A retratação antes da sentença no processo onde ocorreu o ilícito extingue a punibilidade (§ 2º).',
      exemplo: 'Testemunha mente em audiência judicial sobre o local onde o réu estava.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 2 a 4 anos + multa' },
        { icon: '↩️', text: '§ 2º: retratação antes da sentença extingue' }
      ]
    },
    {
      artigo: 'Art. 343 — Suborno de Testemunha ou Perito',
      leiSeca: 'Art. 343 - Dar, oferecer ou prometer dinheiro ou qualquer outra vantagem a testemunha, perito, contador, tradutor ou intérprete para fazer afirmação falsa, negar ou calar a verdade.',
      regra: 'Consuma-se com a oferta/promessa, mesmo que o destinatário recuse. Pena: reclusão de 3 a 4 anos e multa.',
      exemplo: 'Oferecer dinheiro a testemunha para mentir em depoimento judicial.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 3 a 4 anos + multa' },
        { icon: '⚡', text: 'Independe de aceitação' }
      ]
    },
    {
      artigo: 'Art. 344 — Coação no Curso do Processo',
      leiSeca: 'Art. 344 - Usar de violência ou grave ameaça, para favorecer interesse próprio ou alheio, contra autoridade, parte ou qualquer pessoa chamada a intervir em processo judicial, policial, administrativo ou arbitral.',
      regra: 'Crime formal. Consuma-se com a violência ou grave ameaça, mesmo que a vítima não mude o depoimento.',
      exemplo: 'Ameaçar testemunha na entrada do fórum para que se cale.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 1 a 4 anos + multa' },
        { icon: '⚖️', text: 'Inclui inquérito policial e arbitral' }
      ]
    },
    {
      artigo: 'Art. 345 — Exercício Arbitrário das Próprias Razões',
      leiSeca: 'Art. 345 - Fazer justiça pelas próprias mãos, para satisfazer pretensão, embora legítima, salvo quando a lei o permite. Pena: detenção de 15 dias a 1 mês, ou multa.',
      regra: 'Ação penal privada se não houver emprego de violência (parágrafo único). A pretensão pode ser legítima, mas o meio é ilícito.',
      exemplo: 'Invadir casa de devedor para retomar bem sem ordem judicial.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 15 dias a 1 mês, ou multa' },
        { icon: '🔑', text: 'Sem violência = ação penal privada' }
      ]
    },
    {
      artigo: 'Art. 346 — Subtração de Coisa Própria em Poder de Terceiro',
      leiSeca: 'Art. 346 - Tirar, suprimir, destruir ou danificar coisa própria que se acha em poder de terceiro por determinação judicial ou convenção. Pena: detenção de 6 meses a 2 anos e multa.',
      regra: 'Aqui o proprietário subtrai seu próprio bem que estava licitamente com terceiro (ex.: penhora, depósito ou locação).',
      exemplo: 'Retirar veículo próprio que estava apreendido por decisão judicial.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 6 meses a 2 anos + multa' },
        { icon: '🚗', text: 'Bem próprio em posse legítima de terceiro' }
      ]
    },
    {
      artigo: 'Art. 347 — Fraude Processual',
      leiSeca: 'Art. 347 - Inovar artificiosamente, na pendência de processo civil ou administrativo, o estado de lugar, de coisa ou de pessoa, com o fim de induzir a erro o juiz ou o perito.',
      regra: 'Parágrafo único: se a inovação se destina a produzir efeito em processo penal (ainda que não iniciado), a pena aplica-se em dobro.',
      exemplo: 'Alterar cena de crime antes da perícia para enganar o perito.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 3 meses a 2 anos + multa' },
        { icon: '⬆️', text: 'Parágrafo único: Penal = pena em DOBRO' }
      ]
    },
    {
      artigo: 'Art. 348 — Favorecimento Pessoal',
      leiSeca: 'Art. 348 - Auxiliar a subtrair-se à ação de autoridade pública autor de crime a que é cominada pena de reclusão. Pena: detenção de 1 a 6 meses e multa.',
      regra: 'Se o crime anterior for apenado com detenção (§ 1º): 15 dias a 3 meses. Isenção de pena (§ 2º): ascendente, descendente, cônjuge ou irmão do criminoso.',
      exemplo: 'Esconder foragido em casa para dificultar captura pela polícia.',
      triggers: [
        { icon: '⏳', text: 'Reclusão: 1–6m | Detenção: 15d–3m' },
        { icon: '👨‍👩‍👧', text: '§ 2º: isenta pais, filhos, cônjuge, irmão' }
      ]
    },
    {
      artigo: 'Art. 349 — Favorecimento Real',
      leiSeca: 'Art. 349 - Prestar a criminoso, fora dos casos de coautoria ou receptação, auxílio destinado a tornar seguro o proveito do crime. Pena: detenção de 1 a 6 meses e multa.',
      regra: 'Diferença-chave para o art. 348: aqui o auxílio é ao PROVEITO (bem/dinheiro) do crime, e NÃO há isenção para parentes.',
      exemplo: 'Guardar temporariamente dinheiro roubado para ajudar o autor, sem intenção de lucro.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 1 a 6 meses + multa' },
        { icon: '🚫', text: 'Sem isenção para parentes' }
      ]
    },
    {
      artigo: 'Art. 349-A — Ingresso de Aparelho Telefônico em Presídio',
      leiSeca: 'Art. 349-A - Ingressar, promover, intermediar, auxiliar ou facilitar a entrada de aparelho telefônico de comunicação móvel, de rádio ou similar, sem autorização legal, em estabelecimento prisional.',
      regra: 'Crime comum (qualquer pessoa). Atenção à diferença do art. 319-A (omissão do agente público).',
      exemplo: 'Visitante tenta entrar no presídio levando celular escondido.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 3 meses a 1 ano' },
        { icon: '📱', text: 'Crime comum (qualquer pessoa)' }
      ]
    },
    {
      artigo: 'Art. 355 — Patrocínio Infiel',
      leiSeca: 'Art. 355 - Trair, na qualidade de advogado ou procurador, o dever profissional, prejudicando interesse cujo patrocínio em juízo lhe é confiado. Pena: detenção de 6 meses a 3 anos e multa.',
      regra: 'Crime próprio de advogado/procurador. Parágrafo único pune o patrocínio simultâneo ou tergiversação (defender partes contrárias na mesma causa).',
      exemplo: 'Advogado faz acordo oculto com parte contrária para prejudicar seu cliente.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 6 meses a 3 anos + multa' },
        { icon: '⚖️', text: 'Parágrafo único: patrocínio simultâneo' }
      ]
    },
    {
      artigo: 'Art. 356 — Sonegação de Papel ou Objeto de Valor Probatório',
      leiSeca: 'Art. 356 - Inutilizar, total ou parcialmente, ou deixar de restituir autos, documento ou objeto de valor probatório, que recebeu na qualidade de advogado ou procurador.',
      regra: 'Crime próprio de advogado/procurador que retém indevidamente ou inutiliza autos/provas confiadas a ele.',
      exemplo: 'Advogado retém autos físicos e se recusa a devolvê-los após intimação.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 6 meses a 3 anos + multa' },
        { icon: '📁', text: 'Exclusivo de advogado/procurador' }
      ]
    },
    {
      artigo: 'Art. 357 — Exploração de Prestígio',
      leiSeca: 'Art. 357 - Solicitar ou receber dinheiro ou qualquer utilidade, a pretexto de influir em juiz, jurado, órgão do MP, funcionário de justiça, perito, tradutor, intérprete ou testemunha.',
      regra: 'Versão específica do tráfico de influência voltada exclusivamente aos atores da Justiça. Aumenta de 1/3 se alegar que o valor se destina às pessoas citadas.',
      exemplo: 'Cobrar dinheiro dizendo que vai influenciar o escrevente ou juiz da causa.',
      triggers: [
        { icon: '⏳', text: 'Reclusão, 1 a 5 anos + multa' },
        { icon: '⬆️', text: 'Parágrafo único: +1/3 se destina a eles' }
      ]
    },
    {
      artigo: 'Art. 359 — Desobediência a Decisão sobre Perda ou Suspensão de Direito',
      leiSeca: 'Art. 359 - Exercer função, atividade, direito, autoridade ou múnus, de que foi suspenso ou privado por decisão judicial. Pena: detenção de 3 meses a 2 anos, ou multa.',
      regra: 'Descumprimento direto de decisão judicial que retirou ou suspendeu exercício de direito, função ou atividade.',
      exemplo: 'Exercer cargo público ou profissão após ordem judicial de suspensão.',
      triggers: [
        { icon: '⏳', text: 'Detenção, 3 meses a 2 anos, ou multa' },
        { icon: '⛔', text: 'Suspensão/privação por decisão judicial' }
      ]
    }
  ]
};
