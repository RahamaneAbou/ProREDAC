<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import BaseInput from '../../../core/components/BaseInput.vue'
import BaseButton from '../../../core/components/BaseButton.vue'

const router = useRouter()
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

const handleLogin = async () => {
  if (!email.value || !password.value) {
    error.value = 'Veuillez remplir tous les champs.'
    return
  }
  
  loading.value = true
  error.value = ''
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    localStorage.setItem('token', 'fake-jwt-token')
    router.push('/dashboard')
  } catch (err) {
    error.value = 'Identifiants invalides.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="auth-page">
    <div class="auth-card glass fade-in">
      <router-link to="/" class="back-link">← Retour</router-link>
      
      <div class="auth-header">
        <h1>Connexion</h1>
        <p>Accédez à votre espace ProREDAC</p>
      </div>
      
      <form @submit.prevent="handleLogin" class="auth-form">
        <BaseInput
          v-model="email"
          label="Email"
          type="email"
          placeholder="votre@email.com"
          :error="error && !email ? 'Email requis' : ''"
        />
        
        <BaseInput
          v-model="password"
          label="Mot de passe"
          type="password"
          placeholder="••••••••"
          :error="error && !password ? 'Mot de passe requis' : ''"
        />
        
        <div v-if="error" class="form-error">{{ error }}</div>
        
        <BaseButton type="submit" :loading="loading" size="lg">
          Se connecter
        </BaseButton>
      </form>
      
      <div class="auth-footer">
        Pas encore de compte ? <router-link to="/register">S'inscrire</router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify(center);
  padding: 2rem;
  background: radial-gradient(circle at top right, rgba(99, 102, 241, 0.15), transparent),
              radial-gradient(circle at bottom left, rgba(168, 85, 247, 0.15), transparent);
}

.auth-card {
  width: 100%;
  max-width: 450px;
  padding: 3rem;
  border-radius: var(--radius-lg);
  position: relative;
}

.back-link {
  position: absolute;
  top: 1.5rem;
  left: 1.5rem;
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.auth-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.auth-header h1 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.auth-header p {
  color: var(--text-secondary);
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-error {
  color: var(--accent);
  font-size: 0.875rem;
  text-align: center;
}

.auth-footer {
  margin-top: 2rem;
  text-align: center;
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.auth-footer a {
  color: var(--primary);
  font-weight: 600;
}
</style>
