import type { LessonModule } from '@/types/architecture'

/**
 * Live-class slide decks — short bullets for debate, not essays.
 * Navigate with ← → / Space during the masterclass.
 */
export const lessons: LessonModule[] = [
  {
    id: 'module-01',
    route: '/masterclass/module-01',
    number: 1,
    title: 'Introduction to System Design',
    durationMinutes: 10,
    summary: 'Raciocínio > memorização. Framework reutilizável.',
    learningObjectives: [
      'Separar requirements, constraints e assumptions',
      'Evitar overengineering',
      'Usar o princípio Start simple…',
    ],
    instructorNotes: [
      'Abra perguntando: “Qual arquitetura vocês memorizaram?”',
      'Mostre um exemplo ruim: Kafka+K8s sem requirements.',
    ],
    slides: [
      {
        title: 'O que é System Design?',
        bullets: [
          'Traduzir negócio → arquitetura sob restrições',
          'Não é copiar o diagrama do Netflix',
          'Entrevistador avalia raciocínio, não magia',
        ],
        debate: 'O que é mais importante: diagrama bonito ou assumptions claras?',
      },
      {
        title: 'O que o entrevistador olha',
        bullets: [
          'Perguntas boas antes de desenhar',
          'Estimativas de ordem de grandeza',
          'Trade-offs explícitos',
          'Capacidade de mudar o design quando o requisito muda',
        ],
        debate: 'Vocês já “travaram” porque memorizaram um diagrama?',
      },
      {
        title: 'Vocabulário rápido',
        bullets: [
          'Functional = o que o sistema faz',
          'Non-functional = quão bem (latency, availability…)',
          'Constraints = limites dados',
          'Assumptions = hipóteses que você declara em voz alta',
        ],
        say: "I'll assume a read/write ratio of 100:1 — please correct me if that's wrong.",
      },
      {
        title: 'Princípio da aula',
        bullets: [
          'Start simple',
          'Identify bottlenecks',
          'Scale based on requirements',
          'Justify every decision',
        ],
        debate: 'Quando microservices seria overengineering?',
      },
    ],
  },
  {
    id: 'module-02',
    route: '/masterclass/module-02',
    number: 2,
    title: 'Universal Architecture Blueprint',
    durationMinutes: 10,
    summary: 'Catálogo de 8 camadas — menu, não checklist.',
    learningObjectives: [
      'Nomear as 8 camadas',
      'Usar when to use / when not to use',
    ],
    instructorNotes: [
      'Clique ao vivo em CDN, Queue e Read Replica.',
      'Pergunte o que tiraríamos de um MVP.',
    ],
    slides: [
      {
        title: '8 camadas (menu de opções)',
        bullets: [
          '1 Client · 2 Edge/Network · 3 API/Access',
          '4 Application · 5 Communication · 6 Performance',
          '7 Data/Storage · 8 Infra/Reliability',
          'Não é arquitetura obrigatória',
        ],
        debate: 'Qual camada nasce primeiro num MVP?',
      },
      {
        title: 'Como usar o blueprint',
        bullets: [
          'Há dor nesta camada? → considere o componente',
          'Sem dor? → não coloque',
          'Sempre leia when not to use',
        ],
        debate: 'URL Shortener MVP: o que é essencial vs opcional?',
      },
      {
        title: 'LAB — Blueprint interativo',
        bullets: [
          'Clique nos nós',
          'Compare alternatives',
          'Pergunte: “isso resolve qual bottleneck?”',
        ],
        lab: 'blueprint',
      },
    ],
  },
  {
    id: 'module-03',
    route: '/masterclass/module-03',
    number: 3,
    title: 'Requirements Gathering',
    durationMinutes: 10,
    summary: '5 minutos de perguntas antes do diagrama.',
    learningObjectives: [
      'Não pular para o desenho',
      'Separar confirmed vs assumed',
    ],
    instructorNotes: [
      'Simule “Design Instagram” e force perguntas.',
    ],
    slides: [
      {
        title: 'Antes de desenhar',
        bullets: [
          'Core use case',
          'DAU / peak / read-write',
          'Latency · availability · consistency',
          'Realtime? Files? Search? Geo?',
        ],
        debate: 'O que acontece se você desenhar sem perguntar?',
      },
      {
        title: 'Confirmed vs Assumed',
        bullets: [
          'Confirmed = o entrevistador disse',
          'Assumed = você declarou e pode corrigir',
          'Escreva assumptions no quadro',
        ],
        say: 'For this interview, I will exclude notifications and focus on the core feed.',
      },
      {
        title: 'Perguntas em inglês',
        bullets: [
          'What is the expected DAU and peak multiplier?',
          'What is the read/write ratio?',
          'Do any workflows need strong consistency?',
          'Single-region for now, or multi-region?',
        ],
        debate: 'Qual pergunta falta na maioria das entrevistas?',
      },
      {
        title: 'LAB — Requirements Wizard',
        bullets: ['Preencha com a turma', 'Marque assumptions'],
        lab: 'requirements',
      },
    ],
  },
  {
    id: 'module-04',
    route: '/masterclass/module-04',
    number: 4,
    title: 'Capacity Estimation',
    durationMinutes: 10,
    summary: 'Ordem de grandeza com fórmulas à vista.',
    learningObjectives: [
      'Average vs Peak RPS',
      'Não confundir users com requests',
    ],
    instructorNotes: [
      'Use o cenário Black Friday e mude o peak multiplier ao vivo.',
    ],
    slides: [
      {
        title: 'Fórmulas que importam',
        bullets: [
          'Daily Req = DAU × Req/user',
          'Avg RPS = Daily / 86,400',
          'Peak RPS = Avg × Peak multiplier',
          'Concurrent ≈ RPS × latency (s)',
        ],
        debate: 'Por que average RPS sozinho engana?',
      },
      {
        title: 'Armadilhas',
        bullets: [
          'Concurrent users ≠ concurrent requests',
          'Nem toda read é cacheável',
          'Não invente throughput de instância',
          'Declare assumptions numéricas',
        ],
        say: 'Based on these assumptions, peak RPS is roughly…',
      },
      {
        title: 'LAB — Calculator',
        bullets: [
          'Carregue um cenário',
          'Mude peak / cache hit',
          'Olhe a fórmula ao lado do número',
        ],
        lab: 'calculator',
      },
    ],
  },
  {
    id: 'module-05',
    route: '/masterclass/module-05',
    number: 5,
    title: 'Decision Matrix',
    durationMinutes: 10,
    summary: 'Problema → solução candidata + trade-offs.',
    learningObjectives: [
      'Ler preconditions',
      'Matar regras simplistas',
    ],
    instructorNotes: [
      'Filtre “real-time” e compare WebSockets vs SSE.',
    ],
    slides: [
      {
        title: 'Como ler cada linha',
        bullets: [
          'Problem → candidate solution',
          'Preconditions primeiro',
          'When not to use',
          'Failure modes',
        ],
        debate: 'Alto tráfego exige microservices?',
      },
      {
        title: 'Anti-dogmas',
        bullets: [
          'NoSQL ≠ sempre mais rápido',
          'Nem todo sistema precisa de Kafka',
          'Redis não cura DB mal modelado',
          'Kubernetes ≠ requisito de produção',
        ],
        debate: 'Qual dogma a turma mais acredita?',
      },
      {
        title: 'LAB — Decision Matrix',
        bullets: ['Busque um problema real da turma', 'Leia when not to use em voz alta'],
        lab: 'matrix',
      },
    ],
  },
  {
    id: 'module-06',
    route: '/masterclass/module-06',
    number: 6,
    title: 'Architecture Builder',
    durationMinutes: 15,
    summary: 'Desenhe o caminho feliz. Só então escale.',
    learningObjectives: [
      'Montar HLD simples',
      'Justificar cada nó',
    ],
    instructorNotes: [
      'Comece Simple Web App e evolua com a turma.',
    ],
    slides: [
      {
        title: 'Fluxo de desenho',
        bullets: [
          '1. Client → API → App → DB',
          '2. Onde dói? (RPS, storage, consistency)',
          '3. Adicione 1 componente por dor',
          '4. Rotule as edges',
        ],
        debate: 'O que removeríamos se o budget caísse pela metade?',
      },
      {
        title: 'Guided vs Free',
        bullets: [
          'Guided = recomendações determinísticas',
          'Free = exploração da turma',
          'Não destruir o diagrama manual silenciosamente',
        ],
        say: 'I would start with the simplest architecture that satisfies the requirements.',
      },
      {
        title: 'LAB — Builder',
        bullets: ['Load predefined', 'Guided Mode', 'Export JSON se quiser salvar'],
        lab: 'builder',
      },
    ],
  },
  {
    id: 'module-07',
    route: '/masterclass/module-07',
    number: 7,
    title: 'Live Challenge',
    durationMinutes: 15,
    summary: 'E-commerce evolui round a round.',
    learningObjectives: [
      'Ver arquitetura mudar com requisitos',
      'Evitar pular para Round 6',
    ],
    instructorNotes: [
      'Revele um round por vez. Pause para debate.',
    ],
    slides: [
      {
        title: 'Regra do challenge',
        bullets: [
          'Não desenhe o final no Round 1',
          'Cada round adiciona pressão',
          'Aprendizado = evolução',
        ],
        debate: 'No Round 1 (1k DAU), o que é overengineering?',
      },
      {
        title: 'E-commerce — 6 rounds',
        bullets: [
          '1) 1k DAU · 2) 1M DAU',
          '3) Black Friday · 4) Global',
          '5) Overselling / duplicate payments',
          '6) Payment provider failures + async',
        ],
        debate: 'Em qual round entra fila? Em qual entra Multi-Region?',
      },
      {
        title: 'LAB — Challenges',
        bullets: [
          'Abra E-commerce',
          'Reveal next round',
          'AI Mentor é opcional (offline ok)',
        ],
        lab: 'challenges',
      },
    ],
  },
  {
    id: 'module-08',
    route: '/masterclass/module-08',
    number: 8,
    title: 'Interview Framework',
    durationMinutes: 5,
    summary: '45 minutos estruturados + frases em inglês.',
    learningObjectives: [
      'Seguir o timing',
      'Usar frases de transição',
    ],
    instructorNotes: [
      'Peça à turma repetir 2 frases em voz alta.',
    ],
    slides: [
      {
        title: 'Timing 45 min',
        bullets: [
          '5 Req · 5 Capacity · 5 API/Data',
          '10 High-level',
          '15 Deep dive',
          '5 Trade-offs',
        ],
        debate: 'Se sobrar só 20 min, o que você protege?',
      },
      {
        title: 'Frases de ouro',
        bullets: [
          'Clarify requirements before architecture',
          'Start with the simplest design',
          'Trade-off: consistency vs availability vs ops',
          'Validate with load tests + metrics',
        ],
        say: 'Before jumping into the architecture, I would like to clarify the functional and non-functional requirements.',
      },
      {
        title: 'LAB — Phrases',
        bullets: ['Pratique 3 frases', 'Cronometre uma abertura de 60s'],
        lab: 'interview',
      },
    ],
  },
  {
    id: 'module-09',
    route: '/masterclass/module-09',
    number: 9,
    title: 'Checklist & Q&A',
    durationMinutes: 5,
    summary: 'Fechamento + anti-complexity.',
    learningObjectives: [
      'Autochecar a resposta',
      'Exportar cheat sheet',
    ],
    instructorNotes: [
      'Passe o checklist em voz alta no design do Round 3.',
    ],
    slides: [
      {
        title: 'Antes de encerrar',
        bullets: [
          'Requirements + assumptions',
          'Capacity + bottlenecks',
          'Consistency + failures',
          'Observability + trade-offs',
          'Unnecessary complexity avoided',
        ],
        debate: 'Qual item a turma mais esquece?',
      },
      {
        title: 'Fechamento em inglês',
        bullets: [
          'Summarize scope, RPS, architecture',
          'State the main trade-off',
          'Say what changes at 10× traffic',
        ],
        say: 'To summarize: we clarified scope X, estimated about Y peak RPS, and the main trade-off is A versus B.',
      },
      {
        title: 'LAB — Checklist',
        bullets: ['Marque com a turma', 'Exporte o cheat sheet'],
        lab: 'checklist',
        debate: 'Última pergunta livre da plateia?',
      },
    ],
  },
]

export const lessonsById: Record<string, LessonModule> = Object.fromEntries(
  lessons.map((l) => [l.id, l]),
)

export const lessonsSorted = [...lessons].sort((a, b) => a.number - b.number)

export function getLessonById(id: string): LessonModule | undefined {
  return lessonsById[id] ?? lessons.find((l) => l.id === id)
}

export function getLessonByRoute(route: string): LessonModule | undefined {
  return lessons.find((l) => l.route === route || `/masterclass/${l.id}` === route)
}
