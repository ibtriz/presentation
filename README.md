# Portfólio — Beatriz

Portfólio pessoal de Beatriz, engenheira de software com experiência em Quality Engineering e foco em Backend. O site apresenta sua trajetória, competências, projetos em planejamento e formas de contato, em inglês (padrão) e português.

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

- `src/app/components/` — navegação e uma seção por componente.
- `src/app/core/i18n/translations.ts` — todo o conteúdo em inglês e português.
- `src/app/core/i18n/language.service.ts` — idioma ativo, persistência e metadados.
- `src/styles.scss` — estilos globais.
- `cypress/e2e/` — testes end-to-end.
- `.github/workflows/` — automação de CI e publicação.
