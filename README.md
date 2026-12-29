# Portfólio — Beatriz

Portfólio pessoal de Beatriz, QA Engineer com foco em experiência do cliente, decisões orientadas por dados e visão sistêmica. O site apresenta sua trajetória, competências, projetos em planejamento e formas de contato, em português e inglês.

## Tecnologias

- Angular
- TypeScript
- SCSS
- Cypress para testes end-to-end
- GitHub Actions e GitHub Pages para integração contínua e publicação

## Requisitos

- Node.js `22.22.3` ou superior
- npm

## Desenvolvimento local

Instale as dependências e inicie o servidor de desenvolvimento:

```bash
npm ci
npm start
```

Abra [http://localhost:4200](http://localhost:4200). As alterações nos arquivos da aplicação são atualizadas automaticamente pelo servidor.

## Verificações

Execute os testes end-to-end:

```bash
npm run test:e2e
```

Para abrir o Cypress em modo interativo:

```bash
npm run cy:open
```

Gere a versão de produção:

```bash
npm run build
```

Os arquivos gerados ficam em `dist/portfolio/browser`.

## Publicação

O workflow em `.github/workflows/deploy.yml` executa os testes end-to-end e o build quando há um push para `main`; em seguida, publica o site no GitHub Pages. Também é possível iniciar o workflow manualmente pela aba **Actions** do repositório.

## Estrutura

- `src/app/app.component.ts` — conteúdo principal, navegação e alternância de idioma.
- `src/styles.scss` — estilos globais.
- `cypress/e2e/` — testes end-to-end.
- `.github/workflows/` — automação de CI e publicação.
