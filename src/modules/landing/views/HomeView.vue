<script setup>
import NavBar from '../../../components/NavBar.vue'
import HeroSection from '../components/HeroSection.vue'
import ServicesSection from '../components/ServicesSection.vue'
import WhyUsSection from '../components/WhyUsSection.vue'
import HowItWorksSection from '../components/HowItWorksSection.vue'
import Footer from '../../../components/Footer.vue'
</script>

<template>
  <div class="home-view">
    <NavBar />
    <HeroSection />
    <ServicesSection />
    <WhyUsSection />
    <HowItWorksSection />
    <Footer />
  </div>
</template>

<style scoped>
.home-view {
  width: 100%;
}
</style>
