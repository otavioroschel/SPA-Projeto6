# PRD_SPEC — GitHub Blog

## 1. Contexto

Projeto individual de recuperação da disciplina **Single Page Application (SPA)**. O objetivo é transformar um repositório público do GitHub em um pequeno blog: o perfil do proprietário é exibido na página inicial, as issues do repositório representam as publicações e cada publicação pode ser pesquisada, listada e lida em uma rota própria, sem recarregamento completo da aplicação.

A aplicação consome exclusivamente dados reais da API pública do GitHub. Não é necessário criar backend próprio, banco de dados, autenticação ou edição de posts pela aplicação.

## 2. Problema e objetivo

Demonstrar domínio prático de desenvolvimento SPA com React, componentes, Props, Hooks, TypeScript, consumo de API REST com Axios, busca, paginação, React Router, Markdown, responsividade, acessibilidade, organização de código, Git/GitHub e uso documentado do OpenCode.

## 3. Público-alvo

Visitantes que desejam conhecer o perfil público do autor e consultar artigos/publicações mantidos como issues em um repositório público do GitHub.

## 4. Fluxos principais

1. **Home:** visitante acessa `/`, visualiza o perfil do GitHub e a lista das publicações mais recentes.
2. **Busca:** visitante digita um termo; após debounce, a aplicação consulta a Search API do GitHub, mostra os resultados e permite navegar entre páginas.
3. **Detalhe:** visitante seleciona um card e navega para `/post/:number`; a aplicação consulta a issue específica e renderiza o Markdown.
4. **Retorno:** visitante utiliza a ação de voltar para retornar à listagem, preservando uma experiência SPA.
5. **Falhas:** loading, lista vazia, erro de rede, 404 e rate limit são comunicados claramente, com nova tentativa quando aplicável.

## 5. Escopo

### Incluído

- Perfil público real do GitHub.
- Repositório público do próprio aluno, com no mínimo 10 issues autorais que funcionem como posts.
- Listagem das issues mais recentes.
- Busca textual remota pela Search API do GitHub.
- Debounce entre 400 e 600 ms.
- Paginação real no servidor.
- Cards com título, data relativa, resumo e comentários.
- Detalhe por rota dinâmica e consulta individual.
- Renderização de Markdown.
- Estados de loading, erro, vazio, 404, rate limit e retry.
- Responsividade, acessibilidade e rota 404.
- Testes, documentação SPEC, README e evidências reais de uso do OpenCode.

### Excluído

- Backend próprio.
- Banco de dados.
- Login ou autenticação de visitantes.
- Criação/edição de publicações pela interface.
- Painel administrativo.
- Chatbot.
- Pagamentos ou integrações sem relação com os requisitos.

## 6. Requisitos funcionais

