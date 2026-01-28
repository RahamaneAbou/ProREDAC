<script setup>
import { useRouter } from 'vue-router'
import BaseButton from '../../../core/components/BaseButton.vue'
import { CONTACT_INFO, WHATSAPP_BASE_URL } from '../../../constants'

const router = useRouter()

const goToContact = () => {
  router.push('/contact')
}

const openWhatsApp = () => {
  const message = encodeURIComponent("Bonjour ProREDAC ! Je souhaiterais obtenir des informations sur vos services de rédaction (CV, Lettre de motivation, Aide-mémoire, Articles). Pouvez-vous m'aider ?")
  window.open(`${WHATSAPP_BASE_URL}${CONTACT_INFO.whatsappRaw}?text=${message}`, '_blank')
}
</script>

<template>
  <section class="hero">
    <div class="container">
      <div class="hero-content">
        <h1>Besoin d’un <span>CV professionnel</span>, d’une lettre de motivation ou d’un aide-mémoire de qualité ?</h1>
        <p>Nous vous accompagnons dans vos études et votre carrière grâce à des documents clairs, professionnels et personnalisés.</p>
        
        <div class="hero-actions">
          <BaseButton size="lg" variant="primary" @click="goToContact">Commander un service</BaseButton>
          <BaseButton size="lg" variant="success" @click="openWhatsApp">Nous contacter sur WhatsApp</BaseButton>
        </div>
      </div>
      
      <div class="hero-image">
        <div class="hero-blob"></div>
        <img src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80" alt="Professional Writing" class="main-img" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: 10rem 0 6rem;
  background: linear-gradient(135deg, #f0f9ff 0%, #ffffff 100%);
  overflow: hidden;
}

.container {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  align-items: center;
  gap: 4rem;
}

.hero-content h1 {
  font-size: clamp(2rem, 5vw, 3.5rem);
  color: var(--primary);
  margin-bottom: 1.5rem;
  line-height: 1.1;
}

.hero-content h1 span {
  color: var(--secondary);
}

.hero-content p {
  font-size: 1.25rem;
  color: var(--text-muted);
  margin-bottom: 2.5rem;
  max-width: 600px;
}

.hero-actions {
  display: flex;
  gap: 1rem;
}

.hero-image {
  position: relative;
}

.hero-blob {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 120%;
  height: 120%;
  background: var(--secondary);
  opacity: 0.1;
  border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
  z-index: 0;
}

.main-img {
  width: 100%;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  position: relative;
  z-index: 1;
}

@media (max-width: 992px) {
  .container {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .hero-content p {
    margin-left: auto;
    margin-right: auto;
  }
  
  .hero-actions {
    justify-content: center;
    flex-direction: column;
  }
  
  .hero-image {
    max-width: 500px;
    margin: 0 auto;
  }
}
</style>
