<script setup>
defineProps({
  title: String,
  description: String,
  icon: String
})
</script>

<template>
  <div class="base-card">
    <div v-if="icon" class="icon-wrapper">
      <span class="icon">{{ icon }}</span>
    </div>
    <h3 v-if="title" class="title">{{ title }}</h3>
    <p v-if="description" class="description">{{ description }}</p>
    <div class="card-footer">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<style scoped>
.base-card {
  background: var(--background);
  padding: 2rem;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-sm);
  transition: var(--transition);
  display: flex;
  flex-direction: column;
  height: 100%;
}

.base-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-lg);
  border-color: var(--secondary);
}

.icon-wrapper {
  width: 50px;
  height: 50px;
  background: var(--surface);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
}

.title {
  font-size: 1.25rem;
  margin-bottom: 1rem;
  color: var(--primary);
}

.description {
  color: var(--text-muted);
  font-size: 0.9375rem;
  flex-grow: 1;
}

.card-footer {
  margin-top: 1.5rem;
}
</style>
