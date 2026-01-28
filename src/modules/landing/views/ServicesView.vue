<script setup>
import { useRouter } from 'vue-router'
import NavBar from '../../../components/NavBar.vue'
import Footer from '../../../components/Footer.vue'
import BaseButton from '../../../core/components/BaseButton.vue'

const router = useRouter()

const services = [
  {
    id: 'aides-memoires',
    title: 'Aides-mémoires',
    description: 'Nous concevons des aides-mémoires clairs et synthétiques pour faciliter la compréhension et la révision.',
    for: ['Élèves', 'Étudiants'],
    formats: ['PDF', 'Word']
  },
  {
    id: 'cv',
    title: 'Rédaction de CV',
    description: 'Un CV bien rédigé augmente vos chances d’être convoqué en entretien.',
    inclusions: ['Design moderne', 'Mise en page professionnelle', 'Contenu adapté au poste']
  },
  {
    id: 'lettre',
    title: 'Lettre de motivation',
    description: 'Une lettre personnalisée qui met en valeur votre profil et vos compétences.'
  },
  {
    id: 'articles',
    title: 'Rédaction d’articles',
    description: 'Articles clairs, bien structurés et originaux, respectant les consignes demandées.'
  }
]

const goToContact = () => {
  router.push('/contact')
}
</script>

<template>
  <div class="services-page">
    <NavBar />
    
    <header class="page-header section-padding">
      <div class="container text-center">
        <h1>Nos Services en Détail</h1>
        <p>Découvrez comment nous pouvons vous aider à briller.</p>
      </div>
    </header>
    
    <section class="services-list section-padding">
      <div class="container">
        <div v-for="service in services" :key="service.id" :id="service.id" class="service-detail-item mb-lg">
          <div class="service-info">
            <h2>{{ service.title }}</h2>
            <p class="desc">{{ service.description }}</p>
            
            <div v-if="service.for" class="meta-block">
              <h4>Pour qui ?</h4>
              <ul>
                <li v-for="item in service.for" :key="item">{{ item }}</li>
              </ul>
            </div>
            
            <div v-if="service.formats" class="meta-block">
              <h4>Formats</h4>
              <div class="tags">
                <span v-for="tag in service.formats" :key="tag" class="tag">{{ tag }}</span>
              </div>
            </div>
            
            <div v-if="service.inclusions" class="meta-block">
              <h4>Inclus</h4>
              <ul>
                <li v-for="item in service.inclusions" :key="item">{{ item }}</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div class="text-center mt-xl">
          <BaseButton size="lg" variant="primary" @click="goToContact">Demander un devis</BaseButton>
        </div>
      </div>
    </section>
    
    <Footer />
  </div>
</template>

<style scoped>
.page-header {
  background-color: var(--primary);
  color: var(--text-white);
  padding-top: 8rem;
}

.page-header h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.service-detail-item {
  background: var(--background);
  padding: 3rem;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-sm);
}

.service-info h2 {
  font-size: 2rem;
  color: var(--primary);
  margin-bottom: 1.5rem;
}

.desc {
  font-size: 1.125rem;
  color: var(--text-muted);
  margin-bottom: 2rem;
}

.meta-block {
  margin-bottom: 1.5rem;
}

.meta-block h4 {
  color: var(--text-main);
  margin-bottom: 0.5rem;
}

.meta-block ul {
  list-style: disc;
  padding-left: 1.5rem;
  color: var(--text-muted);
}

.tags {
  display: flex;
  gap: 0.5rem;
}

.tag {
  background: var(--surface);
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-sm);
  font-size: 0.875rem;
  color: var(--primary);
  font-weight: 500;
}

@media (max-width: 768px) {
  .service-detail-item {
    padding: 1.5rem;
  }
}
</style>
