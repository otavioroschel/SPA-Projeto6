# GitHub Blog

Aplicação SPA que transforma um repositório público do GitHub em um blog: o perfil do proprietário é exibido na Home, as issues do repositório são as publicações e cada post possui uma página de leitura própria.

## Referência visual

[GitHub Blog — Figma Community](https://www.figma.com/design/Mgzx7pOX418YYYyycP4ph5/GitHub-Blog--Community---Copy---Copy-?node-id=0-1&p=f&t=rS8HKOqtwioCD8ZD-0)

## Stack

React, Vite, TypeScript, Tailwind CSS, Axios, React Router, `react-markdown`, Vitest e React Testing Library.

## Configuração

Crie um arquivo `.env` na raiz com:

```env
VITE_GITHUB_USERNAME=seu-usuario
VITE_GITHUB_REPO=seu-repositorio
```

Esses valores identificam o repositório público que contém as issues usadas como posts. Não coloque tokens ou segredos em variáveis `VITE_*`.

## Instalação e execução

```bash
npm install
npm run dev
```

## Scripts

Os scripts definitivos devem refletir o `package.json` do projeto. Documentar aqui os comandos reais disponíveis para desenvolvimento, lint, typecheck, testes e build após a configuração.

## Funcionalidades

- Perfil real obtido pela GitHub Users API.
- Listagem de issues públicas como posts.
- Busca remota com debounce e paginação no servidor.
- Detalhe em `/post/:number` com renderização Markdown.
- Estados de carregamento, vazio, erro, 404 e rate limit.
- Interface responsiva e acessível.

## Arquitetura

A implementação separa páginas, componentes, serviços HTTP, hooks, tipos, utilitários e configuração. Consulte `docs/TECH_SPEC.md`.

## Documentação

- `AGENTS.md`: regras para o OpenCode.
- `docs/PRD_SPEC.md`: requisitos e critérios de aceite.
- `docs/TECH_SPEC.md`: arquitetura e decisões técnicas.
- `docs/TASKS_SPEC.md`: plano e status da implementação.
- `docs/AI_USAGE.md`: evidências reais de uso da IA e validação pelo aluno.

## Publicação

Publicar como SPA estática na Vercel, Netlify ou serviço equivalente. Configurar `VITE_GITHUB_USERNAME` e `VITE_GITHUB_REPO` no ambiente de build e configurar fallback das rotas para `index.html`, garantindo acesso direto a `/post/:number`.

## Estado do projeto

Atualizar este trecho após a implementação com links reais do repositório público e da aplicação publicada, além do status de testes.
