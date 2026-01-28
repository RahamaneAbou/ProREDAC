<script setup>
import { useRouter } from 'vue-router'
import BaseCard from '../../../core/components/BaseCard.vue'
import BaseButton from '../../../core/components/BaseButton.vue'

const router = useRouter()

const services = [
  {
    title: 'Aides-mémoires',
    description: 'Des résumés clairs, structurés et faciles à comprendre pour élèves et étudiants.',
    icon: '📚'
  },
  {
    title: 'Rédaction de CV',
    description: 'CV modernes, professionnels et adaptés au poste recherché.',
    icon: '📄'
  },
  {
    title: 'Lettres de motivation',
    description: 'Lettres convaincantes, personnalisées et efficaces.',
    icon: '✉️'
  },
  {
    title: 'Rédaction d’articles',
    description: 'Articles scolaires, académiques ou web, bien structurés et originaux.',
    icon: '✍️'
  }
]

const goToContact = () => {
  router.push('/contact')
}
</script>

<template>
  <section id="services" class="section-padding">
    <div class="container">
      <div class="section-header text-center mb-lg">
        <h2>Nos Services</h2>
        <p class="subtitle">Des solutions de rédaction sur mesure pour votre succès.</p>
      </div>
      
      <div class="services-grid">
        <BaseCard 
          v-for="service in services" 
          :key="service.title"
          :title="service.title"
          :description="service.description"
          :icon="service.icon"
        >
          <template #footer>
            <BaseButton variant="outline" size="sm" fullWidth @click="goToContact">Demander ce service</BaseButton>
          </template>
        </BaseCard>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-header h2 {
  font-size: 2.5rem;
  color: var(--primary);
  margin-bottom: 1rem;
}

.subtitle {
  color: var(--text-muted);
  font-size: 1.125rem;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}
</style>
