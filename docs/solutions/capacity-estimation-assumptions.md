# Solution note — Capacity estimation assumptions

## Problem

Candidates confuse concurrent users with concurrent requests and treat every read as cacheable.

## Solution

`estimateCapacity` documents assumptions explicitly:

- Peak RPS uses a multiplier over average RPS.
- Little’s Law uses in-flight requests = RPS × latency seconds.
- `cacheableReadPercentage` gates which reads can benefit from cache hit ratio.
- Storage growth models each write as one persisted record of configured size.
- Instance count requires an explicit `sustainedInstanceRps` assumption.

Covered by Vitest unit tests in `frontend/src/utils/capacity.test.ts`.
