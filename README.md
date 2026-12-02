# GitHub Blog

SPA que transforma um repositório público do GitHub em um blog: o perfil do proprietário aparece na Home, as issues do repositório são as publicações e cada post possui uma página de leitura própria em `/post/:number`.

O projeto foi desenvolvido para a recuperação da disciplina **Single Page Application (SPA)** e consome exclusivamente a API pública do GitHub, sem backend, banco de dados, login de visitantes ou token no frontend.

## Status

- Aplicação implementada e executável localmente.
- `lint`, `typecheck`, testes e build executados com sucesso.
- 13 publicações (issues) criadas no repositório público do projeto.
- Deploy público **pendente** (depende de autenticação em Vercel/Netlify).
- Conferência visual manual em navegador **pendente** (ver `docs/TASKS_SPEC.md`).

## Stack

| Tecnologia | Uso |
|---|---|
| React 19 + Vite 7 | Interface e build SPA |
| TypeScript (strict) | Tipagem de componentes, hooks e respostas da API |
| Tailwind CSS 4 | Tema, layout e responsividade |
| Axios | Cliente HTTP e normalização de erros |
| React Router 7 | Rotas `/`, `/post/:number` e 404 |
| `react-markdown` + `remark-gfm` | Renderização do corpo Markdown das issues |
| Vitest + React Testing Library | Testes automatizados |
| ESLint + Prettier | Qualidade e formatação |

## Configuração

Crie um arquivo `.env` na raiz a partir do exemplo:

```bash
cp .env.example .env
```

Conteúdo usado neste projeto:

```env
VITE_GITHUB_USERNAME=otavioroschel
VITE_GITHUB_REPO=SPA-Projeto6
```

Esses valores são **públicos** e identificam o repositório que contém as issues usadas como posts. Não coloque tokens, senhas ou segredos em variáveis `VITE_*`: tudo com prefixo `VITE_` é incorporado ao bundle do navegador.

Sem configuração válida, a aplicação exibe uma tela explicando como preencher o `.env`, em vez de executar URLs inválidas.

## Instalação e execução

Requisitos: Node.js 20.19+ (ou 22.12+) e npm.

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

Para visualizar o build de produção:

```bash
npm run build
npm run preview
```

## Scripts

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento Vite |
| `npm run build` | Typecheck + build de produção em `dist/` |
| `npm run preview` | Pré-visualização do build |
| `npm run lint` | ESLint em todo o projeto |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run test` | Vitest (execução única) |
| `npm run test:watch` | Vitest em modo observação |
| `npm run format` | Prettier (escrita) |
| `npm run format:check` | Prettier (verificação) |

## Funcionalidades

- Perfil real via `GET /users/{username}` com avatar, nome, bio, `@username`, empresa, seguidores e link do GitHub.
- Fallback para campos nulos (`name`, `bio`, `company`).
- Listagem das issues mais recentes em ordem decrescente de criação.
- Cards com título, data relativa, resumo em texto limpo e número de comentários.
- Busca remota na Search API do GitHub com o qualificador `is:issue`.
- Debounce de 500 ms e cancelamento de requisições obsoletas com `AbortController`.
- Nova busca reinicia na página 1; a interface ignora respostas antigas.
- Paginação real no servidor com `page` e `per_page=6`.
- Detalhe em `/post/:number` obtido por consulta individual, inclusive em acesso direto.
- Markdown com títulos, listas, tabelas, task lists, links e blocos de código via `react-markdown` + `remark-gfm`.
- Links externos com `rel="noreferrer noopener"` e abertura em nova aba.
- Estados distintos de loading, lista vazia, 404, rate limit (403/429), falha de rede, resposta inválida e erro 5xx.
- Botão **Tentar novamente** nos erros recuperáveis e aviso de quando o rate limit será renovado.
- Rota 404 (`*`) com retorno para a Home.
- Layout responsivo (mobile, tablet e desktop) e navegação por teclado com foco visível.

## Arquitetura

```text
src/
  components/        # UI reutilizável com Props tipadas
    Cover.tsx
    ProfileCard.tsx
    SearchInput.tsx
    IssueCard.tsx
    IssueList.tsx
    Pagination.tsx
    LoadingState.tsx
    ErrorState.tsx
    EmptyState.tsx
    MarkdownContent.tsx
    icons.tsx
  pages/             # Composição das telas
    Home.tsx
    Post.tsx
    NotFound.tsx
    ConfigError.tsx
  services/          # Axios, parsing e erros tipados
    api.ts
    github.ts
    errors.ts
  hooks/             # Estado assíncrono e debounce
    useGithubProfile.ts
    useGithubIssues.ts
    useGithubIssue.ts
    useDebounce.ts
  types/             # Modelos da API do GitHub
    github.ts
  utils/             # Datas, contagem e limpeza de Markdown
    date.ts
    text.ts
  config/            # Configuração pública centralizada
    github.ts
  styles/
    index.css        # Tema Tailwind, tokens e estilos do Markdown
  test/              # Setup e fixtures de teste
