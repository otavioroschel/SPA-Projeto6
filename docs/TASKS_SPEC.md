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
| T-00 | Inspecionar repositório, branch, remoto, scripts e estado atual; sincronizar com `pull --ff-only` quando seguro. | Nenhum | — | Repositório inteiro | Estado inicial documentado; alterações existentes preservadas; remoto/upstream identificados. | Pendente |
| T-01 | Inspecionar o Figma correto com MCP e registrar estrutura, tokens e telas principais. | T-00 | RF-15, RF-16 | Referência Figma; documentação | Home, detalhe e componentes relevantes mapeados sem exceder o orçamento MCP. Se indisponível, registrar bloqueio sem inventar detalhes. | Pendente |
| T-02 | Revisar ou criar scaffold Vite + React + TypeScript; identificar o gerenciador de pacotes e configurar scripts. | T-00 | RF-16 | `package.json`, lockfile, `vite.config.*`, `tsconfig*`, `src/` | Projeto inicializado na pasta correta, TypeScript em strict e scripts de dev/lint/typecheck/test/build definidos. | Pendente |
| T-03 | Instalar e configurar dependências de aplicação e qualidade: Tailwind CSS compatível com Vite, React Router, Axios, react-markdown, remark-gfm, Vitest, React Testing Library, jest-dom, jsdom e lint/formatação quando ausentes. | T-02 | RF-09, RF-11, RF-15 | `package.json`, lockfile, configuração de CSS, testes e lint | Instalação concluída sem erros; stack obrigatória integrada; gerenciador existente preservado; scripts reais de lint/typecheck/test/build executáveis. | Pendente |
| T-04 | Criar configuração centralizada do GitHub e `.env.example`. | T-02 | RF-01, RN-09, RN-10 | `src/config/`, `.env.example`, `.gitignore` | Username/repo centralizados; validação de configuração; nenhum segredo versionado. | Pendente |
| T-05 | Implementar tipos GitHub e serviço Axios com normalização de erros. | T-03, T-04 | RF-01, RF-10, RF-14 | `src/types/`, `src/services/` | Perfil, listagem/busca e detalhe têm funções tipadas; erros 404/rate limit/rede são distinguíveis. | Pendente |
| T-06 | Implementar Hook e UI do perfil GitHub. | T-05 | RF-01, RF-02, RF-13 | `src/hooks/`, `ProfileCard`, Home | Dados reais aparecem; loading, fallback de campos nulos, erro e retry funcionam. | Pendente |
| T-07 | Implementar listagem das issues e cards. | T-05 | RF-04, RF-08, RN-02, RN-04 | Hooks, `IssueCard`, `IssueList`, Home | Issues reais em ordem decrescente; card mostra título, data, resumo e comentários. | Pendente |
| T-08 | Implementar busca com debounce e paginação remota. | T-07 | RF-05, RF-06, RF-07, RN-03, RN-05, RN-06 | `SearchInput`, `Pagination`, hooks, serviço | Search API usa `repo:` e `is:issue`; debounce de 400–600 ms; nova busca volta à página 1; `page/per_page` são enviados à API. | Pendente |
| T-09 | Implementar detalhe `/post/:number` e renderização Markdown. | T-05 | RF-09, RF-10, RF-11, RF-12, RN-07 | `Post`, serviço, Markdown | URL direta consulta issue individual; título, autor, data, comentários, link GitHub, voltar e Markdown funcionam. | Pendente |
| T-10 | Implementar estados globais/por consulta e rota 404. | T-06 a T-09 | RF-13, RF-14, RF-16, RN-08 | Componentes de estado, páginas, router | Loading, vazio, 404, rate limit, rede e retry têm comportamento distinto e compreensível. | Pendente |
| T-11 | Finalizar responsividade, acessibilidade e fidelidade visual. | T-01, T-06 a T-10 | RF-15, RF-16 | Componentes, páginas, CSS/Tailwind | Home e detalhe comparados ao Figma; layouts funcionam em mobile/tablet/desktop; teclado, foco, labels e contraste verificados. | Pendente |
| T-12 | Criar testes automatizados para busca/paginação, detalhe e falhas. | T-05 a T-10 | RF-07, RF-10, RF-13, RF-14 | `*.test.*`, configuração Vitest | Pelo menos três grupos de cenários passam sem chamadas reais à API nos testes. | Pendente |
| T-13 | Confirmar repositório público e pelo menos 10 issues autorais. | T-04 | RF-03, RN-02 | GitHub remoto; conteúdo Markdown | Repositório público e 10+ issues verificadas. Criar issues somente no remoto correto do projeto e quando autenticação/autorização estiver disponível; não criar ou publicar em repositório desconhecido. | Pendente |
| T-14 | Atualizar README, AI_USAGE e documentação SPEC. | T-01 a T-13 | Todos | `README.md`, `docs/*.md`, `AGENTS.md` | Documentação reflete implementação real; evidências de IA são verdadeiras; pendências humanas estão marcadas. | Pendente |
| T-15 | Executar lint, typecheck, testes, build e revisão manual. | T-02 a T-14 | Todos | Projeto inteiro | Todos os comandos existentes executados; falhas corrigidas ou documentadas; nenhum resultado inventado. | Pendente |
| T-16 | Criar commits semânticos e sincronizar branch com remoto. | T-15 | Entrega | Git | Commits criados; `fetch`/`pull --ff-only` e `push` tentados com segurança; sem force push ou PR automático. | Pendente |
| T-17 | Publicar aplicação e preparar evidências finais. | T-15 | Entrega | Vercel/Netlify ou equivalente; screenshots | Deploy publicado e links reais documentados. Se exigir login/conta/configuração externa indisponível, registrar como bloqueada e deixar instrução exata. | Pendente |

## Registro de execução

| Data | Tarefa(s) | Resultado/evidência | Commit |
|---|---|---|---|
| — | — | Nenhuma tarefa executada ainda. | — |

## Bloqueios e revisão humana

Manter aqui somente bloqueios reais (por exemplo: autenticação GitHub/Vercel, criação do repositório público, acesso ao Figma MCP) e pontos que exigem conferência do aluno. Não marcar publicação, validação individual ou apresentação como concluída sem evidência.
