import type { Experience } from '@/types'

/** Most recent first. */
export const experience = [
  {
    id: 'projeto-transformacao-voluntario',
    organization: 'Projeto Transformação',
    role: {
      'pt-BR': 'Desenvolvedor voluntário (full-stack)',
      en: 'Volunteer developer (full-stack)',
    },
    location: 'Recife, PE',
    period: { start: '2026-09', end: null },
    highlights: {
      'pt-BR': [
        'App Android em Flutter para um projeto social: doações de itens e dinheiro (PIX), eventos e pedidos de ajuda, com três perfis — visitante, usuário e administradora.',
        'Backend no Supabase: modelagem do Postgres e 16 migrations de RLS, permissões por coluna e Storage, com revisão dedicada das políticas de acesso.',
        'Fluxo de moderação ponta a ponta: o que o público publica nasce pendente e só é exibido após aprovação pelo painel da administradora, dentro do app.',
        'CI no GitHub Actions (análise estática + testes de unidade e de widget) e workflow de release do APK; Dependabot para dependências.',
        'Documentação por público: guia da administradora, arquitetura, banco de dados, implantação e release.',
      ],
      en: [
        'Android app in Flutter for a social project: item and money donations (PIX), events and help requests, with three roles — visitor, user and coordinator.',
        'Supabase backend: Postgres modelling and 16 migrations of RLS, column-level permissions and Storage, with a dedicated review of the access policies.',
        'End-to-end moderation flow: anything the public posts starts out pending and is only shown after approval through the coordinator panel inside the app.',
        'GitHub Actions CI (static analysis + unit and widget tests) and an APK release workflow; Dependabot for dependencies.',
        'Audience-specific documentation: coordinator guide, architecture, database, deployment and release.',
      ],
    },
    stack: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'SQL', 'GitHub Actions'],
    link: 'https://pedromenes.github.io/projeto-transformacao-demo/',
  },
  {
    id: 'globo-porto-digital',
    organization: 'Porto Digital / Globo NE',
    role: {
      'pt-BR': 'Dados & IA · DevOps — Media Compose Dashboard',
      en: 'Data & AI · DevOps — Media Compose Dashboard',
    },
    location: 'Recife, PE',
    period: { start: '2026-08', end: null },
    highlights: {
      'pt-BR': [
        'Modelagem do PostgreSQL (usuários, projetos, eventos, edições) e script de inicialização do schema.',
        'Serviço de previsão de conclusão com scikit-learn: regressão linear por editor, com fallback para modelo global e heurística.',
        'Orquestração com Docker Compose (Postgres, Redis, API, IA) e scripts start.sh/stop.sh para subir o ecossistema num comando.',
        'Pipeline de CI no GitHub Actions validando commits semânticos; fluxo de branches staging → main.',
        'Documentação técnica: arquitetura, rotas da API, tabelas, diretrizes de contribuição (commits semânticos, Tidy First).',
      ],
      en: [
        'PostgreSQL modelling (users, projects, events, editing sessions) and the schema initialisation script.',
        'Completion-forecast service with scikit-learn: per-editor linear regression with fallback to a global model and a heuristic.',
        'Orchestration with Docker Compose (Postgres, Redis, API, AI) and start.sh/stop.sh scripts to bring the whole system up in one command.',
        'GitHub Actions CI pipeline validating semantic commits; staging → main branch flow.',
        'Technical documentation: architecture, API routes, tables, contribution guidelines (semantic commits, Tidy First).',
      ],
    },
    stack: ['Python', 'PostgreSQL', 'Redis', 'scikit-learn', 'Docker Compose', 'GitHub Actions'],
    link: null,
  },
  {
    id: 'workup-porto-digital',
    organization: 'Porto Digital / Kairos',
    role: {
      'pt-BR': 'Desenvolvedor Front-end — WorkUp',
      en: 'Front-end Developer — WorkUp',
    },
    location: 'Recife, PE',
    period: { start: '2025-08', end: '2025-12' },
    highlights: {
      'pt-BR': [
        'Funcionalidades de cadastro, edição e visualização de vagas de estágio.',
        'Sistema de cadastro e autenticação de usuários com dois perfis: estudantes e empresas.',
        'Integração com o banco de dados para persistência de usuários e vagas.',
        'Filtros de busca por área, empresa e perfil.',
        'Testes funcionais e ajustes contínuos a partir do feedback dos usuários.',
      ],
      en: [
        'Features for creating, editing and browsing internship postings.',
        'User registration and authentication with two roles: students and companies.',
        'Database integration for persisting users and postings.',
        'Search filters by area, company and profile.',
        'Functional testing and continuous adjustments based on user feedback.',
      ],
    },
    stack: ['React', 'Vite', 'Tailwind CSS', 'Axios', 'MySQL', 'Git'],
    link: 'https://work-up-platform.vercel.app/',
  },
  {
    id: 'porto-digital-2025-1',
    organization: 'Porto Digital',
    role: {
      'pt-BR': 'Desenvolvedor Web',
      en: 'Web Developer',
    },
    location: 'Recife, PE',
    period: { start: '2025-03', end: '2025-06' },
    highlights: {
      'pt-BR': [
        'Interfaces responsivas com boa experiência em desktop e dispositivos móveis.',
        'Layouts acessíveis seguindo boas práticas de UX/UI.',
        'Front-end em HTML5, CSS3 e JavaScript, com versionamento em Git em fluxo colaborativo.',
        'Testes e correções de compatibilidade entre navegadores.',
        'Reuniões de alinhamento com stakeholders para levantamento de requisitos.',
      ],
      en: [
        'Responsive interfaces with a solid experience on desktop and mobile.',
        'Accessible layouts following UX/UI best practices.',
        'Front-end in HTML5, CSS3 and JavaScript, versioned with Git in a collaborative flow.',
        'Cross-browser testing and fixes.',
        'Alignment meetings with stakeholders to gather requirements.',
      ],
    },
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Git'],
    link: null,
  },
] as const satisfies readonly Experience[]

export type ExperienceId = (typeof experience)[number]['id']
