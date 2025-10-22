<template>
  <div class="login-page">
    <h1>Connexion</h1>
    <form @submit.prevent="handleLogin">
      <div class="form-group">
        <label for="email">Email</label>
        <input type="email" id="email" v-model="email" required />
      </div>
      <div class="form-group">
        <label for="password">Mot de passe</label>
        <input type="password" id="password" v-model="password" required />
      </div>
      <button type="submit" class="btn-primary">Se connecter</button>
    </form>
  </div>
</template>

<script>
import Swal from 'sweetalert2'
import { auth } from '@/auth'
import { userStore } from '@/store/userStore'

export default {
  name: 'LoginView',
  data() {
    return {
      email: '',
      password: ''
    }
  },
  methods: {
    handleLogin() {
      if (this.email && this.password) {
        const existingUser = userStore.users.find(
          user => user.email === this.email && user.password === this.password
        );
        if (existingUser) {
          auth.login({ email: this.email });

          Swal.fire({
            title: 'Connexion réussie!',
            text: 'Vous êtes maintenant connectés!',
            icon: 'success'
          }).then(() => {
            this.$router.push({ name: 'Accueil', query: { message: 'Connexion réussie !' } });
          });
        } else {
          alert('Email ou mot de passe incorrect.');
        }
      } else {
        alert('Veuillez remplir tous les champs.');
      }
    }
  }
}
</script>

<style scoped>
.login-page {
  max-width: 400px;
  margin: 2rem auto;
  padding: 2rem;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 8px 16px rgba(0,0,0,0.1);
}
h1 {
  text-align: center;
  margin-bottom: 1.5rem;
  color: #333;
}
.form-group {
  margin-bottom: 1rem;
}
label {
  display: block;
  margin-bottom: 0.5rem;
  color: #555;
}
input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 1rem;
}
button.btn-primary {
  width: 100%;
  background-color: #4169e1;
  color: #fff;
  border: none;
  padding: 0.75rem;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
}
button.btn-primary:hover {
  background-color: #4309e2;
}
</style>
