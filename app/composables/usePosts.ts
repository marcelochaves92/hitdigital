import type { Post } from '#shared/types/jsonplaceholder'
import { API_BASE } from '~/utils/constants'

const POSTS_CACHE_KEY = 'jsonplaceholder-posts'

export async function usePosts() {
  const nuxtApp = useNuxtApp()

  const { data, pending, error, refresh } = await useAsyncData<Post[]>(
    POSTS_CACHE_KEY,
    (_app, { signal }) => $fetch<Post[]>(`${API_BASE}/posts`, { signal }),
    {
      getCachedData: (key) =>
        nuxtApp.payload.data[key] ?? nuxtApp.static.data[key],
      dedupe: 'defer',
    },
  )

  return { data, pending, error, refresh }
}
