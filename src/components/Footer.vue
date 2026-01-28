<script setup>
import { useRouter } from 'vue-router'
import BaseButton from '../core/components/BaseButton.vue'
import { CONTACT_INFO, WHATSAPP_BASE_URL } from '../constants'

const router = useRouter()

const goToContact = () => {
  router.push('/contact')
}

const openWhatsApp = () => {
  window.open(`${WHATSAPP_BASE_URL}${CONTACT_INFO.whatsappRaw}`, '_blank')
}

const openDevWhatsApp = () => {
  window.open(`${WHATSAPP_BASE_URL}22893859310`, '_blank')
}
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-cta text-center section-padding">
        <h2>Prêt à réussir vos études ou votre carrière ?</h2>
        <div class="mt-xl">
          <BaseButton size="lg" variant="primary" @click="goToContact">Contactez-nous maintenant</BaseButton>
        </div>
      </div>
      
      <div class="footer-bottom">
        <div class="footer-info">
          <div class="logo-text">Pro<span>REDAC</span></div>
          <p>© 2026 – Tous droits réservés</p>
        </div>
        
        <div class="footer-links">
          <h4>Liens rapides</h4>
          <router-link to="/">Accueil</router-link>
          <router-link to="/services">Services</router-link>
          <router-link to="/contact">Contact</router-link>
        </div>
        
        <div class="footer-contact">
          <h4>Contact</h4>
          <a href="#" @click.prevent="openWhatsApp">WhatsApp</a>
          <a :href="`mailto:${CONTACT_INFO.email}`">Email</a>
        </div>
      </div>

      <div class="powered-by">
        <p>Propulsé par <a href="#" @click.prevent="openDevWhatsApp"><strong>ABOU-BAKARI Rahamane</strong></a></p>
        <span>Titulaire d'une licence en développement web et mobile</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background-color: var(--surface);
  border-top: 1px solid var(--border);
}

.footer-cta h2 {
  font-size: 2rem;
  color: var(--primary);
}

.footer-bottom {
  padding: 3rem 0;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 4rem;
  border-top: 1px solid var(--border);
}

.logo-text {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 1rem;
}

.logo-text span {
  color: var(--secondary);
}

.footer-info p {
  color: var(--text-muted);
}

.footer-links, .footer-contact {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.footer-links h4, .footer-contact h4 {
  color: var(--primary);
  margin-bottom: 0.5rem;
}

.footer-links a, .footer-contact a {
  color: var(--text-muted);
  font-size: 0.9375rem;
}

.footer-links a:hover, .footer-contact a:hover {
  color: var(--primary);
}

.powered-by {
  padding: 2rem 0;
  text-align: center;
  border-top: 1px dashed var(--border);
  color: var(--text-muted);
  font-size: 0.875rem;
}

.powered-by a {
  color: var(--primary);
}

.powered-by span {
  display: block;
  font-size: 0.75rem;
  margin-top: 0.25rem;
}

@media (max-width: 768px) {
  .footer-bottom {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }
}
</style>
