<script setup>
const reasons = [
  { title: 'Travail rapide et soigné', icon: '⚡' },
  { title: 'Documents 100% personnalisés', icon: '🎨' },
  { title: 'Confidentialité garantie', icon: '🔒' },
  { title: 'Prix accessibles', icon: '💰' },
  { title: 'Support client via WhatsApp', icon: '📱' }
]
</script>

<template>
  <section class="section-padding why-us">
    <div class="container">
      <div class="section-header text-center mb-lg">
        <h2>Pourquoi nous faire confiance ?</h2>
      </div>
      
      <div class="reasons-grid">
        <div v-for="reason in reasons" :key="reason.title" class="reason-item">
          <div class="reason-icon">{{ reason.icon }}</div>
          <h3>{{ reason.title }}</h3>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.why-us {
  background-color: var(--surface);
}

.section-header h2 {
  font-size: 2.25rem;
  color: var(--primary);
}

.reasons-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
}

.reason-item {
  text-align: center;
  padding: 2rem;
  background: var(--background);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  transition: var(--transition);
}

.reason-item:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-md);
}

.reason-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.reason-item h3 {
  font-size: 1.125rem;
  color: var(--text-main);
}
</style>
