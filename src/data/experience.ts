import type { Experience } from '@/types'

/** Most recent first. */
export const experience = [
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
