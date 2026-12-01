# -*- coding: utf-8 -*-
import json
from pathlib import Path

ROOT = Path(r"c:\Users\Alexs\Desktop\alex-repos\system-design-blueprint\frontend\src\data")

def S(s): return json.dumps(s, ensure_ascii=False)
def A(items):
    return "[\n    " + ",\n    ".join(S(i) for i in items) + ",\n  ]"

modules = []

# Module 01 — heavy
modules.append({
  "id": "module-01",
  "number": 1,
  "title": "Introduction to System Design",
  "durationMinutes": 10,
  "summary": "O que é System Design, o que entrevistadores avaliam e por que memorizar diagramas não basta — o foco é raciocínio, trade-offs e contexto.",
  "learningObjectives": [
    "Explicar System Design como disciplina de raciocínio sob restrições.",
    "Distinguir requisitos funcionais, não funcionais, constraints e assumptions.",
    "Aplicar o princípio: start simple, identify bottlenecks, scale with evidence.",
    "Reconhecer overengineering e decisões sem justificativa.",
  ],
  "instructorNotes": [
    "Abrir com um exemplo ruim: 'e-commerce precisa de Kafka e Kubernetes' sem requisitos.",
    "Pedir à turma 2 requisitos funcionais e 2 não funcionais para um URL shortener.",
    "Reforçar que entrevistas internacionais valorizam comunicação em inglês técnico + clareza.",
  ],
  "sections": [
    {
      "title": "O que é System Design?",
      "content": """## O que é System Design?

System Design é a prática de **traduzir um problema de negócio em uma arquitetura** capaz de atender requisitos sob restrições reais: tempo, custo, equipe, latência, consistência, regulamentação e risco operacional.

Não se trata de desenhar o maior diagrama possível. Trata-se de responder, com clareza:

1. **O que** o sistema precisa fazer?
2. **Para quantos** usuários e com qual perfil de carga?
3. **Quão bem** precisa funcionar (latência, disponibilidade, durabilidade)?
4. **Quais trade-offs** aceitamos e por quê?

Em entrevistas e na vida real, a qualidade do raciocínio importa mais do que a "arquitetura famosa" que você memorizou de um blog.

### O que System Design **não** é

- Decorar o diagrama do Twitter de 2012.
- Empilhar buzzwords (Kafka, Service Mesh, CQRS) sem dor correspondente.
- Copiar a stack da Big Tech para um MVP de 1.000 usuários.
"""
    },
    {
      "title": "O que entrevistadores avaliam",
      "content": """## O que entrevistadores avaliam

Entrevistadores de System Design (especialmente em empresas internacionais) observam:

| Sinal | Por que importa |
|---|---|
| Clareza de requisitos | Evita resolver o problema errado |
| Estimativas de ordem de magnitude | Mostra senso de escala |
| API e modelo de dados | Conecta produto à implementação |
| Design de alto nível coerente | Visão ponta a ponta |
| Deep dive técnico | Profundidade real, não teatro |
| Trade-offs explícitos | Maturidade de engenharia |
| Comunicação estruturada | Colaboração sob pressão |

Eles **não** esperam a única arquitetura correta. Esperam um caminho justificável, hipóteses explícitas e capacidade de adaptar o design quando o entrevistador muda uma restrição.
"""
    },
    {
      "title": "Por que memorizar arquiteturas é insuficiente",
      "content": """## Por que memorizar arquiteturas é insuficiente

Arquiteturas são **respostas a contextos**. Quando o contexto muda, a resposta muda.

Exemplos:

- **1.000 DAU** com checkout simples → modular monolith + PostgreSQL pode ser excelente.
- **1.000.000 DAU** com Black Friday → cache, filas, autoscaling e proteção do primary tornam-se centrais.
- **Multi-região com ledger financeiro** → consistência, RPO/RTO e DR dominam a conversa.

Memorizar "a arquitetura do Uber" sem saber **quais problemas ela resolve** leva a:

- Overengineering precoce
- Componentes sem preconditions
- Incapacidade de reagir a follow-ups do entrevistador

> **Princípio central desta masterclass:** aprenda um *framework reutilizável*, não um diagrama único.
"""
    },
    {
      "title": "Funcionais, não funcionais, constraints e assumptions",
      "content": """## Vocabulário essencial

### Functional requirements
Comportamentos observáveis do sistema: *criar pedido*, *redirecionar URL*, *enviar mensagem*.

### Non-functional requirements (NFRs)
Qualidades: latência p99, disponibilidade 99.9%, consistência forte no pagamento, retenção de 7 anos, etc.

### Constraints
Limites externos: budget, time-to-market, stack imposta, GDPR, time de 3 engenheiros.

### Assumptions
Hipóteses que você adota quando o enunciado é ambíguo — e que deve **declarar em voz alta**:

> "I'm assuming a read/write ratio of 100:1 and that stale catalog data for 30 seconds is acceptable."

Separar **confirmado** vs **assumido** é uma das habilidades mais valorizadas em entrevista.
"""
    },
    {
      "title": "Raciocínio, trade-offs e overengineering",
      "content": """## Architectural reasoning

Bom raciocínio arquitetural segue um loop:

1. **Start simple** — o menor design que satisfaz os requisitos atuais.
2. **Identify bottlenecks** — com estimativas e access patterns.
3. **Scale based on requirements** — só a parte que dói.
4. **Justify every decision** — preconditions, alternativas e failure modes.

### Trade-offs (sempre existem)

- Consistência vs disponibilidade vs latência
- Complexidade operacional vs autonomia de times
- Custo vs headroom de capacidade
- Time-to-market vs perfeição técnica

### Overengineering

Sinais de alerta:

- Introduzir event streaming sem múltiplos consumidores ou replay
- Partir em microservices antes de boundaries estáveis
- Multi-region active-active sem RTO que justifique
- "Redis resolve tudo" sem modelo de invalidação

**Frase-guia:** *Start simple. Identify bottlenecks. Scale based on requirements. Justify every decision.*
"""
    },
  ],
})

