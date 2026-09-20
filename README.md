# pedromenes.dev.br

Portfólio pessoal de Pedro "Menes" Pereira — desenvolvedor que trabalha com dados, Recife.
Single page, bilíngue (PT-BR / EN), tema claro/escuro, com um currículo imprimível gerado
dos mesmos dados do site.

**Site:** https://pedromenes.dev.br · **Currículo:** https://pedromenes.dev.br/curriculo

## Stack

Vite 8 · React 19 · TypeScript (strict) · Tailwind CSS v4 · react-i18next · Formspree · Vercel

Sem bibliotecas de UI, animação ou ícones — o que CSS resolve, CSS resolve.

## Como rodar

```bash
npm install
npm run dev        # http://localhost:5173  (currículo em /curriculo.html)
npm run build      # tsc -b + vite build → dist/
npm run preview    # serve o build em http://localhost:4173
npm run lint       # oxlint
npm run og         # regenera public/og.png e apple-touch-icon.png (uma vez, commitados)
```

## Arquitetura

```
src/
├── data/          fonte única de conteúdo: profile, projects, skills, experience, education
├── types/         interfaces que os arquivos de data implementam
├── i18n/          SÓ strings de interface (pt-BR.ts é o schema; en.ts precisa satisfazê-lo)
├── components/
│   ├── layout/    Header (scrollspy, menu mobile), Footer
│   ├── sections/  Hero, Projects, Skills, Experience, Education, About, Contact(+Form)
│   ├── ui/        Section, Chip, Button, ExternalLink, Timeline, toggles, SkipLink
│   └── resume/    página /curriculo
├── hooks/         useTheme, useScrollSpy, useLocale
├── lib/           lógica pura: theme, locale, sections, format, contactForm, localize
├── styles/        print.css (currículo)
└── index.css      tokens de design (CSS custom properties) + mapeamento Tailwind
```

Regras que o código segue:

- **Nenhum texto de conteúdo em componente.** Conteúdo vem de `data/` (bilíngue via
  `{ 'pt-BR': …, en: … }`), strings de UI vêm de `i18n/`. Chaves de i18n são tipadas — um
  typo em `t('nav.projetcs')` não compila.
- **Cores só via tokens** (`bg-canvas`, `text-ink`, `border-line`, `text-accent`…). A paleta
  padrão do Tailwind foi desligada; um `bg-blue-500` não existe.
- **Skills apontam para projetos** (`usedIn`), type-checked contra os ids de `projects.ts`.
  Renomear um projeto sem atualizar a skill quebra o build. Skill sem projeto aparece como
  "estudando".
- **Idioma na URL** (`?lang=en`) para links compartilháveis; PT-BR é o padrão e não ganha
  parâmetro.
- **Tema** decidido antes do primeiro paint por `public/theme-init.js`; persistido em
  `localStorage`; segue o sistema enquanto o usuário não escolher.

## Editar conteúdo

Tudo está em `src/data/`. Para adicionar um projeto: novo objeto em `projects.ts`
(problema, abordagem, stack, resultado, links), depois referencie o `id` em `skills.ts`.
O site e o currículo atualizam juntos.

## Currículo

`/curriculo` é uma segunda entrada do Vite (`curriculo.html`) que renderiza `src/data/` em
formato A4. `Ctrl+P` → salvar como PDF. O rodapé traz a URL, o SHA do commit e a data do
build, então cada PDF diz de qual versão do site saiu.

## Deploy

Vercel, importando este repositório. `vercel.json` liga `cleanUrls` (serve `/curriculo`
sem `.html`), headers de segurança (CSP, nosniff, frame-ancestors) e cache imutável para
`/assets`. `sitemap.xml` é gerado no build com a data do dia. Formulário de contato via
Formspree (`profile.formspreeId`).

## Licença

Código sob MIT. Conteúdo (textos, dados de projetos e experiência) © Pedro Pereira.
