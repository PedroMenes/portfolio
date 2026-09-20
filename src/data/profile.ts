import type { Profile } from '@/types'
import { SITE_URL } from '../../site.config'

export const profile = {
  name: 'Pedro Pereira',
  displayName: 'Menes',
  handle: 'PedroMenes',
  headline: {
    'pt-BR': 'Desenvolvedor que trabalha com dados',
    en: 'Developer who works with data',
  },
  location: 'Recife, PE',
  email: 'pereiramouton@gmail.com',
  siteUrl: SITE_URL,
  links: {
    github: 'https://github.com/PedroMenes',
    linkedin: null,
    source: 'https://github.com/PedroMenes/portfolio',
  },
  focus: {
    'pt-BR': 'dados · front-end',
    en: 'data · front-end',
  },
  availability: {
    'pt-BR': 'disponível para vaga júnior em dados',
    en: 'open to a junior data role',
  },
  intro: {
    'pt-BR':
      'Construo a interface e também trato o dado que ela mostra. Vim do front-end, estou migrando para dados, e gosto do trecho do caminho onde as duas coisas se encontram: modelar bem, consultar direito e apresentar sem enrolação.',
    en: 'I build the interface and also handle the data behind it. I come from front-end, am moving into data, and like the stretch of road where the two meet: model it well, query it right, present it without fluff.',
  },
  about: {
    'pt-BR': [
      'Sou estudante de Análise e Desenvolvimento de Sistemas em Recife. Comecei em desenvolvimento web — HTML, CSS, JavaScript, React, PHP — em projetos da faculdade e da residência do Porto Digital, e foi lá que percebi que a parte que mais me prendia era o banco: o que guardar, como relacionar, o que a consulta responde.',
      'Hoje cuido da camada de dados e IA num squad da residência do Porto Digital — schema no PostgreSQL, previsão com scikit-learn e a infraestrutura em Docker de um sistema de monitoramento para a Globo NE — e uso projetos pessoais como campo de teste: um dashboard com estatísticas calculadas a partir de registros por episódio, um controle financeiro com modelagem relacional e um assistente de voz que roda inteiro na minha máquina.',
      'Procuro uma primeira oportunidade como Analista de Dados Jr — de preferência num time onde eu possa colocar a mão tanto na consulta quanto na tela que a exibe.',
    ],
    en: [
      "I'm studying Systems Analysis and Development in Recife, Brazil. I started in web development — HTML, CSS, JavaScript, React, PHP — through college projects and the Porto Digital residency, and that is where I noticed the part that held my attention was the database: what to store, how to relate it, what the query answers.",
      'Today I own the data and AI layer in a Porto Digital residency squad — PostgreSQL schema, scikit-learn forecasting and the Docker infrastructure of a monitoring system for Globo NE — and use personal projects as a test bench: a dashboard with statistics computed from per-episode records, a finance tracker with relational modelling, and a voice assistant that runs entirely on my machine.',
      "I'm looking for a first role as a Junior Data Analyst — ideally on a team where I can get my hands on both the query and the screen that displays it.",
    ],
  },
  languages: [
    { name: { 'pt-BR': 'Português', en: 'Portuguese' }, level: { 'pt-BR': 'Nativo', en: 'Native' } },
    { name: { 'pt-BR': 'Inglês', en: 'English' }, level: { 'pt-BR': 'Avançado', en: 'Advanced' } },
  ],
  formspreeId: 'xjykgypy',
} as const satisfies Profile