# Module 02
modules.append({
  "id": "module-02",
  "number": 2,
  "title": "Universal Architecture Blueprint",
  "durationMinutes": 10,
  "summary": "As oito camadas universais de arquitetura como catálogo de referência — não como checklist obrigatório — e como navegar componentes com trade-offs.",
  "learningObjectives": [
    "Nomear as 8 camadas do blueprint universal.",
    "Usar o catálogo para explorar opções por categoria.",
    "Explicar que nem todo sistema precisa de todos os componentes.",
  ],
  "instructorNotes": [
    "Abrir o diagrama React Flow e clicar em 3 componentes de camadas diferentes.",
    "Perguntar: 'O que removeríamos num MVP?'",
  ],
  "sections": [
    {
      "title": "As oito camadas",
      "content": """## Universal Architecture Blueprint

O blueprint organiza o espaço de decisão em **8 camadas**:

1. **Client Layer** — web, mobile, IoT, parceiros.
2. **Edge and Network Layer** — DNS, CDN, WAF, load balancers.
3. **API and Access Layer** — API Gateway, authn/authz, rate limit.
4. **Application Layer** — monolith, modular monolith, microservices, workers, serverless.
5. **Communication Layer** — filas, streams, pub/sub, WebSockets, SSE.
6. **Performance Layer** — cache, CDN dinâmico, padrões de aceleração.
7. **Data and Storage Layer** — SQL/NoSQL, search, object storage, índices.
8. **Infrastructure and Reliability Layer** — scaling, Multi-AZ/Region, backups, observability, DR.

### Como usar em aula e na entrevista

- Trate o blueprint como **menu de opções**, não como arquitetura alvo.
- Para cada problema, percorra as camadas perguntando: *há dor aqui?*
- Ao clicar em um componente, leia **when to use / when not to use** antes de adotá-lo.
"""
    },
    {
      "title": "Catálogo interativo",
      "content": """## Catálogo interativo

Cada componente do knowledge base inclui:

- Problema que resolve
- Quando usar / quando não usar
- Vantagens e desvantagens
- Alternativas
- Perguntas típicas de entrevista
- Equivalentes AWS / Azure / GCP

**Exercício rápido:** pegue "URL Shortener" e marque quais camadas são essenciais no MVP vs quais entram só após crescimento.
"""
    },
  ],
})

