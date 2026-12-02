/**
 * UI strings only. Content (projects, bio, experience) lives in src/data/.
 * This file is the schema: every other locale must satisfy `Translation`
 * (same keys, any string) - a missing key fails the build.
 */
export const ptBR = {
  meta: {
    title: 'Menes — Desenvolvedor que trabalha com dados',
    description:
      'Portfólio de Pedro "Menes" Pereira, desenvolvedor em transição para dados em Recife. Projetos, habilidades, experiência e contato.',
  },
  a11y: {
    skipToContent: 'Pular para o conteúdo',
    mainNav: 'Navegação principal',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    switchToLight: 'Ativar tema claro',
    switchToDark: 'Ativar tema escuro',
    backToTop: 'Voltar ao início',
    opensInNewTab: 'abre em nova aba',
    language: 'Idioma',
  },
  common: {
    present: 'hoje',
  },
  nav: {
    projects: 'Projetos',
    skills: 'Habilidades',
    experience: 'Experiência',
    education: 'Formação',
    about: 'Sobre',
    contact: 'Contato',
  },
  hero: {
    recordLabel: 'registro',
    name: 'nome',
    location: 'local',
    focus: 'foco',
    status: 'status',
    ctaProjects: 'Ver projetos',
    ctaContact: 'Falar comigo',
    ctaResume: 'Currículo',
  },
  projects: {
    problem: 'problema',
    approach: 'abordagem',
    outcome: 'resultado',
    role: 'meu papel',
    repo: 'repositório',
    demo: 'demo',
    unpublished: 'código ainda não publicado',
    privateCode: 'código privado (projeto de cliente)',
    readMore: 'ler problema e abordagem',
    readLess: 'recolher',
    status: {
      active: 'em andamento',
      completed: 'concluído',
      wip: 'em construção',
    },
    category: {
      data: 'dados',
      ai: 'ia local',
      web: 'web',
      mobile: 'mobile',
    },
  },
  skills: {
    usedIn: 'usado em',
    studying: 'estudando',
    group: {
      data: 'dados',
      frontend: 'front-end',
      backend: 'back-end',
      tools: 'ferramentas',
    },
  },
  experience: {
    stack: 'stack',
    link: 'ver projeto',
  },
  education: {
    certifications: 'certificações',
    topics: 'conteúdos',
    status: {
      'in-progress': 'em andamento',
      completed: 'concluído',
    },
  },
  about: {
    languages: 'idiomas',
    basedIn: 'base',
  },
  contact: {
    lead: 'Vaga, projeto, dúvida sobre um repositório ou só um oi — leio e respondo tudo.',
    direct: 'canais diretos',
    email: 'e-mail',
    github: 'github',
    linkedin: 'linkedin',
    formOff: 'Formulário desligado por enquanto — o e-mail funciona.',
    form: {
      legend: 'mensagem',
      subject: 'Portfólio — mensagem de {{name}}',
      name: 'nome',
      email: 'e-mail',
      message: 'mensagem',
      required: 'obrigatório',
      submit: 'enviar',
      submitting: 'enviando…',
      success: 'Mensagem enviada. Respondo em breve.',
      sendAnother: 'enviar outra',
      failure: 'Não foi possível enviar. Tente de novo ou use o e-mail.',
      errors: {
        nameRequired: 'Diga seu nome.',
        emailRequired: 'Preciso de um e-mail pra responder.',
        emailInvalid: 'Esse e-mail não parece válido.',
        messageRequired: 'Escreva a mensagem.',
        messageShort: 'Conta um pouco mais — pelo menos {{min}} caracteres.',
      },
    },
  },
  resume: {
    title: 'Currículo — Pedro Pereira',
    print: 'Imprimir / salvar PDF',
    backToSite: 'Voltar ao site',
    summary: 'Resumo',
    stack: 'Stack',
    role: 'Papel',
    outcome: 'Resultado',
    certifications: 'Certificações',
    languages: 'Idiomas',
    site: 'Site',
    generated: 'Gerado de {{url}} · versão {{sha}} · {{date}}',
  },
  footer: {
    rights: '© {{year}} {{name}}',
    source: 'código-fonte',
    builtWith: 'Feito com React, TypeScript e Tailwind. Sem rastreadores.',
  },
} as const

/** Same shape as ptBR, with every leaf widened from its literal to `string`. */
type Widen<T> = { readonly [K in keyof T]: T[K] extends string ? string : Widen<T[K]> }

export type Translation = Widen<typeof ptBR>
