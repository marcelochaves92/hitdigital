<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const statusCode = computed(
  () => props.error.status ?? props.error.statusCode,
)
const statusText = computed(
  () => props.error.statusText ?? props.error.statusMessage,
)

const handleClear = async () => {
  await clearError({ redirect: '/posts' })
}
</script>

<template>
  <main class="page error-page">
    <h1 class="error-page__title">
      Algo deu errado
    </h1>
    <p class="error-page__meta">
      <span v-if="statusCode">{{ statusCode }}</span>
      <span v-if="statusText"> — {{ statusText }}</span>
    </p>
    <p v-if="error.message && error.message !== statusText" class="error-page__msg">
      {{ error.message }}
    </p>
    <div class="error-page__actions">
      <button type="button" class="btn" @click="handleClear">
        Ir para a listagem de posts
      </button>
    </div>
  </main>
</template>

<style scoped>
.error-page {
  max-width: 36rem;
  padding-top: 4rem;
}

.error-page__title {
  margin: 0 0 0.5rem;
  font-size: 1.5rem;
}

.error-page__meta {
  margin: 0 0 1rem;
  color: var(--muted);
  font-size: 0.9rem;
}

.error-page__msg {
  margin: 0 0 1.5rem;
  font-size: 0.95rem;
}

.error-page__actions {
  display: flex;
  gap: 0.75rem;
}
</style>