# Module 03
modules.append({
  "id": "module-03",
  "number": 3,
  "title": "Requirements Gathering",
  "durationMinutes": 10,
  "summary": "Como descobrir requisitos, separar fatos de assumptions e fazer as perguntas certas (em inglês) no início da entrevista.",
  "learningObjectives": [
    "Conduzir 5 minutos de requirements gathering sem pular para o diagrama.",
    "Listar NFRs críticos: latência, disponibilidade, consistência, durabilidade.",
    "Usar perguntas em inglês com intenção clara.",
  ],
  "instructorNotes": [
    "Simular entrevistador vago: 'Design Instagram'. Forçar perguntas.",
    "Marcar no quadro: Confirmed vs Assumed.",
  ],
  "sections": [
    {
      "title": "Wizard de discovery",
      "content": """## Requirements gathering

Antes de desenhar, colete (ou assuma explicitamente):

- Problem statement e escopo
- DAU / requests por usuário / pico
- Read/write ratio e access patterns
- Latência, disponibilidade, consistência, durabilidade
- Real-time, async, arquivos, search
- Segurança, compliance, budget e geografia

### Técnica de entrevista

1. Confirme o **core use case**.
2. Corte features fora de escopo (*"For this interview, I'll exclude..."*).
3. Declare assumptions numéricas.
4. Só então avance para capacity estimation.
"""
    },
    {
      "title": "Perguntas em inglês",
      "content": """## Perguntas úteis (EN) com intenção

- *"Is this a consumer app or an internal tool?"* — muda escala e UX.
- *"What is the read/write ratio?"* — cache vs writer path.
- *"Do we need strong consistency for any workflow?"* — SQL/sagas.
- *"What is the expected peak multiplier?"* — autoscaling/filas.
- *"Any regulatory constraints on data residency?"* — multi-region.

Nunca finja certeza. Prefira: *"I'll assume X; please correct me if that's wrong."*
"""
    },
  ],
})

# Module 04
modules.append({
  "id": "module-04",
  "number": 4,
  "title": "Capacity Estimation Calculator",
  "durationMinutes": 10,
  "summary": "Estimativas determinísticas de RPS, storage, bandwidth e Little's Law — com fórmulas visíveis e assumptions explícitas.",
  "learningObjectives": [
    "Calcular Average RPS e Peak RPS a partir de DAU.",
    "Estimar crescimento de storage e impacto de replicação.",
    "Usar Little's Law para concurrent requests sem confundir com concurrent users.",
  ],
  "instructorNotes": [
    "Rodar o calculator com o cenário URL Shortener ao vivo.",
    "Alertar sobre cache hit ratio e writes que não criam registros novos.",
  ],
  "sections": [
    {
      "title": "Fórmulas centrais",
      "content": """## Capacity estimation

```text
Daily Requests = DAU × Requests Per User
Average RPS = Daily Requests / 86,400
Peak RPS = Average RPS × Peak Multiplier
Concurrent Requests ≈ RPS × Average Latency (s)
Allowed Downtime = Period × (1 - Availability)
```

### Armadilhas clássicas

- Confundir **concurrent users** com **concurrent requests**.
- Assumir que 100% das reads são cacheáveis.
- Esquecer replication factor no storage.
- Inventar throughput de instância sem base — se informar, declare a assumption.
"""
    },
    {
      "title": "Como usar na entrevista",
      "content": """## Como usar na entrevista

Faça contas de **ordem de magnitude** (10³, 10⁶), não de planilha perfeita. O objetivo é:

- Dimensionar cache vs DB
- Justificar sharding (ou não)
- Escolher entre vertical scale e filas

O calculator desta aplicação mostra a fórmula ao lado do resultado para ensinar o método, não só o número.
"""
    },
  ],
})

