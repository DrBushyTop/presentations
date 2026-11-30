<!--
  One merged PR from my repo with the evidence it carried: PR #1054, merged
  6 Nov 2026. The before/after image is cropped from the PR's media, with its
  own pins; the two findings are from its Change section; the recording is the
  PR's own 14-second clip, stored in the deck so nothing opens GitHub.
  0 the PR and its findings · 1 the recording plays over it
-->
<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'

const props = withDefaults(defineProps<{ step?: number }>(), { step: 0 })
const video = ref<HTMLVideoElement>()

function sync(s: number) {
  const v = video.value
  if (!v) return
  if (s >= 1) {
    v.currentTime = 0
    v.play().catch(() => {})
  }
  else {
    v.pause()
  }
}

watch(() => props.step, sync)
onMounted(() => sync(props.step))

const pins = [
  'Before: a click on the title opened the row. Only Enter reached the Reader.',
  'After: a click goes where Enter goes.',
]

const findings = [
  {
    by: 'Opus review',
    claim: 'Approve scrolls 196 px out of view',
    end: 'Not reproduced',
    how: 'It stayed at 70 px at three sizes. A browser layout test now pins it.',
    kept: false,
  },
  {
    by: 'The agent\'s own run in the browser',
    claim: 'Esc closed Filters and left the Reader in one press',
    end: 'Fixed',
    how: 'The new test failed first, then passed.',
    kept: true,
  },
]
</script>

<template>
  <div class="pe">
    <header>
      <span class="ns-mono">PR #1054 · merged 6 Nov 2026</span>
      <b>A finding's title opens the Reader</b>
    </header>

    <img src="/prs/pr1054-title.jpg" alt="The findings list before and after, with two numbered pins">

    <ol class="pins">
      <li v-for="(p, i) in pins" :key="p"><i>{{ i + 1 }}</i>{{ p }}</li>
    </ol>

    <div class="findings">
      <div v-for="f in findings" :key="f.claim" class="finding" :class="{ kept: f.kept }">
        <p class="by">{{ f.by }}</p>
        <p class="claim">{{ f.claim }}</p>
        <p class="end"><strong><Icon :name="f.kept ? 'check' : 'x'" />{{ f.end }}</strong>{{ f.how }}</p>
      </div>
    </div>

    <div class="clip" :class="{ on: step >= 1 }">
      <video ref="video" src="/prs/pr1054-keys.mp4" muted playsinline preload="auto" />
      <span class="ns-mono">The PR's own recording · 14 s</span>
    </div>
  </div>
</template>

<style scoped>
.pe {
  position: relative;
  height: 510px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

header {
  display: flex;
  align-items: baseline;
  gap: 18px;
}

header span {
  font-size: 17px;
  color: var(--z-grey-600);
}

header b {
  font-size: 24px;
}

img {
  width: 100%;
  min-height: 0;
  object-fit: contain;
  object-position: left top;
  border: 1px solid var(--ns-line);
}

.pins {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 20px;
}

.pins li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  line-height: 1.25;
}

/* The PR's own pin colour, so the numbers match the image. */
.pins i {
  flex: none;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #a3195b;
  color: #fff;
  font-style: normal;
  font-size: 15px;
  font-weight: 700;
}

.findings {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.finding {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  padding: 12px 18px;
  border-left: 6px solid var(--z-grey-600);
  background: var(--ns-soft);
}

.finding.kept {
  border-color: var(--ns-teal);
  background: #e6f4f6;
}

.finding p {
  margin: 0;
  max-width: none;
}

.by {
  font-size: var(--ns-label);
  font-weight: 700;
  color: var(--z-grey-600);
}

.claim {
  font-size: 22px;
  font-weight: 700;
  line-height: 1.2;
}

.end {
  display: flex;
  align-items: baseline;
  gap: 10px;
  font-size: 18px;
  line-height: 1.3;
  color: var(--z-ink-800);
}

.end strong {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--z-grey-600);
}

.kept .end strong {
  color: var(--ns-teal);
}

/* The recording covers the slide on the click and plays from the start. */
.clip {
  position: absolute;
  inset: 0;
  z-index: 5;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 8px;
  background: var(--z-ink);
  transition: opacity 400ms var(--ns-ease);
}

.clip:not(.on) {
  opacity: 0;
  pointer-events: none;
}

.clip video {
  flex: 1;
  min-height: 0;
  max-width: 100%;
}

.clip span {
  font-size: 16px;
  color: #ccc;
}
</style>
