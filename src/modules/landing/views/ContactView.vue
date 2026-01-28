<script setup>
import { ref } from 'vue'
import NavBar from '../../../components/NavBar.vue'
import Footer from '../../../components/Footer.vue'
import BaseInput from '../../../core/components/BaseInput.vue'
import BaseButton from '../../../core/components/BaseButton.vue'
import { CONTACT_INFO, WHATSAPP_BASE_URL } from '../../../constants'

const form = ref({
  name: '',
  contact: '',
  service: '',
  message: ''
})

const handleSubmit = () => {
  if (!form.value.name || !form.value.contact || !form.value.service || !form.value.message) {
    alert('Veuillez remplir tous les champs.')
    return
  }

  const message = `Bonjour ProREDAC !
Voici une nouvelle demande de service :
- Nom : ${form.value.name}
- Contact : ${form.value.contact}
- Service : ${form.value.service}
- Message : ${form.value.message}`

  const encodedMessage = encodeURIComponent(message)
  const whatsappUrl = `${WHATSAPP_BASE_URL}${CONTACT_INFO.whatsappRaw}?text=${encodedMessage}`
  
  window.open(whatsappUrl, '_blank')
}
</script>

<template>
  <div class="contact-page">
    <NavBar />
    
    <header class="page-header section-padding">
      <div class="container text-center">
        <h1>Contactez-nous</h1>
        <p>Une question ? Un projet ? Nous sommes à votre écoute.</p>
      </div>
    </header>
    
    <section class="contact-content section-padding">
      <div class="container">
        <div class="contact-grid">
          <div class="contact-info">
            <h2>Nos Coordonnées</h2>
            <div class="info-item">
              <span class="icon">📱</span>
              <div>
                <h4>WhatsApp</h4>
                <p>{{ CONTACT_INFO.whatsapp }}</p>
              </div>
            </div>
            <div class="info-item">
              <span class="icon">✉️</span>
              <div>
                <h4>Email</h4>
                <p>{{ CONTACT_INFO.email }}</p>
              </div>
            </div>
            <div class="info-item">
              <span class="icon">📍</span>
              <div>
                <h4>Localisation</h4>
                <p>{{ CONTACT_INFO.location }}</p>
              </div>
            </div>
          </div>
          
          <div class="contact-form-wrapper">
            <form @submit.prevent="handleSubmit" class="contact-form">
              <BaseInput v-model="form.name" label="Nom" placeholder="Votre nom complet" />
              <BaseInput v-model="form.contact" label="Email ou WhatsApp" placeholder="Comment vous recontacter ?" />
              
              <div class="form-group">
                <label class="label">Service souhaité</label>
                <select v-model="form.service" class="select">
                  <option value="">Sélectionnez un service</option>
                  <option value="cv">Rédaction de CV</option>
                  <option value="lettre">Lettre de motivation</option>
                  <option value="aide">Aide-mémoire</option>
                  <option value="article">Rédaction d'article</option>
                </select>
              </div>
              
              <div class="form-group">
                <label class="label">Message</label>
                <textarea v-model="form.message" class="textarea" placeholder="Dites-nous en plus..."></textarea>
              </div>
              
              <BaseButton type="submit" variant="primary" fullWidth>Envoyer le message</BaseButton>
            </form>
          </div>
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

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 4rem;
}

.contact-info h2 {
  font-size: 2rem;
  color: var(--primary);
  margin-bottom: 2rem;
}

.info-item {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.info-item .icon {
  font-size: 2rem;
}

.info-item h4 {
  color: var(--text-main);
  margin-bottom: 0.25rem;
}

.info-item p {
  color: var(--text-muted);
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 3rem;
  background: var(--surface);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.label {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-muted);
}

.select, .textarea {
  padding: 0.75rem 1rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border);
  background: var(--background);
  font-family: inherit;
  font-size: 1rem;
  outline: none;
  transition: var(--transition);
}

.select:focus, .textarea:focus {
  border-color: var(--secondary);
  box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.1);
}

.textarea {
  min-height: 120px;
  resize: vertical;
}

@media (max-width: 768px) {
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .contact-form {
    padding: 1.5rem;
  }
}
</style>