# Module 05
modules.append({
  "id": "module-05",
  "number": 5,
  "title": "Architecture Decision Matrix",
  "durationMinutes": 10,
  "summary": "Matriz problema→solução com preconditions, trade-offs e failure modes — antídoto a regras simplistas.",
  "learningObjectives": [
    "Buscar decisões por problema (ex.: read saturation).",
    "Ler preconditions antes de adotar a solução.",
    "Evitar mitos: 'high traffic ⇒ microservices', 'NoSQL é sempre mais rápido'.",
  ],
  "instructorNotes": [
    "Filtrar 'cache' e discutir quando NÃO usar Redis.",
    "Comparar WebSockets vs SSE na matriz.",
  ],
  "sections": [
    {
      "title": "Como ler a matriz",
      "content": """## Architecture Decision Matrix

Para cada linha você encontra:

- **Problem** e **candidate solution**
- **Why it helps**
- **Preconditions**
- **When not to use**
- **Trade-offs** e **failure modes**
- **Alternatives** e tecnologias

### Anti-regras (não ensine isto)

- High traffic always requires microservices
- NoSQL is always faster than SQL
- Every distributed system requires Kafka
- Every production app requires Kubernetes
- Redis solves all database performance problems

A matriz existe para **contextualizar**, não para automatizar cegamente.
"""
    },
  ],
})

# Module 06
modules.append({
  "id": "module-06",
  "number": 6,
  "title": "Interactive Architecture Builder",
  "durationMinutes": 15,
  "summary": "Construa diagramas React Flow com componentes tipados, conexões rotuladas e recomendações determinísticas baseadas em requisitos.",
  "learningObjectives": [
    "Montar um high-level design arrastando componentes do catálogo.",
    "Rotular edges (HTTPS, REST, Publish, etc.).",
    "Exportar/importar JSON e carregar arquiteturas pré-definidas.",
  ],
  "instructorNotes": [
    "Carregar a arquitetura 'E-commerce starter' e evoluir ao vivo.",
    "Usar presentation mode no projector.",
  ],
  "sections": [
    {
      "title": "Builder como ferramenta de raciocínio",
      "content": """## Interactive Architecture Builder

O builder não é um desenho livre sem significado: cada node carrega `componentId`, categoria e metadados educacionais.

Fluxo sugerido:

1. Carregar requisitos do módulo 03 / challenge.
2. Começar pelo caminho feliz (client → API → app → DB).
3. Adicionar cache/fila **somente** quando a dor aparecer.
4. Revisar recomendações determinísticas (componentes sugeridos vs desnecessários).
5. Exportar o JSON como artefato da aula.

Lembrete: um diagrama bonito com decisões injustificadas ainda é um diagrama fraco.
"""
    },
  ],
})

# Module 07
modules.append({
  "id": "module-07",
  "number": 7,
  "title": "Live Challenge and AI Mentor",
  "durationMinutes": 15,
  "summary": "Desafios pré-definidos (URL shortener até RAG), rounds progressivos de e-commerce e feedback com AI mentor opcional (offline-first).",
  "learningObjectives": [
    "Conduzir um challenge completo com constraints progressivos.",
    "Usar o cenário de e-commerce Round 1→6 no modo instrutor.",
    "Distinguir feedback determinístico vs feedback de AI.",
  ],
  "instructorNotes": [
    "Revelar rounds do e-commerce manualmente; não pule direto ao Round 6.",
    "Se AI estiver desligada, use hints pré-definidos.",
  ],
  "sections": [
    {
      "title": "Challenges e progressão",
      "content": """## Live Challenge

Biblioteca mínima de exercícios:

1. URL Shortener  
2. E-commerce Platform  
3. WhatsApp-like Messaging  
4. Netflix-like Streaming  
5. Uber-like Ride Sharing  
6. Banking/Payments  
7. Notification System  
8. Distributed Rate Limiter  
9. Social Media Feed  
10. AI RAG Platform  

### E-commerce progressivo (instrutor)

- Round 1: 1k DAU  
- Round 2: 1M DAU  
- Round 3: Black Friday  
- Round 4: Global  
- Round 5: overselling / duplicate payments  
- Round 6: falhas de provider + async/saga  

O aprendizado está na **evolução**, não no diagrama final.
"""
    },
  ],
})

