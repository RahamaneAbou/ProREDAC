<script setup>
const steps = [
  { number: '01', title: 'Le client nous contacte', description: 'Par WhatsApp, email ou formulaire.' },
  { number: '02', title: 'Il explique son besoin', description: 'Détails du document, délais et préférences.' },
  { number: '03', title: 'Nous rédigeons le document', description: 'Rédaction professionnelle et soignée.' },
  { number: '04', title: 'Livraison rapide', description: 'Envoi en format PDF ou Word.' }
]
</script>

<template>
  <section class="section-padding how-it-works">
    <div class="container">
      <div class="section-header text-center mb-lg">
        <h2>Comment ça marche ?</h2>
      </div>
      
      <div class="steps-grid">
        <div v-for="step in steps" :key="step.number" class="step-item">
          <div class="step-number">{{ step.number }}</div>
          <h3>{{ step.title }}</h3>
          <p>{{ step.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-header h2 {
  font-size: 2.25rem;
  color: var(--primary);
}

.steps-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 3rem;
  position: relative;
}

.step-item {
  text-align: center;
  position: relative;
}

.step-number {
  font-size: 3rem;
  font-weight: 800;
  color: var(--secondary);
  opacity: 0.2;
  margin-bottom: -1.5rem;
}

.step-item h3 {
  font-size: 1.25rem;
  color: var(--primary);
  margin-bottom: 0.75rem;
  position: relative;
  z-index: 1;
}

.step-item p {
  color: var(--text-muted);
}

@media (min-width: 992px) {
  .step-item:not(:last-child)::after {
    content: '→';
    position: absolute;
    top: 2rem;
    right: -2rem;
    font-size: 1.5rem;
    color: var(--secondary);
    opacity: 0.5;
  }
}
</style>
