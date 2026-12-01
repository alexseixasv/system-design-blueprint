# -*- coding: utf-8 -*-
"""Generate frontend/src/data/components.ts with educational content."""
import json
from pathlib import Path

def ts_str(s: str) -> str:
    return json.dumps(s, ensure_ascii=False)

def arr(items: list[str]) -> str:
    if not items:
        return "[]"
    inner = ",\n    ".join(ts_str(i) for i in items)
    return f"[\n    {inner},\n  ]"

def cloud(aws=None, azure=None, gcp=None) -> str:
    parts = []
    if aws: parts.append(f"aws: {ts_str(aws)}")
    if azure: parts.append(f"azure: {ts_str(azure)}")
    if gcp: parts.append(f"gcp: {ts_str(gcp)}")
    if not parts:
        return ""
    return "cloudEquivalents: {\n    " + ",\n    ".join(parts) + ",\n  },\n  "

components = [
  dict(
    id="web-client", name="Web Client", category="clients", layer=1,
    summary="Aplicação web (SPA/SSR) que consome APIs via HTTPS, renderiza UX e inicia jornadas do usuário no browser.",
    problemSolved="Usuários precisam de uma interface rica e acessível sem instalar um app nativo.",
    whenToUse=[
      "Produtos orientados a browser com SEO/SSR quando necessário.",
      "Painéis administrativos e B2B web-first.",
      "Quando a distribuição via URL é uma vantagem.",
    ],
    whenNotToUse=[
      "Experiências offline-first móveis profundas (considere native/hybrid).",
      "Clientes máquina-a-máquina (use API keys/mTLS sem UI).",
    ],
    advantages=[
      "Deploy e atualização centralizados.",
      "Grande ecossistema de tooling frontend.",
      "Fácil compartilhar links e onboarding.",
    ],
    disadvantages=[
      "Restrições do browser (storage, background).",
      "Dependência de conectividade e performance de rede.",
      "Superfície de XSS/CSRF a mitigar.",
    ],
    alternatives=["Mobile Client", "Desktop app", "Partner API only"],
    interviewQuestions=[
      "SPA vs SSR: impacto em latência e SEO?",
      "Onde fica a autorização: só no client ou sempre no server?",
    ],
    cloud=("CloudFront + S3/Amplify", "Static Web Apps / Blob static", "Firebase Hosting / Cloud Storage"),
    tags=["client", "browser", "ux"],
  ),
  dict(
    id="mobile-client", name="Mobile Client", category="clients", layer=1,
    summary="Aplicativo iOS/Android que consome APIs, mantém sessão, recebe push e opera sob restrições de rede e bateria.",
    problemSolved="Usuários móveis precisam de UX nativa, push notifications e uso em redes instáveis.",
    whenToUse=[
      "Jornadas mobile-first (chat, ride sharing, banking).",
      "Necessidade de sensores, câmera, biometria, push.",
      "Requisitos offline/partial sync.",
    ],
    whenNotToUse=[
      "Ferramentas internas raras onde web responsive basta.",
      "Sem capacidade de release mobile (stores, versioning).",
    ],
    advantages=[
      "UX e performance nativas.",
      "Push e background capabilities.",
      "Integração com hardware do device.",
    ],
    disadvantages=[
      "Ciclo de release mais lento (app stores).",
      "Fragmentação de versões de app vs API.",
      "Custo de duas plataformas ou trade-offs de cross-platform.",
    ],
    alternatives=["Web Client responsivo", "PWA", "Chatbots/USSD em mercados específicos"],
    interviewQuestions=[
      "Como versionar a API para apps antigos?",
      "Como desenhar sync offline com conflitos?",
    ],
    cloud=("Amplify / Device Farm", "Xamarin/.NET MAUI + Notification Hubs", "Firebase"),
    tags=["client", "mobile", "push"],
  ),
  dict(
    id="dns", name="DNS", category="networking", layer=2,
    summary="Sistema hierárquico que resolve nomes de domínio em endereços IP, permitindo descoberta de serviços e roteamento baseado em geografia ou saúde.",
    problemSolved="Clientes precisam localizar endpoints sem hardcodar IPs e sem acoplar a uma única região ou servidor.",
    whenToUse=[
      "Expor serviços via hostname estável (api.example.com).",
      "Distribuir tráfego entre regiões com GeoDNS ou latency-based routing.",
      "Habilitar failover DNS para endpoints saudáveis.",
      "Separar ambientes (staging, prod) por registros distintos.",
    ],
    whenNotToUse=[
      "Como único mecanismo de load balancing em pico alto (TTL e cache atrasam mudanças).",
      "Para discovery interno de microservices com churn alto (use service mesh/service discovery).",
      "Quando a latência de resolução inicial for crítica e o cliente não fizer cache.",
    ],
    advantages=[
      "Abstrai infraestrutura física do cliente.",
      "Suporta estratégias de roteamento global sem mudar o app.",
      "Integra-se bem com CDN, load balancers e certificados TLS.",
    ],
    disadvantages=[
      "Propagação de TTL pode atrasar failovers.",
      "DNS spoofing e cache poisoning exigem DNSSEC e higiene operacional.",
      "Não observa saúde da aplicação em tempo real por si só.",
    ],
    alternatives=["Service Discovery (Consul, Eureka)", "Hardcoded VIP interno", "Anycast IP"],
    interviewQuestions=[
      "Como o DNS participa de um failover multi-região?",
      "Qual o impacto de TTL curto vs longo em incidentes?",
      "Diferença entre A, AAAA, CNAME e ALIAS/ANAME?",
    ],
    cloud=("Route 53", "Azure DNS / Traffic Manager", "Cloud DNS / Cloud Load Balancing"),
    tags=["edge", "networking", "discovery", "failover"],
  ),
  dict(
    id="cdn", name="CDN", category="networking", layer=2,
    summary="Rede de edge locations que armazena e serve conteúdo estático (e às vezes dinâmico) perto do usuário para reduzir latência e aliviar a origem.",
    problemSolved="Conteúdo estático ou semi-estático sofre com latência geográfica e satura a origem sob tráfego global.",
    whenToUse=[
      "Assets estáticos: JS, CSS, imagens, vídeos, documentos.",
      "APIs read-heavy com respostas cacheáveis e invalidação clara.",
      "Distribuição global com requisito de baixa latência de first byte.",
      "Proteção parcial da origem contra picos de leitura.",
    ],
    whenNotToUse=[
      "Dados altamente personalizados e não cacheáveis sem estratégia de keys.",
      "Conteúdo que muda a cada request sem TTL útil.",
      "Quando compliance exige que dados nunca saiam de uma região específica sem edge controlado.",
    ],
    advantages=[
      "Reduz latência e bandwidth na origem.",
      "Absorve picos de leitura de mídia e assets.",
      "Frequentemente inclui TLS termination e DDoS mitigation básica.",
    ],
    disadvantages=[
      "Invalidação (purge) pode ser complexa e eventualmente consistente.",
      "Cache miss stampedes podem ainda pressionar a origem.",
      "Custo cresce com egress e número de requests na edge.",
    ],
    alternatives=["Origin com Multi-Region + LB", "Object Storage com public access", "Self-hosted Varnish/Nginx cache"],
    interviewQuestions=[
      "O que você coloca no CDN vs o que fica na origem?",
      "Como invalidar cache após deploy de assets versionados?",
      "Como evitar cache de respostas autenticadas?",
    ],
    cloud=("CloudFront", "Azure CDN / Front Door", "Cloud CDN"),
    tags=["edge", "cache", "latency", "static"],
  ),
  dict(
    id="waf", name="WAF", category="security", layer=2,
    summary="Web Application Firewall que inspeciona HTTP(S) na edge ou no gateway para bloquear ataques comuns (OWASP Top 10) e tráfego malicioso.",
    problemSolved="Aplicações expostas à internet sofrem injection, XSS, bots abusivos e padrões de request anômalos.",
    whenToUse=[
      "APIs e apps públicos com superfície de ataque ampla.",
      "Compliance que exige filtering de ameaças conhecidas.",
      "Mitigação de bots e rate patterns maliciosos na borda.",
    ],
    whenNotToUse=[
      "Como substituto de validação de input e autenticação na aplicação.",
      "Tráfego interno mutual-TLS já fortemente controlado, sem ROI claro.",
      "Quando regras genéricas geram falsos positivos críticos no negócio.",
    ],
    advantages=[
      "Bloqueia classes de ataque antes da aplicação.",
      "Centraliza regras e logs de ameaça.",
      "Complementa rate limiting e bot management.",
    ],
    disadvantages=[
      "Falsos positivos podem derrubar jornadas legítimas.",
      "Não elimina necessidade de secure coding.",
      "Regras mal calibradas aumentam latência e custo operacional.",
    ],
    alternatives=["API Gateway policies", "Service mesh authz", "Reverse proxy rules customizadas"],
    interviewQuestions=[
      "Quais ameaças um WAF cobre e quais não cobre?",
      "Como equilibrar segurança e falsos positivos?",
      "WAF na edge vs no application layer: trade-offs?",
    ],
    cloud=("AWS WAF", "Azure WAF", "Cloud Armor"),
    tags=["security", "edge", "owasp", "bots"],
  ),
  dict(
    id="load-balancer", name="Load Balancer", category="networking", layer=2,
    summary="Distribui tráfego entre múltiplas instâncias saudáveis, oferecendo alta disponibilidade, horizontal scaling e health checks.",
    problemSolved="Uma única instância não sustenta volume, falhas locais ou deploys sem downtime.",
    whenToUse=[
      "Horizontal scaling de serviços stateless.",
      "Necessidade de health checks e remoção de instâncias doentes.",
      "Blue/green ou canary com weighted routing.",
      "Terminação TLS e roteamento L4/L7.",
    ],
    whenNotToUse=[
      "Serviços stateful sem sticky sessions ou redesign de estado.",
      "Carga tão baixa que um único processo bem provisionado basta (ainda pode usar LB por HA).",
      "Como substituto de backpressure e filas para picos extremos de escrita.",
    ],
    advantages=[
      "Aumenta disponibilidade e permite scale-out.",
      "Abstrai o pool de instâncias do cliente.",
      "Suporta estratégias de deploy mais seguras.",
    ],
    disadvantages=[
      "Ponto central que precisa ser altamente disponível.",
      "Sticky sessions aumentam complexidade e affinity issues.",
      "Misconfig de health checks causa flapping ou blackhole.",
    ],
    alternatives=["DNS round-robin", "Client-side load balancing", "Service mesh (Envoy)"],
    interviewQuestions=[
      "L4 vs L7 load balancing: quando usar cada um?",
      "Como o LB lida com slow start e connection draining?",
      "O que acontece se todos os targets falharem no health check?",
    ],
    cloud=("ALB / NLB / ELB", "Azure Load Balancer / App Gateway", "Cloud Load Balancing"),
    tags=["ha", "scaling", "networking", "tls"],
  ),
  dict(
    id="api-gateway", name="API Gateway", category="apis", layer=3,
    summary="Ponto de entrada unificado para APIs: roteamento, auth, rate limit, transformação, versionamento e agregação de backends.",
    problemSolved="Clientes não devem conhecer dezenas de microservices; cross-cutting concerns precisam de um lugar consistente.",
    whenToUse=[
      "Múltiplos backends/microservices atrás de uma API pública.",
      "Centralizar JWT validation, API keys e quotas.",
      "Versionamento e deprecation controlados.",
      "BFF (Backend for Frontend) leve na borda da API.",
    ],
    whenNotToUse=[
      "Monólito simples com poucos endpoints — overhead pode não valer.",
      "Como lugar para lógica de negócio complexa (vira mini-monólito).",
      "Latência ultra-baixa em que hops extras são inaceitáveis sem necessidade.",
    ],
    advantages=[
      "Padroniza segurança e observabilidade na entrada.",
      "Desacopla clientes da topologia interna.",
      "Facilita quotas, throttling e analytics de API.",
    ],
    disadvantages=[
      "Pode virar bottleneck e single point of failure se mal desenhado.",
      "Lógica demais no gateway dificulta testes e ownership.",
      "Custo e vendor lock-in em soluções gerenciadas.",
    ],
    alternatives=["Reverse Proxy (Nginx/Envoy)", "Service mesh ingress", "Direct service exposure + SDK"],
    interviewQuestions=[
      "Diferença entre API Gateway e Load Balancer?",
      "Onde você colocaria rate limiting: gateway, serviço ou ambos?",
      "Como evitar que o gateway acumule business logic?",
    ],
    cloud=("Amazon API Gateway", "Azure API Management", "Apigee / Cloud Endpoints"),
    tags=["apis", "auth", "routing", "edge"],
  ),
  dict(
    id="reverse-proxy", name="Reverse Proxy", category="networking", layer=3,
    summary="Proxy que recebe requests externos e os encaminha a servidores internos, com TLS, compressão, buffering e roteamento.",
    problemSolved="Expor servidores de aplicação diretamente aumenta risco e dificulta políticas uniformes de acesso.",
    whenToUse=[
      "Terminar TLS e servir HTTP interno.",
      "Path-based routing para apps monolíticos ou poucos serviços.",
      "Caching simples, compressão e request buffering.",
      "Proteger origem atrás de uma borda controlada.",
    ],
    whenNotToUse=[
      "Quando você precisa de políticas avançadas de API productization (prefira API Gateway).",
      "Service-to-service mesh já cobre mTLS e retries de forma mais adequada.",
    ],
    advantages=[
      "Simples, maduro e altamente performático (Nginx, Envoy, HAProxy).",
      "Centraliza TLS e headers de segurança.",
      "Útil como sidecar ou edge leve.",
    ],
    disadvantages=[
      "Configurações complexas viram débito operacional.",
      "Menos 'API management' out-of-the-box que gateways comerciais.",
    ],
    alternatives=["API Gateway", "Service mesh sidecar", "Cloud load balancer L7"],
    interviewQuestions=[
      "Reverse proxy vs forward proxy?",
      "Quando preferir Envoy/Nginx em vez de API Gateway gerenciado?",
    ],
    cloud=("CloudFront + ALB patterns", "Application Gateway", "Cloud Load Balancing / Envoy"),
    tags=["proxy", "tls", "routing"],
  ),
  dict(
    id="rate-limiter", name="Rate Limiter", category="security", layer=3,
    summary="Controla quantos requests um cliente, IP, token ou tenant pode fazer em uma janela de tempo para proteger o sistema e garantir fairness.",
    problemSolved="Clientes abusivos, bugs de retry e hot tenants podem saturar CPU, DB e filas.",
    whenToUse=[
      "APIs públicas e multi-tenant.",
      "Endpoints caros (search, LLM, reports).",
      "Proteção contra brute force em login.",
      "Enforcement de planos comerciais (quotas).",
    ],
    whenNotToUse=[
      "Tráfego interno confiável já moldado por backpressure de filas.",
      "Limites tão frouxos que não protegem nada (falso senso de segurança).",
      "Como único mecanismo anti-DDoS volumétrico (combine com edge/WAF).",
    ],
    advantages=[
      "Protege estabilidade e custo.",
      "Melhora fairness entre tenants.",
      "Força clientes a respeitar contratos de uso.",
    ],
    disadvantages=[
      "Falsos positivos em NAT compartilhado (rate por IP).",
      "Estado distribuído do contador é complexo (Redis, token bucket).",
      "Pode degradar UX se mal comunicado (headers 429).",
    ],
    alternatives=["Admission control", "Queue + worker capacity", "Autoscaling reativo (insuficiente sozinho)"],
    interviewQuestions=[
      "Token bucket vs sliding window vs fixed window?",
      "Como implementar rate limiting distribuído corretamente?",
      "Onde aplicar: edge, gateway ou serviço?",
    ],
    cloud=("API Gateway usage plans", "Azure APIM policies", "Cloud Armor / Endpoints quotas"),
    tags=["security", "quotas", "backpressure", "redis"],
  ),
  dict(
    id="authentication", name="Authentication", category="security", layer=3,
    summary="Processo de verificar identidade do usuário ou serviço (quem é você?) via senha, OAuth/OIDC, MFA, mTLS ou API keys.",
    problemSolved="Sem autenticação confiável, qualquer cliente pode se passar por outro e acessar dados.",
    whenToUse=[
      "Qualquer sistema com dados de usuário ou ações privilegiadas.",
      "Service-to-service com mTLS ou signed tokens.",
      "SSO empresarial via OIDC/SAML.",
    ],
    whenNotToUse=[
      "Endpoints públicos realmente anônimos (health, marketing estático).",
      "Reinventar crypto/auth do zero em vez de padrões (OIDC, WebAuthn).",
    ],
    advantages=[
      "Base para auditoria, autorização e non-repudiation.",
      "Padrões modernos (OIDC/JWT) integram bem com gateways.",
      "MFA reduz risco de credential stuffing.",
    ],
    disadvantages=[
      "Sessões e tokens mal geridos causam account takeover.",
      "Complexidade de refresh tokens, rotação de chaves e revocation.",
      "Latência extra se validação for sincronamente cara.",
    ],
    alternatives=["API keys simples (limitado)", "Mutual TLS only", "Network-level trust (não recomendado sozinho)"],
    interviewQuestions=[
      "Sessão server-side vs JWT: trade-offs?",
      "Como revogar tokens comprometidos?",
      "Diferença entre Authentication e Authorization?",
    ],
    cloud=("Cognito / IAM Identity Center", "Microsoft Entra ID", "Identity Platform / IAM"),
    tags=["security", "oidc", "jwt", "mfa"],
  ),
  dict(
    id="authorization", name="Authorization", category="security", layer=3,
    summary="Decide o que um principal autenticado pode fazer (RBAC, ABAC, ReBAC) sobre recursos e ações.",
    problemSolved="Identidade sozinha não impede acesso indevido a recursos de outros usuários ou operações privilegiadas.",
    whenToUse=[
      "Multi-tenant e permissões por papel/recurso.",
      "APIs com ações sensíveis (pagar, deletar, admin).",
      "Compliance e least privilege.",
    ],
    whenNotToUse=[
      "Checagens só no frontend (nunca suficiente).",
      "Modelos de permissão excessivamente granulares sem necessidade (custo cognitivo).",
    ],
    advantages=[
      "Reduz blast radius de contas comprometidas.",
      "Permite auditoria clara de decisões de acesso.",
      "Suporta evolução de papéis sem reescrever autenticação.",
    ],
    disadvantages=[
      "RBAC explosivo ou ABAC complexo demais.",
      "Inconsistência entre serviços se a policy não for centralizada.",
      "Caching de decisões pode servir permissões obsoletas.",
    ],
    alternatives=["OPA/Gatekeeper policies", "ACL por recurso", "Hardcoded role checks (só em apps minúsculos)"],
    interviewQuestions=[
      "RBAC vs ABAC vs ReBAC (ex.: Google Zanzibar)?",
      "Onde avaliar authorization: gateway, serviço ou library compartilhada?",
      "Como testar policies de autorização?",
    ],
    cloud=("IAM policies", "Azure RBAC / Entra", "IAM / Cel"),
    tags=["security", "rbac", "abac", "policies"],
  ),
  dict(
    id="monolith", name="Monolith", category="compute", layer=4,
    summary="Aplicação deployada como uma única unidade, com módulos no mesmo processo/binário e, tipicamente, um banco principal.",
    problemSolved="Equipes precisam entregar valor rápido com baixa complexidade operacional e transações locais simples.",
    whenToUse=[
      "MVP e produtos em descoberta.",
      "Time pequeno com domínio ainda instável.",
      "Forte necessidade de ACID local e deploys simples.",
    ],
    whenNotToUse=[
      "Quando scaling independente de partes é obrigatório e comprovado.",
      "Times grandes com conflitos constantes de deploy no mesmo artefato (sem modularização).",
      "Requisitos de isolamento de falha extremos entre domínios.",
    ],
    advantages=[
      "Simplicidade de desenvolvimento, tracing e transações.",
      "Menor custo operacional inicial.",
      "Refactors de domínio mais fáceis cedo no ciclo de vida.",
    ],
    disadvantages=[
      "Scale vertical ou scale-out da aplicação inteira.",
      "Risco de big ball of mud sem limites de módulo.",
      "Deploy acoplado: uma mudança afeta o release todo.",
    ],
    alternatives=["Modular Monolith", "Microservices", "Serverless por função"],
    interviewQuestions=[
      "Quando um monólito é a escolha correta em entrevista?",
      "Como evitar que o monólito vire incontrolável?",
      "Como escalar leitura em um monólito antes de fatiar serviços?",
    ],
    cloud=("Elastic Beanstalk / ECS service único", "App Service", "Cloud Run / GKE single service"),
    tags=["compute", "simplicity", "mvp"],
  ),
  dict(
    id="modular-monolith", name="Modular Monolith", category="compute", layer=4,
    summary="Monólito com boundaries claros entre módulos (APIs internas, ownership de dados), preparado para eventual extração de serviços.",
    problemSolved="Precisamos de simplicidade de deploy com disciplina de domínio e possibilidade futura de split.",
    whenToUse=[
      "Domínio crescendo, mas operação ainda unificada.",
      "Time médio que quer evitar distributed monolith prematuro.",
      "Estratégia strangler fig gradual.",
    ],
    whenNotToUse=[
      "Quando módulos já precisam de stacks, SLOs ou scaling radicalmente diferentes e imediatos.",
      "Sem disciplina de boundaries — vira monólito comum com pastas.",
    ],
    advantages=[
      "Mantém transações locais onde possível.",
      "Facilita migração futura para microservices.",
      "Melhora ownership e testabilidade por módulo.",
    ],
    disadvantages=[
      "Exige governança de arquitetura contínua.",
      "Ainda compartilha fate de deploy e runtime.",
      "Tentação de atalhos entre módulos (acoplamento oculto).",
    ],
    alternatives=["Monolith clássico", "Microservices", "Modulith frameworks"],
    interviewQuestions=[
      "Como você desenha boundaries em um modular monolith?",
      "Quando extrair o primeiro microsserviço?",
    ],
    cloud=("Mesmos do monólito, com múltiplos deploy units futuros", "App Service + containers", "Cloud Run services"),
    tags=["compute", "ddd", "boundaries"],
  ),
  dict(
    id="microservices", name="Microservices", category="compute", layer=4,
    summary="Conjunto de serviços independentemente deployáveis, geralmente com bancos próprios e comunicação via API/eventos.",
    problemSolved="Partes do sistema precisam escalar, falhar e evoluir de forma independente, com ownership por time.",
    whenToUse=[
      "Domínios maduros e equipes múltiplas.",
      "Scaling e release cadences muito diferentes.",
      "Isolamento de falha e tecnologia por bounded context.",
    ],
    whenNotToUse=[
      "Início de produto com domínio incerto (alto custo de coordenação).",
      "Time pequeno sem maturidade em observabilidade e DevOps.",
      "Quando a motivação é só 'moda' sem bottlenecks reais.",
    ],
    advantages=[
      "Deploy e scale independentes.",
      "Isolamento de falhas (se bem desenhado).",
      "Alinhamento com ownership de times (Conway).",
    ],
    disadvantages=[
      "Complexidade distribuída: latência, partial failure, consistência.",
      "Operational overhead alto (CI/CD, tracing, meshes).",
      "Risco de distributed monolith via acoplamento síncrono excessivo.",
    ],
    alternatives=["Modular Monolith", "SOA clássico", "Miniservices"],
    interviewQuestions=[
      "Como definir bounded contexts?",
      "Como lidar com transações entre serviços?",
      "Síncrono vs assíncrono entre microservices?",
    ],
    cloud=("ECS/EKS + ALB", "AKS / Container Apps", "GKE / Cloud Run"),
    tags=["compute", "distributed", "ddd"],
  ),
  dict(
    id="serverless-functions", name="Serverless Functions", category="compute", layer=4,
    summary="Funções event-driven gerenciadas com billing por execução, scaling automático e abstração de servidores.",
    problemSolved="Workloads espasmódicos ou event-driven não justificam capacidade sempre ligada.",
    whenToUse=[
      "Webhooks, image processing, glue code, cron jobs.",
      "APIs de tráfego irregular com picos curtos.",
      "Times que querem minimizar ops de servidores.",
    ],
    whenNotToUse=[
      "Latência sensível a cold starts sem provisioned concurrency.",
      "Workloads long-running acima dos limites da plataforma.",
      "Alto throughput contínuo em que VMs/containers são mais baratos.",
    ],
    advantages=[
      "Scale-to-zero e ops reduzido.",
      "Encaixa bem com eventos (S3, filas, HTTP).",
      "Acelera experimentação.",
    ],
    disadvantages=[
      "Cold starts, timeouts e limites de concorrência.",
      "Vendor lock-in e debugging distribuído.",
      "Estado local efêmero; design precisa ser stateless.",
    ],
    alternatives=["Containers always-on", "Background workers em VMs", "Managed jobs"],
    interviewQuestions=[
      "Como mitigar cold start?",
      "Quando serverless fica mais caro que containers?",
    ],
    cloud=("AWS Lambda", "Azure Functions", "Cloud Functions"),
    tags=["compute", "event-driven", "scale-to-zero"],
  ),
  dict(
    id="containers", name="Containers", category="compute", layer=4,
    summary="Empacotamento imutável da aplicação e dependências (Docker/OCI) para executar de forma consistente em qualquer host compatível.",
    problemSolved="Diffs entre dev/staging/prod e dependências conflitantes atrasam deploys e causam 'works on my machine'.",
    whenToUse=[
      "Padronizar runtime entre ambientes.",
      "Orquestração com Kubernetes/ECS/Cloud Run.",
      "Isolamento leve entre processos no mesmo host.",
    ],
    whenNotToUse=[
      "Scripts únicos sem necessidade de portabilidade.",
      "Quando a equipe não tem pipeline de imagens e security scanning.",
    ],
    advantages=[
      "Reprodutibilidade e densidade de empacotamento.",
      "Ecossistema rico de orquestração.",
      "Facilita CI/CD e rollbacks por imagem.",
    ],
    disadvantages=[
      "Complexidade de registries, bases images e CVEs.",
      "Orquestração (K8s) pode ser overkill.",
      "Networking e storage stateful exigem cuidado.",
    ],
    alternatives=["VMs", "PaaS sem containers explícitos", "Serverless"],
    interviewQuestions=[
      "Container vs VM?",
      "Como você versiona e promove imagens com segurança?",
    ],
    cloud=("ECS/EKS/Fargate", "AKS/ACI", "GKE/Cloud Run"),
    tags=["compute", "docker", "devops"],
  ),
  dict(
    id="auto-scaling", name="Auto Scaling", category="infrastructure", layer=8,
    summary="Ajusta automaticamente o número de instâncias/pods com base em métricas (CPU, RPS, lag de fila, custom metrics).",
    problemSolved="Tráfego variável torna capacity planning estático caro ou insuficiente.",
    whenToUse=[
      "Workloads elásticos com métricas confiáveis.",
      "Picos previsíveis (campanhas) e imprevisíveis.",
      "Consumers de fila com lag crescente.",
    ],
    whenNotToUse=[
      "Bottleneck em recurso não escalável (DB writer único) — scale da app não resolve.",
      "Sem warm-up: scale reativo demais chega tarde.",
      "Stateful sticky sem redesign.",
    ],
    advantages=[
      "Otimiza custo vs capacidade.",
      "Melhora resiliência a picos.",
      "Combina bem com filas para absorver spikes.",
    ],
    disadvantages=[
      "Oscilação (thrashing) com métricas ruidosas.",
      "Scale-out sem scale do data plane cria cascata de falhas.",
      "Cold instances e connection storms no DB.",
    ],
    alternatives=["Capacity fixa com headroom", "Queue-based load leveling", "Scheduled scaling"],
    interviewQuestions=[
      "Quais métricas você usa para scale?",
      "Como evitar thundering herd no banco ao escalar pods?",
    ],
    cloud=("ASG / Application Auto Scaling", "VMSS / AKS HPA", "Managed instance groups / HPA"),
    tags=["scaling", "elasticity", "sre"],
  ),
  dict(
    id="redis", name="Redis", category="caching", layer=6,
    summary="Store in-memory de baixa latência usado como cache, session store, rate limiting counters, locks e estruturas de dados avançadas.",
    problemSolved="Leituras repetidas e dados quentes no disco/DB geram latência e pressão desnecessária.",
    whenToUse=[
      "Cache de objetos quentes e sessões.",
      "Contadores de rate limit e leaderboards.",
      "Pub/Sub leve ou streams em alguns casos.",
      "Distributed locks com cuidado (Redlock debate).",
    ],
    whenNotToUse=[
      "Fonte da verdade de dados críticos sem persistência adequada.",
      "Datasets maiores que memória sem política de eviction clara.",
      "Queries relacionais complexas.",
    ],
    advantages=[
      "Latência sub-milissegundo típica.",
      "Estruturas ricas (hashes, zsets, streams).",
      "Ecossistema maduro e managed offerings.",
    ],
    disadvantages=[
      "Volatilidade e limites de memória.",
      "Operação de cluster e failover exige disciplina.",
      "Uso como DB primário sem durabilidade correta causa perda.",
    ],
    alternatives=["Memcached", "Local in-process cache", "CDN cache", "Key-value DB persistente"],
    interviewQuestions=[
      "Cache-aside vs write-through com Redis?",
      "Como lidar com cache stampede?",
      "Redis Cluster vs Sentinel?",
    ],
    cloud=("ElastiCache", "Azure Cache for Redis", "Memorystore"),
    tags=["cache", "in-memory", "sessions"],
  ),
  dict(
    id="distributed-cache", name="Distributed Cache", category="caching", layer=6,
    summary="Camada de cache compartilhada entre instâncias da aplicação para elevar hit ratio e reduzir carga no banco.",
    problemSolved="Cache local por instância tem baixa coerência e hit ratio pobre com muitos nós.",
    whenToUse=[
      "Leituras repetidas cross-instance.",
      "Dados com TTL claro e invalidação definida.",
      "Proteção do database sob read-heavy load.",
    ],
    whenNotToUse=[
      "Dados que mudam a cada milissegundo sem tolerância a stale.",
      "Sem estratégia de invalidação — vira fonte de bugs sutis.",
    ],
    advantages=[
      "Hit ratio global melhor que cache local.",
      "Reduz load no primary/replicas.",
      "Permite TTLs e políticas centralizadas.",
    ],
    disadvantages=[
      "Complexidade de coerência e stampede.",
      "Rede adiciona hop (ainda assim << DB).",
      "Hot keys podem concentrar carga em um shard.",
    ],
    alternatives=["CDN", "Local cache + sticky", "Materialized views"],
    interviewQuestions=[
      "Como escolher TTL e chaves de cache?",
      "O que é thundering herd e como mitigar?",
    ],
    cloud=("ElastiCache", "Azure Cache for Redis", "Memorystore"),
    tags=["cache", "performance", "read-heavy"],
  ),
  dict(
    id="cache-aside", name="Cache-Aside", category="caching", layer=6,
    summary="Padrão em que a aplicação lê o cache; em miss, busca no DB, popula o cache e retorna. Escrita tipicamente invalida ou atualiza o cache.",
    problemSolved="Precisamos acelerar leituras sem tornar o cache a fonte da verdade.",
    whenToUse=[
      "Read-heavy com tolerância a stale curto.",
      "Controle fino da aplicação sobre o que cachear.",
      "Modelos de dados heterogêneos.",
    ],
    whenNotToUse=[
      "Quando write-through/write-behind é mais simples para o caso.",
      "Dados com requisitos fortes de read-your-writes sem versionamento.",
    ],
    advantages=[
      "Simples de entender e implementar.",
      "Cache só guarda o que realmente é lido.",
      "Falha do cache não impede fallback ao DB.",
    ],
    disadvantages=[
      "Race conditions em miss concorrente.",
      "Invalidação correta é a parte difícil.",
      "Primeira request após expire é mais lenta.",
    ],
    alternatives=["Read-through cache", "Write-through", "Refresh-ahead"],
    interviewQuestions=[
      "Compare cache-aside com write-through.",
      "Como invalidar após updates em múltiplas réplicas?",
    ],
    cloud=("App + ElastiCache", "App + Azure Cache", "App + Memorystore"),
    tags=["pattern", "cache", "consistency"],
  ),
  dict(
    id="sql-database", name="SQL Database", category="databases", layer=7,
    summary="Banco relacional com schema, SQL, joins e transações ACID — base para invariantes de negócio fortes.",
    problemSolved="Precisamos de consistência transacional, modelagem relacional e queries ad hoc confiáveis.",
    whenToUse=[
      "Invariantes financeiros e de inventário.",
      "Dados relacionais com joins frequentes.",
      "Reporting operacional com SQL.",
    ],
    whenNotToUse=[
      "Documentos altamente variáveis sem schema estável (pode ainda funcionar com JSON).",
      "Escala de escrita extrema sem sharding/partitioning planejado.",
      "Grafos profundos como workload principal.",
    ],
    advantages=[
      "ACID e ecossistema maduro.",
      "Ferramentas de migração, BI e ORMs.",
      "Constraints protegem integridade.",
    ],
    disadvantages=[
      "Scale-out de escrita é complexo.",
      "Schema migrations exigem disciplina.",
      "Hot rows e locks sob contenção.",
    ],
    alternatives=["Document DB", "NewSQL (Cockroach/Spanner)", "Key-Value para casos simples"],
    interviewQuestions=[
      "Quando SQL ainda é a melhor escolha em alto scale?",
      "Como você usa isolation levels?",
    ],
    cloud=("RDS / Aurora", "Azure SQL / PostgreSQL", "Cloud SQL / Spanner"),
    tags=["acid", "relational", "transactions"],
  ),
  dict(
    id="document-database", name="Document Database", category="databases", layer=7,
    summary="Armazena documentos JSON/BSON flexíveis, otimizado para aggregates e evolução de schema por documento.",
    problemSolved="Modelos de dados heterogêneos e acesso por aggregate root sofrem com joins rígidos demais.",
    whenToUse=[
      "Catalogs, perfis, content management.",
      "Access patterns document-oriented claros.",
      "Evolução rápida de campos opcionais.",
    ],
    whenNotToUse=[
      "Transações multi-documento complexas como regra (varia por produto).",
      "Queries relacionais profundas frequentes.",
      "Quando constraints fortes no schema são críticas.",
    ],
    advantages=[
      "Flexibilidade de schema.",
      "Boa localidade de aggregate.",
      "Horizontal scaling natural em vários engines.",
    ],
    disadvantages=[
      "Duplicação de dados e consistência eventual entre aggregates.",
      "Modelagem errada gera documents gigantes.",
      "Joins pobres ou caros.",
    ],
    alternatives=["SQL com JSONB", "Key-Value", "Wide-column"],
    interviewQuestions=[
      "Como modelar para access patterns em MongoDB?",
      "Transações em document DB: até onde ir?",
    ],
    cloud=("DocumentDB", "Cosmos DB", "Firestore / MongoDB Atlas"),
    tags=["nosql", "json", "aggregates"],
  ),
  dict(
    id="key-value-database", name="Key-Value Database", category="databases", layer=7,
    summary="Modelo simples chave→valor com latência baixa e altíssima capacidade de scale para lookups pontuais.",
    problemSolved="Acessos por chave primária em grande volume não precisam do overhead relacional.",
    whenToUse=[
      "Sessões, feature flags, preferências.",
      "Lookups simples em escala massiva.",
      "Metadados de alto QPS.",
    ],
    whenNotToUse=[
      "Queries por atributos secundários sem índices adicionais.",
      "Relacionamentos e aggregations complexas.",
    ],
    advantages=[
      "Simplicidade e performance previsível.",
      "Fácil particionar por chave.",
      "Ótimo como building block.",
    ],
    disadvantages=[
      "Poder de query limitado.",
      "Modelagem de secondary indexes é por fora.",
      "Hot partitions por chave popular.",
    ],
    alternatives=["Redis", "Document DB", "Wide-column"],
    interviewQuestions=[
      "Como escolher a partition key?",
      "Diferença entre DynamoDB e Redis?",
    ],
    cloud=("DynamoDB", "Cosmos DB table API", "Bigtable (parcial) / Firestore"),
    tags=["nosql", "lookup", "scale"],
  ),
  dict(
    id="wide-column-database", name="Wide-Column Database", category="databases", layer=7,
    summary="Stores orientados a colunas largas/partições (Cassandra, Bigtable) otimizados para writes massivos e queries por chave de partição.",
    problemSolved="Time-series-like ou write-heavy workloads com scale horizontal e alta disponibilidade multi-datacenter.",
    whenToUse=[
      "Telemetria, inbox, eventos com access pattern conhecido.",
      "Write throughput extremo com modelos denormalizados.",
      "Multi-região com disponibilidade prioritária.",
    ],
    whenNotToUse=[
      "Ad hoc SQL analytics sem store analítico separado.",
      "Access patterns indefinidos ou joins relacionais.",
      "Forte consistência multi-row como requisito principal.",
    ],
    advantages=[
      "Scale horizontal linear para writes.",
      "Alta disponibilidade e Tunable consistency (Cassandra).",
      "Bom para séries denormalizadas.",
    ],
    disadvantages=[
      "Modelagem exige conhecer queries a priori.",
      "Reparos, tombstones e compaction são operacionais.",
      "Curva de aprendizado alta.",
    ],
    alternatives=["Time-series DB", "Key-Value", "Object storage + analytics"],
    interviewQuestions=[
      "Como modelar partition key e clustering key?",
      "Quorum consistency: trade-offs?",
    ],
    cloud=("Keyspaces / Cassandra", "Cosmos Cassandra API", "Bigtable"),
    tags=["nosql", "cassandra", "write-heavy"],
  ),
  dict(
    id="graph-database", name="Graph Database", category="databases", layer=7,
    summary="Banco otimizado para nós e arestas, permitindo traversals profundos (amizades, fraudes, recomendações).",
    problemSolved="Relacionamentos muitos-para-muitos profundos são caros e pouco naturais em SQL/NoSQL document.",
    whenToUse=[
      "Social graphs, fraud rings, knowledge graphs.",
      "Queries do tipo 'amigos de amigos' com profundidade variável.",
      "Recomendações baseadas em caminhos.",
    ],
    whenNotToUse=[
      "CRUD tabular simples sem traversals.",
      "Analytics massivo estilo warehouse (use graph + OLAP apropriado).",
    ],
    advantages=[
      "Expressividade para relacionamentos.",
      "Performance em traversals profundos.",
      "Modelagem intuitiva para redes.",
    ],
    disadvantages=[
      "Escala sharding de grafos é difícil (supernodes).",
      "Ecossistema menor que SQL.",
      "Operações transacionais variam por produto.",
    ],
    alternatives=["SQL recursivo/CTE", "Document com arrays", "Search engine graph-ish"],
    interviewQuestions=[
      "Como lidar com supernodes?",
      "Quando não vale a pena introduzir um graph DB?",
    ],
    cloud=("Neptune", "Cosmos Gremlin", "Aura / open source em GKE"),
    tags=["graph", "relationships", "traversal"],
  ),
  dict(
    id="time-series-database", name="Time-Series Database", category="databases", layer=7,
    summary="Otimizado para append de métricas/eventos temporais, compressão, downsampling e queries por intervalo de tempo.",
    problemSolved="Métricas de alta cardinalidade e retenção temporal estressam bancos gerais.",
    whenToUse=[
      "Observability metrics, IoT, finanças tick data.",
      "Dashboards com janelas e aggregations temporais.",
      "Retenção com rollups automáticos.",
    ],
    whenNotToUse=[
      "Dados transacionais de negócio como source of truth.",
      "Queries relacionais complexas entre entidades.",
    ],
    advantages=[
      "Ingestão e compressão eficientes.",
      "Funções temporais nativas.",
      "Retention policies first-class.",
    ],
    disadvantages=[
      "Updates/deletes pontuais podem ser caros.",
      "Cardinalidade explosiva de labels quebra performance.",
      "Não substitui OLTP.",
    ],
    alternatives=["Wide-column", "Prometheus + remote storage", "Warehouse"],
    interviewQuestions=[
      "Como controlar cardinalidade de labels?",
      "Downsampling vs raw retention?",
    ],
    cloud=("Timestream", "Azure Data Explorer / Monitor", "Monitoring + Bigtable / Prometheus"),
    tags=["metrics", "iot", "append"],
  ),
  dict(
    id="vector-database", name="Vector Database", category="databases", layer=7,
    summary="Armazena embeddings e executa nearest-neighbor search (ANN) para similaridade semântica em RAG e recomendações.",
    problemSolved="Busca por significado (não só keyword) em textos, imagens e áudio exige índice vetorial.",
    whenToUse=[
      "RAG para LLMs.",
      "Semantic search e deduplicação aproximada.",
      "Recomendações por similaridade de embedding.",
    ],
    whenNotToUse=[
      "Filtros exatos e keyword search puro (use search engine).",
      "Sem pipeline de embeddings confiável e versionado.",
      "Datasets minúsculos em que brute force em memória basta.",
    ],
    advantages=[
      "Recupera contexto semanticamente relevante.",
      "Integra bem com AI gateways e chunking.",
      "Filtros híbridos (metadata + vector) em produtos modernos.",
    ],
    disadvantages=[
      "Qualidade depende do modelo de embedding e chunking.",
      "ANN é aproximado: recall/latency trade-off.",
      "Reindexação após troca de modelo é cara.",
    ],
    alternatives=["pgvector em PostgreSQL", "Search engine com vetores", "Faiss in-process"],
    interviewQuestions=[
      "Como escolher dimensão, métrica e índice (HNSW/IVF)?",
      "Como manter embeddings sincronizados com a fonte?",
    ],
    cloud=("OpenSearch k-NN / MemoryDB options", "AI Search", "Vertex Matching Engine"),
    tags=["ai", "embeddings", "rag", "ann"],
  ),
  dict(
    id="read-replicas", name="Read Replicas", category="databases", layer=7,
    summary="Cópias somente leitura do banco primário que absorvem tráfego de leitura e reporting, com replicação assíncrona ou síncrona.",
    problemSolved="O primary satura em CPU/IO por leituras, enquanto escritas ainda cabem em um writer.",
    whenToUse=[
      "Read/write asymmetry alta.",
      "Relatórios e analytics leves separados do OLTP.",
      "Leitura geográfica mais próxima do usuário.",
    ],
    whenNotToUse=[
      "Quando o gargalo é escrita no primary.",
      "Leituras que exigem strong consistency imediata pós-write sem session tricks.",
      "Como substituto de cache para dados extremamente quentes e simples.",
    ],
    advantages=[
      "Scale de leitura relativamente simples.",
      "Isola reporting do caminho crítico.",
      "Melhora DR parcial (promotable replicas).",
    ],
    disadvantages=[
      "Replication lag e reads stale.",
      "Custo de storage/compute adicional.",
      "Failover e promoção exigem runbooks.",
    ],
    alternatives=["Cache distribuído", "CQRS read models", "Sharding"],
    interviewQuestions=[
      "Como lidar com read-your-writes com réplicas?",
      "Replica lag: como monitorar e alertar?",
    ],
    cloud=("RDS Read Replicas", "Azure read replicas", "Cloud SQL replicas"),
    tags=["scaling", "read-heavy", "replication"],
  ),
  dict(
    id="sharding", name="Sharding", category="databases", layer=7,
    summary="Particionamento horizontal dos dados entre múltiplos shards/nodes por uma shard key, distribuindo storage e throughput de escrita.",
    problemSolved="Um único primary não cabe mais o dataset ou o write QPS, mesmo após otimizações.",
    whenToUse=[
      "Write throughput além do vertical scaling razoável.",
      "Dataset excede limites práticos de um nó.",
      "Isolamento de tenants grandes (shard por tenant).",
    ],
    whenNotToUse=[
      "Antes de esgotar índices, cache, particionamento e CQRS mais simples.",
      "Sem shard key estável — resharding é doloroso.",
      "Queries cross-shard frequentes como caminho crítico.",
    ],
    advantages=[
      "Scale horizontal de escrita e storage.",
      "Isola hot tenants se bem desenhado.",
      "Permite growth a longo prazo.",
    ],
    disadvantages=[
      "Complexidade operacional enorme.",
      "Joins cross-shard e transações distribuídas.",
      "Hotspots se a key for ruim.",
    ],
    alternatives=["Partitioning no mesmo cluster", "Vertical scaling", "NewSQL global"],
    interviewQuestions=[
      "Como escolher shard key?",
      "Consistent hashing vs range-based sharding?",
      "Como fazer resharding com downtime mínimo?",
    ],
    cloud=("Aurora Limitless / DynamoDB partitions", "Cosmos partition keys", "Spanner / Firestore"),
    tags=["scaling", "partitioning", "write-heavy"],
  ),
  dict(
    id="partitioning", name="Partitioning", category="databases", layer=7,
    summary="Divisão lógica de uma tabela/coleção em partições (por range, lista ou hash) no mesmo cluster para gerenciar tamanho, retenção e performance.",
    problemSolved="Tabelas gigantes degradam vacuum/index maintenance, e purges por tempo ficam caros.",
    whenToUse=[
      "Tabelas append-only por tempo (logs, eventos).",
      "Retenção com drop de partições antigas.",
      "Melhorar pruning de queries por chave de partição.",
    ],
    whenNotToUse=[
      "Tabelas pequenas sem benefício mensurável.",
      "Particionar por coluna que queries não filtram (piora planos).",
    ],
    advantages=[
      "Manutenção e purge mais baratos.",
      "Query pruning quando o predicado alinha.",
      "Passo intermediário antes de sharding completo.",
    ],
    disadvantages=[
      "Planejamento de partições demais/poucas.",
      "Constraints e uniques cross-partition limitadas.",
      "Ainda compartilham recursos do cluster.",
    ],
    alternatives=["Sharding", "Arquivamento para cold storage", "TTL collections"],
    interviewQuestions=[
      "Range vs hash partitioning?",
      "Como o partitioning ajuda em retention policies?",
    ],
    cloud=("RDS/Aurora table partitioning", "Azure SQL partitions", "Cloud SQL / BigQuery partitions"),
    tags=["data-management", "retention", "performance"],
  ),
  dict(
    id="object-storage", name="Object Storage", category="storage", layer=7,
    summary="Store durável para blobs (imagens, vídeos, backups, data lake) acessados por chave, com alta durabilidade e custo eficiente.",
    problemSolved="Arquivos binários grandes não devem viver em bancos OLTP nem em discos locais de app servers.",
    whenToUse=[
      "Mídia de usuário, exports, backups, artefatos.",
      "Data lake e analytics batch.",
      "Conteúdo servido via CDN.",
    ],
    whenNotToUse=[
      "Metadados relacionais de baixa latência como primary store.",
      "Workloads com milhões de tiny files sem prefix design (listagens caras).",
      "POSIX filesystem semantics fortes (use FS especializado).",
    ],
    advantages=[
      "Durabilidade e custo por GB excelentes.",
      "Escala praticamente ilimitada.",
      "Integração nativa com CDN e eventos.",
    ],
    disadvantages=[
      "Latência e consistência de list/overwrite variam.",
      "Sem queries ricas — metadados precisam de índice à parte.",
      "Custos de egress surpreendem.",
    ],
    alternatives=["Block storage", "NFS/Filestore", "DB bytea (anti-pattern em escala)"],
    interviewQuestions=[
      "Como gerar URLs assinadas com segurança?",
      "Como organizar prefixes para evitar hot partitions?",
    ],
    cloud=("S3", "Blob Storage", "Cloud Storage"),
    tags=["blobs", "media", "durability"],
  ),
  dict(
    id="search-engine", name="Search Engine", category="storage", layer=7,
    summary="Índice invertido para full-text search, facets, relevance ranking e buscas fuzzy — separado do OLTP.",
    problemSolved="LIKE %termo% no SQL não escala e não oferece relevância moderna.",
    whenToUse=[
      "Busca de produtos, documentos, logs.",
      "Autocomplete, typo-tolerance, filtros facetados.",
      "Relevance tuning e ranking signals.",
    ],
    whenNotToUse=[
      "Como source of truth transacional.",
      "Queries puramente por primary key.",
      "Quando um índice SQL simples resolve o caso.",
    ],
    advantages=[
      "Relevance e features de search maduras.",
      "Escala de leitura com réplicas de índice.",
      "Desacopla search do OLTP.",
    ],
    disadvantages=[
      "Consistência eventual com a fonte.",
      "Operação de cluster e mapping explosions.",
      "Reindexação completa é custosa.",
    ],
    alternatives=["Postgres full-text", "Vector search", "Warehouse + BI"],
    interviewQuestions=[
      "Como sincronizar DB → search (CDC, outbox, workers)?",
      "Como modelar relevance para e-commerce?",
    ],
    cloud=("OpenSearch Service", "Cognitive Search", "Elastic on GCP / Vertex AI Search"),
    tags=["search", "indexing", "relevance"],
  ),
  dict(
    id="message-queue", name="Message Queue", category="communication", layer=5,
    summary="Canal de mensagens ponto-a-ponto (ou competindo consumers) para desacoplar produtores e suavizar picos com processamento assíncrono.",
    problemSolved="Trabalho lento ou espasmódico não deve bloquear o request path do usuário.",
    whenToUse=[
      "Emails, thumbnails, billing jobs, fan-out controlado.",
      "Load leveling entre producers e consumers.",
      "Retries com visibility timeout.",
    ],
    whenNotToUse=[
      "Quando o cliente precisa da resposta síncrona completa.",
      "Streaming de alto fan-out com múltiplos subscribers independentes (prefira pub/sub ou log).",
      "Como substituto de DB para estado de negócio.",
    ],
    advantages=[
      "Desacoplamento temporal e de carga.",
      "Retries e DLQ bem definidos.",
      "Escala consumers independentemente.",
    ],
    disadvantages=[
      "Semântica at-least-once exige idempotência.",
      "Ordenação global é difícil.",
      "Observabilidade de mensagens em voo.",
    ],
    alternatives=["Event streaming", "Pub/Sub", "Cron batch"],
    interviewQuestions=[
      "At-most-once vs at-least-once vs exactly-once?",
      "Como dimensionar consumers?",
    ],
    cloud=("SQS", "Azure Queue Storage / Service Bus", "Cloud Tasks / Pub/Sub pull"),
    tags=["async", "decoupling", "workers"],
  ),
  dict(
    id="event-streaming", name="Event Streaming", category="communication", layer=5,
    summary="Log distribuído append-only (Kafka-like) para alto throughput, replay, múltiplos consumers e processing em tempo quase real.",
    problemSolved="Vários sistemas precisam consumir o mesmo fluxo de eventos com replay e retenção.",
    whenToUse=[
      "Event-driven architectures em escala.",
      "CDC, analytics near-real-time, fan-out amplo.",
      "Necessidade de reprocessar histórico.",
    ],
    whenNotToUse=[
      "Filas simples de jobs com poucos consumers.",
      "Times sem capacidade de operar/observar o cluster.",
      "Baixo volume onde uma queue gerenciada basta.",
    ],
    advantages=[
      "Replay e retenção configurável.",
      "Alto throughput e partições paralelas.",
      "Múltiplos consumer groups independentes.",
    ],
    disadvantages=[
      "Operação e custo mais altos.",
      "Ordenação só por partição.",
      "Compound keys e rebalancing exigem cuidado.",
    ],
    alternatives=["Message Queue", "Pub/Sub gerenciado", "DB change streams"],
    interviewQuestions=[
      "Como escolher partition key no Kafka?",
      "Consumer lag: causas e mitigações?",
    ],
    cloud=("MSK / Kinesis", "Event Hubs", "Pub/Sub / Managed Kafka"),
    tags=["kafka", "events", "replay"],
  ),
  dict(
    id="pub-sub", name="Pub/Sub", category="communication", layer=5,
    summary="Modelo publish/subscribe em que publicadores emitem eventos e múltiplos assinantes recebem independentemente.",
    problemSolved="Um evento de domínio precisa notificar vários interessados sem acoplá-los ao publicador.",
    whenToUse=[
      "Notificações de domínio (order.placed → email, analytics, stock).",
      "Fan-out para microservices.",
      "Integrações plugáveis por subscription.",
    ],
    whenNotToUse=[
      "Um único worker processando jobs competitivos (queue clássica).",
      "Quando a ordenação total global é obrigatória.",
    ],
    advantages=[
      "Desacoplamento espacial entre publishers e subscribers.",
      "Fácil adicionar novos consumidores.",
      "Combina com filtros de subscription.",
    ],
    disadvantages=[
      "Garantias variam por produto (ordering, delivery).",
      "Fan-out excessivo aumenta custo e carga.",
      "Debugging de cadeias de eventos.",
    ],
    alternatives=["Event streaming", "Observer in-process", "Webhooks"],
    interviewQuestions=[
      "Pub/Sub vs Kafka consumer groups?",
      "Como garantir idempotência nos subscribers?",
    ],
    cloud=("SNS", "Service Bus topics", "Pub/Sub"),
    tags=["events", "fan-out", "decoupling"],
  ),
  dict(
    id="background-workers", name="Background Workers", category="compute", layer=4,
    summary="Processos que consomem filas/eventos para executar tarefas assíncronas fora do request/response.",
    problemSolved="CPU-bound ou I/O longo no request path destrói latência e throughput da API.",
    whenToUse=[
      "Processamento de mídia, ETL leve, envio de emails.",
      "Sagas e orquestrações demoradas.",
      "Backfills e reprocessamentos.",
    ],
    whenNotToUse=[
      "Trabalho que o usuário precisa ver concluído inline sem UX assíncrona.",
      "Sem DLQ/idempotência — vira fonte de inconsistência silenciosa.",
    ],
    advantages=[
      "Protege a latência da API.",
      "Scale horizontal por concorrência de workers.",
      "Permite priorização de filas.",
    ],
    disadvantages=[
      "Operação de fleets e concurrency.",
      "Visibilidade de jobs para o usuário exige estado.",
      "Poison messages sem DLQ travam partições/filas.",
    ],
    alternatives=["Serverless consumers", "Cron batch", "Inline async (não recomendado)"],
    interviewQuestions=[
      "Como expor status de job ao cliente?",
      "Como dimensionar concurrency sem derrubar o DB?",
    ],
    cloud=("ECS workers / Lambda consumers", "Container Apps jobs", "Cloud Run jobs"),
    tags=["async", "jobs", "queues"],
  ),
  dict(
    id="websockets", name="WebSockets", category="communication", layer=5,
    summary="Canal full-duplex persistente sobre TCP/TLS para comunicação bidirecional em tempo real entre cliente e servidor.",
    problemSolved="HTTP request/response puro é ineficiente para chat, presença e colaboração ao vivo.",
    whenToUse=[
      "Chat, jogos multiplayer, co-editing, live dashboards interativos.",
      "Quando o cliente também envia eventos frequentes.",
      "Latência baixa com atualizações contínuas.",
    ],
    whenNotToUse=[
      "Notificações ocasionais server→client (SSE pode bastar).",
      "Ambientes com proxies agressivos sem suporte estável (precisa fallback).",
      "APIs puramente CRUD sem real-time.",
    ],
    advantages=[
      "Bidirecional e de baixa latência.",
      "Menos overhead que polling.",
      "Experiência real-time rica.",
    ],
    disadvantages=[
      "Estado de conexão sticky / connection tracking.",
      "Scale de conexões (fan-out) exige brokers (Redis pub/sub, etc.).",
      "Backpressure e heartbeats precisam ser desenhados.",
    ],
    alternatives=["SSE", "Long polling", "MQTT"],
    interviewQuestions=[
      "Como escalar WebSockets horizontalmente?",
      "WebSockets vs SSE: critérios de escolha?",
    ],
    cloud=("API Gateway WebSocket", "Azure Web PubSub", "App Engine sockets / third-party"),
    tags=["realtime", "bidirectional", "chat"],
  ),
  dict(
    id="sse", name="SSE", category="communication", layer=5,
    summary="Server-Sent Events: stream unidirecional server→client sobre HTTP para atualizações contínuas simples.",
    problemSolved="O servidor precisa empurrar eventos ao browser sem a complexidade de canal bidirecional.",
    whenToUse=[
      "Feeds de notificação, progress bars, live scores one-way.",
      "Browsers com suporte nativo a EventSource.",
      "Infra HTTP amigável sem upgrade WebSocket.",
    ],
    whenNotToUse=[
      "Cliente precisa enviar muitos eventos no mesmo canal (use WebSockets).",
      "Binary streaming pesado.",
      "Necessidade de protocolo bidirecional rico.",
    ],
    advantages=[
      "Simples sobre HTTP/1.1 ou HTTP/2.",
      "Auto-reconnect nativo no EventSource.",
      "Mais fácil de operar que WebSockets em alguns proxies.",
    ],
    disadvantages=[
      "Unidirecional.",
      "Limites de conexões por browser em HTTP/1.1.",
      "Menos flexible que WebSocket frames.",
    ],
    alternatives=["WebSockets", "Short polling", "Push notifications mobile"],
    interviewQuestions=[
      "Quando SSE é suficiente vs WebSockets?",
      "Como autenticar streams SSE?",
    ],
    cloud=("ALB/CloudFront streaming patterns", "App Service", "Cloud Run streaming"),
    tags=["realtime", "unidirectional", "http"],
  ),
  dict(
    id="circuit-breaker", name="Circuit Breaker", category="communication", layer=5,
    summary="Padrão que 'abre o circuito' após falhas repetidas a uma dependência, falhando rápido e permitindo recuperação gradual.",
    problemSolved="Retentar sem limites contra serviço degradado amplifica outages (cascading failure).",
    whenToUse=[
      "Chamadas síncronas a dependências instáveis.",
      "Proteger thread pools e latência do caller.",
      "Graceful degradation com fallbacks.",
    ],
    whenNotToUse=[
      "Operações locais sem I/O de rede.",
      "Sem métricas — circuit breaker cego é perigoso.",
      "Como substituto de timeouts corretos.",
    ],
    advantages=[
      "Para cascata de falhas.",
      "Falha rápida melhora UX previsível.",
      "Dá tempo de recuperação à dependência.",
    ],
    disadvantages=[
      "Thresholds ruins abrem cedo demais ou tarde demais.",
      "Fallbacks podem servir dados errados se não forem claros.",
      "Estado do breaker em cluster precisa coordenação ou ser local.",
    ],
    alternatives=["Bulkheads", "Timeouts + bounded retries", "Load shedding"],
    interviewQuestions=[
      "Estados closed/open/half-open?",
      "Como combinar com retry e idempotência?",
    ],
    cloud=("App Mesh / middleware", "APIM policies", "Istio / Armeria patterns"),
    tags=["resilience", "patterns", "failover"],
  ),
  dict(
    id="retry-with-backoff", name="Retry with Backoff", category="communication", layer=5,
    summary="Retenta operações falhas com espera crescente (exponencial) e jitter para evitar thundering herd.",
    problemSolved="Falhas transitórias de rede/timeouts não devem falhar a operação imediatamente, mas retries ingênuos pioram a crise.",
    whenToUse=[
      "Erros transitórios (429, 503, timeouts).",
      "Idempotent operations.",
      "Integrações externas flaky.",
    ],
    whenNotToUse=[
      "Erros definitivos (400 validation, 401).",
      "Operações não idempotentes sem chave de idempotência.",
      "Sem limite máximo de tentativas/budget de tempo.",
    ],
    advantages=[
      "Aumenta sucesso sob falhas transitórias.",
      "Jitter reduz sincronização de retries.",
      "Padrão universal e bem compreendido.",
    ],
    disadvantages=[
      "Amplifica carga se mal configurado.",
      "Aumenta latência p99.",
      "Mascarar bugs permanentes se retry infinito.",
    ],
    alternatives=["Fail fast + queue", "Circuit breaker", "Hedged requests"],
    interviewQuestions=[
      "Por que jitter é importante?",
      "Como definir max attempts e deadline total?",
    ],
    cloud=("SDK retries AWS", "Azure SDK policies", "client libraries GCP"),
    tags=["resilience", "retry", "jitter"],
  ),
  dict(
    id="idempotency", name="Idempotency", category="apis", layer=3,
    summary="Garantir que executar a mesma operação várias vezes produza o mesmo efeito de negócio, tipicamente via Idempotency-Key.",
    problemSolved="Retries de rede e at-least-once delivery duplicam pagamentos, pedidos e side effects.",
    whenToUse=[
      "Pagamentos, criação de pedidos, transfers.",
      "Consumers de filas e webhooks.",
      "APIs públicas sujeitas a retry automático.",
    ],
    whenNotToUse=[
      "Leituras puras já naturalmente idempotentes.",
      "Sem store de chaves — implementação incompleta.",
    ],
    advantages=[
      "Torna retries seguros.",
      "Essencial para exactly-once de efeito prático.",
      "Melhora confiança em integrações.",
    ],
    disadvantages=[
      "Requer armazenamento e TTL de chaves.",
      "Definir 'mesma operação' (hash do payload) é sutil.",
      "Concorrência na primeira request exige locking/upsert.",
    ],
    alternatives=["Deduplication na fila", "Token de request único no cliente", "Outbox + unique constraints"],
    interviewQuestions=[
      "Como implementar Idempotency-Key em API de pagamento?",
      "Diferença entre idempotência HTTP e de negócio?",
    ],
    cloud=("API design + DynamoDB/Redis store", "APIM + cache", "Memorystore / Firestore"),
    tags=["correctness", "payments", "retries"],
  ),
  dict(
    id="saga", name="Saga", category="communication", layer=5,
    summary="Coordena transações distribuídas via sequência de passos locais com compensações, em orquestração ou coreografia.",
    problemSolved="Não há 2PC prático entre microservices; ainda assim fluxos multi-serviço precisam de consistência eventual correta.",
    whenToUse=[
      "Checkout: estoque, pagamento, frete em serviços distintos.",
      "Fluxos long-running com passos compensáveis.",
      "Quando ACID global é impossível ou indesejável.",
    ],
    whenNotToUse=[
      "Tudo cabe em um único banco/módulo com transação local.",
      "Passos não compensáveis sem mitigação humana/manual.",
      "Equipes sem observabilidade para acompanhar estados.",
    ],
    advantages=[
      "Permite workflows distribuídos sem 2PC.",
      "Isolamento por serviço mantido.",
      "Modela estados de negócio explicitamente.",
    ],
    disadvantages=[
      "Compensações complexas e às vezes incompletas.",
      "Estados intermediários visíveis ao usuário.",
      "Orquestrador pode virar ponto central sensível.",
    ],
    alternatives=["Transação local em modular monolith", "2PC (raramente)", "Transactional Outbox + consumers simples"],
    interviewQuestions=[
      "Orquestração vs coreografia?",
      "Como compensar um pagamento já capturado?",
    ],
    cloud=("Step Functions", "Durable Functions / Logic Apps", "Workflows"),
    tags=["distributed-transactions", "compensation", "events"],
  ),
  dict(
    id="transactional-outbox", name="Transactional Outbox", category="communication", layer=5,
    summary="Persiste o evento na mesma transação do estado de negócio; um publisher relia a outbox e emite para o broker, evitando dual-write.",
    problemSolved="Salvar no DB e publicar no Kafka/SNS em duas operações pode divergir (mensagem sem commit ou commit sem mensagem).",
    whenToUse=[
      "Microservices que emitem eventos de domínio confiáveis.",
      "CDC-like sem perder atomicidade de negócio.",
      "Base para consumers idempotentes.",
    ],
    whenNotToUse=[
      "Sistemas sem necessidade de eventos.",
      "Quando um bus transacional único já resolve (raro).",
    ],
    advantages=[
      "Elimina dual-write clássico.",
      "Compatível com SQL transactions.",
      "Base sólida para event-driven correto.",
    ],
    disadvantages=[
      "Polling/CDC da outbox adiciona peça móvel.",
      "Ordenação e batching precisam de cuidado.",
      "Tabela outbox cresce e exige purge.",
    ],
    alternatives=["Listen to DB WAL/CDC", "Dual write com risco", "Process managers síncronos"],
    interviewQuestions=[
      "O que é o dual-write problem?",
      "Outbox vs change data capture?",
    ],
    cloud=("RDS + SNS/SQS publisher", "SQL + Service Bus", "Cloud SQL + Pub/Sub"),
    tags=["events", "reliability", "dual-write"],
  ),
  dict(
    id="dead-letter-queue", name="Dead Letter Queue", category="communication", layer=5,
    summary="Fila/tópico para mensagens que esgotaram retries, permitindo isolamento, análise e reprocessamento controlado.",
    problemSolved="Poison messages bloqueiam consumers ou se perdem silenciosamente após falhas repetidas.",
    whenToUse=[
      "Qualquer pipeline de fila/stream em produção.",
      "Integrações com payloads variáveis.",
      "Necessidade de auditoria de falhas de processamento.",
    ],
    whenNotToUse=[
      "Protótipos descartáveis sem requisito de confiabilidade.",
      "Como 'lixeira infinita' sem processo de triagem (vira cemitério).",
    ],
    advantages=[
      "Protege o throughput do caminho feliz.",
      "Facilita debug e replay.",
      "Suporta alarmes em taxa de DLQ.",
    ],
    disadvantages=[
      "Sem ownership, mensagens apodrecem.",
      "Replay sem correção causa loop.",
      "PII em DLQ exige controles de acesso.",
    ],
    alternatives=["Park topic", "Side table de falhas", "Drop with metrics (perigoso)"],
    interviewQuestions=[
      "Como operar uma DLQ no dia a dia?",
      "Quando alertar vs apenas contar?",
    ],
    cloud=("SQS DLQ", "Service Bus DLQ", "Pub/Sub dead letter topics"),
    tags=["reliability", "queues", "ops"],
  ),
  dict(
    id="distributed-tracing", name="Distributed Tracing", category="observability", layer=8,
    summary="Propaga correlation/trace IDs entre serviços para reconstruir a jornada de um request e achar latência/erros pontuais.",
    problemSolved="Em sistemas distribuídos, logs isolados não explicam onde o tempo foi gasto nem qual hop falhou.",
    whenToUse=[
      "Microservices e pipelines async.",
      "SLOs de latência com deep dive.",
      "Debug de erros intermitentes cross-service.",
    ],
    whenNotToUse=[
      "App monólito simples com logs estruturados suficientes (ainda útil, mas ROI menor).",
      "Sem sampling — custo explode.",
    ],
    advantages=[
      "Visibilidade ponta a ponta.",
      "Acelera MTTR.",
      "Base para análise de dependências.",
    ],
    disadvantages=[
      "Overhead e custo de storage de spans.",
      "Exige instrumentação consistente (OpenTelemetry).",
      "Sampling pode perder edge cases raros.",
    ],
    alternatives=["Log correlation only", "Service maps sintéticos", "Profiling pontual"],
    interviewQuestions=[
      "Como o trace context atravessa filas?",
      "Trace vs log vs metric: papéis?",
    ],
    cloud=("X-Ray", "Application Insights", "Cloud Trace"),
    tags=["observability", "otel", "mttr"],
  ),
  dict(
    id="metrics", name="Metrics", category="observability", layer=8,
    summary="Séries temporais numéricas (RED/USE, business KPIs) para alertas, dashboards e capacity planning.",
    problemSolved="Sem métricas, você não sabe se está saudável até usuários reclamarem.",
    whenToUse=[
      "SLIs/SLOs e alertas acionáveis.",
      "Autoscaling baseado em sinal real.",
      "Acompanhar saturação de recursos e filas.",
    ],
    whenNotToUse=[
      "Cardinalidade alta descontrolada (user_id em label).",
      "Como único sinal — combine com logs/traces.",
    ],
    advantages=[
      "Barato para agregar e alertar.",
      "Excelente para tendências e picos.",
      "Alimenta HPA e capacity reviews.",
    ],
    disadvantages=[
      "Pouca granularidade de causa raiz sozinha.",
      "Métricas vanidosas geram alert noise.",
      "Lag de scrape esconde spikes curtos.",
    ],
    alternatives=["Log-based metrics", "Tracing aggregates", "Synthetic monitoring"],
    interviewQuestions=[
      "Quais SLIs você escolheria para uma API de pagamentos?",
      "Como evitar explosão de cardinalidade?",
    ],
    cloud=("CloudWatch", "Azure Monitor", "Cloud Monitoring"),
    tags=["observability", "slo", "alerting"],
  ),
  dict(
    id="logging", name="Logging", category="observability", layer=8,
    summary="Registros estruturados de eventos de aplicação e sistema para auditoria, debug e forense.",
    problemSolved="Métricas dizem que algo falhou; logs explicam o contexto do erro.",
    whenToUse=[
      "Erros, audits de segurança, trilhas de negócio.",
      "Debug com correlation id.",
      "Compliance e retenção sob política.",
    ],
    whenNotToUse=[
      "Logar PII sem redaction.",
      "Usar logs como métricas de alto volume sem agregação.",
      "Println sem estrutura em produção distribuída.",
    ],
    advantages=[
      "Contexto rico para incidentes.",
      "Auditoria e compliance.",
      "Barato de adotar com structured logging.",
    ],
    disadvantages=[
      "Volume e custo de ingestão.",
      "Ruído se nível/verbosity forem ruins.",
      "Precisa de retenção e indexing strategy.",
    ],
    alternatives=["Tracing events", "Audit tables", "Metrics only (insuficiente)"],
    interviewQuestions=[
      "O que é structured logging e por que importa?",
      "Como correlacionar logs entre serviços?",
    ],
    cloud=("CloudWatch Logs", "Log Analytics", "Cloud Logging"),
    tags=["observability", "audit", "debug"],
  ),
  dict(
    id="backups", name="Backups", category="infrastructure", layer=8,
    summary="Cópias pontuais ou contínuas de dados para restaurar após perda, corrupção ou erro humano, com testes de restore.",
    problemSolved="Replicação não protege contra deletes lógicos e corrupção replicada.",
    whenToUse=[
      "Qualquer dado de negócio não reconstruível facilmente.",
      "Ransomware e disaster recovery planning.",
      "Migrações arriscadas (safety net).",
    ],
    whenNotToUse=[
      "Dados efêmeros já regeneráveis (cache).",
      "Backup sem teste de restore (falsa confiança).",
    ],
    advantages=[
      "Recuperação pontual (PITR).",
      "Seguro contra erro humano.",
      "Complementa Multi-AZ/Region.",
    ],
    disadvantages=[
      "Custo de storage e tempo de restore (RTO).",
      "Backups inconsistentes em sistemas distribuídos sem coordenação.",
      "Retenção vs compliance tension.",
    ],
    alternatives=["Point-in-time replication alone (insuficiente)", "Event replay from log", "Multi-region active"],
    interviewQuestions=[
      "Diferença entre RPO e RTO?",
      "Por que testar restore periodicamente?",
    ],
    cloud=("AWS Backup / RDS snapshots", "Azure Backup", "Backup and DR / snapshots"),
    tags=["dr", "rpo", "rto", "data"],
  ),
  dict(
    id="multi-az", name="Multi-AZ", category="infrastructure", layer=8,
    summary="Implantação em múltiplas Availability Zones dentro da mesma região para tolerar falha de datacenter/AZ.",
    problemSolved="Uma AZ única é um blast radius grande demais para disponibilidade moderna.",
    whenToUse=[
      "Produção com SLO alto.",
      "Bancos gerenciados com standby síncrono/assíncrono.",
      "Load balancers cobrindo targets em várias AZs.",
    ],
    whenNotToUse=[
      "Ambientes de dev efêmeros (custo).",
      "Como substituto de Multi-Region para desastres regionais.",
    ],
    advantages=[
      "Alta disponibilidade intra-região.",
      "Failover relativamente rápido.",
      "Padrão default em clouds maduras.",
    ],
    disadvantages=[
      "Custo de réplicas cross-AZ e data transfer.",
      "Não cobre outage regional completo.",
      "Config errada pode concentrar targets em uma AZ.",
    ],
    alternatives=["Single-AZ com backups (fraco)", "Multi-Region", "On-prem dual DC"],
    interviewQuestions=[
      "Multi-AZ vs Multi-Region?",
      "Como o failover de DB Multi-AZ afeta RPO?",
    ],
    cloud=("Multi-AZ RDS/ASG", "Availability Zones", "Regional MIG multi-zone"),
    tags=["ha", "resilience", "cloud"],
  ),
  dict(
    id="multi-region", name="Multi-Region", category="infrastructure", layer=8,
    summary="Arquitetura distribuída em duas ou mais regiões para latência global e disaster recovery regional.",
    problemSolved="Falhas regionais e usuários globais exigem presença e failover além de uma única região.",
    whenToUse=[
      "Base de usuários global com latência crítica.",
      "Requisitos de DR com RTO/RPO agressivos.",
      "Compliance de residência com réplicas controladas.",
    ],
    whenNotToUse=[
      "Produto local com orçamento pequeno — complexidade alta.",
      "Sem estratégia clara de consistência de dados (active-active é difícil).",
    ],
    advantages=[
      "Resiliência a desastres regionais.",
      "Menor latência geográfica.",
      "Opções active-passive ou active-active.",
    ],
    disadvantages=[
      "Custo e complexidade de dados (replicação, conflitos).",
      "Testes de failover são difíceis e raros.",
      "Latência cross-region em writes.",
    ],
    alternatives=["Multi-AZ only", "Cold standby", "CDN + single region origin"],
    interviewQuestions=[
      "Active-active vs active-passive?",
      "Como evitar split-brain em writes?",
    ],
    cloud=("Multi-Region Aurora / DynamoDB Global", "Azure paired regions / Cosmos", "Multi-region Spanner / GCS"),
    tags=["dr", "latency", "global"],
  ),
  dict(
    id="disaster-recovery", name="Disaster Recovery", category="infrastructure", layer=8,
    summary="Conjunto de estratégias (backup, piloto light, warm/cold standby, multi-region) para recuperar o serviço após catástrofe, com RTO/RPO explícitos.",
    problemSolved="Incidentes raros mas extremos (região down, corrupção massiva) precisam de plano ensaiado, não de improvisação.",
    whenToUse=[
      "Sistemas business-critical.",
      "Regulação que exige continuidade.",
      "Após definição clara de RTO/RPO de negócio.",
    ],
    whenNotToUse=[
      "Sem sponsor de negócio para custo de DR.",
      "Planos só no papel, nunca testados.",
    ],
    advantages=[
      "Reduz impacto financeiro e reputacional.",
      "Força clareza de dependências e runbooks.",
      "Combina com backups e multi-region.",
    ],
    disadvantages=[
      "Custo contínuo de idle capacity.",
      "Drills consomem tempo de engenharia.",
      "Falsos DR (nunca testados) geram confiança ilusória.",
    ],
    alternatives=["Apenas backups", "Aceitar risco (documentado)", "Multi-cloud extremo (caro)"],
    interviewQuestions=[
      "Como você definiria RTO/RPO para um banco digital?",
      "Quais tiers de DR (pilot light, warm standby)?",
    ],
    cloud=("AWS DRS / Elastic Disaster Recovery", "Azure Site Recovery", "Backup and DR"),
    tags=["dr", "business-continuity", "rto", "rpo"],
  ),
  dict(
    id="llm-gateway", name="LLM Gateway", category="ai", layer=3,
    summary="Camada na frente de provedores de LLM para roteamento, quotas, caching semântico, guardrails, observabilidade e fallback entre modelos.",
    problemSolved="Chamadas diretas a LLMs espalham chaves, custos e políticas inconsistentes, e falham sem resiliência.",
    whenToUse=[
      "Múltiplos times consumindo LLMs.",
      "Necessidade de budget caps, PII redaction e audit.",
      "Failover entre vendors/modelos.",
    ],
    whenNotToUse=[
      "Protótipo single-dev com um modelo e baixo risco.",
      "Quando a latência extra do hop não cabe sem benefício.",
    ],
    advantages=[
      "Governança central de custo e segurança.",
      "Observabilidade de prompts/tokens.",
      "Abstrai vendor lock-in parcial.",
    ],
    disadvantages=[
      "Ponto central a proteger e escalar.",
      "Caching semântico pode servir respostas erradas se mal keyed.",
      "Guardrails nunca são 100% à prova de prompt injection.",
    ],
    alternatives=["SDK direto ao provider", "Service mesh só para mTLS", "Per-team proxies"],
    interviewQuestions=[
      "Quais controles você colocaria em um LLM gateway?",
      "Como fazer fallback quando o provider está rate-limited?",
    ],
    cloud=("Bedrock + custom gateway", "Azure OpenAI + APIM", "Vertex AI + Envoy/Apigee"),
    tags=["ai", "llm", "governance", "cost"],
  ),
  dict(
    id="embedding-service", name="Embedding Service", category="ai", layer=4,
    summary="Serviço que transforma texto/mídia em vetores densos para indexação semântica, clustering e RAG.",
    problemSolved="LLMs e busca semântica precisam de representações vetoriais consistentes e versionadas da fonte de verdade.",
    whenToUse=[
      "Pipelines RAG e semantic search.",
      "Deduplicação aproximada e recomendações.",
      "Feature store de similaridade.",
    ],
    whenNotToUse=[
      "Keyword search puro sem componente semântico.",
      "Sem processo de re-embed após troca de modelo.",
    ],
    advantages=[
      "Padroniza modelo, dimensão e pré-processamento.",
      "Permite batch e online embedding com a mesma API.",
      "Versionamento claro dos vetores.",
    ],
    disadvantages=[
      "Custo de inferência em corpora grandes.",
      "Drift se documentos mudam sem reindex.",
      "Privacidade: texto pode sair para APIs externas.",
    ],
    alternatives=["Embedding in-process", "Provider API direta", "Hashing tricks (não semântico)"],
    interviewQuestions=[
      "Como versionar embeddings quando o modelo muda?",
      "Chunking: trade-offs de tamanho e overlap?",
    ],
    cloud=("Bedrock embeddings", "Azure OpenAI embeddings", "Vertex AI embeddings"),
    tags=["ai", "rag", "vectors", "nlp"],
  ),
]

