<template>
  <div class="article-card">
    <img :src="article.image" alt="Image de l'article" class="article-image" />
    <div class="article-info">
      <h3>{{ article.titre }}</h3>
      <p class="price">{{ formatPrice(article.price) }}</p>
      <p class="description">{{ article.description }}</p>
    </div>
    <div class="article-actions">
      <button class="btn details-btn" @click="voirDetail">Voir Détails</button>
      <button class="btn add-btn" @click="ajouterAuPanier">Ajouter au Panier</button>
    </div>
  </div>
</template>

<script>
import { cartStore } from '@/store/cartStore'
import Swal from 'sweetalert2'
export default {
  name: 'ArticleItem',
  props: {
    article: {
      type: Object,
      required: true
    }
  },
  methods: {
    voirDetail() {
      this.$router.push({ name: 'ArticleDetail', params: { id: this.article.id } })
    },
    ajouterAuPanier() {
      cartStore.addArticle(this.article)
      Swal.fire({
        title: "Good job!",
        text: "L'article a été ajouté au panier!",
        icon: "success"
      })
    },
    formatPrice(price) {
      return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price)
    }
  }
}
</script>

<style scoped>
.article-card {
  display: flex;
  flex-direction: column;
  border: 1px solid #eee;
  border-radius: 8px;
  overflow: hidden;
  background-color: #fff;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.article-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}
.article-image {
  width: 100%;
  height: 180px;
  object-fit: cover;
}
.article-info {
  padding: 1rem;
  flex: 1;
}
.article-info h3 {
  margin: 0 0 0.5rem;
  color: #222;
}
.price {
  font-size: 1.2rem;
  font-weight: bold;
  color: #4169E1;
  margin-bottom: 0.5rem;
}
.description {
  color: #555;
  font-size: 0.95rem;
  margin: 0;
}
.article-actions {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 1rem;
  border-top: 1px solid #eee;
}
.btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  color: #fff;
  transition: background-color 0.2s ease;
}
.details-btn {
  background-color: #3498db;
}
.details-btn:hover {
  background-color: #2980b9;
}
.add-btn {
  background-color: #4169E1;
}
.add-btn:hover {
  background-color: #365fba;
}
</style>
