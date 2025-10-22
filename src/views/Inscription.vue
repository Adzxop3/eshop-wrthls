<template>
  <div class="inscription-page">
    <h1>Inscription</h1>
    <form @submit.prevent="handleRegister">
      <div class="form-group">
        <label for="username">Nom d'utilisateur</label>
        <input type="text" id="username" v-model="username" required />
      </div>
      <div class="form-group">
        <label for="email">Email</label>
        <input type="email" id="email" v-model="email" required />
      </div>
      <div class="form-group">
        <label for="password">Mot de passe</label>
        <input type="password" id="password" v-model="password" required />
      </div>
      <button type="submit" class="btn-primary">S'inscrire</button>
    </form>
  </div>
</template>

<script>
import { auth } from '@/auth';
import { userStore } from '@/store/userStore';

export default {
  name: 'InscriptionView',
  data() {
    return {
      username: '',
      email: '',
      password: ''
    }
  },
  methods: {
    handleRegister() {
      if (this.username && this.email && this.password) {
        const existingUser = userStore.users.find(u => u.email === this.email);
        if (existingUser) {
          alert('Un compte avec cet email existe déjà.');
          return;
        }
        userStore.addUser({
          username: this.username,
          email: this.email,
          password: this.password
        });
        auth.login({ email: this.email });
        this.$router.push({ name: 'Accueil', query: { message: 'Inscription réussie !' } });
      } else {
        alert('Veuillez remplir tous les champs.');
      }
    }
  }
}
</script>

<style scoped>
.inscription-page {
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
