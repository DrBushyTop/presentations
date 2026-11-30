<!--
  Hill climbing as a technique for removing slop, on one slide: the loop, with
  my repo's API test run (5 to 6 November 2026) as the example under each step.
  From the m4 thread "Get CI Under Two Minutes" and PRs #1141 to #1163. CPU
  seconds are whole-project shuffled runs on the same machine; wall time moved
  with machine load, so the climb compared CPU. The judge caveat is from the UI
  run in the hill-climb deck (round 19 to 23).
  0 the loop · 1 the result · 2 why a program keeps the score
-->
<script setup lang="ts">
withDefaults(defineProps<{ step?: number }>(), { step: 99 })

const steps = [
  { icon: 'search', k: 'Score', say: 'A number a program measures', ex: 'CPU seconds of a shuffled test run' },
  { icon: 'lock', k: 'Floors', say: 'What must not get worse', ex: 'Every test passes, mutation checks hold' },
  { icon: 'bot', k: 'Change', say: 'The agent tries one idea', ex: 'One test host per class, not per test' },
  { icon: 'check', k: 'Keep or undo', say: 'Merge only if the score went up', ex: 'A RAM disk didn\'t pay. Undone.' },
] as const

const rows = [
  { k: 'API test CPU time', from: '868 s', to: '443 s', by: '−49%', a: 868, b: 443 },
  { k: 'CI run, uncached', from: '4m 18s', to: '2m 32s', by: '−41%', a: 258, b: 152 },
]
</script>

<template>
  <div class="hc">
    <div class="loop">
      <div class="steps">
        <template v-for="(s, i) in steps" :key="s.k">
          <Icon v-if="i" name="arrow" class="to" />
          <div class="step">
            <p class="k"><Icon :name="s.icon" />{{ s.k }}</p>
            <p class="say">{{ s.say }}</p>
            <p class="ex"><span>My API tests</span>{{ s.ex }}</p>
          </div>
        </template>
      </div>
      <p class="again"><Icon name="repeat" />Repeat until the goal is met or the score stops moving</p>
    </div>

    <div class="result" :class="{ on: step >= 1 }">
      <span class="label">One day, 8 merged PRs</span>
      <div v-for="r in rows" :key="r.k" class="row">
        <span class="name">{{ r.k }}</span>
        <b class="by ns-mono">{{ r.by }}</b>
        <div class="bars">
          <i class="before" />
          <i class="after" :style="{ width: `${(r.b / r.a) * 100}%`, '--s': r.a / r.b }" />
        </div>
        <span class="nums ns-mono">{{ r.from }} <Icon name="arrow" /> <b>{{ r.to }}</b></span>
      </div>
    </div>

    <p class="take" :class="{ on: step >= 2 }">
      A model as judge drifts: my UI run scored 9.1, then 8.6 judged blind.
      <span>A program doesn't.</span>
    </p>
  </div>
</template>

<style scoped>
.hc {
  height: 510px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

/* ---------- The loop ---------- */

.loop {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.steps {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 1fr auto 1fr auto 1fr auto 1fr;
  align-items: stretch;
  gap: 12px;
}

.to {
  align-self: center;
  font-size: 26px;
  color: var(--ns-teal);
}

.step {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 18px;
  border-top: 6px solid var(--ns-teal);
  background: #e6f4f6;
}

.step p {
  margin: 0;
  max-width: none;
}

.k {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 26px;
  font-weight: 800;
  line-height: 1.1;
}

.k :deep(.ns-icon) {
  flex: none;
  color: var(--ns-teal);
}

.say {
  flex: 1;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.25;
}

.ex {
  padding-top: 8px;
  border-top: 1px solid #b9dde2;
  font-size: 17px;
  line-height: 1.3;
  color: var(--z-ink-800);
}

.ex span {
  display: block;
  font-size: var(--ns-label);
  font-weight: 700;
  color: var(--z-grey-600);
}

.again {
  margin: 0;
  max-width: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 8px;
  border: 2px dashed var(--ns-teal);
  border-top: 0;
  font-size: 19px;
  font-weight: 700;
  color: var(--ns-teal);
}

/* ---------- The result ---------- */

.result {
  display: grid;
  grid-template-columns: auto 1fr 1fr;
  align-items: center;
  column-gap: 36px;
  padding: 16px 24px;
  border: 2px solid var(--ns-line);
  background: #fff;
  transition: opacity 600ms var(--ns-ease), transform 700ms var(--ns-ease);
}

.result:not(.on) {
  opacity: 0;
  transform: translateY(12px);
}

.label {
  max-width: 120px;
  font-size: var(--ns-label);
  font-weight: 700;
  line-height: 1.3;
  color: var(--z-grey-600);
}

.row {
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-areas: "name by" "bars bars" "nums nums";
  row-gap: 6px;
}

.name {
  grid-area: name;
  font-size: 20px;
  font-weight: 700;
}

.by {
  grid-area: by;
  font-size: 24px;
  color: var(--ns-teal);
}

.bars {
  grid-area: bars;
  position: relative;
  height: 16px;
}

.bars i {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
}

.before {
  width: 100%;
  background: #d3d8da;
}

.after {
  background: var(--ns-teal);
  transform-origin: left;
  transition: transform 900ms var(--ns-ease) 200ms;
}

/* Before the reveal the bar is full length, then it shrinks to the result. */
.result:not(.on) .after {
  transform: scaleX(var(--s));
}

.nums {
  grid-area: nums;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 17px;
  color: var(--z-grey-600);
}

.nums b {
  color: var(--z-ink);
}

/* ---------- Why a program ---------- */

.take {
  margin: 0;
  max-width: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 24px;
  padding: 14px 22px;
  background: var(--z-ink);
  color: #fff;
  font-size: 22px;
  font-weight: 700;
  transition: opacity 600ms var(--ns-ease);
}

.take:not(.on) {
  opacity: 0;
}

.take span {
  flex: none;
  font-weight: 800;
  color: var(--ns-frozen);
}
</style>
