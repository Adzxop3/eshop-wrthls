<template>
  <div class="admin">
    <h1>Administration des Articles</h1>
    <div class="admin-actions-header">
      <router-link to="/ajouter" class="btn add-article-btn">Ajouter un Article</router-link>
    </div>
    <div class="admin-articles">
      <div v-for="article in articleStore.articles" :key="article.id" class="admin-article-item">
        <img :src="article.image" alt="article image" class="admin-article-image">
        <div class="admin-article-info">
          <h3>{{ article.titre }}</h3>
          <p class="price">{{ formatPrice(article.price) }}</p>
          <p>{{ article.description }}</p>
          <p><strong>Catégorie:</strong> {{ article.categorie }}</p>
        </div>
        <div class="admin-article-actions">
          <button class="btn edit-btn" @click="editArticle(article)">Modifier</button>
          <button class="btn delete-btn" @click="confirmDelete(article.id)">Supprimer</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'
import { articleStore } from '@/store/articleStore'
export default {
  name: 'AdminView',
  setup() {
    const router = useRouter()
    const formatPrice = (price) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price)
    const confirmDelete = (id) => {
      Swal.fire({
        title: 'Êtes-vous sûr?',
        text: "Cette action est irréversible!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Oui, supprimer!',
        cancelButtonText: 'Non, annuler!',
        reverseButtons: true
      }).then((result) => {
        if (result.isConfirmed) {
          articleStore.removeArticle(id)
          Swal.fire({
            title: 'Supprimé!',
            text: "L'article a été supprimé.",
            icon: 'success'
          })
        } else if (result.dismiss === Swal.DismissReason.cancel) {
          Swal.fire({
            title: 'Annulé',
            text: "L'article est en sécurité.",
            icon: 'error'
          })
        }
      })
    }
    const editArticle = (article) => {
      router.push({ name: 'EditArticle', params: { id: article.id } })
    }
    return { articleStore, formatPrice, confirmDelete, editArticle }
  }
}
</script>

<style scoped>
.admin {
  max-width: 1200px;
  margin: 2rem auto;
  padding: 1rem;
}
.admin h1 {
  text-align: center;
  margin-bottom: 2rem;
  color: #333;
}
.admin-actions-header {
  text-align: right;
  margin-bottom: 1.5rem;
}
.btn.add-article-btn {
  background-color: #4169E1;
  padding: 0.5rem 1rem;
  color: #fff;
  text-decoration: none;
  border-radius: 8px;
  transition: background-color 0.2s ease;
}
.btn.add-article-btn:hover {
  background-color: #365fba;
}
.admin-articles {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}
.admin-article-item {
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.admin-article-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}
.admin-article-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
}
.admin-article-info {
  padding: 1rem;
  flex: 1;
}
.admin-article-info h3 {
  margin: 0 0 0.5rem;
  color: #222;
}
.admin-article-info .price {
  font-size: 1.2rem;
  font-weight: bold;
  color: #4169E1;
  margin-bottom: 0.5rem;
}
.admin-article-info p {
  margin: 0.5rem 0;
  color: #555;
  font-size: 0.95rem;
}
.admin-article-actions {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 1rem;
  border-top: 1px solid #ddd;
}
.btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  color: #fff;
  transition: background-color 0.2s ease, transform 0.2s ease;
}
.edit-btn {
  background-color: #3498db;
}
.edit-btn:hover {
  background-color: #2980b9;
}
.delete-btn {
  background-color: #dc3545;
}
.delete-btn:hover {
  background-color: #c82333;
}
</style>
