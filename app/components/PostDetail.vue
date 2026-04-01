<script setup lang="ts">
import type { Post, PostComment } from '#shared/types/jsonplaceholder'

defineProps<{
  post: Post
  comments: PostComment[]
}>()
</script>

<template>
  <div class="detail">
    <article class="detail__post" :aria-labelledby="`post-title-${post.id}`">
      <h1 :id="`post-title-${post.id}`" class="detail__title">
        {{ post.title }}
      </h1>
      <p class="detail__body">
        {{ post.body }}
      </p>
    </article>

    <section class="detail__comments" aria-label="Comentários">
      <h2 class="detail__comments-title">
        Comentários
        <span class="detail__count">({{ comments.length }})</span>
      </h2>

      <ul class="detail__list">
        <li v-for="c in comments" :key="c.id" class="comment">
          <article class="comment__inner">
            <header class="comment__meta">
              <strong class="comment__name">{{ c.name }}</strong>
              <a class="comment__email" :href="`mailto:${c.email}`">{{ c.email }}</a>
            </header>
            <p class="comment__body">
              {{ c.body }}
            </p>
          </article>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.detail__title {
  margin: 0 0 1rem;
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.02em;
}

.detail__body {
  margin: 0 0 2.5rem;
  font-size: 1.0625rem;
  line-height: 1.65;
  color: var(--text);
  white-space: pre-wrap;
}

.detail__comments-title {
  margin: 0 0 1rem;
  font-size: 1.125rem;
  font-weight: 600;
}

.detail__count {
  font-weight: 500;
  color: var(--muted);
  font-size: 0.95rem;
}

.detail__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.comment__inner {
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1rem 1.15rem;
  background: var(--surface);
}

.comment__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.35rem 0.75rem;
  margin-bottom: 0.5rem;
}

.comment__name {
  font-size: 0.9rem;
}

.comment__email {
  font-size: 0.8rem;
  color: var(--accent);
  text-decoration: none;
}

.comment__email:hover {
  text-decoration: underline;
}

.comment__body {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--text);
}
</style>
