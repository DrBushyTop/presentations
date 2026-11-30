<!--
  Opens Design: the questions an agent brings you, sorted. Facts it looks up
  itself, with a reference, as in research. Product choices come to you, and
  get written down before any code.
  The questions are the deck's own: the message cap from research, the
  starting states from grilling and the shared plan.
  0 the questions, mixed · 1 sorted
-->
<script setup lang="ts">
withDefaults(defineProps<{ step?: number }>(), { step: 0 })

const rows = [
  { q: 'Does the platform cap one message?', you: false, a: '16 KiB, dropped silently', ref: 'A live run' },
  { q: 'Free text, or named states?', you: true, a: 'Named states. The researcher picks one.' },
  { q: 'What reads the starting state today?', you: false, a: 'One hook, which hands the app the text', ref: 'The code' },
  { q: 'What does a participant see while the app gets ready?', you: true, a: '"Getting the app ready…", then Try again or Skip' },
]
</script>

<template>
  <div class="qs" :class="{ out: step >= 1 }">
    <div class="head">
      <span>The agent asks</span>
      <span class="lookup"><Icon name="bot" />It looks it up</span>
      <span class="yours"><Icon name="user" />You decide</span>
    </div>
    <div v-for="(r, i) in rows" :key="r.q" class="row" :style="{ '--i': i }">
      <p class="q"><Icon name="bot" />{{ r.q }}</p>
      <div class="cell" :class="r.you ? 'yours' : 'lookup'" :style="{ gridColumn: r.you ? 3 : 2 }">
        <b>{{ r.a }}</b>
        <span v-if="r.ref" class="ns-mono">{{ r.ref }}</span>
      </div>
    </div>
    <div class="foot">
      <p>Facts it looks up. Decisions come to you, and get written down before any code.</p>
    </div>
  </div>
</template>

<style scoped>
.qs {
  height: 510px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.head,
.row {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr) minmax(0, 1fr);
  gap: 18px;
}

.head span {
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: var(--ns-label);
  font-weight: 700;
  color: var(--z-grey-600);
  padding-bottom: 8px;
  border-bottom: 2px solid var(--z-ink);
  transition: opacity 500ms var(--ns-ease);
}

.head .lookup { color: var(--ns-teal); border-color: var(--ns-teal); }
.head .yours { color: var(--z-ink); }

.qs:not(.out) .head span:not(:first-child) {
  opacity: 0;
}

.row {
  flex: 1;
}

.row > * {
  margin: 0;
  max-width: none;
}

.q {
  grid-column: 1;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 18px;
  background: var(--z-ink);
  color: #fff;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.25;
}

.q :deep(.ns-icon) {
  flex: none;
  font-size: 24px;
  color: var(--ns-frozen);
}

.cell {
  grid-row: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  padding: 0 18px;
  transition: opacity 600ms var(--ns-ease), transform 700ms var(--ns-ease);
  transition-delay: calc(var(--i) * 100ms);
}

.cell b {
  font-size: 21px;
  line-height: 1.25;
  text-wrap: balance;
}

.cell.lookup {
  background: #e6f4f6;
  border-left: 6px solid var(--ns-teal);
}

.cell.lookup span {
  font-size: 16px;
  color: var(--ns-teal);
}

.cell.yours {
  background: #fff;
  border: 3px solid var(--z-ink);
  border-left-width: 6px;
}

.qs:not(.out) .cell {
  opacity: 0;
  transform: translateX(-20px);
}

.foot {
  padding: 18px 22px;
  background: var(--z-ink);
  color: #fff;
  transition: opacity 600ms var(--ns-ease);
}

.qs:not(.out) .foot {
  opacity: 0;
}

.foot p {
  margin: 0;
  max-width: none;
  font-size: 25px;
  font-weight: 800;
}
</style>
