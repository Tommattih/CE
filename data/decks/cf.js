// data/decks/cf.js — Deck completo de Direito Constitucional (CF/88) para TJ-SP (VUNESP)
// Abrange todos os dispositivos exigidos no edital de Escrevente Técnico Judiciário:
// Título II (Arts. 5º a 16) + Título III, Cap. VII (Arts. 37 a 41) + Poder Judiciário e Funções Essenciais (Arts. 92 a 103-B e 127 a 135)
window.DECK_ROUTES = window.DECK_ROUTES || {};

window.DECK_ROUTES.cf = {
  id: 'cf',
  sigla: 'CF',
  nome: 'Direito Constitucional',
  theme: 'theme-cf',
  leiMae: 'Constituição Federal de 1988 (Arts. 5º a 16, 37 a 41, 92 a 103-B, 127 a 135)',
  cards: [
    // =========================================================================
    // 1. DIREITOS E GARANTIAS FUNDAMENTAIS — ART. 5º (COMPLETO POR BLOCOS)
    // =========================================================================
    {
      artigo: 'Art. 5º, caput, I e II — Igualdade e Legalidade',
      relevancia: 'Alta',
      leiSeca: 'Art. 5º - Todos são iguais perante a lei, sem distinção de qualquer natureza, garantindo-se aos brasileiros e aos estrangeiros residentes no País a inviolabilidade do direito à vida, à liberdade, à igualdade, à segurança e à propriedade, nos termos seguintes: I - homens e mulheres são iguais em direitos e obrigações, nos termos desta Constituição; II - ninguém será obrigado a fazer ou deixar de fazer alguma coisa senão em virtude de lei.',
      regra: 'Igualdade formal (perante a lei) e material (tratar desiguais na medida de suas desigualdades). Legalidade geral exige lei em sentido estrito para criar obrigações. Beneficiários incluem estrangeiros não residentes (em trânsito) quanto aos direitos compatíveis.',
      exemplo: 'Portaria ou decreto autônomo não pode criar obrigação de fazer não prevista em lei.',
      triggers: [
        { icon: '⚖️', text: 'Igualdade material (homens e mulheres)' },
        { icon: '📜', text: 'Obrigação só em virtude de lei (II)' }
      ]
    },
    {
      artigo: 'Art. 5º, III, IV, V, VI, VII, VIII, IX e X — Dignidade, Expressão, Crença e Intimidade',
      relevancia: 'Alta',
      leiSeca: 'Art. 5º - III - ninguém será submetido a tortura nem a tratamento desumano ou degradante; IV - é livre a manifestação do pensamento, sendo vedado o anonimato; V - é assegurado o direito de resposta, proporcional ao agravo, além da indenização por dano material, moral ou à imagem; VI - é inviolável a liberdade de consciência e de crença... VIII - ninguém será privado de direitos por motivo de crença religiosa ou de convicção filosófica ou política, salvo se as invocar para eximir-se de obrigação legal a todos imposta e recusar-se a cumprir prestação alternativa, fixada em lei; IX - é livre a expressão da atividade intelectual, artística, científica e de comunicação, independentemente de censura ou licença; X - são invioláveis a intimidade, a vida privada, a honra e a imagem das pessoas.',
      regra: 'Escusa de consciência (VIII): perda/suspensão de direitos só ocorre se o indivíduo recusar AMBAS (obrigação legal + prestação alternativa). Anonimato é vedado (IV), mas denúncia anônima pode motivar investigação preliminar. Danos morais e materiais são cumuláveis (Súmula 37 STJ).',
      exemplo: 'Matéria ofensiva gera direito de resposta proporcional ao agravo cumulado com indenização por dano moral.',
      triggers: [
        { icon: '🚫', text: 'Vedado o anonimato (IV) e tortura (III)' },
        { icon: '🛐', text: 'Escusa de consciência: perde se recusar alternativa' },
        { icon: '🔒', text: 'Intimidade, vida privada, honra e imagem (X)' }
      ]
    },
    {
      artigo: 'Art. 5º, XI e XII — Inviolabilidade Domiciliar e Sigilo das Comunicações',
      relevancia: 'Alta',
      leiSeca: 'Art. 5º - XI - a casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial; XII - é inviolável o sigilo da correspondência e das comunicações telegráficas, de dados e das comunicações telefônicas, salvo, no último caso, por ordem judicial, nas hipóteses e na forma que a lei estabelecer para fins de investigação criminal ou instrução processual penal.',
      regra: 'Na casa: flagrante, desastre ou socorro valem a QUALQUER hora; ordem judicial apenas durante o DIA. Interceptação telefônica exige ordem judicial e destina-se apenas à investigação criminal ou instrução processual penal (Lei 9.296/96).',
      exemplo: 'Mandado de busca e apreensão domiciliar deve ser cumprido durante o dia.',
      triggers: [
        { icon: '🏠', text: 'Ordem judicial na casa: só de DIA' },
        { icon: '📞', text: 'Escuta telefônica: só p/ fins penais' }
      ]
    },
    {
      artigo: 'Art. 5º, XIII, XIV, XV, XVI, XVII e XXI — Profissão, Informação, Locomoção, Reunião e Associação',
      relevancia: 'Alta',
      leiSeca: 'Art. 5º - XIII - é livre o exercício de qualquer trabalho, ofício ou profissão, atendidas as qualificações profissionais que a lei estabelecer; XIV - é assegurado a todos o acesso à informação e resguardado o sigilo da fonte, quando necessário ao exercício profissional; XV - é livre a locomoção no território nacional em tempo de paz; XVI - todos podem reunir-se pacificamente, sem armas, em locais abertos ao público, independentemente de autorização, desde que não frustrem outra reunião anteriormente convocada para o mesmo local, sendo apenas exigido prévio aviso à autoridade competente; XVII - é plena a liberdade de associação para fins lícitos, vedada a de caráter paramilitar; XVIII - criação independe de autorização; XIX - associações só podem ser compulsoriamente dissolvidas ou ter atividades suspensas por decisão judicial, exigindo-se, no primeiro caso, o trânsito em julgado; XX - ninguém poderá ser compelido a associar-se ou permanecer associado; XXI - entidades associativas, quando expressamente autorizadas, têm legitimidade para representar seus filiados.',
      regra: 'Reunião (XVI): sem autorização, com prévio aviso (STF admite aviso dispensado se houver notoriedade/publicidade). Associação (XIX): suspensão por decisão judicial simples; dissolução compulsória exige TRÂNSITO EM JULGADO.',
      exemplo: 'Lei não pode exigir qualificação excessiva para profissão que não ofereça risco social.',
      triggers: [
        { icon: '👥', text: 'Reunião: sem autorização, c/ prévio aviso' },
        { icon: '⚖️', text: 'Dissolução compulsória: trânsito em julgado' },
        { icon: '📰', text: 'Sigilo da fonte profissional (XIV)' }
      ]
    },
    {
      artigo: 'Art. 5º, XXII a XXVI e XXVIII a XXXI — Propriedade, Requisição, Pequena Propriedade e Sucessão',
      relevancia: 'Média',
      leiSeca: 'Art. 5º - XXII - é garantido o direito de propriedade; XXIII - a propriedade atenderá a sua função social; XXIV - lei estabelecerá o procedimento para desapropriação por necessidade ou utilidade pública, ou por interesse social, mediante justa e prévia indenização em dinheiro; XXV - no caso de iminente perigo público, a autoridade competente poderá usar de propriedade particular, assegurada ao proprietário indenização ulterior, se houver dano; XXVI - a pequena propriedade rural, assim definida em lei, desde que trabalhada pela família, não será objeto de penhora para pagamento de débitos decorrentes de sua atividade produtiva; XXX - é garantido o direito de herança.',
      regra: 'Desapropriação (XXIV): prévia e justa indenização em dinheiro (regra). Requisição administrativa (XXV): perigo público iminente, indenização ULTERIOR apenas SE houver dano.',
      exemplo: 'Durante enchente, o município pode requisitar galpão particular; só indeniza se causar dano ao imóvel.',
      triggers: [
        { icon: '💰', text: 'Desapropriação: prévia, justa e em dinheiro' },
        { icon: '🚨', text: 'Requisição: ulterior, SE houver dano' },
        { icon: '🌾', text: 'Pequena prop. rural familiar: impenhorável' }
      ]
    },
    {
      artigo: 'Art. 5º, XXXIII e XXXIV — Informação Pública, Petição e Certidões',
      relevancia: 'Alta',
      leiSeca: 'Art. 5º - XXXIII - todos têm direito a receber dos órgãos públicos informações de seu interesse particular, ou de interesse coletivo ou geral, que serão prestadas no prazo da lei, sob pena de responsabilidade, ressalvadas aquelas cujo sigilo seja imprescindível à segurança da sociedade e do Estado; XXXIV - são a todos assegurados, independentemente do pagamento de taxas: a) o direito de petição aos Poderes Públicos em defesa de direitos ou contra ilegalidade ou abuso de poder; b) a obtenção de certidões em repartições públicas, para defesa de direitos e esclarecimento de situações de interesse pessoal.',
      regra: 'Petição e obtenção de certidões para defesa de direitos/interesse pessoal são GRATUITAS (independentemente do pagamento de taxas). Se negadas, cabe Mandado de Segurança (não Habeas Data, salvo dados pessoais em banco oficial).',
      exemplo: 'Órgão público não pode cobrar taxa para emitir certidão necessária à defesa de direito pessoal.',
      triggers: [
        { icon: '🆓', text: 'Petição e certidões: SEM taxas (XXXIV)' },
        { icon: '🔐', text: 'Sigilo só se imprescindível à segurança' }
      ]
    },
    {
      artigo: 'Art. 5º, XXXV, XXXVI, XXXVII, XXXVIII e LIII — Jurisdição, Segurança, Júri e Juiz Natural',
      relevancia: 'Alta',
      leiSeca: 'Art. 5º - XXXV - a lei não excluirá da apreciação do Poder Judiciário lesão ou ameaça a direito; XXXVI - a lei não prejudicará o direito adquirido, o ato jurídico perfeito e a coisa julgada; XXXVII - não haverá juízo ou tribunal de exceção; XXXVIII - é reconhecida a instituição do júri (plenitude de defesa, sigilo das votações, soberania dos veredictos, competência para o julgamento dos crimes dolosos contra a vida); LIII - ninguém será processado nem sentenciado senão pela autoridade competente.',
      regra: 'Inafastabilidade não exige esgotamento prévio administrativo (exceto justiça desportiva). Tribunal do Júri julga crimes dolosos contra a vida (tentados ou consumados).',
      exemplo: 'Lei nova não pode retroagir para desfazer ato jurídico perfeito ou coisa julgada.',
      triggers: [
        { icon: '⚖️', text: 'Inafastabilidade: lesão ou ameaça (XXXV)' },
        { icon: '🏛️', text: 'Júri: crimes dolosos contra a vida (XXXVIII)' },
        { icon: '🚫', text: 'Vedado tribunal de exceção (XXXVII)' }
      ]
    },
    {
      artigo: 'Art. 5º, XXXIX a XLVII — Princípios Penais, Racismo, Inafiançáveis e Penas Vedadas',
      relevancia: 'Alta',
      leiSeca: 'Art. 5º - XXXIX - não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal; XL - a lei penal não retroagirá, salvo para beneficiar o réu; XLII - a prática do racismo constitui crime inafiançável e imprescritível, sujeito à pena de reclusão; XLIII - tortura, tráfico de drogas, terrorismo e hediondos (3TH) são inafiançáveis e insuscetíveis de graça ou anistia; XLIV - ação de grupos armados, civis ou militares, contra a ordem constitucional e o Estado Democrático: inafiançável e imprescritível; XLV - nenhuma pena passará da pessoa do condenado (reparação/perdimento até o limite da herança); XLVII - não haverá penas: de morte (salvo guerra declarada), perpétua, trabalhos forçados, banimento e cruéis.',
      regra: 'Mnemônico imprescritíveis e inafiançáveis: RAÇÃO (RAcismo + AÇÃO de grupos armados). 3TH (Tortura, Tráfico, Terrorismo + Hediondos): inafiançáveis e sem graça/anistia (mas prescritíveis!).',
      exemplo: 'A injúria racial equipara-se ao racismo (STF e Lei 14.532/23), sendo imprescritível e inafiançável.',
      triggers: [
        { icon: '⏳', text: 'Imprescritíveis: RAÇÃO (Racismo + Ação grupos)' },
        { icon: '🚫', text: '3TH: inafiançável, sem graça/anistia' },
        { icon: '⚰️', text: 'Morte: só guerra declarada (XLVII)' }
      ]
    },
    {
      artigo: 'Art. 5º, XLVIII a LII — Cumprimento de Pena, Mães e Extradição',
      relevancia: 'Média',
      leiSeca: 'Art. 5º - XLVIII - a pena será cumprida em estabelecimentos distintos, de acordo com a natureza do delito, a idade e o sexo do apenado; XLIX - é assegurado aos presos o respeito à integridade física e moral; L - às presidiárias serão asseguradas condições para que possam permanecer com seus filhos durante o período de amamentação; LI - nenhum brasileiro será extraditado, salvo o naturalizado, em caso de crime comum, praticado antes da naturalização, ou de comprovado envolvimento em tráfico ilícito de entorpecentes e drogas afins; LII - não será concedida extradição de estrangeiro por crime político ou de opinião.',
      regra: 'Brasileiro NATO nunca é extraditado. Naturalizado: antes da naturalização (crime comum) ou a qualquer tempo (tráfico de drogas). Estrangeiro: vedada extradição por crime político ou de opinião.',
      exemplo: 'Brasileiro naturalizado acusado de tráfico cometido após a naturalização pode ser extraditado.',
      triggers: [
        { icon: '🇧🇷', text: 'Nato: NUNCA extraditado (LI)' },
        { icon: '✈️', text: 'Estrangeiro: vedado por crime político/opinião' }
      ]
    },
    {
      artigo: 'Art. 5º, LIV, LV, LVI, LVII e LVIII — Devido Processo, Provas, Inocência e Identificação',
      relevancia: 'Alta',
      leiSeca: 'Art. 5º - LIV - ninguém será privado da liberdade ou de seus bens sem o devido processo legal; LV - aos litigantes, em processo judicial ou administrativo, e aos acusados em geral são assegurados o contraditório e ampla defesa; LVI - são inadmissíveis, no processo, as provas obtidas por meios ilícitos; LVII - ninguém será considerado culpado até o trânsito em julgado de sentença penal condenatória; LVIII - o civilmente identificado não será submetido a identificação criminal, salvo nas hipóteses previstas em lei.',
      regra: 'Contraditório e ampla defesa aplicam-se também em processo administrativo. Provas ilícitas por derivação também são inadmissíveis, salvo fonte independente ou descoberta inevitável.',
      exemplo: 'Súmula Vinculante 14 assegura ao defensor acesso aos elementos de prova já documentados em inquérito.',
      triggers: [
        { icon: '⚖️', text: 'Contraditório/ampla defesa: judicial e adm.' },
        { icon: '🚫', text: 'Provas ilícitas inadmissíveis (LVI)' },
        { icon: '🆔', text: 'Civilmente identificado: não faz id. criminal (regra)' }
      ]
    },
    {
      artigo: 'Art. 5º, LXI a LXVIII — Prisões, Silêncio e Habeas Corpus',
      relevancia: 'Alta',
      leiSeca: 'Art. 5º - LXI - ninguém será preso senão em flagrante delito ou por ordem escrita e fundamentada de autoridade judiciária competente, salvo nos casos de transgressão militar ou crime propriamente militar; LXII - prisão e local comunicados imediatamente ao juiz competente e à família; LXIII - o preso será informado de seus direitos, entre os quais o de permanecer calado; LXIV - identificação dos responsáveis pela prisão; LXV - prisão ilegal será imediatamente relaxada pela autoridade judiciária; LXVI - ninguém será levado à prisão ou nela mantido quando a lei admitir a liberdade provisória; LXVII - não haverá prisão civil por dívida, salvo responsável pelo inadimplemento voluntário e inescusável de obrigação alimentícia e depositário infiel (este superado pela SV 25); LXVIII - conceder-se-á habeas corpus sempre que alguém sofrer ou se achar ameaçado de sofrer violência ou coação em sua liberdade de locomoção.',
      regra: 'Súmula Vinculante 25 do STF: é ilícita a prisão civil de depositário infiel, qualquer que seja a modalidade do depósito (subsiste na prática apenas a prisão civil por alimentos).',
      exemplo: 'Autoridade judiciária deve relaxar de imediato a prisão ilegal (LXV).',
      triggers: [
        { icon: '🚓', text: 'Prisão: flagrante ou ordem escrita judicial' },
        { icon: '🤫', text: 'Direito ao silêncio e assistência (LXIII)' },
        { icon: '💸', text: 'Dívida civil: só alimentos (SV 25)' }
      ]
    },
    {
      artigo: 'Art. 5º, LXIX a LXXIX — MS, MI, HD, Ação Popular, Assistência e Dados Pessoais',
      relevancia: 'Alta',
      leiSeca: 'Art. 5º - LXIX - mandado de segurança (direito líquido e certo não amparado por HC ou HD); LXX - MS coletivo (partido com representação no Congresso; org. sindical/entidade/associação constituída há pelo menos 1 ano); LXXI - mandado de injunção (falta de norma regulamentadora); LXXII - habeas data (conhecimento/retificação de informações pessoais em registros/bancos governamentais ou públicos); LXXIII - ação popular (qualquer cidadão para anular ato lesivo ao patrimônio público, moralidade, meio ambiente e patrimônio histórico/cultural); LXXIV - assistência jurídica integral e gratuita aos que comprovarem insuficiência de recursos; LXXVIII - razoável duração do processo; LXXIX - proteção dos dados pessoais, inclusive nos meios digitais.',
      regra: 'Ação popular: somente cidadão (com título de eleitor); isento de custas e sucumbência salvo má-fé. HC e HD são ações gratuitas (LXXVII).',
      exemplo: 'Associação legalmente constituída e em funcionamento há 1 ano pode impetrar MS coletivo em favor de associados.',
      triggers: [
        { icon: '📄', text: 'MS: líquido e certo | HD: dados pessoais' },
        { icon: '⚙️', text: 'MI: omissão normativa | AP: cidadão' },
        { icon: '🆓', text: 'HC e HD gratuitos (LXXVII)' }
      ]
    },

    // =========================================================================
    // 2. DIREITOS SOCIAIS — ARTS. 6º A 11 (NO EDITAL DO TJ-SP!)
    // =========================================================================
    {
      artigo: 'Art. 6º — Direitos Sociais Fundamentais',
      relevancia: 'Alta',
      leiSeca: 'Art. 6º - São direitos sociais a educação, a saúde, a alimentação, o trabalho, a moradia, o transporte, o lazer, a segurança, a previdência social, a proteção à maternidade e à infância, a assistência aos desamparados, na forma desta Constituição. Parágrafo único - Todo brasileiro em situação de vulnerabilidade social terá direito a uma renda básica familiar.',
      regra: 'Mnemônico: EDU MORO LÁ (Educação, Moradia, Lazer...) + Saúde, Alimentação, Trabalho, Transporte, Segurança, Previdência, Proteção à maternidade/infância e Assistência aos desamparados.',
      exemplo: 'Transporte (EC 90/2015) e alimentação (EC 64/2010) são direitos sociais expressos no art. 6º.',
      triggers: [
        { icon: '🏥', text: 'Educação, saúde, alimentação, trabalho, moradia...' },
        { icon: '🚌', text: 'Inclui transporte, lazer, segurança e renda básica' }
      ]
    },
    {
      artigo: 'Art. 7º — Direitos dos Trabalhadores Urbanos e Rurais',
      relevancia: 'Alta',
      leiSeca: 'Art. 7º - São direitos dos trabalhadores urbanos e rurais: IV - salário mínimo nacionalmente unificado; VI - irredutibilidade do salário, salvo o disposto em convenção ou acordo coletivo; VIII - 13º salário; XIII - duração do trabalho normal não superior a 8h diárias e 44h semanais; XVI - remuneração do serviço extraordinário superior, no mínimo, em 50% à do normal; XVII - férias anuais remuneradas com pelo menos 1/3 a mais; XVIII - licença à gestante de 120 dias; XXII - redução dos riscos inerentes ao trabalho; XXIX - ação trabalhista: prazo prescricional de 5 anos até o limite de 2 anos após a extinção do contrato; XXXIII - proibição de trabalho noturno, perigoso ou insalubre a menores de 18 e de qualquer trabalho a menores de 16 anos, salvo na condição de aprendiz, a partir de 14 anos.',
      regra: 'Aprendiz: a partir de 14 anos. Qualquer outro trabalho: 16 anos. Noturno, perigoso ou insalubre: só a partir de 18 anos. Prescrição trabalhista: 5 anos (durante) / 2 anos (após extinção).',
      exemplo: 'Jovem de 15 anos pode trabalhar apenas como aprendiz (nunca em atividade noturna ou insalubre).',
      triggers: [
        { icon: '⏰', text: 'Jornada: 8h/dia, 44h/sem | Hora extra: +50%' },
        { icon: '👦', text: 'Idade: 14 aprendiz | 16 geral | 18 not./perig./insal.' },
        { icon: '⏳', text: 'Prescrição: 5a (limite 2a pós-contrato)' }
      ]
    },
    {
      artigo: 'Arts. 8º a 11 — Associação Sindical, Greve e Participação',
      relevancia: 'Média',
      leiSeca: 'Art. 8º - É livre a associação profissional ou sindical, observado: II - vedada a criação de mais de uma organização sindical em qualquer grau na mesma base territorial (não inferior à área de um Município) — unicidade sindical; V - ninguém será obrigado a filiar-se ou a manter-se filiado a sindicato; VIII - vedada a dispensa do empregado sindicalizado a partir do registro da candidatura a cargo de direção/representação sindical e, se eleito, ainda que suplente, até 1 ano após o final do mandato, salvo falta grave. Art. 9º - É assegurado o direito de greve (serviços essenciais definidos em lei). Art. 11 - Empresas com mais de 200 empregados: eleição de um representante.',
      regra: 'Unicidade sindical (base mínima: Município). Estabilidade sindical vai do registro da candidatura até 1 ano após o fim do mandato (inclusive suplente), salvo falta grave.',
      exemplo: 'Não podem coexistir dois sindicatos da mesma categoria no mesmo município.',
      triggers: [
        { icon: '🏛️', text: 'Unicidade sindical (base mín.: Município)' },
        { icon: '🛡️', text: 'Estabilidade: candidatura até 1a pós-mandato' },
        { icon: '👥', text: '>200 empregados: 1 representante (art. 11)' }
      ]
    },

    // =========================================================================
    // 3. NACIONALIDADE E DIREITOS POLÍTICOS — ARTS. 12, 13 E 14 A 16
    // =========================================================================
    {
      artigo: 'Arts. 12 e 13 — Nacionalidade, Cargos Privativos e Símbolos Nacionais',
      relevancia: 'Alta',
      leiSeca: 'Art. 12 - São brasileiros natos: I - nascidos no Brasil (ainda que de pais estrangeiros, salvo a serviço do país de origem); II - nascidos no estrangeiro de pai/mãe brasileiro a serviço do Brasil; ou registrados em repartição brasileira competente; ou que venham a residir no Brasil e optem pela nacionalidade. § 3º - Privativos de nato: Presidente/Vice, Presidentes da Câmara e do Senado, Ministro do STF, carreira diplomática, oficial das Forças Armadas e Ministro de Defesa. Art. 13 - Língua portuguesa é idioma oficial. Símbolos: bandeira, hino, armas e selo nacionais.',
      regra: 'Mnemônico dos cargos privativos de nato: MP3.CF (Ministro do STF, Presidente/Vice, Pres. Câmara, Pres. Senado, Carreira diplomática, oficial das Forças Armadas, Ministro de Defesa). Perda da nacionalidade foi flexibilizada pela EC 131/2023.',
      exemplo: 'Filho de estrangeiros nascido no Brasil, estando os pais a serviço da empresa privada, é brasileiro nato.',
      triggers: [
        { icon: '🇧🇷', text: 'Privativos de nato: MP3.CF' },
        { icon: '🏳️', text: 'Símbolos: bandeira, hino, armas e selo (art. 13)' }
      ]
    },
    {
      artigo: 'Arts. 14 a 16 — Alistamento, Elegibilidade e Anualidade Eleitoral',
      relevancia: 'Alta',
      leiSeca: 'Art. 14, § 1º - Alistamento e voto: obrigatórios para >18 anos; facultativos para analfabetos, >70 anos e 16–18 anos. § 2º - Inalistáveis: estrangeiros e conscritos durante serviço militar obrigatório. § 3º - Idades mínimas de elegibilidade: 35 (Presidente/Vice/Senador), 30 (Governador/Vice), 21 (Deputados, Prefeito/Vice, Juiz de paz), 18 (Vereador). Art. 15 - É vedada a cassação de direitos políticos (apenas perda ou suspensão). Art. 16 - Lei que alterar processo eleitoral entra em vigor na publicação, mas não se aplica à eleição que ocorra até 1 ano de sua vigência.',
      regra: 'Analfabeto pode votar (facultativo), mas NÃO pode se candidatar (inelegível). Mnemônico idades: 35-30-21-18 ("TELEFONE"). Art. 15 veda cassação.',
      exemplo: 'Candidato a vereador deve ter 18 anos; prefeito e deputado, 21 anos; governador, 30 anos.',
      triggers: [
        { icon: '🗳️', text: 'Facultativo: 16–17, >70, analfabeto' },
        { icon: '🔢', text: 'Idades: 35 / 30 / 21 / 18' },
        { icon: '⏳', text: 'Anterioridade eleitoral: 1 ano (art. 16)' }
      ]
    },

    // =========================================================================
    // 4. ADMINISTRAÇÃO PÚBLICA E SERVIDORES — ARTS. 37 A 41
    // =========================================================================
    {
      artigo: 'Art. 37, caput, I a V e VII — LIMPE, Concursos e Comissionados',
      relevancia: 'Alta',
      leiSeca: 'Art. 37 - Administração pública direta e indireta obedecerá a: legalidade, impessoalidade, moralidade, publicidade e eficiência. II - investidura em cargo/emprego público depende de concurso público (salvo comissão); III - prazo de validade do concurso: até 2 anos, prorrogável uma vez, por igual período; V - funções de confiança (exclusivas de efetivos) e cargos em comissão destinam-se apenas às atribuições de direção, chefia e assessoramento; VII - direito de greve do servidor exercido nos termos de lei específica.',
      regra: 'Função de confiança: só servidor efetivo. Cargo em comissão: livre nomeação/exoneração (percentual mínimo reservado a servidores de carreira). Súmula Vinculante 13 veda nepotismo.',
      exemplo: 'Concurso com validade de 1 ano pode ser prorrogado uma única vez por mais 1 ano (não 2 anos).',
      triggers: [
        { icon: '🏛️', text: 'LIMPE: direta e indireta de todos os Poderes' },
        { icon: '📝', text: 'Validade concurso: até 2a + 1 prorrogação' },
        { icon: '👔', text: 'Comissão/confiança: direção, chefia, assessoramento' }
      ]
    },
    {
      artigo: 'Art. 37, XI, XVI, XVII e XXI — Teto, Acumulação e Licitação',
      relevancia: 'Alta',
      leiSeca: 'Art. 37 - XVI - vedada a acumulação remunerada de cargos públicos, exceto quando houver compatibilidade de horários: a) dois cargos de professor; b) um de professor com outro técnico ou científico; c) dois cargos/empregos privativos de profissionais de saúde, com profissões regulamentadas; XVII - proibição de acumular estende-se a empregos e funções em autarquias, fundações, empresas públicas e sociedades de economia mista; XXI - obras, serviços, compras e alienações serão contratados mediante processo de licitação pública.',
      regra: 'Acumulação exige sempre compatibilidade de horários e observância do teto constitucional (XI — subsídio dos Ministros do STF como teto nacional).',
      exemplo: 'Médico e enfermeiro (profissões de saúde regulamentadas) podem acumular com compatibilidade de horários.',
      triggers: [
        { icon: '🔄', text: 'Acumulação: 2 prof. | prof.+técn. | 2 saúde' },
        { icon: '💰', text: 'Teto nacional: subsídio de Ministro do STF' }
      ]
    },
    {
      artigo: 'Art. 37, § 4º e § 6º — Improbidade e Responsabilidade Civil do Estado',
      relevancia: 'Alta',
      leiSeca: 'Art. 37, § 4º - Atos de improbidade administrativa importarão a suspensão dos direitos políticos, a perda da função pública, a indisponibilidade dos bens e o ressarcimento ao erário, sem prejuízo da ação penal cabível. § 6º - As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.',
      regra: 'Responsabilidade do Estado: OBJETIVA (risco administrativo — não exige dolo/culpa). Direito de regresso contra o agente: SUBJETIVA (exige dolo ou culpa).',
      exemplo: 'Vítima de acidente com ônibus público processa o Estado (objetiva); Estado cobra do motorista se houver culpa/dolo.',
      triggers: [
        { icon: '⚖️', text: 'Estado: resp. OBJETIVA | Regresso: dolo/culpa' },
        { icon: '🚫', text: 'Improbidade (§ 4º): suspensão pol., perda, indisp., ressarc.' }
      ]
    },
    {
      artigo: 'Arts. 38 a 41 — Mandato Eletivo, Estabilidade e Perda do Cargo',
      relevancia: 'Alta',
      leiSeca: 'Art. 38 - Servidor em mandato eletivo: federal/estadual/distrital afasta-se do cargo; prefeito afasta-se (pode optar pela remuneração); vereador acumula se houver compatibilidade de horários (sem compatibilidade, opta). Art. 41 - São estáveis após 3 anos de efetivo exercício os servidores nomeados para cargo de provimento efetivo em virtude de concurso público. § 1º - Servidor estável só perderá o cargo: I - sentença judicial transitada em julgado; II - PAD com ampla defesa; III - avaliação periódica de desempenho.',
      regra: 'Vereador com compatibilidade acumula cargos e remunerações. Estabilidade exige 3 anos de efetivo exercício + avaliação especial de desempenho (obrigatória — § 4º).',
      exemplo: 'Servidor estável exonerado por avaliação negativa tem direito à ampla defesa (LC específica).',
      triggers: [
        { icon: '⏳', text: 'Estabilidade: 3 anos efetivo exercício' },
        { icon: '🏛️', text: 'Vereador: acumula se houver compatibilidade' },
        { icon: '⚖️', text: 'Perda: sentença, PAD ou avaliação periódica' }
      ]
    },

    // =========================================================================
    // 5. PODER JUDICIÁRIO E CNJ — ARTS. 92 A 103-B
    // =========================================================================
    {
      artigo: 'Arts. 92 e 93 — Órgãos do Judiciário e Estatuto da Magistratura',
      relevancia: 'Alta',
      leiSeca: 'Art. 92 - Órgãos do Poder Judiciário: STF, CNJ, STJ, TST, TRFs/Juízes Federais, TRTs/Juízes do Trabalho, TREs/Juízes Eleitorais, Tribunais/Juízes Militares, TJs/Juízes Estaduais. Art. 93 - Lei complementar, de iniciativa do STF, disporá sobre o Estatuto da Magistratura. IX - todos os julgamentos serão públicos, e fundamentadas todas as decisões, sob pena de nulidade.',
      regra: 'CNJ integra o Poder Judiciário, mas NÃO possui função jurisdicional. Decisões administrativas dos tribunais serão motivadas e em sessão pública (X).',
      exemplo: 'Falta de fundamentação em decisão judicial acarreta nulidade absoluta (art. 93, IX).',
      triggers: [
        { icon: '🏛️', text: 'CNJ integra o Judiciário (sem jurisdição)' },
        { icon: '📜', text: 'Estatuto: Lei Complementar de iniciativa do STF' }
      ]
    },
    {
      artigo: 'Art. 95 — Garantias e Vedações dos Magistrados',
      relevancia: 'Alta',
      leiSeca: 'Art. 95 - Garantias: I - vitaliciedade (1º grau após 2 anos de exercício); II - inamovibilidade (salvo interesse público, por decisão da maioria absoluta do tribunal ou do CNJ); III - irredutibilidade de subsídio. Vedações: exercer outro cargo/função (salvo uma de magistério); receber custas ou participação em processo; dedicar-se a atividade político-partidária; exercer advocacia no juízo ou tribunal do qual se afastou antes de 3 anos ("quarentena").',
      regra: 'Vitaliciedade (juiz): 2 anos no 1º grau (e perda só por sentença transitada em julgado). Estabilidade (servidor art. 41): 3 anos. Quarentena de saída: 3 anos sem advogar no juízo/tribunal de origem.',
      exemplo: 'Juiz pode lecionar direito em faculdade (uma função de magistério), mas não pode advogar nem fazer política.',
      triggers: [
        { icon: '🛡️', text: 'Vitaliciedade (2a), inamovibilidade, irredutibilidade' },
        { icon: '⏳', text: 'Quarentena de saída: 3 anos (art. 95, p.u., V)' }
      ]
    },
    {
      artigo: 'Art. 103-B — Conselho Nacional de Justiça (CNJ)',
      relevancia: 'Alta',
      leiSeca: 'Art. 103-B - O CNJ compõe-se de 15 membros com mandato de 2 anos, admitida 1 recondução, sendo presidido pelo Presidente do STF. § 4º - Compete ao Conselho o controle da atuação administrativa e financeira do Poder Judiciário e do cumprimento dos deveres funcionais dos juízes.',
      regra: 'Não reforma sentenças judiciais. Pode avocar processos disciplinares, determinar remoção/disponibilidade/aposentadoria com subsídios proporcionais e aplicar sanções, assegurada ampla defesa.',
      exemplo: 'CNJ realiza correições e determina abertura de PAD contra magistrado por falta funcional.',
      triggers: [
        { icon: '👥', text: '15 membros | mandato 2a (+1 recondução)' },
        { icon: '🔍', text: 'Controle administrativo, financeiro e disciplinar' }
      ]
    },

    // =========================================================================
    // 6. FUNÇÕES ESSENCIAIS À JUSTIÇA — ARTS. 127 A 135
    // =========================================================================
    {
      artigo: 'Arts. 127 e 128 — Ministério Público (Princípios e Garantias)',
      relevancia: 'Alta',
      leiSeca: 'Art. 127 - O MP é instituição permanente, essencial à função jurisdicional do Estado, incumbindo-lhe a defesa da ordem jurídica, do regime democrático e dos interesses sociais e individuais indisponíveis. § 1º - Princípios institucionais: unidade, indivisibilidade e independência funcional. Art. 128, § 5º - Garantias: vitaliciedade (após 2 anos), inamovibilidade e irredutibilidade de subsídio.',
      regra: 'Princípios: unidade, indivisibilidade e independência funcional (UID). Vedações similares às dos juízes: proibida advocacia, atividade político-partidária e recebimento de honorários.',
      exemplo: 'Promotor goza de vitaliciedade após 2 anos de exercício e não pode exercer advocacia.',
      triggers: [
        { icon: '⚖️', text: 'Princípios: Unidade, Indivisibilidade, Independência' },
        { icon: '🛡️', text: 'Vitaliciedade em 2 anos | Vedada advocacia' }
      ]
    },
    {
      artigo: 'Arts. 131 a 135 — Advocacia Pública, Advocacia e Defensoria Pública',
      relevancia: 'Média',
      leiSeca: 'Art. 131 - AGU representa a União judicial e extrajudicialmente. Art. 133 - O advogado é indispensável à administração da justiça, sendo inviolável por seus atos e manifestações no exercício da profissão, nos limites da lei. Art. 134 - A Defensoria Pública é instituição permanente, essencial à função jurisdicional do Estado, incumbindo-lhe a orientação jurídica, a promoção dos direitos humanos e a defesa dos necessitados.',
      regra: 'Defensoria Pública possui autonomia funcional e administrativa e iniciativa de proposta orçamentária; defende os necessitados em todos os graus.',
      exemplo: 'Inviolabilidade do advogado abrange manifestações no exercício da profissão, nos limites da lei.',
      triggers: [
        { icon: '🛡️', text: 'Art. 133: inviolabilidade do advogado' },
        { icon: '🤝', text: 'Art. 134: autonomia e defesa dos necessitados' }
      ]
    }
  ]
};
