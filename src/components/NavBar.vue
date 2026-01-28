<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <nav class="navbar" :class="{ 'scrolled': isScrolled }">
    <div class="container">
      <router-link to="/" class="logo">
        <div class="logo-icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 19L19 12L22 15L15 22L12 19Z" fill="white"/>
            <path d="M18 13L11 20L2 20L2 11L9 4L18 13Z" fill="white" fill-opacity="0.3"/>
            <path d="M21 3L11 13" stroke="white" stroke-width="2" stroke-linecap="round"/>
            <path d="M21 3L18 6" stroke="white" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
        <span class="logo-text">Pro<span>REDAC</span></span>
      </router-link>

      <div class="nav-links" :class="{ 'active': isMobileMenuOpen }">
        <router-link to="/" @click="isMobileMenuOpen = false">Accueil</router-link>
        <router-link to="/services" @click="isMobileMenuOpen = false">Services</router-link>
        <router-link to="/a-propos" @click="isMobileMenuOpen = false">À Propos</router-link>
        <router-link to="/contact" @click="isMobileMenuOpen = false">Contact</router-link>
      </div>

      <button class="menu-toggle" @click="isMobileMenuOpen = !isMobileMenuOpen">
        <span class="bar" :class="{ 'open': isMobileMenuOpen }"></span>
        <span class="bar" :class="{ 'open': isMobileMenuOpen }"></span>
        <span class="bar" :class="{ 'open': isMobileMenuOpen }"></span>
      </button>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 1.5rem 0;
  background: transparent;
  transition: var(--transition);
}

.navbar.scrolled {
  padding: 1rem 0;
  background: var(--background);
  box-shadow: var(--shadow-sm);
}

.container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.logo-icon {
  width: 40px;
  height: 40px;
  background: var(--primary);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  padding: 8px;
  box-shadow: var(--shadow-sm);
}

.logo-icon svg {
  width: 100%;
  height: 100%;
}

.logo-text {
  font-family: 'Poppins', sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary);
}

.logo-text span {
  color: var(--secondary);
}

.nav-links {
  display: flex;
  gap: 2rem;
}

.nav-links a {
  font-weight: 500;
  color: var(--text-muted);
}

.nav-links a:hover, .nav-links a.router-link-active {
  color: var(--primary);
}

.menu-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
}

.bar {
  width: 25px;
  height: 2px;
  background: var(--primary);
  transition: var(--transition);
}

.bar.open:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.bar.open:nth-child(2) { opacity: 0; }
.bar.open:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

@media (max-width: 768px) {
  .menu-toggle { display: flex; }
  
  .nav-links {
    position: fixed;
    top: 0;
    right: -100%;
    width: 70%;
    height: 100vh;
    background: var(--background);
    flex-direction: column;
    padding: 6rem 2rem;
    box-shadow: var(--shadow-lg);
    transition: var(--transition);
  }
  
  .nav-links.active {
    right: 0;
  }
}
</style>
