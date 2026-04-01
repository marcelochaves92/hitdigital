export {}

declare module 'vue-router' {
  interface RouteMeta {
    seoTitle?: string
    seoDescription?: string
  }
}
