# AGENTS.md — GitHub Blog

## Contexto do projeto

Projeto individual de recuperação da disciplina Single Page Application (SPA): **GitHub Blog**, desenvolvido com React, TypeScript, Vite, Tailwind CSS, Axios e React Router. A aplicação transforma um repositório público do GitHub em um blog: o perfil do proprietário aparece na Home, as issues do repositório são os posts e cada publicação possui uma rota própria.

A especificação acadêmica original está em `docs/PRD_SPEC.md`, `docs/TECH_SPEC.md` e `docs/TASKS_SPEC.md`. Leia os três documentos antes de alterar código. Mantenha-os atualizados durante a implementação.

## Referência visual obrigatória

Use exclusivamente este arquivo do Figma como referência visual do projeto:

[GitHub Blog — Figma Community](https://www.figma.com/design/Mgzx7pOX418YYYyycP4ph5/GitHub-Blog--Community---Copy---Copy-?node-id=0-1&p=f&t=rS8HKOqtwioCD8ZD-0)

Não reutilize links de Figma de projetos anteriores. Analise a Home, a tela de detalhe, componentes, tipografia, cores, espaçamentos, estados e comportamento responsivo. O Figma orienta a interface; os requisitos funcionais deste repositório orientam o comportamento.

### Uso econômico do Figma MCP

- Se o servidor `figma` estiver conectado, use-o para inspecionar o arquivo antes de implementar a interface.
- O orçamento informado pelo usuário é de aproximadamente 20 chamadas disponíveis. Trabalhe com um teto conservador de **15 chamadas MCP** para esta execução, reservando as demais para eventual correção.
- Faça primeiro uma inspeção estrutural da página/arquivo para localizar os frames. Depois consulte o contexto visual dos frames principais (Home e detalhe) e, se ainda for necessário, tokens/componentes. Evite repetir chamadas que retornem a mesma informação.
- Use as ferramentas/skills que realmente estiverem disponíveis na sessão; não presuma nomes de ferramentas que não apareçam no catálogo MCP.
- Não gaste chamadas tentando resolver repetidamente falhas de autenticação ou acesso. Se o MCP não estiver disponível, prossiga com a implementação funcional, registre a limitação em `docs/AI_USAGE.md` e anote em `docs/TASKS_SPEC.md` que a fidelidade visual precisa de conferência manual. Não invente detalhes do protótipo.

## Objetivo de execução

O usuário autorizou uma execução autônoma de ponta a ponta, sem checkpoints de aprovação entre tarefas. Planeje internamente, implemente, valide, documente e versione o máximo possível em uma única execução. Não interrompa o trabalho para pedir validação de cada pequena etapa.

Só pare por um bloqueio real que dependa de uma ação externa indisponível (por exemplo, autenticação necessária, falta de acesso ao repositório remoto ou credenciais de deploy). Nesse caso:

1. Conclua tudo o que puder localmente.
2. Não invente credenciais, dados de conta, links de deploy ou resultados de execução.
3. Registre o bloqueio com clareza em `docs/TASKS_SPEC.md` e no resumo final.
4. Não fique repetindo perguntas; deixe instruções objetivas para a ação manual mínima.

## Procedimento Git obrigatório

1. Antes de alterar arquivos, execute `git status --short --branch`, `git remote -v`, `git branch --show-current` e verifique o upstream da branch.
2. Preserve qualquer alteração preexistente do usuário. Nunca use `git reset --hard`, `git clean -fd`, `git checkout .`, `git restore .` ou comandos equivalentes destrutivos. Nunca apague ou sobrescreva alterações alheias ao trabalho.
3. Se a árvore estiver limpa e houver uma branch rastreando um remoto, execute `git fetch --all --prune` e depois `git pull --ff-only` antes de implementar. Se houver alterações locais preexistentes, não tente fazer merge/rebase automático sobre elas; preserve-as e prossiga com cautela, documentando a situação.
4. Não altere o remoto configurado nem adivinhe um endereço GitHub. Se não houver `origin` ou upstream, faça os commits locais e informe que o push depende da configuração do remoto.
5. Crie commits semânticos, objetivos e coerentes com as etapas concluídas (`feat:`, `fix:`, `test:`, `docs:`, `refactor:`). Não inclua `.env`, tokens, credenciais, arquivos temporários, `node_modules`, builds ou alterações não relacionadas.
6. Ao terminar, execute `git fetch` e tente integrar somente com `git pull --ff-only` quando isso for seguro e não sobrescrever trabalho. Depois envie a branch atual com `git push` se houver remoto/upstream configurado e a autenticação estiver disponível. Se o push falhar por autenticação ou divergência, não force. Nunca use `git push --force`.
7. Não abra Pull Request automaticamente. O usuário pediu sincronização Git; push não significa criar PR.

## Preparação do ambiente e instalação de dependências

- Antes de implementar funcionalidades, inspecione `package.json` e os lockfiles para identificar o gerenciador do projeto (`npm`, `pnpm` ou `yarn`) e mantenha o que já estiver sendo usado. Se não houver lockfile/projeto configurado, use `npm` como padrão.
- Se o projeto ainda não estiver inicializado, crie o scaffold Vite + React + TypeScript na pasta atual, sem criar uma pasta aninhada desnecessária.
- Instale e configure as dependências obrigatórias que estiverem faltando: React/React DOM, TypeScript, Tailwind CSS compatível com a versão do Vite, Axios, React Router, `react-markdown` e `remark-gfm`.
- Instale/configure também Vitest, React Testing Library, `@testing-library/jest-dom` e `jsdom` (ou ambiente equivalente), além de ESLint e Prettier quando ausentes e necessários para os scripts exigidos.
- Configure scripts reais para desenvolvimento, lint, typecheck, testes e build. Execute a instalação (`npm install` ou equivalente) e confirme o resultado antes de iniciar as funcionalidades.
- Não reinstale dependências que já estejam corretas, não faça atualizações em massa e não misture gerenciadores de pacotes. Respeite as versões existentes quando compatíveis; verifique a compatibilidade do Tailwind com Vite antes de escolher a configuração.

## Regras técnicas obrigatórias

- React + Vite + TypeScript em modo `strict`.
- Tailwind CSS para a interface.
- Axios para chamadas à API do GitHub.
- React Router para `/`, `/post/:number` e rota 404.
- Utilizar `useState`, `useEffect`, Props, componentes reutilizáveis e pelo menos um custom Hook.
- Utilizar `react-markdown` para o conteúdo dos posts; `remark-gfm` é recomendado.
- Manter serviços HTTP, páginas, componentes, hooks, tipos, utilitários e configuração separados.
- Evitar `any`. Tipar respostas externas e tratar propriedades nulas/ausentes.
- Não armazenar dinheiro ou números de identificação como texto quando um tipo numérico fizer sentido; não há requisito financeiro neste projeto.
- Não colocar tokens do GitHub no frontend, no README, em `VITE_*` ou no repositório. A aplicação pública precisa funcionar sem autenticação.
- Centralizar `username` e `repo` em configuração pública (`VITE_GITHUB_USERNAME` e `VITE_GITHUB_REPO`, ou configuração equivalente bem documentada), sem espalhar valores pela UI.
- Usar `AbortController`/`AbortSignal` ou mecanismo equivalente para cancelar requisições obsoletas quando apropriado.
- Impedir que uma resposta de busca antiga sobrescreva a busca mais recente.
- Usar paginação real da API (`page` e `per_page`), nunca paginar apenas fatiando uma lista local.
- Diferenciar erro 404, rate limit (403/429), erro de rede, resposta inválida e lista sem resultados.
- Todo estado de carregamento deve terminar em sucesso, vazio ou erro; nunca deixar loading eterno.
- Acessibilidade: labels reais, foco visível, botões e links com nomes acessíveis, contraste adequado, alt no avatar e navegação por teclado.
- Links externos devem usar `rel="noreferrer"` quando abrirem em nova aba.
- Não introduzir backend, autenticação, banco de dados ou serviços pagos sem necessidade.

## Critérios de qualidade e testes

- Testes automatizados devem cobrir, no mínimo: busca/paginação, carregamento de detalhe e tratamento de falha/404/rate limit.
- Executar os scripts existentes para lint, typecheck, testes e build. Se algum script não existir, não alegar que foi executado; criar/configurar o necessário ou documentar a lacuna.
- Corrigir problemas encontrados antes de finalizar, sempre que possível.
- Fazer revisão manual dos fluxos principais em viewport mobile e desktop quando o ambiente permitir.
- Não afirmar que a interface é fiel ao Figma sem ter inspecionado e comparado os frames.

## Documentação e uso de IA

- Atualize `docs/TASKS_SPEC.md` conforme as tarefas forem concluídas.
- Atualize `README.md` com objetivo, stack, configuração, execução, arquitetura, scripts, decisões, API, Figma e deploy.
- Registre em `docs/AI_USAGE.md` somente interações e resultados que realmente ocorrerem nesta execução. Não invente validação pessoal do aluno; marque como pendente tudo que depender de conferência humana.
- Entrega mínima: código funcional, documentação SPEC coerente, testes registrados e commits semânticos.

## Resumo final obrigatório

Ao terminar, informe: o que foi implementado; comandos de validação executados e resultados reais; commits criados; resultado do pull/push; tarefas pendentes; e ações externas mínimas necessárias (se houver). Seja explícito sobre limitações e falhas.
