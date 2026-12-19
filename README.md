# Sync

Página de produto sobre infraestrutura de dados, integrações e documentação.

## Como explorar

Acompanhe a sequência de rolagem, observe a prévia do produto e consulte as integrações e a seção de documentação.

## Desenvolvimento local

O projeto usa React, TypeScript e Vite. Use Node.js 22.13+ e npm. Na raiz do repositório, execute

```sh
npm ci --legacy-peer-deps
```

Inicie com `npm run dev` e abra o endereço indicado pelo terminal.

## Onde alterar

- [Estrutura da aplicação](src/App.tsx)
- [`src/components/StorySection.tsx`](src/components/StorySection.tsx)
- [Dependências e comandos](package.json)

A narrativa depende da ordem dos blocos. Depois de alterar Timeline ou ScrollSection, confira a transição até DocsSection no celular.

## Validação e publicação

Use `npm test` para rodar a suíte local. Use `npm run lint` para verificar o código. Gere a versão de produção com `npm run build`. Publique o conteúdo de `dist/`. Configure o servidor para devolver `index.html` ao abrir uma rota do aplicativo diretamente.
