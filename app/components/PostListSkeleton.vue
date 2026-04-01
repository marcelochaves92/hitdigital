<template>
  <div
    class="skeleton-grid"
    aria-hidden="true"
  >
    <div
      v-for="n in 6"
      :key="n"
      class="skel"
    >
      <LoadingSkeleton :rows="3" />
    </div>
  </div>
</template>

<style scoped>
.skeleton-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
}

.skel {
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.25rem 1.35rem;
  background: var(--surface);
}
</style>