```

Decisões principais:

- **Serviços isolados:** nenhuma chamada HTTP em componentes ou páginas.
- **Parsing defensivo:** respostas externas são validadas antes de chegar à UI; não há `any`.
- **Erros tipados:** `ApiError` com `kind` discriminado (`not-found`, `rate-limit`, `network`, `invalid-response`, `forbidden`, `server`, `config`, `cancelled`).
- **Search API para busca vazia e com texto:** mantém ordenação e paginação uniformes e exclui pull requests com `is:issue`.
- **Hooks com retry:** cada consulta termina em sucesso, vazio ou erro; loading nunca fica eterno.

## API do GitHub

| Fluxo | Endpoint |
|---|---|
| Perfil | `GET /users/{username}` |
| Busca/listagem | `GET /search/issues?q=repo:{owner}/{repo}+is:issue&sort=created&order=desc&page={page}&per_page=6` |
| Detalhe | `GET /repos/{owner}/{repo}/issues/{number}` |

A API pública funciona sem autenticação. Os limites de requisição são tratados na interface.

## Testes

Cobertura implementada (14 testes, 3 arquivos):

- **Busca e paginação** (`src/pages/Home.test.tsx`): carga inicial com `page`/`perPage`, debounce ao digitar, reinício na página 1, avanço de página no servidor e desabilitação do botão na última página.
- **Detalhe** (`src/pages/Post.test.tsx`): consulta individual, renderização de Markdown, link externo seguro, link “Ver no GitHub” e 404.
- **Erros e parsing** (`src/services/github.test.ts`): 404, rate limit em 403/429, falha de rede, erro 5xx e montagem segura da consulta com `repo:` + `is:issue`.

Os testes mockam os serviços HTTP e não chamam a API real.

Resultados reais da execução:

```text
npm run lint       -> 0 problemas
npm run typecheck  -> sem erros
npm run test       -> 3 arquivos, 14 testes aprovados
npm run build      -> build concluído (dist/)
```

## Acessibilidade

- Label real no campo de busca (visualmente oculto, mas associado).
- Botões e links com nomes acessíveis, incluindo o botão de limpar busca.
- Avatar com texto alternativo.
- Foco visível com `:focus-visible`.
- Estados anunciáveis com `role="status"`, `aria-live`, `aria-busy` e `role="alert"`.
- Paginação em `<nav>` com `aria-label` e botões realmente desabilitados.
- Suporte a `prefers-reduced-motion`.

## Referência visual

[GitHub Blog — Figma Community](https://www.figma.com/design/Mgzx7pOX418YYYyycP4ph5/GitHub-Blog--Community---Copy---Copy-?node-id=0-1&p=f&t=rS8HKOqtwioCD8ZD-0)

O arquivo foi inspecionado via Figma MCP (frames da Home e do detalhe) e os tokens de cor, tipografia, espaçamentos e composição foram aplicados. A capa da Home usa o export oficial do nó **Cover** (`401:609`, 1440 × 296) do Figma, salvo em `src/assets/cover.png`. A comparação visual manual em navegador ainda precisa ser feita pelo aluno.

## Capturas de tela

Capturas reais geradas a partir do build de produção (`npm run preview`) em 01/12/2026, usando Edge headless, com dados reais da API e a capa oficial do Figma:

| Home — desktop | Home — mobile |
|---|---|
| ![Home em desktop](docs/screenshots/home-desktop.png) | ![Home em mobile](docs/screenshots/home-mobile.png) |

| Detalhe do post | Rota 404 |
|---|---|
| ![Detalhe do post](docs/screenshots/post-detail.png) | ![Página 404](docs/screenshots/not-found.png) |

## Publicação

A aplicação pode ser publicada como SPA estática:

1. Importe o repositório na Vercel ou Netlify.
2. Configuração de build já versionada no projeto: `vercel.json` (Vercel) e `netlify.toml` + `public/_redirects` (Netlify) definem build `npm run build`, saída `dist` e o fallback de SPA para `index.html`.
3. Configure as variáveis de ambiente de build:
   - `VITE_GITHUB_USERNAME=otavioroschel`
   - `VITE_GITHUB_REPO=SPA-Projeto6`
4. Faça o deploy (ou um novo deploy, se o projeto já foi importado) para que a configuração de rotas passe a valer.

O fallback de rotas é obrigatório: sem ele, abrir `/post/:number` diretamente retorna 404 do host, porque o servidor não conhece a rota do React Router.

O deploy não foi realizado nesta execução por depender de autenticação em uma conta externa.

## Repositório e publicações

- Repositório do código: <https://github.com/otavioroschel/SPA-Projeto6>
- As publicações são as issues do mesmo repositório.
- Foram criadas 13 issues autorais com conteúdo Markdown para demonstrar listagem, busca e paginação.

## Documentação

- `AGENTS.md`: regras de execução do OpenCode.
- `docs/PRD_SPEC.md`: requisitos funcionais e critérios de aceite.
- `docs/TECH_SPEC.md`: arquitetura, API, modelos e testes.
- `docs/TASKS_SPEC.md`: plano, status e registro de execução.
- `docs/AI_USAGE.md`: evidências reais de uso da IA e pendências de validação humana.

## Pendências

- Deploy público (Vercel/Netlify) e documentação do link.
- Conferência visual manual da Home e do detalhe em desktop e mobile (as capturas em `docs/screenshots/` já estão versionadas).
- Validação pessoal do aluno sobre o código e a apresentação.
