<template>
  <div id="app">
    <header>
      <nav class="navbar">
        <div class="navbar-brand">
          <router-link to="/" class="brand-link">WRTHLS.</router-link>
        </div>
        <ul class="navbar-links">
          <li><router-link to="/">Accueil</router-link></li>
          <li><router-link to="/articles">Articles</router-link></li>
          <li><router-link to="/panier">Panier</router-link></li>
          <li><router-link to="/admin">Admin</router-link></li>
        </ul>
        <ul class="navbar-auth">
          <template v-if="!isAuthenticated">
            <li><router-link to="/login">Se connecter</router-link></li>
            <li><router-link to="/inscription">S'inscrire</router-link></li>
          </template>
          <template v-else>
            <li>
              <button class="btn logout-btn" @click="logout">Déconnexion</button>
            </li>
          </template>
        </ul>
      </nav>
    </header>
    <main>
      <router-view></router-view>
    </main>
    <FooterComponent />
  </div>
</template>

<script>
import { auth } from '@/auth'
import Swal from 'sweetalert2'
import FooterComponent from '@/components/FooterComponent.vue'
export default {
  name: 'App',
  components: {
    FooterComponent
  },
  computed: {
    isAuthenticated() {
      return auth.isAuthenticated;
    }
  },
  methods: {
    logout() {
      auth.logout();
      Swal.fire({
        title: 'Déconnexion réussie!',
        text: 'Vous êtes maintenant déconnectés!',
        icon: 'success'
      }).then(() => {
        this.$router.push({ name: 'Accueil', query: { message: 'Vous êtes déconnectés' } });
      });
    }
  }
}

</script>

<style scoped>
#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  font-family: Avenir, Helvetica, Arial, sans-serif;
}
header {
  background-color: #4169E1;
  padding: 1rem 2rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.navbar-brand .brand-link {
  font-size: 1.5rem;
  font-weight: bold;
  color: #fff;
  text-decoration: none;
}
.navbar-links,
.navbar-auth {
  display: flex;
  list-style: none;
  padding: 0;
  margin: 0;
}
.navbar-links li,
.navbar-auth li {
  margin-left: 1rem;
}
.navbar a {
  color: #fff;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s ease;
}
.navbar a:hover {
  color: #dcdcdc;
}
.btn.logout-btn {
  background-color: #ff4d4f;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s ease;
  color: #fff;
}
.btn.logout-btn:hover {
  background-color: #e04345;
  transform: translateY(-2px);
}
main {
  flex: 1;
  padding: 2rem;
}
footer {
  background-color: #35495e;
  color: #fff;
  text-align: center;
  padding: 1rem;
}
</style>
