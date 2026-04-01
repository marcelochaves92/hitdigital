<script setup lang="ts">
const route = useRoute()
const rawId = route.params.id
const idParam = Array.isArray(rawId) ? rawId[0] : rawId

if (!idParam || !/^\d+$/.test(String(idParam))) {
  throw showError({
    statusCode: 404,
    statusMessage: 'Identificador de post inválido.',
  })
}

const postId = String(idParam)

definePageMeta({
  name: 'post-detail',
})

const { data, pending, error, refresh } = await usePost(postId)

useSeoMeta({
  title: computed(() =>
    data.value?.post.title
      ? `${data.value.post.title} — Post`
      : 'Post',
  ),
  description: computed(() =>
    data.value?.post.body
      ? data.value.post.body.slice(0, 160)
      : '',
  ),
})
</script>

<template>
  <main class="page">
    <NuxtLink to="/posts" class="back-link">
      ← Voltar aos posts
    </NuxtLink>
    <PostDetailSkeleton v-if="pending" />
    <div v-else-if="error" class="error-panel" role="alert">
      <p>Não foi possível carregar este post.</p>
      <button type="button" class="btn" @click="refresh()">
        Tentar de novo
      </button>
    </div>
    <PostDetail v-else-if="data" :post="data.post" :comments="data.comments" />
  </main>
</template>
