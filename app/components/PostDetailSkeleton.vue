<template>
  <div
    class="detail-skel"
    aria-hidden="true"
  >
    <LoadingSkeleton
      class="detail-skel__post"
      :rows="4"
    />

    <h2 class="detail-skel__heading">
      Comentários
    </h2>
    <ul class="detail-skel__comments">
      <li
        v-for="n in 4"
        :key="n"
        class="detail-skel__comment"
      >
        <LoadingSkeleton :rows="2" />
      </li>
    </ul>
  </div>
</template>

<style scoped>
.detail-skel {
  max-width: 42rem;
}

.detail-skel__post {
  margin-bottom: 2.5rem;
}

.detail-skel__heading {
  margin: 0 0 1rem;
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--muted);
}

.detail-skel__comments {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.detail-skel__comment {
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1rem 1.15rem;
  background: var(--surface);
}
</style>
