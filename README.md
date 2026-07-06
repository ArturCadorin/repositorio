# Artur Cadorin — Portfólio Pessoal

Portfólio de Artur Cadorin, Desenvolvedor Full Stack e Consultor de Inteligência Artificial.

**Site:** [arturcadorin.github.io/portifolio-pessoal](https://arturcadorin.github.io/portifolio-pessoal/)

## Stack

- [Next.js 16](https://nextjs.org/) — framework React com App Router e static export
- [TypeScript](https://www.typescriptlang.org/) — tipagem estática
- [Tailwind CSS v4](https://tailwindcss.com/) — estilização utilitária
- [Framer Motion](https://www.framer.com/motion/) — animações
- [next-intl](https://next-intl-docs.vercel.app/) — internacionalização PT/EN

## Desenvolvimento local

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Adicionar projetos

Edite o arquivo [`src/data/projects.ts`](src/data/projects.ts) e adicione um novo objeto ao array:

```ts
{
  slug: "nome-do-projeto",
  image: "/projects/nome-do-projeto.png",
  tags: ["Next.js", "Python"],
  liveUrl: "https://...",
  repoUrl: "https://github.com/...",
  title: { pt: "Título PT", en: "Title EN" },
  description: { pt: "Descrição...", en: "Description..." },
}
```

## Deploy

O deploy é automático via GitHub Actions a cada push na branch `main`. O site é publicado no branch `gh-pages`.
