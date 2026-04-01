import type { PostDetailPayload } from '#shared/types/jsonplaceholder'
import { API_BASE } from '~/utils/constants'

function postDetailCacheKey(id: string) {
  return `jsonplaceholder-post-detail-${id}`
}

export async function usePost(id: string) {
  const nuxtApp = useNuxtApp()
  const key = postDetailCacheKey(id)

  const { data, pending, error, refresh } = await useAsyncData<PostDetailPayload>(
    key,
    async (_app, { signal }) => {
      const [post, comments] = await Promise.all([
        $fetch<PostDetailPayload['post']>(`${API_BASE}/posts/${id}`, {
          signal,
        }),
        $fetch<PostDetailPayload['comments']>(
          `${API_BASE}/posts/${id}/comments`,
          { signal },
        ),
      ])
      return { post, comments }
    },
    {
      getCachedData: (cacheKey) =>
        nuxtApp.payload.data[cacheKey] ?? nuxtApp.static.data[cacheKey],
      dedupe: 'defer',
    },
  )

  return { data, pending, error, refresh }
}