| ID | Requisito | Critério de aceite |
|---|---|---|
| RF-01 | Consumir o perfil via `GET /users/{username}`. | Dados reais do usuário configurado aparecem na Home. |
| RF-02 | Exibir avatar, nome, bio, `@username`, seguidores e link de perfil. | Campos existentes na resposta aparecem corretamente; campos nulos têm fallback. |
| RF-03 | Utilizar repositório público próprio e cadastrar as issues do blog. | O repositório do aluno está público e contém ao menos 10 issues autorais com títulos e conteúdo Markdown pertinente. |
| RF-04 | Exibir as issues mais recentes na Home quando a busca estiver vazia. | Posts reais aparecem em ordem decrescente de criação; issues abertas e fechadas seguem a estratégia documentada. |
| RF-05 | Implementar busca textual com a Search API do GitHub. | Digitar um termo e confirmar retorna resultados do repositório; a pesquisa consulta a API, não apenas uma lista local. |
| RF-06 | Implementar debounce na busca. | A API não é chamada a cada tecla imediatamente; nova busca reinicia na página 1. |
| RF-07 | Implementar paginação de posts e resultados. | Anterior/Próxima funcionam; usar `per_page` menor que 10 para demonstrar múltiplas páginas. |
| RF-08 | Exibir cards de issues. | Cada card contém título, data relativa, resumo do corpo e número de comentários (ou metadados úteis equivalentes). |
| RF-09 | Abrir detalhes em `/post/:number`. | Clicar em um card navega para a URL da issue correta, sem reload completo. |
| RF-10 | Consultar a issue completa por `GET /repos/{owner}/{repo}/issues/{number}`. | O detalhe é obtido por requisição individual, inclusive em acesso direto à URL. |
| RF-11 | Renderizar o corpo do post em Markdown. | Títulos, listas, links e blocos de código são apresentados corretamente; `react-markdown` é utilizado. |
| RF-12 | Exibir cabeçalho detalhado e retorno. | Título, autor, data, comentários, link “Ver no GitHub” e ação “Voltar” aparecem e funcionam. |
| RF-13 | Tratar loading, erro HTTP e resultados vazios. | Cada consulta apresenta estado claro de carregamento, falha, ausência de resultados ou sucesso; existe ação “Tentar novamente” quando aplicável. |
| RF-14 | Tratar limite de requisições da API. | Respostas 403/429 relacionadas a rate limit recebem mensagem compreensível; evitar repetição automática e permitir nova tentativa quando apropriado. |
| RF-15 | Implementar interface responsiva com Tailwind. | Home e detalhe são utilizáveis em celular, tablet e desktop, sem rolagem horizontal indevida. |
| RF-16 | Garantir acessibilidade e navegação SPA. | Links/botões têm nomes acessíveis, busca tem label, foco é visível, contraste é adequado e rota inválida/404 é tratada. |

## 7. Regras de negócio

- **RN-01 — Fonte dos dados:** perfil e publicações vêm da API do GitHub; dados fixos não substituem as chamadas obrigatórias.
- **RN-02 — Repositório:** usar o repositório público do aluno, com ao menos 10 issues e conteúdo suficiente para testar busca e paginação; as issues são as publicações do blog.
- **RN-03 — Apenas issues:** a busca deve incluir o qualificador `is:issue` (ou equivalente), evitando que pull requests sejam exibidos como posts.
- **RN-04 — Busca vazia:** mostrar as últimas issues em ordem decrescente; pode usar `/repos/{owner}/{repo}/issues?state=all&sort=created&direction=desc`, filtrando pull requests, ou uma consulta equivalente pela Search API. A busca com texto obrigatoriamente usa a Search API.
- **RN-05 — Paginação:** implementar paginação real no servidor, por `page` e `per_page`; não simular com fatias locais dos primeiros resultados. Indicar indisponibilidade de página anterior/próxima.
- **RN-06 — Busca:** remover espaços excedentes e construir a consulta com `encodeURIComponent` ou parâmetros do Axios, sem concatenar termos de forma insegura.
- **RN-07 — Conteúdo:** resumos não exibem blocos longos de Markdown cru; conteúdo ausente mostra mensagem adequada. No detalhe, links Markdown são renderizados com segurança.
- **RN-08 — Estados da API:** distinguir 404, rate limit, erro de rede e consulta sem resultados. Uma falha não deixa a interface em loading eterno.
- **RN-09 — Segurança:** não publicar tokens GitHub no código, README, repositório ou variáveis `VITE_*`. A SPA estática funciona sem token; autenticação só seria aceitável por backend/proxy seguro, nunca expondo segredo no navegador.
- **RN-10 — Configuração:** username e repo ficam centralizados em variáveis públicas ou módulo de configuração, sem valores espalhados na interface.

## 8. Requisitos não funcionais

