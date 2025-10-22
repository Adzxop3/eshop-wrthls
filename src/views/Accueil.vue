<template>
  <div class="accueil">
    <h1>Bienvenue sur WRTHLS.</h1>
    <p class="subtitle">Les meilleurs articles aux meilleurs prix.</p>
    <p v-if="$route.query.message" class="notification">{{ $route.query.message }}</p>
    <router-link to="/articles" class="btn-primary">Voir les articles</router-link>
  </div>
</template>

<script>
export default {
  name: 'AccueilView'
}
</script>

<style scoped>
.accueil {
  text-align: center;
  padding: 2rem;
  margin-top: 2rem;
}
h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  color: #333;
}
.subtitle {
  font-size: 1.2rem;
  color: #555;
  margin-bottom: 1.5rem;
}
.notification {
  background-color: #d4edda;
  color: #155724;
  padding: 1rem;
  border: 1px solid #c3e6cb;
  border-radius: 4px;
  margin-bottom: 1.5rem;
}
.btn-primary {
  display: inline-block;
  background-color: #4169e1;
  color: #fff;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: bold;
  transition: background-color 0.2s ease;
}
.btn-primary:hover {
  background-color: #4309e2;
}
</style>
