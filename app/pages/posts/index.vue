<script setup lang="ts">
const route = useRoute()

definePageMeta({
  name: 'posts-index',
  seoTitle: 'Teste Técnico - Hit Digital',
  seoDescription:
    'Listagem de posts com SSR, useAsyncData e cache via data layer do Nuxt 4.',
})

const { data: posts, pending, error, refresh } = await usePosts()

useSeoMeta({
  title: computed(() => String(route.meta.seoTitle ?? 'Posts')),
  description: computed(() =>
    String(route.meta.seoDescription ?? ''),
  ),
})
</script>

<template>
  <main class="page">
    <header class="page__header">
      <h1 class="page__title">
        Posts
      </h1>
      <p class="page__lead">
        Dados públicos de
        <a href="https://jsonplaceholder.typicode.com" target="_blank"
          rel="noopener noreferrer">jsonplaceholder.typicode.com</a>
        — SSR com <code>useAsyncData</code>, composable <code>usePosts</code> e
        <code>getCachedData</code> para cache em navegação.
      </p>
    </header>

    <PostListSkeleton v-if="pending" />

    <div v-else-if="error" class="error-panel" role="alert">
      <p>Não foi possível carregar os posts.</p>
      <button type="button" class="btn" @click="refresh()">
        Tentar de novo
      </button>
    </div>

    <p v-else-if="!posts?.length" class="page__empty" role="status">
      Nenhum post retornado pela API.
    </p>

    <div v-else class="posts-grid">
      <PostCard v-for="item in posts" :key="item.id" :post="item" />
    </div>
  </main>
</template>
