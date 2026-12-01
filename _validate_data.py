# -*- coding: utf-8 -*-
from pathlib import Path
import re

root = Path(r"c:\Users\Alexs\Desktop\alex-repos\system-design-blueprint\frontend\src\data")
types = Path(r"c:\Users\Alexs\Desktop\alex-repos\system-design-blueprint\frontend\src\types\architecture.ts")

comp = (root / "components.ts").read_text(encoding="utf-8")
print("components", len(re.findall(r"^\s+id: ", comp, re.M)))
print("decisions", len(re.findall(r"^\s+id: ", (root / "decision-matrix.ts").read_text(encoding="utf-8"), re.M)))
ch = (root / "challenges.ts").read_text(encoding="utf-8")
print("challenges", len(re.findall(r"difficulty:", ch)))
print("rounds", len(re.findall(r"roundNumber:", ch)))
print("lessons", len(re.findall(r"durationMinutes:", (root / "lessons.ts").read_text(encoding="utf-8"))))
print("phrases", len(re.findall(r"portugueseExplanation:", (root / "interview-phrases.ts").read_text(encoding="utf-8"))))
print("checklist", len(re.findall(r"^\s+order:", (root / "checklist.ts").read_text(encoding="utf-8"), re.M)))
print("architectures", len(re.findall(r"^\s+description:", (root / "predefined-architectures.ts").read_text(encoding="utf-8"), re.M)))
print("types exists", types.exists())
for f in sorted(root.glob("*.ts")):
    print(f"  {f.name}: {f.stat().st_size} bytes")

# spot-check imports
for name in ["components.ts", "decision-matrix.ts", "challenges.ts", "lessons.ts", "interview-phrases.ts", "checklist.ts", "predefined-architectures.ts"]:
    text = (root / name).read_text(encoding="utf-8")
    assert "../types/architecture" in text, name
print("imports ok")

# ensure required component names present
required = [
    "DNS", "CDN", "WAF", "Load Balancer", "API Gateway", "Reverse Proxy", "Rate Limiter",
    "Authentication", "Authorization", "Monolith", "Modular Monolith", "Microservices",
    "Serverless Functions", "Containers", "Auto Scaling", "Redis", "Distributed Cache",
    "Cache-Aside", "SQL Database", "Document Database", "Key-Value Database",
    "Wide-Column Database", "Graph Database", "Time-Series Database", "Vector Database",
    "Read Replicas", "Sharding", "Partitioning", "Object Storage", "Search Engine",
    "Message Queue", "Event Streaming", "Pub/Sub", "Background Workers", "WebSockets",
    "SSE", "Circuit Breaker", "Retry with Backoff", "Idempotency", "Saga",
    "Transactional Outbox", "Dead Letter Queue", "Distributed Tracing", "Metrics",
    "Logging", "Backups", "Multi-AZ", "Multi-Region", "Disaster Recovery",
    "LLM Gateway", "Embedding Service",
]
missing = [n for n in required if f"name: '{n}'" not in comp and f'name: "{n}"' not in comp]
# names are JSON-encoded with double quotes
missing = [n for n in required if f'name: "{n}"' not in comp]
print("missing components", missing)
assert not missing
print("all required components present")
