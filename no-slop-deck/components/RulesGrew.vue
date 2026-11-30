<!--
  How my repo's rules grew: commits per day from its first commit on 11 Oct
  to 6 Nov 2026, by author date, from Git history (master at f376f60).
  The checks arrived in a burst on 14 to 16 October; after that, the work
  moved to tickets and review depth. The notes sit in four even columns under
  the chart, because the 27 day columns are too narrow for them.
  Later bursts still left rules behind: on 26 Oct the suite failing under
  load (load-safe test rule, pooled SQL databases), on 6 Nov the test-suite
  climb (test costs written down, fresh databases enforced).
  0 the chart and the first days · 1 the checks arrive · 2 tickets and review ·
  3 later problems, later rules · 4 regularly: improve from real sessions
-->
<script setup lang="ts">
withDefaults(defineProps<{ step?: number }>(), { step: 99 })

const oct = [34, 59, 11, 171, 330, 330, 9, 29, 231, 20, 43, 121, 7, 0, 84, 552, 22, 0, 3, 196, 69]
const nov = [0, 0, 155, 66, 232, 324]
const days = [...oct.map((n, i) => ({ d: 11 + i, n, nov: false })), ...nov.map((n, i) => ({ d: 1 + i, n, nov: true }))]
const max = Math.max(...days.map(x => x.n))

type Day = { d: number, nov: boolean }

// Which click lights a day: 14-16 Oct on the first, 17-19 Oct on the second,
// and the two later days that left rules behind on the third.
function at(x: Day) {
  if (x.nov) return x.d === 6 ? 3 : 0
  if (x.d === 26) return 3
  return x.d >= 14 && x.d <= 16 ? 1 : x.d >= 17 && x.d <= 19 ? 2 : 0
}
function tone(x: Day, step: number) {
  const a = at(x)
  if (!a || step < a) return 'idle'
  return a === Math.min(step, 3) ? 'now' : 'past'
}

// The rule each later day left behind, shown above its bar.
const tag = (x: Day) => (x.nov ? (x.d === 6 ? 'Test costs, fresh DBs' : '') : x.d === 26 ? 'Load-safe tests' : '')

const notes = [
  { at: 0, when: '11–13 Oct', h: 'Start', p: 'Feature slices, CONTEXT.md, browser evidence in every PR' },
  { at: 1, when: '14–16 Oct', h: 'The checks', p: 'A pre-commit hook, local CI, AGENTS.md cut to a map, a second model reviewing' },
  { at: 2, when: '17–19 Oct', h: 'Tickets and reviews', p: 'Every issue gets a size. Review depth follows it.' },
]
</script>

<template>
  <div class="rg">
    <div class="chart">
      <span class="axis">Commits per day, 11 October to 6 November</span>
      <div
        v-for="(x, i) in days" :key="(x.nov ? 'n' : 'o') + x.d"
        class="day" :class="['t-' + tone(x, step), { month: x.nov && x.d === 1 }]"
        :style="{ '--h': x.n / max, '--i': i }"
      >
        <span v-if="tag(x)" class="tag" :class="{ on: step >= 3, end: x.nov }">{{ tag(x) }}</span>
        <span class="n ns-mono">{{ x.n }}</span>
        <i class="bar" />
        <span class="d ns-mono">{{ x.d }}</span>
      </div>
    </div>

    <div class="notes">
      <div
        v-for="c in notes" :key="c.when"
        class="note" :class="{ on: step >= c.at, now: step === c.at && c.at > 0 }"
      >
        <span class="when ns-mono">{{ c.when }}</span>
        <b>{{ c.h }}</b>
        <p>{{ c.p }}</p>
      </div>
      <div class="take" :class="{ on: step >= 4 }">
        <span class="when ns-mono">Regularly</span>
        <b>Improve from real data</b>
        <p>Agents read past sessions and propose new checks and skill fixes.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.rg {
  height: 510px;
  display: grid;
  grid-template-rows: 1fr auto;
  gap: 26px;
}

/* ---------- Chart ---------- */

.chart {
  position: relative;
  display: grid;
  grid-template-columns: repeat(27, minmax(0, 1fr));
  gap: 6px;
  min-height: 0;
  padding-top: 8px;
  border-bottom: 2px solid var(--z-ink);
}

.axis {
  position: absolute;
  left: 0;
  top: 0;
  font-size: var(--ns-label);
  font-weight: 700;
  color: var(--z-grey-600);
}

.day {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  gap: 6px;
}

.bar {
  width: 100%;
  height: calc(var(--h) * 204px);
  min-height: 4px;
  background: #d3d8da;
  transition: background-color 600ms var(--ns-ease);
  transition-delay: calc(var(--i) * 40ms);
}

.n {
  font-size: 14px;
  color: var(--z-grey-600);
  transition: color 600ms var(--ns-ease);
}

/* The day sits under the axis line. */
.d {
  position: absolute;
  bottom: -30px;
  font-size: 15px;
  color: var(--z-grey-600);
}

/* November starts here: a dashed rule and the month name. */
.month::before {
  content: 'Nov';
  position: absolute;
  left: -4px;
  top: 0;
  bottom: 0;
  padding-left: 6px;
  border-left: 2px dashed #b0b0ad;
  font-size: 15px;
  font-weight: 700;
  color: var(--z-grey-600);
}

.t-now .bar { background: var(--ns-teal); }
.t-past .bar { background: #93c9d1; }
.t-now .n { color: var(--ns-teal); font-weight: 700; }

/* A later rule, named above its bar. The last bar's tag ends at the edge. */
.tag {
  position: absolute;
  left: 50%;
  bottom: calc(var(--h) * 204px + 30px);
  transform: translateX(-50%);
  font-size: 17px;
  font-weight: 700;
  white-space: nowrap;
  color: var(--ns-teal);
  transition: opacity 500ms var(--ns-ease) 300ms;
}

.tag.end {
  left: auto;
  right: 0;
  transform: none;
}

.tag:not(.on) { opacity: 0; }

/* ---------- Notes under the bars ---------- */

.notes {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
  margin-top: 30px;
  min-height: 132px;
}

.note {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-top: 10px;
  border-top: 4px solid var(--z-ink);
  transition: opacity 600ms var(--ns-ease), transform 700ms var(--ns-ease), border-color 600ms var(--ns-ease);
}

.note:not(.on) {
  opacity: 0;
  transform: translateY(10px);
}

.note.now { border-color: var(--ns-teal); }

.when {
  font-size: 16px;
  color: var(--ns-teal);
}

.note b {
  font-size: 22px;
  line-height: 1.2;
}

.note p,
.take p {
  margin: 0;
  max-width: none;
  font-size: 18px;
  line-height: 1.35;
  color: var(--z-ink-800);
}

.take {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  padding: 14px 18px;
  background: var(--z-ink);
  color: #fff;
  transition: opacity 600ms var(--ns-ease) 300ms, transform 700ms var(--ns-ease) 300ms;
}

.take .when { color: var(--ns-frozen); }

.take b {
  font-size: 21px;
  line-height: 1.25;
  color: var(--ns-frozen);
}

.take p { color: #e6e6e6; }

.take:not(.on) {
  opacity: 0;
  transform: translateY(10px);
}
</style>