out = []
out.append("import type { ArchitectureComponent } from '../types/architecture';\n")
out.append("/**\n * Knowledge base of architecture components for the System Design Blueprint.\n * Educational content in Brazilian Portuguese; technical terms in English.\n */\n")
out.append("export const architectureComponents: ArchitectureComponent[] = [")

for c in components:
  aws, azure, gcp = c["cloud"]
  block = f"""
  {{
    id: '{c['id']}',
    name: '{c['name']}',
    category: '{c['category']}',
    layer: {c['layer']},
    summary: {ts_str(c['summary'])},
    problemSolved: {ts_str(c['problemSolved'])},
    whenToUse: {arr(c['whenToUse'])},
    whenNotToUse: {arr(c['whenNotToUse'])},
    advantages: {arr(c['advantages'])},
    disadvantages: {arr(c['disadvantages'])},
    alternatives: {arr(c['alternatives'])},
    interviewQuestions: {arr(c['interviewQuestions'])},
    {cloud(aws, azure, gcp)}tags: {arr(c['tags'])},
  }},"""
  out.append(block)

out.append("\n];\n")
out.append("\nexport const architectureComponentsById: Record<string, ArchitectureComponent> =\n  Object.fromEntries(architectureComponents.map((c) => [c.id, c]));\n")
out.append("\nexport function getComponentsByCategory(category: ArchitectureComponent['category']) {\n  return architectureComponents.filter((c) => c.category === category);\n}\n")
out.append("\nexport function getComponentsByLayer(layer: ArchitectureComponent['layer']) {\n  return architectureComponents.filter((c) => c.layer === layer);\n}\n")

path = Path(r"c:\Users\Alexs\Desktop\alex-repos\system-design-blueprint\frontend\src\data\components.ts")
path.write_text("".join(out), encoding="utf-8")
print(f"Wrote {len(components)} components to {path}")
