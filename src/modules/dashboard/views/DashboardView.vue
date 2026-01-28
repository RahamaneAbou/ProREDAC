<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import BaseButton from '../../../core/components/BaseButton.vue'

const router = useRouter()
const stats = [
  { label: 'Projets actifs', value: '12', trend: '+2' },
  { label: 'Mots rédigés', value: '45.2k', trend: '+15%' },
  { label: 'Revenu mensuel', value: '2,450€', trend: '+8%' }
]

const handleLogout = () => {
  localStorage.removeItem('token')
  router.push('/login')
}
</script>

<template>
  <div class="dashboard-layout">
    <aside class="sidebar glass">
      <div class="sidebar-header">
        <div class="logo-icon">P</div>
        <span class="logo-text">ProREDAC</span>
      </div>
      
      <nav class="sidebar-nav">
        <a href="#" class="active">Vue d'ensemble</a>
        <a href="#">Mes Projets</a>
        <a href="#">Facturation</a>
        <a href="#">Paramètres</a>
      </nav>
      
      <div class="sidebar-footer">
        <button @click="handleLogout" class="logout-btn">Déconnexion</button>
      </div>
    </aside>
    
    <main class="dashboard-content">
      <header class="content-header">
        <h1>Tableau de bord</h1>
        <div class="user-profile">
          <span>Jean Dupont</span>
          <div class="avatar">JD</div>
        </div>
      </header>
      
      <div class="stats-grid">
        <div v-for="stat in stats" :key="stat.label" class="stat-card glass">
          <span class="stat-label">{{ stat.label }}</span>
          <div class="stat-main">
            <span class="stat-value">{{ stat.value }}</span>
            <span class="stat-trend">{{ stat.trend }}</span>
          </div>
        </div>
      </div>
      
      <section class="recent-projects glass">
        <div class="section-header">
          <h2>Projets Récents</h2>
          <BaseButton size="sm">Nouveau Projet</BaseButton>
        </div>
        
        <table class="projects-table">
          <thead>
            <tr>
              <th>Nom du Projet</th>
              <th>Statut</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Guide SEO 2026</td>
              <td><span class="badge in-progress">En cours</span></td>
              <td>28 Jan 2026</td>
              <td><button class="action-btn">Éditer</button></td>
            </tr>
            <tr>
              <td>Article Blog Tech</td>
              <td><span class="badge completed">Terminé</span></td>
              <td>25 Jan 2026</td>
              <td><button class="action-btn">Voir</button></td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
  </div>
</template>

<style scoped>
.dashboard-layout {
  display: flex;
  min-height: 100vh;
  background: #0a0f1d;
}

.sidebar {
  width: 280px;
  border-right: 1px solid var(--surface-border);
  display: flex;
  flex-direction: column;
  padding: 2rem;
  position: sticky;
  top: 0;
  height: 100vh;
}

.sidebar-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 3rem;
}

.logo-icon {
  width: 32px;
  height: 32px;
  background: var(--grad-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  font-weight: 700;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
}

.sidebar-nav a {
  padding: 0.75rem 1rem;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  font-weight: 500;
}

.sidebar-nav a.active, .sidebar-nav a:hover {
  background: rgba(255, 255, 255, 0.05);
  color: white;
}

.logout-btn {
  width: 100%;
  padding: 0.75rem;
  color: var(--accent);
  text-align: left;
  font-weight: 600;
}

.dashboard-content {
  flex: 1;
  padding: 3rem;
  overflow-y: auto;
}

.content-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.avatar {
  width: 40px;
  height: 40px;
  background: var(--surface-border);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.stat-card {
  padding: 1.5rem;
  border-radius: var(--radius-lg);
}

.stat-label {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin-bottom: 0.5rem;
  display: block;
}

.stat-main {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

.stat-value {
  font-size: 1.75rem;
  font-weight: 700;
}

.stat-trend {
  font-size: 0.875rem;
  color: #10b981;
}

.recent-projects {
  padding: 2rem;
  border-radius: var(--radius-lg);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.projects-table {
  width: 100%;
  border-collapse: collapse;
}

.projects-table th {
  text-align: left;
  padding: 1rem;
  color: var(--text-secondary);
  font-size: 0.875rem;
  border-bottom: 1px solid var(--surface-border);
}

.projects-table td {
  padding: 1.25rem 1rem;
  border-bottom: 1px solid var(--surface-border);
}

.badge {
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 600;
}

.badge.in-progress { background: rgba(245, 158, 11, 0.1); color: #f59e0b; }
.badge.completed { background: rgba(16, 185, 129, 0.1); color: #10b981; }

.action-btn {
  color: var(--primary);
  font-weight: 600;
}

@media (max-width: 1024px) {
  .sidebar { width: 80px; padding: 1.5rem 1rem; }
  .logo-text, .sidebar-nav span, .logout-btn { display: none; }
  .sidebar-header { justify-content: center; }
}

@media (max-width: 768px) {
  .dashboard-layout { flex-direction: column; }
  .sidebar { width: 100%; height: auto; border-right: none; border-bottom: 1px solid var(--surface-border); }
  .dashboard-content { padding: 1.5rem; }
}
</style>
