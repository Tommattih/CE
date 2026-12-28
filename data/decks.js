// data/decks.js — Índice de decks de erros/recorrência + agregador de rotas de Lei Seca (data/decks/*.js)
window.DATA_DECKS = [
  { id: 'ERR-015', materia: 'Português', raridade: 'Ultra Rara', tipo: 'Armadilha', titulo: 'PT-02: Haver x Existir', regra: 'Haver (existir) é impessoal: sempre no singular ("deve haver"). Existir concorda normal ("devem existir").' },
  { id: 'ERR-016', materia: 'Português', raridade: 'Rara', tipo: 'Magia', titulo: 'PT-11: Voz Passiva Analítica', regra: 'Verbo auxiliar (ser/foi) + particípio + agente da passiva (por/pelo). Ex.: "O réu foi intimado pelo oficial."' },
  { id: 'ERR-017', materia: 'Informática', raridade: 'Rara', tipo: 'Magia', titulo: 'INF-08: Travar célula ($)', regra: 'No Excel, $ antes da letra trava a coluna; $ antes do número trava a linha ($B$2 trava tudo).' },
  { id: 'RL-CARD-1', materia: 'Raciocínio Lógico', raridade: 'Ultra Rara', tipo: 'Magia', titulo: 'Negação do Se... Então...', regra: 'MANÉ: Mantém a 1ª E Nega a 2ª.' },
  { id: 'CF-CARD-1', materia: 'Constitucional', raridade: 'Ultra Rara', tipo: 'Armadilha', titulo: 'Entrada com ordem judicial', regra: 'Mandado judicial só pode ser cumprido durante o DIA. À noite: só flagrante, desastre ou socorro.' }
];

window.DECK_ROUTES = window.DECK_ROUTES || {};

window.getAllDeckRoutes = function getAllDeckRoutes() {
  const order = ['cf', 'adm', 'dp', 'dpc', 'dpp'];
  const routes = window.DECK_ROUTES || {};
  const keys = [
    ...order.filter(k => Object.prototype.hasOwnProperty.call(routes, k)),
    ...Object.keys(routes).filter(k => !order.includes(k))
  ];
  return keys.map(key => {
    const deck = routes[key] || {};
    return {
      key,
      sigla: deck.sigla || key.toUpperCase(),
      nome: deck.nome || key,
      theme: deck.theme || '',
      leiMae: deck.leiMae || '',
      cards: Array.isArray(deck.cards) ? deck.cards : []
    };
  });
};
