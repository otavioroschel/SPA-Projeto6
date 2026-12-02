# AI_USAGE — Registro do uso de inteligência artificial

Este documento registra o uso real do OpenCode no desenvolvimento do GitHub Blog. O uso de IA foi permitido para planejamento, implementação orientada, revisão, diagnóstico e testes. O aluno continua responsável por revisar o código, compreender a implementação e validar a entrega.

> **Importante:** os registros abaixo descrevem apenas ações efetivamente executadas pelo agente nesta sessão. Tudo que depende de conferência humana permanece marcado como **Pendente**. Nenhum resultado, deploy ou validação pessoal foi inventado.

## Evidência 1 — Planejamento e análise do projeto

- **Ferramenta:** OpenCode (agente de código).
- **Contexto/prompt utilizado:** execução autônoma de ponta a ponta do projeto GitHub Blog, seguindo `AGENTS.md` e os documentos `docs/PRD_SPEC.md`, `docs/TECH_SPEC.md` e `docs/TASKS_SPEC.md`, com implementação, testes, documentação, commits e sincronização Git.
- **Objetivo:** transformar a documentação da recuperação em um plano técnico executável e mapear o estado real do repositório antes de alterar arquivos.
- **Ações e resultados reais:**
  - Leitura integral de `AGENTS.md`, `README.md`, `docs/PRD_SPEC.md`, `docs/TECH_SPEC.md`, `docs/TASKS_SPEC.md` e `docs/AI_USAGE.md`.
  - `git status --short --branch`, `git remote -v` e `git branch --show-current`: branch `main`, upstream `origin/main`, remoto `https://github.com/otavioroschel/SPA-Projeto6.git`.
  - `git fetch --all --prune` executado; `origin/main...main` estava em `0 0`.
  - Detectada alteração pré-existente em `PROMPT_EXECUCAO.md`, que foi **preservada e não commitada**. Por isso, não foi feito merge/rebase automático sobre a árvore suja.
  - Ambiente verificado: Node `v26.12.1`, npm `11.20.0`, git `2.56.0.windows.3`.
  - Confirmado que o repositório remoto é público, com issues habilitadas.
- **Ajustes feitos:** o projeto não possuía `package.json`, `src/` nem lockfile; o scaffold Vite + React + TypeScript foi criado na pasta atual, sem subpasta aninhada, usando npm.
- **Verificação do aluno:** Pendente de conferência humana.

## Evidência 2 — Inspeção do Figma via MCP

