<template>
  <div class="article-detail">
    <img v-if="article" :src="article.image" alt="Image de l'article" class="detail-image" />
    <div class="detail-info" v-if="article">
      <h1>{{ article.titre }}</h1>
      <p class="price">{{ formatPrice(article.price) }}</p>
      <p class="description">{{ article.description }}</p>
      <p class="categorie">Catégorie : {{ article.categorie }}</p>
      <div class="actions">
        <button class="btn add-btn" @click="ajouterAuPanier">Ajouter au Panier</button>
        <router-link to="/articles" class="btn back-btn">Retour aux Articles</router-link>
      </div>
    </div>
    <div v-else class="not-found">
      <p>Article non trouvé.</p>
      <router-link to="/articles" class="btn back-btn">Retour aux Articles</router-link>
    </div>
  </div>
</template>

<script>
import { cartStore } from '@/store/cartStore'
import Swal from 'sweetalert2'
export default {
  name: 'ArticleDetail',
  data() {
    return {
      article: null,
      articles: [
        {
          id: 1,
          titre: 'Manette PS5',
          description: 'Manette DualSense pour PlayStation 5, offrant une immersion totale dans vos jeux.',
          categorie: 'Accessoires',
          image: 'https://telefonika.com/wp-content/uploads/2021/02/61hhSbfrdtL._SL1500_.jpg',
          price: 69.99
        },
        {
          id: 2,
          titre: 'Console Xbox Series X',
          description: 'Console de nouvelle génération avec des performances inégalées.',
          categorie: 'Consoles',
          image: 'https://cms-assets.xboxservices.com/assets/5c/5b/5c5bf348-d948-4c48-b7cc-55aaf94f2782.png?n=642227_Hero-Gallery-0_B1_857x676.png',
          price: 499.99
        },
        {
          id: 3,
          titre: 'Téléviseur 4K',
          description: "Profitez d'une qualité d'image exceptionnelle en Ultra HD avec ce téléviseur Smart.",
          categorie: 'Téléviseurs',
          image: 'https://res.cloudinary.com/sharp-consumer-eu/image/fetch/w_3000,f_auto/https://s3.infra.brandquad.io/accounts-media/SHRP/DAM/origin/5cc24c3c-4e73-11ef-b07e-0a7512694fc0.jpg',
          price: 799.99
        },
        {
          id: 4,
          titre: 'Ordinateur Portable',
          description: 'Alliant puissance et légèreté pour le gaming et le travail.',
          categorie: 'Ordinateurs',
          image: 'https://imagedelivery.net/JAV112JY973Crznn4xb8Sg/426cd6a9-d477-4ec7-1fc2-cb6804fa9400/mobile',
          price: 899.99
        }
      ]
    }
  },
  mounted() {
    const id = parseInt(this.$route.params.id, 10)
    this.article = this.articles.find(a => a.id === id) || null
  },
  methods: {
    formatPrice(price) {
      return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price)
    },
    ajouterAuPanier() {
      if (this.article) {
        cartStore.addArticle(this.article)
        Swal.fire({
          title: "Good job!",
          text: "L'article a été ajouté au panier!",
          icon: "success"
        })
      }
    }
  }
}
</script>

<style scoped>
.article-detail {
  display: flex;
  flex-wrap: wrap;
  max-width: 1000px;
  margin: 2rem auto;
  gap: 2rem;
  padding: 1rem;
}
.detail-image {
  width: 100%;
  max-width: 500px;
  border-radius: 8px;
  object-fit: cover;
}
.detail-info {
  flex: 1;
}
.detail-info h1 {
  font-size: 2rem;
  margin-bottom: 1rem;
  color: #222;
}
.price {
  font-size: 1.5rem;
  font-weight: bold;
  color: #4169E1;
  margin-bottom: 1rem;
}
.description {
  font-size: 1rem;
  color: #555;
  margin-bottom: 1rem;
}
.categorie {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  color: #333;
}
.actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}
.btn {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  color: #fff;
  transition: background-color 0.2s ease;
  text-align: center;
  text-decoration: none;
}
.add-btn {
  background-color: #4169E1;
}
.add-btn:hover {
  background-color: #365fba;
}
.back-btn {
  background-color: #3498db;
}
.back-btn:hover {
  background-color: #2980b9;
}
.not-found {
  width: 100%;
  text-align: center;
  font-size: 1.2rem;
  color: #555;
}
</style>
