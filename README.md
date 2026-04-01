# Hit Digital — Nuxt 4 + JSONPlaceholder

Aplicação de referência que consome a API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com/) com **Nuxt 4.4**, **TypeScript**, **SSR** e o **data layer** atual (`useAsyncData` / `$fetch`).

## Requisitos

- Node.js compatível com Nuxt 4 (recomendado: LTS atual)

## Scripts

```bash
npm install
npm run dev      # http://localhost:3000 → redireciona para /posts
npm run build
npm run preview  # build de produção local
```

## Rotas

| Rota          | Descrição                           |
| ------------- | ----------------------------------- |
| `/`           | Redireciona para `/posts`           |
| `/posts`      | Listagem de posts (SSR)             |
| `/posts/[id]` | Detalhe do post e comentários (SSR) |

## Estrutura de pastas (Nuxt 4)

O código da aplicação vive em **`app/`** (layout recomendado na [documentação Nuxt 4](https://nuxt.com/docs/4.x/getting-started/introduction)): páginas, componentes, composables e assets.

Tipos compartilhados entre camadas ficam em **`shared/`**, resolvíveis como `#shared/...` (tsconfig gerado pelo Nuxt). Separação prática:

- **`app/`** — UI, composables e utilitários do front.
- **`shared/`** — modelos de domínio da API e augmentations de tipo (ex.: `RouteMeta` para SEO).
- **`server/`** — (opcional) rotas Nitro; este projeto não precisa de BFF porque a API é externa e pública.

## Decisões técnicas

### SSR e ausência de `onMounted` + `fetch`

Toda carga de dados ocorre em **composables** com **`await useAsyncData(...)`** nas páginas. No servidor, o Nuxt executa o handler antes de enviar o HTML; no cliente, o resultado é **rehidratado** a partir do payload quando possível, evitando trabalho duplicado e mantendo o HTML útil para SEO e para usuários sem JavaScript.

### Cache e `getCachedData`

Cada recurso usa uma **key estável** (`jsonplaceholder-posts`, `jsonplaceholder-post-detail-{id}`). A opção **`getCachedData`** lê primeiro `nuxtApp.payload.data` e `nuxtApp.static.data`; se existir entrada para aquela key, o Nuxt **não dispara outro fetch** naquela navegação. Combinado com **`dedupe: 'defer'`**, isso **reduz requisições redundantes** quando a mesma key é solicitada em paralelo.

Documentação: [useAsyncData](https://nuxt.com/docs/4.x/api/composables/use-async-data) (seção _getCachedData_).

### Composables `usePosts` e `usePost`

- **`usePosts`**: uma chamada `$fetch` à lista `/posts`.
- **`usePost(id)`**: **`Promise.all`** para `/posts/:id` e `/posts/:id/comments`, retornando um único objeto `{ post, comments }` sob uma única key — estado coeso e um único ciclo `pending` / `error` na página de detalhe.

Os componentes **não** fazem fetch; apenas recebem **props**.

### SEO

- **`definePageMeta`**: nome da rota (`name`) e campos customizados **`seoTitle` / `seoDescription`** na listagem (estendidos em `shared/types/route-meta.d.ts`), alinhados ao `route.meta`.
- **`useSeoMeta`**: título e descrição dinâmicos (na listagem, a partir do meta estático; no detalhe, a partir do post carregado).

### Prefetch

Os cards usam **`<NuxtLink prefetch>`** para pré-carregar middleware, layouts e payload quando o link entra em viewport (comportamento padrão do Nuxt Link com prefetch habilitado).

### Estado de carregamento (UX)

Enquanto `pending` está ativo, a interface mostra **placeholders em formato de skeleton** (blocos com animação leve de brilho), em vez de um spinner circular. Isso mantém o **layout estável**: o usuário percebe onde vão aparecer título, texto e lista, e evita o “salto” visual quando os dados chegam.

Na listagem e no detalhe entram **componentes dedicados** (`PostListSkeleton`, `PostDetailSkeleton`); o `LoadingSkeleton.vue` concentra o bloco reutilizável de linhas com animação de brilho.

Para acessibilidade, o bloco de carregamento comunica **estado a leitores de tela** (`role="status"`, `aria-live` onde faz sentido e texto “Carregando…” oculto visualmente quando necessário).

## Stack

- [Nuxt 4](https://nuxt.com/docs/4.x)
- [Vue 3](https://vuejs.org/) (Composition API, `<script setup>`)
- Fetch via **`$fetch`** (ofetch integrado ao Nuxt), sem axios

## API

Todos os dados vêm de `https://jsonplaceholder.typicode.com` (posts e comentários).
