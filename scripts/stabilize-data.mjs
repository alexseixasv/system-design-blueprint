import fs from 'node:fs'

// --- components.ts: ensure getComponentById ---
{
  const path = 'frontend/src/data/components.ts'
  let src = fs.readFileSync(path, 'utf8')
  if (!src.includes('export function getComponentById')) {
    src += `

export function getComponentById(id: string) {
  return architectureComponentsById[id]
}
`
    fs.writeFileSync(path, src)
    console.log('patched components getComponentById')
  }
}

// --- lessons.ts: routes + helpers ---
{
  const path = 'frontend/src/data/lessons.ts'
  let src = fs.readFileSync(path, 'utf8')
  for (let i = 1; i <= 9; i += 1) {
    const id = String(i).padStart(2, '0')
    const needle = `id: "module-${id}",`
    const alt = `id: 'module-${id}',`
    if (src.includes(`route: "/masterclass/module-${id}"`) || src.includes(`route: '/masterclass/module-${id}'`)) {
      continue
    }
    if (src.includes(needle)) {
      src = src.replace(needle, `${needle}\n    route: "/masterclass/module-${id}",`)
    } else if (src.includes(alt)) {
      src = src.replace(alt, `${alt}\n    route: '/masterclass/module-${id}',`)
    }
  }
  if (!src.includes('export function getLessonById')) {
    src += `

export const lessonsById: Record<string, (typeof lessons)[number]> = Object.fromEntries(
  lessons.map((l) => [l.id, l]),
)

export const lessonsSorted = [...lessons].sort((a, b) => a.number - b.number)

export function getLessonById(id: string) {
  return lessonsById[id]
}

export function getLessonByRoute(route: string) {
  return lessons.find((l) => l.route === route)
}
`
  }
  fs.writeFileSync(path, src)
  console.log('patched lessons routes/helpers')
}

// --- checklist sort undefined-safe ---
{
  const path = 'frontend/src/data/checklist.ts'
  let src = fs.readFileSync(path, 'utf8')
  src = src.replace(
    /export const checklistSorted = \[\.\.\.checklistItems\]\.sort\(\s*\(a, b\) => a\.order - b\.order,\s*\)/,
    `export const checklistSorted = [...checklistItems].sort(
  (a, b) => (a.order ?? 0) - (b.order ?? 0),
)`,
  )
  fs.writeFileSync(path, src)
  console.log('patched checklist sort')
}

// --- challenges helper challengesById if missing ---
{
  const path = 'frontend/src/data/challenges.ts'
  let src = fs.readFileSync(path, 'utf8')
  if (!src.includes('export const challengesById') && !src.includes('export function getChallengeById')) {
    src += `
export const challengesById = Object.fromEntries(challenges.map((c) => [c.id, c]))
export function getChallengeById(id: string) { return challengesById[id] }
`
  } else if (!src.includes('export const challengesById')) {
    src += `
export const challengesById = Object.fromEntries(challenges.map((c) => [c.id, c]))
`
  }
  if (!src.includes('export function getChallengeById')) {
    src += `
export function getChallengeById(id: string) {
  return challenges.find((c) => c.id === id)
}
`
  }
  fs.writeFileSync(path, src)
  console.log('patched challenges helpers')
}

fs.writeFileSync(
  'frontend/src/data/index.ts',
  `export {
  architectureComponents,
  architectureComponentsById,
  getComponentById,
  getComponentsByCategory,
  getComponentsByLayer,
} from './components'

export { decisionMatrix, decisionMatrixById } from './decision-matrix'

export {
  challenges,
  challengesById,
  getChallengeById,
  ecommerceProgressiveRounds,
} from './challenges'

export {
  lessons,
  lessonsById,
  lessonsSorted,
  getLessonById,
  getLessonByRoute,
} from './lessons'

export { interviewPhrases } from './interview-phrases'

export { checklistItems, checklistSorted } from './checklist'

export {
  calculatorScenarios,
  type CalculatorScenario,
} from './calculator-scenarios'

export {
  predefinedArchitectures,
  getPredefinedArchitectureById,
} from './predefined-architectures'

export {
  interviewerQuestions,
  type InterviewerQuestion,
  type InterviewerQuestionPhase,
} from './interviewer-questions'
`,
)
console.log('rewrote data/index.ts')
