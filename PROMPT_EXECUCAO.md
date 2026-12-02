# Prompt de execução — OpenCode

Copie e cole o texto abaixo no OpenCode depois de abrir a pasta do projeto e confirmar que o Figma MCP está conectado (ou que está tudo pronto para seguir sem ele):

---

Leia integralmente `AGENTS.md`, `docs/PRD_SPEC.md`, `docs/TECH_SPEC.md` e `docs/TASKS_SPEC.md`. Use o link do Figma que está nesses arquivos; ele é a referência correta do projeto.

Quero que você execute o projeto de ponta a ponta, com autonomia, sem me pedir aprovação entre tarefas. Siga a ordem de `docs/TASKS_SPEC.md`, implemente todos os requisitos, atualize a documentação e os status das tarefas, crie testes e corrija os problemas que encontrar.

Antes de começar, inspecione o estado do Git e faça `fetch`/`pull --ff-only` somente se for seguro, conforme `AGENTS.md`. Preserve qualquer alteração local existente. Não use comandos destrutivos e não faça force push.

Use o Figma MCP com economia: no máximo 15 chamadas nesta execução. Priorize localizar os frames, analisar Home e detalhe e extrair tokens/componentes relevantes. Se o MCP estiver indisponível, não fique tentando repetidamente; continue com o que puder, registre a limitação e deixe a revisão visual manual claramente identificada.

Antes de implementar funcionalidades, prepare o ambiente e instale/configure todas as dependências necessárias. Inspecione `package.json` e o lockfile para identificar o gerenciador já adotado (npm, pnpm ou yarn) e mantenha-o; se não houver projeto configurado, inicialize Vite + React + TypeScript na pasta atual, sem criar uma pasta aninhada desnecessária. Instale e configure React, React DOM, TypeScript, Tailwind CSS compatível com a versão do Vite, Axios, React Router, `react-markdown` e `remark-gfm`. Instale também as ferramentas necessárias para testes (Vitest, React Testing Library, jest-dom e ambiente DOM como jsdom), lint e formatação, quando ainda não existirem. Configure os scripts de desenvolvimento, lint, typecheck, testes e build no `package.json`. Execute a instalação (`npm install` ou o comando equivalente do gerenciador detectado) e confirme que ela terminou sem erro antes de prosseguir. Não reinstale nem atualize indiscriminadamente dependências que já estejam corretas.

Depois, implemente a aplicação funcional com React, TypeScript strict, Tailwind, Axios, React Router, custom Hooks, busca com debounce, paginação real da GitHub API, detalhe com Markdown, estados de erro/rate limit/404 e acessibilidade. Use dados reais da API. Não coloque token no frontend ou no repositório.

Verifique se o repositório remoto corresponde ao projeto e se está público; confira se existem pelo menos 10 issues autorais. Só crie issues no repositório correto do projeto quando houver acesso/autorização e certeza de que o remoto é o esperado. Não crie ou publique nada em repositório desconhecido. Se faltar acesso, prepare o conteúdo/estrutura local e registre o bloqueio.

Rode os comandos reais de lint, typecheck, testes e build. Não declare sucesso para comandos que não executou. Corrija os erros possíveis. Faça revisão responsiva e de acessibilidade; só declare fidelidade ao Figma se realmente comparou os frames.

Atualize `README.md`, `docs/TASKS_SPEC.md` e `docs/AI_USAGE.md` com fatos reais. Não invente evidências nem marque minha validação pessoal como feita.

Crie commits semânticos para as alterações deste trabalho, sem incluir arquivos secretos ou alterações preexistentes que não sejam suas. Ao terminar, faça `fetch` e `pull --ff-only` quando isso for seguro e envie a branch atual com `git push` se o remoto/upstream e a autenticação estiverem configurados. Nunca use force push e não abra Pull Request automaticamente.

Se alguma tarefa depender de autenticação, criação/configuração externa ou deploy que não esteja disponível, não interrompa tudo nem fique me perguntando. Termine o máximo possível localmente e liste no resumo final exatamente o que ficou bloqueado e a menor ação manual necessária.

No final, apresente: funcionalidades concluídas; testes e comandos executados com resultados; commits criados; resultado de pull/push; tarefas bloqueadas; e o que ainda preciso fazer para entregar. Seja honesto sobre qualquer limitação.

---
