<script setup lang="ts">
import type { Post } from '#shared/types/jsonplaceholder'

defineProps<{
  post: Post
}>()
</script>

<template>
  <article class="card" :aria-labelledby="`post-title-${post.id}`">
    <NuxtLink prefetch class="card__link" :to="`/posts/${post.id}`">
      <h2 :id="`post-title-${post.id}`" class="card__title">
        {{ post.title }}
      </h2>
      <p class="card__excerpt">
        {{ post.body }}
      </p>
      <span class="card__cta">Ver post →</span>
    </NuxtLink>
  </article>
</template>

<style scoped>
.card {
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.card:hover {
  border-color: var(--accent);
  box-shadow: 0 8px 24px rgb(15 23 42 / 0.06);
}

.card__link {
  display: block;
  padding: 1.25rem 1.35rem;
  text-decoration: none;
  color: inherit;
}

.card__title {
  margin: 0 0 0.5rem;
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--text);
}

.card__excerpt {
  margin: 0 0 0.75rem;
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--muted);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card__cta {
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--accent);
}
</style>
