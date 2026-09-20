import type { Certification, Education } from '@/types'

export const education = [
  {
    id: 'ficr-ads',
    institution: 'Faculdade Católica Imaculada Conceição do Recife (FICR)',
    degree: {
      'pt-BR': 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      en: 'Associate degree in Systems Analysis and Development',
    },
    location: 'Recife, PE',
    period: { start: '2025-03', end: '2027-06' },
    status: 'in-progress',
  },
] as const satisfies readonly Education[]

export const certifications = [
  {
    id: 'ficr-growup',
    name: 'Ciclo GrowUp',
    issuer: 'FICR',
    topics: {
      'pt-BR': ['Rotas e HTTP', 'Fundamentos do Node.js', 'Flask: primeiro framework'],
      en: ['Routing and HTTP', 'Node.js fundamentals', 'Flask: first framework'],
    },
  },
  {
    id: 'ficr-riseup',
    name: 'RiseUp',
    issuer: 'FICR',
    topics: {
      'pt-BR': ['Fundamentos', 'Primeiro projeto com tooling', 'Avançando nos fundamentos'],
      en: ['Fundamentals', 'First project with tooling', 'Advancing the fundamentals'],
    },
  },
] as const satisfies readonly Certification[]
