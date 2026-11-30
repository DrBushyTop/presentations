<!--
  ESPC's required slides, from their speaker template (Oct 2026), so the deck
  doesn't need PowerPoint. The splash comes first and the rating slide last;
  ESPC asks speakers not to edit, move or delete either, so they are the
  template's own images. The title slide is the template's background with
  its text boxes rebuilt at the same place, size and colour.
  kind: splash · title · rate
-->
<script setup lang="ts">
defineProps<{ kind: 'splash' | 'title' | 'rate' }>()
</script>

<template>
  <img v-if="kind === 'splash'" class="espc" src="/espc/splash.jpg" alt="ESPC Microsoft 365 and AI, Amsterdam 26">
  <img v-else-if="kind === 'rate'" class="espc" src="/espc/rate.jpg" alt="Please rate this session on the app">
  <div v-else class="espc title">
    <img class="photo" src="/pasi.jpg" alt="Pasi Huuhka">
    <h1>The No-Slop<br>Engineer</h1>
    <p class="name">Pasi Huuhka</p>
    <p class="role">AI Architect, Zure, Finland</p>
  </div>
</template>

<style scoped>
.espc {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Positions and sizes are the template's, in a 1280 x 720 canvas. */
.title {
  background: url('/espc/title-bg.jpg') center / cover;
  color: #fff;
  font-family: Arial, Helvetica, sans-serif;
  text-transform: uppercase;
}

.photo {
  position: absolute;
  left: 182px;
  top: 167px;
  width: 179px;
  height: 179px;
  object-fit: cover;
  object-position: 50% 30%;
}

h1,
p {
  position: absolute;
  left: 412px;
  width: 841px;
  margin: 0;
  max-width: none;
  font-family: inherit;
  letter-spacing: 0;
}

h1 {
  top: 167px;
  font-size: 59px;
  font-weight: 700;
  line-height: 1.12;
  color: #fff;
}

.name {
  top: 452px;
  font-size: 45px;
  font-weight: 700;
  line-height: 1.3;
  color: #00b8e7;
}

.role {
  top: 516px;
  font-size: 32px;
  line-height: 1.3;
}
</style>
