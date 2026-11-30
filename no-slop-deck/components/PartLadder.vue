<!--
  Opens a part that climbs the trust ladder. The title asks Poteto's question
  for this part: why does the agent need me here? The part's level lights up,
  and the click says what the agent takes over and what you keep.
  0 the level · 1 the trade
-->
<script setup lang="ts">
import { computed } from 'vue'
import { openers, rungs } from '../lib/ladder'

const props = withDefaults(defineProps<{ gate: number, step?: number }>(), { step: 99 })
const o = computed(() => openers[props.gate])
</script>

<template>
  <div class="part-ladder" :class="{ out: step >= 1 }">
    <div class="steps">
      <section
        v-for="(r, i) in rungs" :key="r.t" class="rung"
        :class="{ on: i === o.level, top: i === rungs.length - 1 }"
        :style="{ '--h': 48 + i * 13 + '%' }"
      >
        <span class="n">{{ i + 1 }}</span>
        <b>{{ r.t }}</b>
        <p><Icon name="user" />{{ r.you }}</p>
      </section>
    </div>
    <div class="trade">
      <div class="cell agent">
        <span class="label"><Icon name="bot" />The agent takes over</span>
        <p>{{ o.agent }}</p>
      </div>
      <div class="cell you">
        <span class="label"><Icon name="user" />You keep</span>
        <p>{{ o.keep }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.part-ladder {
  height: 510px;
  display: grid;
  grid-template-rows: 1fr auto;
  gap: 18px;
}

.steps {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
  align-items: end;
  min-height: 0;
  border-bottom: 5px solid var(--z-ink);
}

.rung {
  height: var(--h);
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px 16px;
  background: var(--ns-soft);
  border-top: 5px solid var(--ns-teal);
  opacity: 0.16;
  transition: opacity 600ms var(--ns-ease);
}

.rung:first-child {
  border-color: var(--ns-red);
  background: #fff1ee;
}

.rung.top {
  background: var(--z-ink);
  color: #fff;
  border-color: var(--ns-frozen);
}

.rung.top:not(.on) {
  background: var(--ns-soft);
  color: var(--z-ink);
}

.rung.top:not(.on) p { color: var(--z-ink-800); }

.rung.on {
  opacity: 1;
  box-shadow: 0 10px 30px rgb(0 0 0 / 0.12);
}

.n {
  font-size: 40px;
  font-weight: 200;
  line-height: 1;
  color: var(--ns-teal);
}

.rung:first-child .n { color: var(--ns-red); }
.rung.top .n { color: var(--ns-frozen); }

.rung b {
  font-size: 22px;
  line-height: 1.2;
  text-wrap: balance;
}

.rung p {
  margin: auto 0 0;
  max-width: none;
  display: flex;
  gap: 8px;
  align-items: flex-start;
  font-size: 18px;
  line-height: 1.3;
  color: var(--z-ink-800);
}

.rung.top p { color: #e6e6e6; }

.rung p :deep(.ns-icon) {
  margin-top: 2px;
  font-size: 18px;
}

/* The trade: what moves to the agent, and what stays with you. */
.trade {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  transition: opacity 600ms var(--ns-ease), transform 700ms var(--ns-ease);
}

.part-ladder:not(.out) .trade {
  opacity: 0;
  transform: translateY(12px);
}

.cell {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px 22px 16px;
}

.cell.agent {
  background: #fff;
  border: 3px solid var(--ns-teal);
}

.cell.you {
  background: var(--z-ink);
  color: #fff;
}

.label {
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: var(--ns-label);
  font-weight: 700;
}

.agent .label { color: var(--ns-teal); }
.you .label { color: var(--ns-frozen); }

.cell p {
  margin: 0;
  max-width: none;
  font-size: 24px;
  font-weight: 800;
  line-height: 1.25;
  text-wrap: balance;
}
</style>
