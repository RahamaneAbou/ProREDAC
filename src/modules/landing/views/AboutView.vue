<script setup>
import NavBar from '../../../components/NavBar.vue'
import Footer from '../../../components/Footer.vue'
</script>

<template>
  <div class="about-page">
    <NavBar />
    
    <header class="page-header section-padding">
      <div class="container text-center">
        <h1>À propos de nous</h1>
      </div>
    </header>
    
    <section class="about-content section-padding">
      <div class="container">
        <div class="content-grid">
          <div class="text-block">
            <p>Nous sommes une équipe passionnée par l’éducation et l’accompagnement professionnel. Notre objectif est d’aider les élèves, étudiants et professionnels à atteindre leurs objectifs académiques et professionnels grâce à des documents de qualité.</p>
            <p>Forts de notre expérience, nous mettons un point d'honneur à fournir un travail soigné, personnalisé et livré dans les meilleurs délais.</p>
          </div>
          <div class="image-block">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80" alt="Notre équipe" class="about-img" />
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

.content-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.text-block p {
  font-size: 1.125rem;
  color: var(--text-muted);
  margin-bottom: 1.5rem;
}

.about-img {
  width: 100%;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
}

@media (max-width: 768px) {
  .content-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
</style>