- **Ferramenta:** Figma MCP (`https://mcp.figma.com/mcp`), conectado na sessão.
- **Arquivo consultado:** [GitHub Blog — Community](https://www.figma.com/design/Mgzx7pOX418YYYyycP4ph5/GitHub-Blog--Community---Copy---Copy-?node-id=0-1&p=f&t=rS8HKOqtwioCD8ZD-0)
- **Chamadas realizadas:** aproximadamente 11 chamadas, dentro do teto conservador de 15:
  1. `create_session` para o arquivo;
  2. `get_metadata` do nó `0:1` (estrutura geral);
  3. `get_metadata` do frame da Home (`2:1550`);
  4. `get_metadata` do nó `2352:197` (componentes);
  5. `get_design_context` da Home (com screenshot);
  6. repetição de `get_design_context` da Home com `excludeScreenshot: true`;
  7. e 8. `get_design_context` da Home e do detalhe (`405:574`);
  9. nova `create_session` para extrair os assets da capa;
  10. `get_metadata` do frame da Home (`2:1550`) para localizar o nó `Cover` (`401:609`) e o `Logo` (`406:119`);
  11. `download_assets` do nó `401:609`, retornando o export PNG 1440 × 296 e três SVGs (dois brilhos e o ícone de terminal).
- **Informações extraídas:**
  - Cores: fundo `#071422`; superfície/cabeçalho e cartões `#0b1b2b`; card de post `#112131`; texto forte `#e7edf4`; corpo `#afc2d4`; seção `#c4d4e3`; muted `#7b96b2`; borda `#1c2f41`; azul de destaque `#3294f8`; fundo do input `#040f1a`.
  - Tipografia: **Nunito** (Regular/Bold); blocos de código em **Fira Code**.
  - Estrutura: capa com logo central "GITHUB BLOG" e ícone de terminal; card de perfil com avatar de 148 px, nome, bio, linha de informações e link "github"; busca com 50 px de altura; grid de 2 colunas com cards de 416 × 260 px; detalhe com card de informações e conteúdo Markdown de 864 px de largura.
  - Espaçamentos e raios: card de 10 px, input de 6 px, avatar de 8 px.
  - Capa: export oficial do nó `Cover` (`401:609`) em 1440 × 296, usado em `src/assets/cover.png`; o logo original é o ícone `terminal-solid` (45 × 40) com o texto “GITHUB BLOG”.
- **Limitações:** o agente não consegue interpretar imagens, portanto a inspeção foi baseada no contexto textual/estrutural retornado pelo MCP. A comparação visual final em navegador continua **pendente de conferência humana**.
- **Verificação do aluno:** Pendente de conferência humana.

## Evidência 3 — Implementação e integração com a API

- **Ferramenta:** OpenCode.
- **Contexto/prompt utilizado:** implementar os fluxos obrigatórios com React, TypeScript, Axios, React Router, Tailwind e Markdown, mantendo serviços, páginas, componentes, hooks, tipos, utilitários e configuração separados.
- **Objetivo:** desenvolver a Home com perfil, listagem, busca e paginação; o detalhe `/post/:number`; e os estados de loading, vazio e erro.
- **Resultado obtido:**
  - Scaffold Vite 7 + React 19 + TypeScript 5.9 em modo `strict`, Tailwind CSS 4 via `@tailwindcss/vite`, Axios, React Router 7, `react-markdown` e `remark-gfm`.
  - `npm install` concluído: 411 pacotes instalados; script de instalação do `esbuild` aprovado com `npm install-scripts approve esbuild`.
  - Configuração pública centralizada em `src/config/github.ts`, alimentada por `VITE_GITHUB_USERNAME` e `VITE_GITHUB_REPO`, com `.env.example`, `.env` ignorado pelo Git e tela de erro de configuração.
  - Serviços: `getGithubProfile`, `searchGithubIssues` e `getGithubIssue`, com parsing defensivo e `ApiError` discriminado.
  - Hooks: `useGithubProfile`, `useGithubIssues`, `useGithubIssue` e `useDebounce` (500 ms), com `AbortController`, flag de resposta ativa e retry manual.
  - Componentes: `ProfileCard`, `SearchInput`, `IssueCard`, `IssueList`, `Pagination`, `LoadingState`, `ErrorState`, `EmptyState`, `MarkdownContent`, `Cover` e ícones.
  - Páginas: `Home`, `Post`, `NotFound` (rota `*`) e `ConfigError`.
  - Tema Tailwind com tokens do Figma, estilos de Markdown e suporte a `prefers-reduced-motion`.
- **Ajustes feitos:** correção de um teste de debounce que dependia de um mock incorreto; dois avisos de ESLint sobre `import()` em tipos foram resolvidos com `import type * as`.
- **Verificação do aluno:** Pendente de conferência humana.

## Evidência 4 — Testes, validação e build

- **Ferramenta:** OpenCode.
- **Contexto/prompt utilizado:** criar testes para busca/paginação, detalhe e falhas, e executar lint, typecheck, testes e build reais.
- **Objetivo:** garantir que os fluxos principais funcionam e que os estados de erro terminam corretamente.
- **Resultado obtido (comandos e saídas reais):**
  - `npm run lint` → sem erros e sem avisos.
  - `npm run typecheck` → `tsc --noEmit` sem erros.
  - `npm run test` → **3 arquivos de teste, 14 testes aprovados** (`Home.test.tsx`, `Post.test.tsx`, `github.test.ts`).
  - `npm run build` → build de produção concluído em `dist/`.
  - `npm run preview` + requisição HTTP local → `HTTP 200`, título `GitHub Blog`, bundle servido corretamente.
  - Verificação de renderização com Edge headless (`--dump-dom`) no build de produção: perfil real, texto “13 publicações”, 6 cards com links `/post/:number`, paginação “Página 1 de 3” e detalhe da issue `#13` com Markdown e link “Ver no GitHub”.
  - Capturas reais geradas com Edge headless em `docs/screenshots/`: Home desktop (1440 × 1400), Home mobile (390 × 1100), detalhe (1440 × 1400) e 404 (1440 × 900).
  - Verificação real da API do GitHub:
    - repositório público com `has_issues: true`;
    - busca `repo:otavioroschel/SPA-Projeto6 is:issue` → `total_count = 13`, `incomplete_results = false`, 6 itens na primeira página;
    - detalhe da issue `#10` retornando corpo Markdown íntegro.
- **Ajustes feitos:** nenhuma falha permaneceu após a correção do teste de debounce.
- **Verificação do aluno:** Pendente de conferência humana.

## Evidência 5 — Publicações (issues) do blog

- **Ferramenta:** OpenCode, usando o credential helper do Git já configurado na máquina.
- **Contexto/prompt utilizado:** confirmar repositório público com pelo menos 10 issues autorais e criar as publicações no remoto correto apenas se houvesse autenticação disponível.
- **Objetivo:** popular o blog com conteúdo Markdown real para demonstrar listagem, busca e paginação.
- **Resultado obtido:**
  - Verificado que o repositório tinha 0 issues.
  - Autenticação disponível via credential helper do Git (token com escopo `repo`); nenhum token foi impresso, salvo em arquivo ou versionado.
  - Criadas **13 issues** autorais no repositório `otavioroschel/SPA-Projeto6`, todas com `user.login = otavioroschel` e sem `pull_request`.
  - Títulos e corpos verificados após a criação; acentuação preservada.
  - Com `per_page = 6`, o blog passa a ter 3 páginas reais (13 publicações).
- **Ajustes feitos:** o console do Windows exibiu caracteres corrompidos durante o script, mas a verificação posterior pela API confirmou que os títulos foram gravados corretamente em UTF-8.
- **Verificação do aluno:** Pendente de conferência humana.

## Uso do Figma MCP — resumo

- **Arquivo consultado:** link oficial acima.
- **Chamadas realizadas:** aproximadamente 11, dentro do orçamento.
- **Informações extraídas:** estrutura da Home e do detalhe, tokens de cor, tipografia, espaçamentos, grid, componentes e o export oficial da capa.
- **Limitações:** leitura baseada em contexto textual, sem interpretação de imagens; fidelidade visual não declarada como validada.

## Limitações e pendências

- **Deploy:** não realizado. Depende de autenticação em Vercel/Netlify ou outro serviço externo. Instruções estão no README.
- **Conferência visual manual:** não realizada em navegador pelo agente. As capturas automáticas existem em `docs/screenshots/`, mas a comparação visual com o Figma precisa ser feita pelo aluno em desktop e mobile.
- **Validação pessoal:** o aluno ainda precisa executar a aplicação, revisar o código e conseguir explicar as decisões técnicas.

## Validação final pelo aluno

Preencher somente após executar e conferir pessoalmente:

- [ ] Entendi como o perfil é obtido pela API.
- [ ] Entendi como a busca com `is:issue`, debounce e paginação funcionam.
- [ ] Entendi como a rota `/post/:number` busca e apresenta a issue.
- [ ] Entendi a tipagem, os componentes, Props e Hooks principais.
- [ ] Executei a aplicação e conferi os fluxos em desktop e mobile.
- [ ] Consigo explicar as principais decisões técnicas na apresentação.
