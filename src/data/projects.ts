import type { Project } from '@/types'
import type { ExperienceId } from './experience'

/**
 * Ordered by relevance to the "developer who works with data" positioning.
 * Each outcome states a real, checkable fact — no invented numbers.
 *
 * Order matters beyond the page: the résumé picks from the top of this list.
 */
type TypedProject = Omit<Project, 'experienceId'> & { readonly experienceId: ExperienceId | null }
export const projects = [
  {
    id: 'projeto-transformacao',
    title: 'Projeto Transformação',
    tagline: {
      'pt-BR': 'App de doações, eventos e pedidos de ajuda para um projeto social — com painel de moderação para a coordenação.',
      en: 'A donations, events and help-requests app for a social project — with a moderation panel for the coordinator.',
    },
    category: 'mobile',
    status: 'active',
    period: { start: '2026-09', end: null },
    role: null,
    problem: {
      'pt-BR':
        'Um projeto social precisava de um app onde a comunidade visse eventos, oferecesse e pedisse itens, doasse em dinheiro por PIX e pedisse ajuda — e onde a administradora moderasse tudo sozinha, sem equipe técnica nem servidor próprio para manter. Dois limites desde o começo: o público tinha que navegar sem criar conta, e quem pede ajuda não podia ficar exposto.',
      en: 'A social project needed an app where the community could see events, offer and request items, donate money via PIX and ask for help — and where the coordinator could moderate everything alone, with no technical team and no server to maintain. Two constraints from the start: the public had to browse without creating an account, and people asking for help could not be exposed.',
    },
    approach: {
      'pt-BR':
        'App em Flutter falando direto com o Supabase pela chave pública — então quem protege os dados é o banco, não o app: 16 migrations de RLS e permissões por coluna, mais uma revisão dedicada das políticas. Conteúdo enviado pelo público nasce pendente e só aparece depois que a administradora aprova, pelo painel dentro do próprio app. As telas recebem os serviços pelo construtor, o que permite testá-las com fakes e sem rede. O app não processa pagamento: o PIX é pago no banco e confirmado à mão. CI no GitHub Actions roda análise e testes a cada push, e a release Android sai por workflow.',
      en: 'A Flutter app talking straight to Supabase with the publishable key — so the database protects the data, not the app: 16 RLS and column-permission migrations, plus a dedicated review of the policies. Anything the public submits starts out pending and only shows up once the coordinator approves it, through a panel inside the app itself. Screens receive their services through the constructor, which makes them testable with fakes and no network. The app does not process payments: PIX is paid at the bank and confirmed by hand. GitHub Actions CI runs analysis and tests on every push, and the Android release ships from a workflow.',
    },
    stack: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'RLS', 'SQL', 'GitHub Actions'],
    outcome: {
      'pt-BR':
        'Demo Android publicada (v1.0.0, build 9) com contas, doações e pedidos reais, e página própria explicando a instalação fora da Play Store. O aprendizado que levo: como o app roda no celular de quem usa e conversa direto com o banco, a autorização tem que morar no banco — nenhuma tela pode ser confiável, e cada permissão nova vira migration revisada em vez de um `if` no cliente.',
      en: 'Android demo published (v1.0.0, build 9) with real accounts, donations and requests, plus its own page explaining installation outside the Play Store. The lesson I keep: since the app runs on the user\'s phone and talks straight to the database, authorisation has to live in the database — no screen can be trusted, and every new permission becomes a reviewed migration instead of an `if` in the client.',
    },
    links: {
      repo: null,
      demo: 'https://pedromenes.github.io/projeto-transformacao-demo/',
    },
    demoNote: {
      'pt-BR': 'a demo é um APK para Android, com a instalação explicada na página; o código é privado porque o app guarda dados de pessoas reais',
      en: 'the demo is an Android APK, with installation explained on the page; the code is private because the app holds real people\'s data',
    },
    experienceId: 'projeto-transformacao-voluntario',
    privateCode: true,
    featured: true,
    image: null,
  },
  {
    id: 'media-compose-dashboard',
    title: 'Media Compose Dashboard',
    tagline: {
      'pt-BR': 'Monitoramento e previsão de conclusão para ilhas de edição da Globo NE — squad da residência do Porto Digital.',
      en: 'Monitoring and completion forecasting for Globo NE editing suites — Porto Digital residency squad.',
    },
    category: 'data',
    status: 'active',
    period: { start: '2026-08', end: null },
    role: {
      'pt-BR':
        'Dados e IA + DevOps/Docs num squad de residência: schema do PostgreSQL e tabela de edições, serviço de previsão com scikit-learn, Docker Compose e scripts de subida, CI de commits semânticos e a documentação técnica do projeto.',
      en: 'Data & AI + DevOps/Docs in a residency squad: PostgreSQL schema and the editing-sessions table, the scikit-learn forecasting service, Docker Compose and startup scripts, semantic-commit CI and the technical documentation.',
    },
    problem: {
      'pt-BR':
        'Gestores de ilhas de edição (Avid Media Composer) não sabiam quem estava editando o quê, nem quando cada trabalho terminaria — a produtividade era acompanhada em planilha manual. Qualquer solução tinha que ser invisível para o editor: nenhum botão a mais, nenhuma interrupção do fluxo criativo.',
      en: 'Managers of editing suites (Avid Media Composer) did not know who was editing what, nor when each job would be done — productivity was tracked in a manual spreadsheet. Any solution had to be invisible to the editor: no extra button, no interruption of the creative flow.',
    },
    approach: {
      'pt-BR':
        'Um agente Python com Watchdog observa a pasta de projetos do Avid e infere editor, projeto e ilha pelo nome da pasta. Cada save vira um POST para a API Flask, que grava o estado do momento no Redis e enfileira o evento; um worker ETL consome a fila e persiste usuários, projetos, eventos e edições no PostgreSQL. Um serviço separado treina uma regressão linear (scikit-learn) por editor sobre as edições concluídas — mínimo de dez amostras, senão cai para um modelo global e, por fim, para uma heurística por tamanho de arquivo — e devolve a previsão de término que o dashboard Next.js exibe. Tudo sobe com um único ./start.sh via Docker Compose.',
      en: 'A Python agent using Watchdog observes the Avid project folder and infers editor, project and suite from the folder name. Each save becomes a POST to the Flask API, which stores the live state in Redis and queues the event; an ETL worker drains the queue and persists users, projects, events and editing sessions in PostgreSQL. A separate service trains a per-editor linear regression (scikit-learn) on completed sessions — at least ten samples, otherwise a global model, and finally a file-size heuristic — and returns the completion forecast the Next.js dashboard displays. Everything starts with a single ./start.sh through Docker Compose.',
    },
    stack: ['Python', 'PostgreSQL', 'Redis', 'scikit-learn', 'pandas', 'Flask', 'Docker Compose', 'GitHub Actions', 'Next.js'],
    outcome: {
      'pt-BR':
        'Pipeline funcionando de ponta a ponta — do save no Avid à previsão na tela — sem que o editor faça nada. A decisão que mais valeu: a ingestão de eventos nunca depende da IA; se o serviço de previsão estiver fora ou sem histórico, o evento é gravado do mesmo jeito e a previsão simplesmente não aparece. Próximo passo é calcular as métricas históricas do dashboard direto do PostgreSQL.',
      en: 'End-to-end pipeline working — from the save in Avid to the forecast on screen — with zero effort from the editor. The decision that paid off most: event ingestion never depends on the AI; if the forecasting service is down or has no history, the event is stored anyway and the forecast simply does not show. Next step is computing the dashboard historical metrics straight from PostgreSQL.',
    },
    links: { repo: null, demo: null },
    demoNote: null,
    experienceId: 'globo-porto-digital',
    privateCode: true,
    featured: true,
    image: null,
  },
  {
    id: 'madruga',
    title: 'Madruga',
    tagline: {
      'pt-BR': 'Assistente de voz 100% local, sem API paga e sem internet depois do setup.',
      en: 'A 100% local voice assistant — no paid API, no internet after setup.',
    },
    category: 'ai',
    status: 'active',
    period: { start: '2026-09', end: null },
    role: null,
    problem: {
      'pt-BR':
        'Assistentes de voz mandam seu áudio pra nuvem e cobram por chamada. Eu queria um que rodasse inteiro na minha máquina, em português, com resposta rápida o bastante pra conversa — e que fizesse coisas úteis no Windows (abrir programas, controlar o Spotify, ajustar volume) sem roubar o foco de um jogo em tela cheia.',
      en: 'Voice assistants ship your audio to the cloud and charge per call. I wanted one that ran entirely on my machine, in Portuguese, fast enough for conversation — and that did useful things on Windows (launch apps, control Spotify, adjust volume) without stealing focus from a fullscreen game.',
    },
    approach: {
      'pt-BR':
        'Pipeline em Python: wake word (openWakeWord com um modelo treinado localmente a partir de áudio sintético) → VAD Silero → transcrição com whisper.cpp na GPU via Vulkan → LLM llama3.1:8b no Ollama com histórico em SQLite → TTS Kokoro com streaming por frase. Os comandos do sistema usam UI Automation e o mixer de áudio do Windows (pycaw) em vez de simular teclado, então nada tira o foco da janela ativa. Cada etapa tem uma reserva em CPU caso a GPU não esteja disponível.',
      en: 'A Python pipeline: wake word (openWakeWord with a model trained locally from synthetic audio) → Silero VAD → transcription with whisper.cpp on the GPU via Vulkan → llama3.1:8b on Ollama with SQLite-backed history → Kokoro TTS streamed sentence by sentence. System commands go through UI Automation and the Windows audio mixer (pycaw) instead of faking keystrokes, so nothing steals focus from the active window. Every stage has a CPU fallback when the GPU is unavailable.',
    },
    stack: ['Python', 'whisper.cpp', 'Ollama', 'Kokoro', 'openWakeWord', 'SQLite', 'UI Automation'],
    outcome: {
      'pt-BR':
        'Funciona offline num Ryzen 5700G + RX 9060 XT. O maior aprendizado foi de latência percebida: transmitir o TTS por frase derrubou a espera da primeira resposta pra ~1–2 s, e o LLM na GPU (Vulkan, já que o ROCm não cobre RDNA4 no Windows) foi de ~5–8 pra 40+ tokens/s.',
      en: 'Runs offline on a Ryzen 5700G + RX 9060 XT. The biggest lesson was about perceived latency: streaming TTS per sentence cut the wait for the first reply to ~1–2 s, and running the LLM on the GPU (Vulkan, since ROCm does not cover RDNA4 on Windows) went from ~5–8 to 40+ tokens/s.',
    },
    links: { repo: null, demo: null },
    demoNote: null,
    experienceId: null,
    privateCode: false,
    featured: true,
    image: null,
  },
  {
    id: 'animedex',
    title: 'AnimeDex',
    tagline: {
      'pt-BR': 'Dashboard de acompanhamento de animes com estatísticas por perfil.',
      en: 'An anime tracking dashboard with per-profile statistics.',
    },
    category: 'data',
    status: 'active',
    period: { start: '2026-05', end: null },
    role: null,
    problem: {
      'pt-BR':
        'Rastreadores de anime existentes são genéricos e em inglês. Eu queria um painel meu, com vários perfis, sinopses em português e — principalmente — estatísticas que respondessem "quantas horas eu assisti, o que eu mais vejo, como minhas notas se distribuem".',
      en: 'Existing anime trackers are generic and English-only. I wanted my own board, with multiple profiles, Portuguese synopses and — above all — statistics that answered "how many hours have I watched, what do I watch most, how are my ratings distributed".',
    },
    approach: {
      'pt-BR':
        'SPA em JavaScript puro servida por um Express que expõe uma API REST com autenticação por sessão. Dados vêm da Jikan API (MyAnimeList), são traduzidos e persistidos em Turso (libSQL) em produção ou JSON local em desenvolvimento. A camada de estatísticas agrega horas assistidas, distribuição por status e gênero, histograma de notas, atividade mensal e top 5 — tudo calculado a partir do registro por episódio.',
      en: 'A vanilla JavaScript SPA served by an Express app exposing a session-authenticated REST API. Data comes from the Jikan API (MyAnimeList), gets translated and persisted to Turso (libSQL) in production or a local JSON in development. The statistics layer aggregates hours watched, distribution by status and genre, a ratings histogram, monthly activity and a top 5 — all computed from per-episode records.',
    },
    stack: ['JavaScript', 'Node.js', 'Express', 'Turso / libSQL', 'Jikan API', 'Render'],
    outcome: {
      'pt-BR':
        'Em uso diário, com deploy contínuo no Render. Registrar por episódio (e não só "assistindo/completo") foi a decisão que fez as estatísticas ficarem interessantes — o custo foi ter que desenhar a agregação com cuidado pra não recalcular tudo a cada render.',
      en: 'In daily use, continuously deployed on Render. Recording per episode (rather than just "watching/completed") was the decision that made the statistics interesting — the cost was having to design the aggregation carefully so the whole thing is not recomputed on every render.',
    },
    links: { repo: 'https://github.com/PedroMenes/Animedex', demo: 'https://animedex-89si.onrender.com/' },
    demoNote: {
      'pt-BR': 'hospedado no plano grátis do Render — o primeiro acesso pode levar até um minuto para acordar',
      en: 'hosted on the Render free tier — the first visit can take up to a minute to wake up',
    },
    experienceId: null,
    privateCode: false,
    featured: true,
    image: null,
  },
  {
    id: 'dashboard-financeiro',
    title: 'Dashboard Financeiro',
    tagline: {
      'pt-BR': 'Controle financeiro pessoal com modelagem relacional e relatórios por período.',
      en: 'Personal finance tracker with relational modelling and period reports.',
    },
    category: 'data',
    status: 'completed',
    period: { start: '2026-06', end: '2026-06' },
    role: null,
    problem: {
      'pt-BR':
        'Planilhas de gastos quebram assim que aparecem categorias com limite, metas com depósitos e lançamentos recorrentes. Precisava de um modelo de dados que aguentasse isso e de relatórios que comparassem meses sem eu montar a query na mão toda vez.',
      en: 'Expense spreadsheets break as soon as you add category limits, goals with deposits and recurring entries. I needed a data model that could hold all that, and reports comparing months without hand-writing the query every time.',
    },
    approach: {
      'pt-BR':
        'PHP 8 + MySQL com PDO. Cinco tabelas (usuários, categorias, transações, metas, recorrências) com chaves estrangeiras e políticas de exclusão pensadas: apagar um usuário leva tudo junto (CASCADE), apagar uma categoria preserva as transações (SET NULL). Relatórios de 3, 6 ou 12 meses com Chart.js, alertas automáticos ao atingir 80% e 100% do limite de cada categoria. Interface temática (Evangelion) só por diversão.',
      en: 'PHP 8 + MySQL through PDO. Five tables (users, categories, transactions, goals, recurrences) with foreign keys and deliberate delete policies: deleting a user takes everything with it (CASCADE), deleting a category keeps its transactions (SET NULL). 3-, 6- or 12-month reports with Chart.js, and automatic alerts at 80% and 100% of each category limit. The themed UI (Evangelion) is just for fun.',
    },
    stack: ['PHP', 'MySQL', 'SQL', 'Bootstrap 5', 'Chart.js'],
    outcome: {
      'pt-BR':
        'CRUD completo das cinco entidades e relatórios funcionando. O aprendizado que levo: decidir ON DELETE CASCADE vs SET NULL por relação é uma decisão de produto, não só de banco — errar isso apaga histórico do usuário sem aviso.',
      en: 'Full CRUD across all five entities and working reports. The lesson I keep: choosing ON DELETE CASCADE vs SET NULL per relation is a product decision, not just a database one — get it wrong and you silently erase user history.',
    },
    links: { repo: 'https://github.com/PedroMenes/projeto_dashboard_financeiro', demo: null },
    demoNote: null,
    experienceId: null,
    privateCode: false,
    featured: true,
    image: null,
  },
  {
    id: 'workup',
    title: 'WorkUp',
    tagline: {
      'pt-BR': 'Plataforma que conecta estudantes a projetos de empresas — trabalho em equipe.',
      en: 'A platform connecting students to company projects — team project.',
    },
    category: 'web',
    status: 'completed',
    period: { start: '2025-08', end: '2025-12' },
    role: {
      'pt-BR':
        'Front-end em equipe de cinco: cadastro, edição e listagem de vagas, autenticação de estudantes e empresas, filtros de busca.',
      en: 'Front-end in a team of five: job posting creation, editing and listing, student and company authentication, search filters.',
    },
    problem: {
      'pt-BR':
        'Alunos da faculdade não tinham um lugar único pra encontrar projetos práticos de empresas, e as empresas não tinham como gerenciar candidatos. O projeto nasceu na residência do Porto Digital com a Kairos.',
      en: 'Students had no single place to find hands-on company projects, and companies had no way to manage applicants. The project came out of the Porto Digital residency with Kairos.',
    },
    approach: {
      'pt-BR':
        'React + Vite + Tailwind no front, consumindo uma API Spring Boot com JWT e MySQL. Dois perfis (aluno e empresa) com fluxos distintos: inscrição e acompanhamento de status de um lado, criação de projetos e dashboard de candidatos do outro. Deploy do front na Vercel.',
      en: 'React + Vite + Tailwind on the front, consuming a Spring Boot API with JWT and MySQL. Two roles (student and company) with distinct flows: applying and tracking status on one side, creating projects and a candidate dashboard on the other. Front-end deployed on Vercel.',
    },
    stack: ['React', 'Vite', 'Tailwind CSS', 'Axios', 'Spring Boot', 'MySQL'],
    outcome: {
      'pt-BR':
        'Plataforma no ar com os dois fluxos completos. Primeiro projeto em que trabalhei com Git em fluxo colaborativo de verdade — branches, PRs e ajustes a partir de feedback de usuários reais nos testes funcionais.',
      en: 'Live platform with both flows complete. My first project working with Git in a truly collaborative flow — branches, PRs and iterating on feedback from real users during functional testing.',
    },
    links: {
      repo: 'https://github.com/ThiagoRAlmeida2/Work-up-platafform',
      demo: 'https://work-up-platform.vercel.app/',
    },
    demoNote: null,
    experienceId: 'workup-porto-digital',
    privateCode: false,
    featured: false,
    image: null,
  },
] as const satisfies readonly TypedProject[]

export type ProjectId = (typeof projects)[number]['id']
