import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { challenges, ecommerceProgressiveRounds, getChallengeById } from '@/data/challenges'
import { useChallengeStore } from '@/stores/challenge-store'

export function ChallengesPanel() {
  const currentChallengeId = useChallengeStore((s) => s.currentChallengeId)
  const setCurrentChallengeId = useChallengeStore((s) => s.setCurrentChallengeId)
  const ecommerceRound = useChallengeStore((s) => s.ecommerceRound)
  const revealNextEcommerceRound = useChallengeStore((s) => s.revealNextEcommerceRound)
  const setEcommerceRound = useChallengeStore((s) => s.setEcommerceRound)

  const selected = currentChallengeId ? getChallengeById(currentChallengeId) : null
  const visibleRounds = ecommerceProgressiveRounds.rounds.filter(
    (r) => (r.roundNumber ?? r.round ?? 0) <= ecommerceRound,
  )

  return (
    <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
      <div className="space-y-2">
        {challenges.map((challenge) => (
          <button
            key={challenge.id}
            type="button"
            onClick={() => setCurrentChallengeId(challenge.id)}
            className={`w-full rounded-[var(--radius-sm)] border px-3 py-2 text-left ${
              currentChallengeId === challenge.id
                ? 'border-primary bg-primary-muted'
                : 'border-border hover:bg-white/5'
            }`}
          >
            <p className="text-sm font-medium">{challenge.name ?? challenge.title}</p>
            <p className="text-xs text-text-subtle">{challenge.difficulty}</p>
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {selected ? (
          <div className="panel space-y-4 p-4">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-xl font-semibold">
                {selected.name ?? selected.title}
              </h3>
              <Badge>{selected.difficulty}</Badge>
            </div>
            <p className="text-sm text-text-muted">{selected.problemStatement}</p>
            <p className="text-sm text-text-muted">{selected.businessContext}</p>
            <List title="Functional requirements" items={selected.functionalRequirements} />
            <List title="Non-functional requirements" items={selected.nonFunctionalRequirements} />
            <List title="Capacity assumptions" items={selected.capacityAssumptions} />
            <List title="Interviewer questions" items={selected.interviewerQuestions} />
            <List title="Expected considerations" items={selected.expectedConsiderations} />
            <List title="Common mistakes" items={selected.commonMistakes} />
            <List title="Trade-offs" items={selected.tradeOffs} />
          </div>
        ) : (
          <div className="panel p-4 text-sm text-text-muted">
            Selecione um desafio. Use o exercício progressivo de e-commerce abaixo durante a live
            class.
          </div>
        )}

        <div className="panel space-y-4 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-semibold">
                {ecommerceProgressiveRounds.name}
              </h3>
              <p className="text-sm text-text-muted">
                {ecommerceProgressiveRounds.description}
              </p>
              <p className="mt-1 text-xs text-text-subtle">
                Round atual: {ecommerceRound}/{ecommerceProgressiveRounds.rounds.length}
              </p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="secondary" onClick={() => setEcommerceRound(1)}>
                Reset rounds
              </Button>
              <Button
                size="sm"
                variant="primary"
                onClick={revealNextEcommerceRound}
                disabled={ecommerceRound >= ecommerceProgressiveRounds.rounds.length}
              >
                Reveal next round
              </Button>
            </div>
          </div>
          <div className="space-y-3">
            {visibleRounds.map((round) => {
              const n = round.roundNumber ?? round.round ?? 0
              return (
                <div key={round.id ?? n} className="rounded-[var(--radius-sm)] border border-border p-3">
                  <p className="text-xs uppercase tracking-wide text-primary">
                    Round {n} {round.dauLabel ? `· ${round.dauLabel}` : ''}
                  </p>
                  <p className="font-medium">{round.title}</p>
                  <p className="mt-1 text-sm text-text-muted">
                    {round.narrative ?? round.description}
                  </p>
                  <List
                    title="New requirements"
                    items={round.newRequirements ?? round.constraints ?? []}
                  />
                  <List
                    title="Capacity hints"
                    items={round.capacityHints ?? (round.capacityHint ? [round.capacityHint] : [])}
                  />
                  <List title="Expected evolutions" items={round.expectedEvolutions ?? []} />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function List({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null
  return (
    <div className="mt-2">
      <h4 className="mb-1 font-display text-sm font-semibold">{title}</h4>
      <ul className="list-disc space-y-1 pl-5 text-sm text-text-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
