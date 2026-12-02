# TECH_SPEC — GitHub Blog

## 1. Visão técnica

SPA pública que utiliza a REST API do GitHub como única fonte de dados. O frontend não possui backend, banco de dados, login ou token privado. O código deve ser organizado por domínio/responsabilidade, com interfaces TypeScript para respostas externas.

**Figma de referência:** [GitHub Blog — Community](https://www.figma.com/design/Mgzx7pOX418YYYyycP4ph5/GitHub-Blog--Community---Copy---Copy-?node-id=0-1&p=f&t=rS8HKOqtwioCD8ZD-0)

## 2. Stack

| Tecnologia | Responsabilidade |
|---|---|
| React + Vite | Interface e build SPA. |
| TypeScript (`strict`) | Tipagem de componentes, modelos e serviços. |
| Tailwind CSS | Estilo, layout e responsividade. |
| Axios | Cliente HTTP e tratamento uniforme das respostas. |
| React Router | Rotas `/`, `/post/:number` e fallback 404. |
| `react-markdown` | Renderização do corpo Markdown das issues. |
| `remark-gfm` (recomendado) | Tabelas, listas de tarefas e extensões GitHub Flavored Markdown. |
| Vitest + React Testing Library | Testes unitários e de componentes. |

Manter a versão já instalada no projeto quando ela for compatível. Não atualizar dependências sem necessidade; verificar compatibilidade do Tailwind com a versão do Vite antes de configurar.

## 3. Configuração pública

Centralizar as informações do repositório em um único módulo, alimentado preferencialmente por:

```env
VITE_GITHUB_USERNAME=seu-usuario
VITE_GITHUB_REPO=seu-repositorio
```

Criar `.env.example` com valores de exemplo, incluir `.env` no `.gitignore` e explicar a configuração no README. Essas variáveis são públicas e não devem conter tokens, senhas ou segredos.

O código deve validar a presença de username/repo no início e apresentar erro de configuração compreensível, em vez de executar URLs inválidas.

## 4. API do GitHub

Base URL: `https://api.github.com`.

### 4.1 Perfil

`GET /users/{username}`

Campos usados: `avatar_url`, `name`, `bio`, `login`, `followers`, `html_url`. Propriedades como `name` e `bio` podem ser `null`; implementar fallback visual.

### 4.2 Listagem e busca

A busca textual usa obrigatoriamente a Search API:

`GET /search/issues?q={consulta}&sort=created&order=desc&page={page}&per_page={perPage}`

A consulta deve sempre incluir `repo:{owner}/{repo} is:issue`. Quando houver texto, normalizar espaços e adicionar o termo com codificação segura por `URLSearchParams`/parâmetros do Axios. Quando o campo estiver vazio, a consulta pode conter somente os qualificadores do repositório e `is:issue`, garantindo uma ordenação e paginação uniformes.

Resposta: `total_count`, `incomplete_results` e `items`. Cada item é uma issue. A busca precisa ser feita remotamente; não filtrar apenas uma lista previamente carregada.

Configuração sugerida: `per_page = 6` para comprovar paginação com o mínimo de 10 posts. A API deve receber `page` e `per_page` em cada requisição.

### 4.3 Alternativa aceita para listagem vazia

Também é permitido usar:

`GET /repos/{owner}/{repo}/issues?state=all&sort=created&direction=desc&page={page}&per_page={perPage}`

Essa rota pode retornar pull requests junto com issues. Nesse caso, filtrar objetos que contenham `pull_request`. Atenção: o filtro local pode fazer uma página conter menos cards; documentar como esse comportamento é tratado. A estratégia preferida é usar Search API também para a busca vazia.

### 4.4 Detalhe

`GET /repos/{owner}/{repo}/issues/{number}`

Consultar a issue individual ao entrar na rota. Não depender de o usuário ter vindo da Home. Campos relevantes: `number`, `title`, `body`, `created_at`, `comments`, `user.login`, `html_url` e metadados do autor.

### 4.5 Limites e erros

- GitHub REST API pública pode impor limites de requisição.
- Tratar status HTTP 403 e 429; verificar headers de rate limit quando disponíveis (`x-ratelimit-remaining`, `x-ratelimit-reset`, `retry-after`).
- Não executar loop de retry automático para rate limit.
- Tratar 404 como recurso não encontrado.
- Tratar falha de rede/timeout separadamente de resposta sem resultados.
- O Axios deve converter respostas em erros tipados ou discriminados que a UI consiga apresentar.
- A API pública deve funcionar sem token. Não usar token em `VITE_*` nem incluir credenciais no código.

## 5. Arquitetura e diretórios

Estrutura recomendada (adaptar ao estado real do repositório sem criar camadas desnecessárias):

```text
src/
  app/                 # roteamento e providers, se necessário
  components/
    ProfileCard/
    SearchInput/
    IssueCard/
    IssueList/
    Pagination/
    LoadingState/
    ErrorState/
  pages/
    Home/
    Post/
    NotFound/
  services/
    api.ts
    github.ts
  hooks/
    useGithubProfile.ts
    useGithubIssues.ts
    useDebounce.ts
  types/
    github.ts
  utils/
    date.ts
    markdown.ts
  config/
    github.ts
  styles/
```

Responsabilidades:

- **Pages:** composição das telas e coordenação dos hooks.
- **Components:** UI reaproveitável, recebendo dados e callbacks por Props.
- **Services:** chamadas Axios, montagem de parâmetros e normalização de erros.
- **Hooks:** estado assíncrono, busca/debounce e comportamento reutilizável.
- **Types:** interfaces e tipos de domínio/API.
- **Utils:** formatação de data e pequenos helpers puros.
- **Config:** username/repo e constantes centralizadas.

Não concentrar chamadas HTTP e toda a interface em `App.tsx`.

## 6. Modelos TypeScript

Os tipos devem refletir a API externa, incluindo campos opcionais/nulos. Exemplo orientativo (ajustar conforme os campos efetivamente usados):

```ts
export interface GitHubUser {
  login: string;
  avatar_url: string;
  html_url: string;
  name: string | null;
  bio: string | null;
  followers: number;
}

export interface GitHubIssueUser {
  login: string;
  avatar_url: string;
  html_url: string;
}

export interface GitHubIssue {
  number: number;
  title: string;
  body: string | null;
  created_at: string;
  comments: number;
  html_url: string;
  user: GitHubIssueUser;
  pull_request?: { url: string };
}

export interface GitHubSearchResponse<T> {
  total_count: number;
  incomplete_results: boolean;
  items: T[];
}
```

Não usar `any`. Se o formato variar, validar campos opcionais e evitar assumir que `body`, `name` ou `bio` sempre existem.

## 7. Serviços e hooks

### Serviço Axios

- Criar instância Axios com `baseURL: https://api.github.com` e timeout razoável.
- Implementar funções separadas para obter perfil, listar/pesquisar issues e obter issue por número.
- Passar `signal` para cancelamento quando suportado.
- Usar parâmetros do Axios (`params`) ou `URLSearchParams`, nunca interpolar uma consulta sem codificação.
- Normalizar erros por status e headers úteis.

### Hooks

- Hook de perfil: `loading`, `data`, `error`, `retry`.
- Hook de issues: `items`, `totalCount`, `page`, `perPage`, `loading`, `error`, `retry` e mudança de página/consulta.
- Hook de debounce: atraso entre 400 e 600 ms.
- Ao alterar a busca, voltar à página 1.
- Cancelar requisições anteriores e/ou garantir por identificador que apenas a última resposta válida atualize a UI.
- Não disparar chamadas em cascata sem necessidade.

## 8. Rotas

- `/`: Home com perfil, busca, lista e paginação.
- `/post/:number`: detalhe que lê `number` da URL e busca a issue individual.
- `*`: página 404 com retorno à Home.

Usar `Link`/`useNavigate` do React Router. A navegação interna não deve causar reload de documento. Garantir fallback de SPA no serviço de deploy para que uma URL direta `/post/123` sirva o `index.html`.

## 9. Interface e Markdown

- Reproduzir a hierarquia, cores, tipografia, espaçamentos, elementos e composição do Figma.
- Criar identidade coerente entre Home e detalhe.
- Ajustar breakpoints para aproximadamente 375/390 px, 768 px e 1280/1440 px.
- Data relativa em português.
- Resumo de issue curto e legível; remover/normalizar Markdown para o card sem despejar blocos longos de texto cru.
- No detalhe, usar `react-markdown`; considerar `remark-gfm`.
- Não habilitar HTML arbitrário inseguro sem sanitização. Links externos devem ser renderizados com atributos seguros.
- Conteúdo `null`/vazio deve apresentar estado adequado.

## 10. Componentes mínimos

Criar componentes equivalentes a:

- `ProfileCard`
- `SearchInput`
- `IssueCard`
- `IssueList`
- `Pagination`
- `LoadingState`
- `ErrorState`

Cada componente deve ter Props tipadas e responsabilidade clara. Componentes menores adicionais são aceitáveis quando melhorarem legibilidade.

## 11. Acessibilidade

- Label associado ao campo de busca.
- Botões e links com nomes compreensíveis para leitores de tela.
- Foco visível e ordem de tabulação lógica.
- Contraste adequado entre texto, fundo, bordas e estados.
- Texto alternativo útil no avatar.
- Estados de loading/erro anunciáveis quando apropriado (`aria-live`, `role="status"`/`alert`).
- Botões de paginação indisponíveis realmente desabilitados.
- Não usar apenas cor para comunicar estado.

## 12. Testes

Cobrir no mínimo três grupos verificáveis:

1. **Busca e paginação:** consulta chama o serviço com termo/repositório/`is:issue`, debounce funciona e página muda com `page` real.
2. **Detalhe:** rota `/post/:number` requisita a issue correspondente e renderiza Markdown.
3. **Falhas:** loading termina corretamente em erro; 404, rate limit e erro de rede produzem mensagens distintas e retry funciona.

Usar Vitest e React Testing Library, mockando os serviços HTTP sem chamar a API real nos testes automatizados. Executar lint, typecheck, testes e build conforme scripts configurados.

## 13. Decisões de implementação e rastreabilidade

| Decisão | Requisito relacionado |
|---|---|
| API pública do GitHub como fonte única | RF-01, RF-03, RN-01, RN-02 |
| Busca remota sempre com `is:issue` | RF-05, RN-03, RN-06 |
| Search API como estratégia preferencial também para busca vazia | RF-04, RF-07, RN-04, RN-05 |
| `per_page = 6` e `page` remoto | RF-07, RN-05 |
| Axios isolado em `services/` | RF-01, RF-05, RF-10 |
| Hook próprio para consulta/debounce | RF-06, RF-13 |
| Rota de detalhe consulta API individualmente | RF-09, RF-10 |
| Markdown por `react-markdown` | RF-11, RN-07 |
| Erros tipados e rate limit reconhecido | RF-13, RF-14, RN-08 |
| Configuração pública centralizada sem token | RN-09, RN-10 |
| Tailwind com breakpoints e foco acessível | RF-15, RF-16 |

## 14. Referências

- [GitHub REST API](https://docs.github.com/en/rest)
- [GitHub Users API](https://docs.github.com/en/rest/users/users#get-a-user)
- [GitHub Search issues and pull requests](https://docs.github.com/en/rest/search/search#search-issues-and-pull-requests)
- [GitHub Issues API](https://docs.github.com/en/rest/issues/issues#list-repository-issues)
- [GitHub rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)
- [React](https://react.dev/)
- [React Router](https://reactrouter.com/)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Axios](https://axios-http.com/docs/intro)
- [react-markdown](https://github.com/remarkjs/react-markdown)
- [OpenCode](https://opencode.ai/docs/)
- [Figma — GitHub Blog Community](https://www.figma.com/design/Mgzx7pOX418YYYyycP4ph5/GitHub-Blog--Community---Copy---Copy-?node-id=0-1&p=f&t=rS8HKOqtwioCD8ZD-0)