# Module 08 — heavy
modules.append({
  "id": "module-08",
  "number": 8,
  "title": "System Design Interview Framework",
  "durationMinutes": 5,
  "summary": "Estrutura reutilizável de 45 minutos para entrevistas internacionais, com frases em inglês e deep dives orientados a risco.",
  "learningObjectives": [
    "Seguir o timing 5/5/5/10/15/5 sem se perder.",
    "Usar frases em inglês para marcar transições de fase.",
    "Escolher deep dives pelo risco do problema, não por moda.",
  ],
  "instructorNotes": [
    "Cronometrar um mock de 10 minutos só com requirements + capacity.",
    "Praticar 3 frases do banco de interview-phrases.",
  ],
  "sections": [
    {
      "title": "Estrutura de 45 minutos",
      "content": """## Framework de entrevista (45 minutos)

| Fase | Tempo | Objetivo |
|---|---|---|
| Requirements Gathering | 5 min | Escopo, NFRs, assumptions |
| Capacity Estimation | 5 min | Ordem de magnitude e bottlenecks |
| API and Data Modeling | 5 min | Contratos e entidades centrais |
| High-Level Design | 10 min | Diagrama ponta a ponta |
| Deep Dive and Scaling | 15 min | 1–2 áreas de risco |
| Trade-offs and Conclusion | 5 min | Alternativas e próximos passos |

### Como não quebrar o timing

- Se o entrevistador for vago, **faça perguntas**, não invente um Instagram completo.
- No high-level, nomeie componentes e fluxos; reserve detalhes para o deep dive.
- No deep dive, escolha o que dói: consistência de pagamento, fan-out, geo indexing, etc.
"""
    },
    {
      "title": "Scripts de comunicação em inglês",
      "content": """## Frases que organizam a conversa

**Abertura de requirements**

> "Before jumping into the architecture, I would like to clarify the functional and non-functional requirements."

**Transição após assumptions**

> "Based on these assumptions, I would start with the simplest architecture that satisfies the requirements."

**Trade-off explícito**

> "The main trade-off here is between consistency, availability, and operational complexity."

**Validação empírica**

> "I would validate this assumption through load testing and production metrics."

**Correção de curso**

> "If strong consistency is required for inventory, I would keep that path on a transactional store and isolate it from the read-heavy catalog."

Use o banco `interview-phrases` desta aplicação para praticar em voz alta.
"""
    },
    {
      "title": "Deep dive orientado a risco",
      "content": """## Escolhendo o deep dive

Pergunte: *Se esta parte falhar, o negócio quebra?*

| Domínio | Deep dive típico |
|---|---|
| E-commerce | Estoque + idempotência de pagamento |
| Chat | Fan-out, ordenação, multi-device |
| Ride sharing | Geo index + matching concurrency |
| Feed social | Celebrity problem + ranking |
| RAG | Chunking, ACL no retrieval, custo de LLM |

Finalize sempre com:

1. Limitações do design atual  
2. O que você monitoraria  
3. O que mudaria com 10x tráfego  
"""
    },
  ],
})

