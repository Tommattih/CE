# ⚖️ CE.app — Central de Estudos TJ-SP 2027

[![Acessar Aplicação](https://img.shields.io/badge/Testar_Online-GitHub_Pages-38bdf8?style=for-the-badge&logo=github)](https://tommattih.github.io/CE/)
[![Edital TJ-SP](https://img.shields.io/badge/Foco-TJ--SP_Escrevente-22c55e?style=for-the-badge)](https://www.tjsp.jus.br/)

Aplicação web estática (HTML, CSS e JavaScript puro) construída para organizar a preparação para o concurso de **Escrevente Técnico Judiciário do TJ-SP**, reunindo **bancos de questões**, **Lei Seca interativa**, **flashcards de estudo e erros**, **gamificação** e **persistência local via `localStorage`**.

> 🔗 Link para testar, acessar CE em: [https://tommattih.github.io/CE/](https://tommattih.github.io/CE/)

---

## ✨ Funcionalidades

| Recurso | Descrição |
| :--- | :--- |
| 🏠 **Home & Trilha** | Acesso rápido às matérias do edital, atalho para continuar de onde parou e progresso (`respondidas/total`) por disciplina. |
| 📖 **Teoria & Lei Seca** | Micro-resumo por matéria e texto de Lei Seca clicável com **marca-texto persistente** (🟡 Regra, 🔴 Pegadinha, 🟢 Prazo). |
| ⚡ **Modo Ritmo** | Questões rápidas com 2 alternativas focadas em *timing* (`+2 🧠` por acerto). |
| 🎯 **Modo Foco** | Questões com 5 alternativas enxutas (`+5 🧠` por acerto). |
| 🏛️ **Simulado VUNESP** | Questões no estilo da banca com checkpoint de pausa a cada 5 itens (`+8 🧠` por acerto). |
| 💡 **Correções & Explicações** | Destaque imediato de acerto/erro com caixa de explicação **ocultável** após a resposta. |
| 💬 **Dúvidas & Comentários** | Campo de anotação por questão que **pausa automaticamente o cronômetro** enquanto você edita. |
| 🃏 **Decks de Lei Seca & Erros** | Filtros para cartas de **Erros/Recorrência** (`Armadilha` / `Magia`) e para os 5 decks completos de Direito (`CF`, `ADM`, `DP`, `DPC`, `DPP`). |
| ⏱️ **Cronômetro Persistente** | Tempo acumulado salvo no `localStorage` (a cada 15s e ao sair da página). |
| ⭐ **XP, 🔥 Ofensiva & 🛒 Loja** | Ganho de XP e 🧠 Brains, controle diário de ofensiva e loja interna (Bloqueio de Ofensiva, Pulo, Vale-Pausa e **Borda Dourada no Deck**). |
| 📊 **Resumo & 💾 Backup JSON** | Métricas de acertos/erros, histórico recente, cópia de relatório para planilha e exportação/restauração completa em `.json`. |

---

## 📂 Estrutura de Arquivos

```text
CE.app/
├── index.html          # Estrutura HTML e ordem exata de carregamento dos scripts
├── style.css           # Tema escuro, responsividade, marca-texto e borda dourada
├── app.js              # Roteamento, estado, cronômetro, loja, backup e renderização
└── data/
    ├── portugues.js
    ├── raciocinio-logico.js
    ├── informatica.js
    ├── direito-cf.js
    ├── direito-adm.js
    ├── direito-dp.js
    ├── direito-dpc.js
    ├── direito-dpp.js
    ├── decks.js        # Cartas de erro + agregador window.getAllDeckRoutes()
    └── decks/
        ├── cf.js       # Direito Constitucional (CF/88 — 26 cartas)
        ├── adm.js      # Direito Administrativo (Lei 10.261/68 + Improbidade)
        ├── dp.js       # Direito Penal (Recorte TJ-SP)
        ├── dpc.js      # Direito Processual Civil (CPC, JEC e JEFP)
        └── dpp.js      # Direito Processual Penal (CPP e JECRIM)
```

---

## 🛠️ Ajustes e Correções Realizados

- **Consolidação dos Decks:** arquivos duplicados e legados (`direito.js` e versões antigas) marcados com `REMOVER_` para manter apenas uma versão completa por disciplina.
- **Deck `cf.js` criado e expandido:** cobertura dos dispositivos cobrados no edital do TJ-SP (Arts. 5º a 16, 37 a 41, 92 a 103-B e 127 a 135).
- **Ordem de scripts corrigida no `index.html`:** bancos de questões → `data/decks/*.js` → `data/decks.js` → `app.js`, evitando `404` e `ReferenceError`.
- **`app.js` e `data/decks.js` refatorados:**
  - Mapeamento completo das rotas de Direito (`cf`, `dp`, `dpp`, `dpc`, `da`).
  - Integração real com `window.DECK_ROUTES` via `window.getAllDeckRoutes()`.
  - Persistência do tempo acumulado, ofensiva diária com uso automático de `streak_freeze` e sanitização com `escapeHtml()`.
- **`style.css` corrigido:**
  - Reset universal ajustado de `-` para `*, *::before, *::after`.
  - Adicionados os estilos `.flashcard.gold-border` e `.file-label`.

---

## 🛠️ Ajustes Recentes (UX, Navegação, Cronômetro e Lei Seca)

| Área | O que mudou | Comportamento atual |
| :--- | :--- | :--- |
| **Marca & Home** | Título no topo alterado para **Central de Estudos TJSP** e transformado em link (`#/`) | Clicar no nome do app sempre retorna para a Home |
| **Barra inferior & Brains** | Carrinho (`🛒`) substituído por **👤 Perfil** (`#/perfil`); contador de **🧠 Brains** no topo virou link para a Loja (`#/loja`) | Perfil centraliza nível, XP, ofensiva, inventário e desempenho por matéria; Loja fica acessível pelo contador de Brains e por atalho no Perfil |
| **Resumo & Backup** | Botão `💾` removido do topo; exportar/restaurar `.json` consolidados em **📊 Resumo** (`#/resumo`) | Fluxo único de fim de sessão: copiar relatório para planilha + baixar/restaurar backup JSON |
| **Cronômetro** | Deixou de iniciar ao entrar no módulo | Fica pausado na Home, Trilha, Decks, Perfil, Loja, Resumo e na aba **Teoria & Lei Seca**; roda apenas em **Ritmo**, **Foco** e **Simulado** (e pausa ao abrir dúvida/comentário) |
| **Teoria & Lei Seca** | Adicionado suporte a `data.teoria` (texto ou lista), modo **Borracha** (`activeColor = ''`) e botão **🧹 Limpar grifos** | Permite apagar marcações linha a linha ou limpar todos os grifos do módulo atual de uma vez |
| **Decks** | `renderDecks()` atualizado para exibir metadados extras das cartas | Renderiza ícones, palavras-chave (`chaves`/`palavrasChave`/`tags`), mnemônicos (`mnemonico`/`macete`) e pegadinhas (`pegadinha`/`armadilha`) quando presentes |
