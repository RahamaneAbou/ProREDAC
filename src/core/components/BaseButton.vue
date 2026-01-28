<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary' // primary, secondary, success, outline
  },
  size: {
    type: String,
    default: 'md' // sm, md, lg
  },
  fullWidth: {
    type: Boolean,
    default: false
  }
})
</script>

<template>
  <button 
    class="base-button" 
    :class="[variant, size, { 'full-width': fullWidth }]"
  >
    <slot></slot>
  </button>
</template>

<style scoped>
.base-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  border-radius: var(--radius-md);
  transition: var(--transition);
  border: none;
  white-space: nowrap;
}

.full-width {
  width: 100%;
}

/* Variants */
.primary {
  background-color: var(--primary);
  color: var(--text-white);
}

.primary:hover {
  background-color: var(--primary-light);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.secondary {
  background-color: var(--secondary);
  color: var(--text-white);
}

.secondary:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

.success {
  background-color: var(--success);
  color: var(--text-white);
}

.success:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

.outline {
  background-color: transparent;
  border: 2px solid var(--primary);
  color: var(--primary);
}

.outline:hover {
  background-color: var(--primary);
  color: var(--text-white);
}

/* Sizes */
.sm { padding: 0.5rem 1rem; font-size: 0.875rem; }
.md { padding: 0.75rem 1.5rem; font-size: 1rem; }
.lg { padding: 1rem 2rem; font-size: 1.125rem; }

@media (max-width: 768px) {
  .lg { padding: 0.875rem 1.5rem; font-size: 1rem; }
}
</style>