# Module 09 — heavy
modules.append({
  "id": "module-09",
  "number": 9,
  "title": "Final Checklist and Q&A",
  "durationMinutes": 5,
  "summary": "Checklist final de entrevista, anti-patterns e roteiro de Q&A para consolidar o framework da masterclass.",
  "learningObjectives": [
    "Aplicar o checklist completo antes de 'encerrar' um design.",
    "Exportar um cheat sheet mental (e da UI) para revisão.",
    "Identificar complexidade desnecessária no próprio diagrama.",
  ],
  "instructorNotes": [
    "Passar o checklist em voz alta no design do e-commerce Round 3.",
    "Abrir Q&A: pedir um trade-off que a turma ainda ache difícil.",
  ],
  "sections": [
    {
      "title": "Checklist final",
      "content": """## Final checklist

Antes de concluir uma entrevista ou review interno, verifique:

1. Requirements clarified  
2. Scope defined  
3. Assumptions documented  
4. Capacity estimated  
5. APIs identified  
6. Data model explained  
7. High-level architecture designed  
8. Bottlenecks identified  
9. Scaling strategy explained  
10. Consistency discussed  
11. Failure scenarios considered  
12. Security considered  
13. Observability considered  
14. Trade-offs justified  
15. Unnecessary complexity avoided  

Se algum item estiver vazio, **volte** — não "compense" com mais caixinhas no diagrama.
"""
    },
    {
      "title": "Cheat sheet de fechamento",
      "content": """## Como fechar bem (EN)

> "To summarize: we clarified scope X, estimated about Y peak RPS, proposed architecture Z, and the main trade-off is A versus B. If traffic grows 10x, I would first scale the read path with cache/replicas and protect writes with queues and idempotency."

### Perguntas boas para você mesmo

- Eu conseguiria implementar o MVP desta proposta em 4–6 semanas com um time pequeno?
- Qual componente eu removeria se o budget caísse pela metade?
- Qual falha eu ainda não modelei (provider down, poison message, AZ loss)?

### Q&A sugerido da turma

- Quando migrar de modular monolith para microservices?
- Como explicar eventual consistency para um PM?
- Qual a diferença prática entre Multi-AZ e Multi-Region?
"""
    },
    {
      "title": "Recap da masterclass",
      "content": """## Recap

Você agora tem um **blueprint reutilizável**:

1. Requirements → 2. Capacity → 3. Decisions → 4. Diagram → 5. Deep dive → 6. Trade-offs  

Ferramentas desta aplicação:

- Knowledge base (≥40 componentes)
- Calculator determinístico
- Decision matrix
- Architecture builder
- Challenges + e-commerce progressivo
- Interview phrases + checklist

**Próximo passo:** pegue um challenge, cronometre 45 minutos e grave sua narração em inglês. Revise com o checklist.
"""
    },
  ],
})

out = []
out.append("import type { LessonModule } from '../types/architecture';\n\n")
out.append("/** Nine masterclass modules — educational content in Brazilian Portuguese. */\n\n")
out.append("export const lessons: LessonModule[] = [\n")
for m in modules:
    out.append("  {\n")
    out.append(f"    id: {S(m['id'])},\n")
    out.append(f"    number: {m['number']},\n")
    out.append(f"    title: {S(m['title'])},\n")
    out.append(f"    durationMinutes: {m['durationMinutes']},\n")
    out.append(f"    summary: {S(m['summary'])},\n")
    out.append(f"    learningObjectives: {A(m['learningObjectives'])},\n")
    out.append(f"    instructorNotes: {A(m['instructorNotes'])},\n")
    out.append("    sections: [\n")
    for s in m["sections"]:
        out.append("      {\n")
        out.append(f"        title: {S(s['title'])},\n")
        out.append(f"        content: {S(s['content'])},\n")
        out.append("      },\n")
    out.append("    ],\n")
    out.append("  },\n")
out.append("];\n\n")
out.append("export const lessonsById: Record<string, LessonModule> =\n  Object.fromEntries(lessons.map((l) => [l.id, l]));\n\n")
out.append("export const lessonsSorted = [...lessons].sort((a, b) => a.number - b.number);\n")

(ROOT / "lessons.ts").write_text("".join(out), encoding="utf-8")
print(f"lessons: {len(modules)}")
