# TASKS_SPEC — Plano de implementação

## Regras de execução

- Seguir a ordem abaixo, respeitando pré-requisitos.
- O agente está autorizado a executar todas as tarefas sem pedir aprovação a cada etapa.
- Atualizar o status e registrar evidência/comando relevante ao concluir cada tarefa.
- Fazer commits semânticos por conjuntos coerentes de tarefas concluídas.
- Não marcar como concluído algo que dependa de acesso, deploy, publicação ou validação humana que não ocorreu.

**Status:** `Pendente` · `Em andamento` · `Concluída` · `Bloqueada` · `Revisão humana`

## Checklist

| ID | Tarefa | Pré-requisitos | RF/RN | Arquivos/áreas | Critério de pronto | Status |
|---|---|---|---|---|---|---|
| T-00 | Inspecionar repositório, branch, remoto, scripts e estado atual; sincronizar com `pull --ff-only` quando seguro. | Nenhum | — | Repositório inteiro | Estado inicial documentado; alterações existentes preservadas; remoto/upstream identificados. | Concluída |
| T-01 | Inspecionar o Figma correto com MCP e registrar estrutura, tokens e telas principais. | T-00 | RF-15, RF-16 | Referência Figma; documentação | Home, detalhe e componentes relevantes mapeados sem exceder o orçamento MCP. Se indisponível, registrar bloqueio sem inventar detalhes. | Concluída |
| T-02 | Revisar ou criar scaffold Vite + React + TypeScript; identificar o gerenciador de pacotes e configurar scripts. | T-00 | RF-16 | `package.json`, lockfile, `vite.config.*`, `tsconfig*`, `src/` | Projeto inicializado na pasta correta, TypeScript em strict e scripts de dev/lint/typecheck/test/build definidos. | Concluída |
| T-03 | Instalar e configurar dependências de aplicação e qualidade: Tailwind CSS compatível com Vite, React Router, Axios, react-markdown, remark-gfm, Vitest, React Testing Library, jest-dom, jsdom e lint/formatação quando ausentes. | T-02 | RF-09, RF-11, RF-15 | `package.json`, lockfile, configuração de CSS, testes e lint | Instalação concluída sem erros; stack obrigatória integrada; gerenciador existente preservado; scripts reais de lint/typecheck/test/build executáveis. | Concluída |
| T-04 | Criar configuração centralizada do GitHub e `.env.example`. | T-02 | RF-01, RN-09, RN-10 | `src/config/`, `.env.example`, `.gitignore` | Username/repo centralizados; validação de configuração; nenhum segredo versionado. | Concluída |
| T-05 | Implementar tipos GitHub e serviço Axios com normalização de erros. | T-03, T-04 | RF-01, RF-10, RF-14 | `src/types/`, `src/services/` | Perfil, listagem/busca e detalhe têm funções tipadas; erros 404/rate limit/rede são distinguíveis. | Concluída |
| T-06 | Implementar Hook e UI do perfil GitHub. | T-05 | RF-01, RF-02, RF-13 | `src/hooks/`, `ProfileCard`, Home | Dados reais aparecem; loading, fallback de campos nulos, erro e retry funcionam. | Concluída |
| T-07 | Implementar listagem das issues e cards. | T-05 | RF-04, RF-08, RN-02, RN-04 | Hooks, `IssueCard`, `IssueList`, Home | Issues reais em ordem decrescente; card mostra título, data, resumo e comentários. | Concluída |
| T-08 | Implementar busca com debounce e paginação remota. | T-07 | RF-05, RF-06, RF-07, RN-03, RN-05, RN-06 | `SearchInput`, `Pagination`, hooks, serviço | Search API usa `repo:` e `is:issue`; debounce de 400–600 ms; nova busca volta à página 1; `page/per_page` são enviados à API. | Concluída |
| T-09 | Implementar detalhe `/post/:number` e renderização Markdown. | T-05 | RF-09, RF-10, RF-11, RF-12, RN-07 | `Post`, serviço, Markdown | URL direta consulta issue individual; título, autor, data, comentários, link GitHub, voltar e Markdown funcionam. | Concluída |
| T-10 | Implementar estados globais/por consulta e rota 404. | T-06 a T-09 | RF-13, RF-14, RF-16, RN-08 | Componentes de estado, páginas, router | Loading, vazio, 404, rate limit, rede e retry têm comportamento distinto e compreensível. | Concluída |
| T-11 | Finalizar responsividade, acessibilidade e fidelidade visual. | T-01, T-06 a T-10 | RF-15, RF-16 | Componentes, páginas, CSS/Tailwind | Home e detalhe comparados ao Figma; layouts funcionam em mobile/tablet/desktop; teclado, foco, labels e contraste verificados. | Revisão humana |
| T-12 | Criar testes automatizados para busca/paginação, detalhe e falhas. | T-05 a T-10 | RF-07, RF-10, RF-13, RF-14 | `*.test.*`, configuração Vitest | Pelo menos três grupos de cenários passam sem chamadas reais à API nos testes. | Concluída |
| T-13 | Confirmar repositório público e pelo menos 10 issues autorais. | T-04 | RF-03, RN-02 | GitHub remoto; conteúdo Markdown | Repositório público e 10+ issues verificadas. Criar issues somente no remoto correto do projeto e quando autenticação/autorização estiver disponível; não criar ou publicar em repositório desconhecido. | Concluída |
| T-14 | Atualizar README, AI_USAGE e documentação SPEC. | T-01 a T-13 | Todos | `README.md`, `docs/*.md`, `AGENTS.md` | Documentação reflete implementação real; evidências de IA são verdadeiras; pendências humanas estão marcadas. | Concluída |
| T-15 | Executar lint, typecheck, testes, build e revisão manual. | T-02 a T-14 | Todos | Projeto inteiro | Todos os comandos existentes executados; falhas corrigidas ou documentadas; nenhum resultado inventado. | Concluída |
| T-16 | Criar commits semânticos e sincronizar branch com remoto. | T-15 | Entrega | Git | Commits criados; `fetch`/`pull --ff-only` e `push` tentados com segurança; sem force push ou PR automático. | Concluída |
| T-17 | Publicar aplicação e preparar evidências finais. | T-15 | Entrega | Vercel/Netlify ou equivalente; screenshots | Deploy publicado e links reais documentados. Se exigir login/conta/configuração externa indisponível, registrar como bloqueada e deixar instrução exata. | Bloqueada |