- TypeScript em modo estrito e componentes com responsabilidades claras.
- Interface responsiva nos tamanhos de referência aproximados 375/390 px, 768 px e 1280/1440 px.
- Feedback visual e textual para estados assíncronos.
- Navegação por teclado e foco perceptível.
- Requisições canceláveis quando obsoletas e tratamento de concorrência de busca.
- Sem segredos no bundle, no histórico Git ou nos arquivos versionados.
- Código executável localmente e pronto para publicação estática.
- Documentação atualizada e testes repetíveis.

## 9. Interface e referência visual

**Figma obrigatório:** [GitHub Blog — Community (arquivo correto)](https://www.figma.com/design/Mgzx7pOX418YYYyycP4ph5/GitHub-Blog--Community---Copy---Copy-?node-id=0-1&p=f&t=rS8HKOqtwioCD8ZD-0)

Seguir a organização das páginas, hierarquia, cores, tipografia, espaçamentos, cards, cabeçalho e detalhe. Ajustes responsivos são permitidos, desde que não removam funcionalidades nem prejudiquem legibilidade. Não declarar fidelidade visual sem comparar a implementação com os frames reais.

## 10. Critérios de aceite global

> Status verificado em 2026-12-01. Itens que dependem de conferência humana ou de conta externa permanecem desmarcados.

- [x] Projeto inicia, navega e compila sem erros.
- [x] Perfil do GitHub é real e mostra os campos obrigatórios.
- [x] Repositório público contém pelo menos 10 issues originais (13 issues).
- [x] Lista de posts aparece sem termo de pesquisa.
- [x] Busca usa a Search API e permite resultado vazio.
- [x] Debounce evita requisições excessivas (500 ms).
- [x] Paginação real permite mudar de página (`page`/`per_page=6`).
- [x] Cards exibem título, data relativa, resumo e comentários.
- [x] Cada card abre `/post/:number`, inclusive em acesso direto.
- [x] Detalhe apresenta cabeçalho, link externo, retorno e Markdown completo.
- [x] Loading, erro, 404, rate limit e retry são tratados.
- [ ] Interface segue o Figma e funciona em celular e desktop — implementada, mas a comparação visual manual está pendente.
- [x] Componentes, Props, Hooks, efeitos e TypeScript estão organizados.
- [x] PRD_SPEC, TECH_SPEC, TASKS_SPEC, AGENTS, AI_USAGE e README estão no GitHub.
- [x] Há testes/evidências e histórico de commits.
- [ ] Aplicação está publicada e pode ser demonstrada — deploy bloqueado por autenticação externa.

## 11. Entrega acadêmica

Entregar o link do repositório GitHub público e o link da aplicação publicada (Vercel, Netlify ou serviço equivalente). O repositório deve conter o código, issues de conteúdo, `docs/PRD_SPEC.md`, `docs/TECH_SPEC.md`, `docs/TASKS_SPEC.md`, `AGENTS.md`, `docs/AI_USAGE.md`, `README.md`, testes e capturas da Home, busca, detalhe e ao menos uma visualização mobile.

A apresentação individual deve demonstrar o fluxo completo e explicar componentes, Props, Hooks, consumo HTTP, rotas, TypeScript e documentos SPEC.

## 12. Rubrica de avaliação

| Critério | Pontos |
|---|---:|
| Perfil e integração GitHub Users API | 10 |
| Repositório, issues, listagem e cards | 15 |
| Busca, debounce e paginação | 15 |
| Detalhe do post e roteamento | 15 |
| Arquitetura React, TypeScript, Axios e Hooks | 15 |
| Figma, Tailwind, responsividade e acessibilidade | 10 |
| Resiliência, testes e tratamento de erros | 5 |
| PRD_SPEC, TECH_SPEC, TASKS_SPEC e AGENTS.md | 10 |
| Git/GitHub, deploy, README e uso do OpenCode | 5 |
| **Total** | **100** |

**Regra de aprovação da recuperação:** nota estritamente maior que 7,0; portanto, no mínimo 7,1 com uma casa decimal, além do cumprimento das condições mínimas de funcionamento e entrega.
