<template>
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-section contact">
          <h3>Contactez-nous</h3>
          <p>9 Rue Georges Et Mai Politzer, 75012 Paris, France</p>
          <p>Tél : +33 1 23 45 67 89</p>
          <p>Email : wrthls@info.com</p>
        </div>
        <div class="footer-section links">
          <h3>Liens Utiles</h3>
          <ul>
            <li><router-link to="/">Accueil</router-link></li>
            <li><router-link to="/articles">Articles</router-link></li>
            <li><router-link to="/panier">Panier</router-link></li>
            <li><router-link to="/admin">Admin</router-link></li>
          </ul>
        </div>
        <div class="footer-section newsletter">
          <h3>Newsletter</h3>
          <p>Inscrivez-vous pour recevoir nos dernières nouvelles et offres.</p>
          <form @submit.prevent="subscribe">
            <input type="email" v-model="email" placeholder="Votre email" required />
            <button type="submit">S'abonner</button>
          </form>
        </div>
        <div class="footer-section social">
          <h3>Suivez-nous</h3>
          <div class="social-icons">
                <a href="https://instagram.com" target="_blank" rel="noopener">
                <font-awesome-icon :icon="['fab', 'instagram']" />
                </a>
                <a href="https://x.com" target="_blank" rel="noopener">
                <font-awesome-icon :icon="['fab', 'x-twitter']"/>
                </a>
                <a href="https://apple.com" target="_blank" rel="noopener">
                    <font-awesome-icon :icon="['fab', 'apple']" />
                </a>
            </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2025 WRTHLS. Tous droits réservés.</p>
      </div>
    </footer>
  </template>
  
  <script>
  import Swal from 'sweetalert2'

  export default {
    name: 'FooterComponent',
    data() {
      return { email: '' }
    },
    methods: {
      subscribe() {
        Swal.fire("Merci pour votre inscription !");

        this.email = ''
      }
    }
  }
  </script>
  
  <style scoped>
  .footer {
    background-color: #35495e;
    color: #fff;
    padding: 2rem 1rem;
  }
  .footer-container {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    margin-bottom: 2rem;
  }
  .footer-section {
    flex: 1 1 200px;
    margin: 1rem;
  }
  .footer-section h3 {
    margin-bottom: 1rem;
    font-size: 1.2rem;
    color: #fff;
  }
  .footer-section p,
  .footer-section ul,
  .footer-section form {
    font-size: 0.9rem;
    line-height: 1.5;
  }
  .footer-section ul {
    list-style: none;
    padding: 0;
  }
  .footer-section ul li {
    margin-bottom: 0.5rem;
  }
  .footer-section ul li a {
    color: #fff;
    text-decoration: none;
    transition: color 0.2s ease;
  }
  .footer-section ul li a:hover {
    color: #4169E1;
  }
  .footer-section form {
    display: flex;
    flex-direction: column;
  }
  .footer-section form input {
    padding: 0.5rem;
    border-radius: 4px;
    border: none;
    margin-bottom: 0.5rem;
  }
  .footer-section form button {
    padding: 0.5rem;
    border: none;
    border-radius: 4px;
    background-color: #4169E1;
    color: #fff;
    cursor: pointer;
    transition: background-color 0.2s ease;
  }
  .footer-section form button:hover {
    background-color: #365fba;
  }
  .social-icons a {
    margin-right: 1rem;
    font-size: 1.2rem;
    color: #fff;
    transition: color 0.2s ease;
  }
  .social-icons a:hover {
    color: #4169E1;
  }
  .footer-bottom {
    text-align: center;
    border-top: 1px solid #fff;
    padding-top: 1rem;
    font-size: 0.8rem;
  }
  @media (max-width: 768px) {
    .footer-container {
      flex-direction: column;
      align-items: center;
    }
    .footer-section {
      margin: 1rem 0;
    }
  }
  </style>
  