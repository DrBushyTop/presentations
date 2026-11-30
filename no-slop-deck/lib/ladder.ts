// Poteto's trust ladder, in the order he climbed it: verification first.
// The wording is mine, from the interview. `you` is what's left for you at
// that level. `g` is the click on the closing slide that lights it.
export const rungs = [
  { t: 'You relay everything', you: 'Copy and paste', g: 0 },
  { t: 'The agent runs and checks its work', you: 'Read every line', g: 1 },
  { t: 'The agent reviews each slice', you: 'Read the risky slices', g: 1 },
  { t: 'The agent finds its own context', you: 'Answer product choices', g: 2 },
  { t: 'The agent merges its own PRs', you: 'Fix the environment', g: 2 },
]

// How the parts that climb open: the level they light, what the agent takes
// over and what you keep. Keyed by part (lib/gates.ts). Design opens on the
// questions that should still come to you, and Slice goes straight to its
// first slide, so neither is here.
export interface Opener {
  level: number
  agent: string
  keep: string
}

export const openers: Record<number, Opener> = {
  // Research
  0: { level: 3, agent: 'It looks things up in telemetry, docs and past notes, with a reference', keep: 'The product choices' },
  // Verify
  3: { level: 1, agent: 'It starts the app, reproduces the bug and checks the fix', keep: 'The rules the repo enforces, and clicking through it yourself' },
  // Review
  4: { level: 2, agent: 'It reviews each slice, and checks a finding before it fixes it', keep: 'The bar for a fix, the stop rule and the disagreements' },
  // Production
  5: { level: 4, agent: 'It merges when the evidence holds', keep: 'Who watches, what stops it and how far it can spread' },
}
