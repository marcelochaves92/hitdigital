<script setup lang="ts">
withDefaults(
  defineProps<{
    rows?: number
  }>(),
  { rows: 3 },
)
</script>

<template>
  <div class="load-skel" role="status" aria-live="polite">
    <span class="load-skel__sr">Carregando…</span>
    <div v-for="n in rows" :key="n" class="load-skel__line" :class="{
      'load-skel__line--lg': n === 1,
      'load-skel__line--short': n === rows,
    }" />
  </div>
</template>

<style scoped>
.load-skel__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.load-skel {
  position: relative;
}

.load-skel__line {
  height: 0.65rem;
  border-radius: 4px;
  margin-bottom: 0.5rem;
  background: linear-gradient(90deg,
      var(--border) 0%,
      rgb(148 163 184 / 0.25) 50%,
      var(--border) 100%);
  background-size: 200% 100%;
  animation: shimmer 1.2s ease-in-out infinite;
}

.load-skel__line--lg {
  width: 85%;
  height: 1rem;
  margin-bottom: 0.75rem;
}

.load-skel__line--short {
  width: 40%;
  margin-bottom: 0;
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }

  100% {
    background-position: -200% 0;
  }
}
</style>