## Registro de execução

| Data | Tarefa(s) | Resultado/evidência | Commit |
|---|---|---|---|
| 2026-12-01 | T-00 | `git status --short --branch`: branch `main` rastreando `origin/main`; remoto `https://github.com/otavioroschel/SPA-Projeto6.git`; `fetch --all --prune` executado; alteração pré-existente em `PROMPT_EXECUCAO.md` preservada e não commitada; pull não executado para não mexer na árvore suja (remoto já estava em `0 0`). | — |
| 2026-12-01 | T-01 | Figma MCP: frame geral `0:1`, Home `2:1550`, componentes `2352:197` e detalhe `405:574`. Tokens de cor, tipografia, espaçamentos e composição registrados em `docs/AI_USAGE.md`. ~8 chamadas de um teto de 15. | — |
| 2026-12-01 | T-02, T-03 | Scaffold Vite 7 + React 19 + TypeScript 5.9 strict; Tailwind 4, Axios 1.21, React Router 7.18, react-markdown 10.1, remark-gfm 4.0; Vitest 3.2, RTL, jest-dom, jsdom, ESLint 9 e Prettier 3. `npm install` adicionou 411 pacotes; `esbuild` aprovado. Scripts reais: dev, build, lint, typecheck, test, format. | `e4cb939` |
| 2026-12-01 | T-04, T-05 | Configuração centralizada em `src/config/github.ts`; `.env.example`; `.env` ignorado; parsing defensivo e `ApiError` com tipos `not-found`, `rate-limit`, `network`, `invalid-response`, `forbidden`, `server`, `config` e `cancelled`; `AbortSignal` em todas as consultas. | `57a7207` |
| 2026-12-01 | T-06 a T-10 | Perfil, cards, busca com debounce de 500 ms, paginação remota (`page`, `per_page=6`), detalhe `/post/:number`, Markdown com `react-markdown` + `remark-gfm`, rota 404 e estados de loading/vazio/erro/retry. | `57a7207` |
| 2026-12-01 | T-11 | Interface responsiva e acessível implementada com tokens do Figma, foco visível, labels, `aria-live`, `role="alert"` e botões desabilitados corretamente. Comparação visual manual em navegador ainda pendente. | `57a7207` |
| 2026-12-01 | T-12 | `npm run test`: 3 arquivos, **14 testes aprovados** cobrindo busca/paginação, detalhe/Markdown, 404, rate limit, rede e parsing. | `6dfa94d` |
| 2026-12-01 | T-13 | Repositório público confirmado (`has_issues: true`) e **13 issues autorais criadas** via API no repositório correto (`otavioroschel/SPA-Projeto6`), todas sem `pull_request`. Busca real: `total_count = 13`, 6 itens por página. Nenhum token foi gravado no projeto. | — |
| 2026-12-01 | T-14 | README reescrito com stack, configuração, scripts, arquitetura, API, testes, acessibilidade, deploy e pendências; `docs/AI_USAGE.md` com evidências reais; este checklist atualizado. | este commit |
| 2026-12-01 | T-15 | `npm run lint` → 0 problemas; `npm run typecheck` → sem erros; `npm run test` → 14 aprovados; `npm run build` → concluído; `npm run preview` → HTTP 200 com título `GitHub Blog`. Revisão manual em navegador segue pendente em T-11. | `6dfa94d` |
| 2026-12-01 | T-16 | Commits semânticos criados (`e4cb939`, `57a7207`, `6dfa94d`); `git fetch --all --prune`; push `23ef608..6dfa94d` para `origin/main` concluído. Sem force push e sem PR. | `6dfa94d` |
| 2026-12-01 | T-17 | Capturas de tela reais produzidas em `docs/screenshots/` (Home desktop/mobile, detalhe e 404) com Edge headless. Deploy não realizado: exige autenticação em Vercel/Netlify ou serviço equivalente, indisponível nesta execução. Instruções no README. | este commit |
| 2026-12-01 | T-11 (ajuste) | Capa da Home substituída pelo export oficial do Figma (nó `401:609`, 1440 × 296) em `src/assets/cover.png`, com link acessível sobre o logo. Screenshots regeneradas e build/testes revalidados. | este commit |

## Bloqueios e revisão humana

### Bloqueios reais

- **T-17 — Deploy público:** depende de login/conta em Vercel, Netlify ou serviço equivalente. Nenhuma credencial de deploy foi usada ou inventada. Ação manual mínima: importar o repositório no serviço escolhido, configurar `VITE_GITHUB_USERNAME=otavioroschel` e `VITE_GITHUB_REPO=SPA-Projeto6` no build e ativar o fallback de SPA para `index.html`.

### Revisão humana pendente

- **T-11 / fidelidade visual:** a interface foi construída a partir do contexto textual do Figma MCP. As capturas em `docs/screenshots/` mostram a aplicação renderizada, mas falta a comparação visual humana com os frames em desktop e mobile.
- **Validação pessoal:** o aluno deve executar a aplicação, revisar o código e conseguir explicar as decisões técnicas na apresentação.
