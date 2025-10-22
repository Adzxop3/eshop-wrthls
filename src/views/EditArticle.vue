<template>
    <div class="edit-article">
    <h1>Modifier l'Article</h1>
    <form @submit.prevent="updateArticle" class="edit-form">
      <div class="form-group">
        <label for="titre">Titre</label>
        <input id="titre" v-model="articleData.titre" />
      </div>

      <div class="form-group">
        <label for="description">Description</label>
        <textarea id="description" v-model="articleData.description"></textarea>
      </div>

      <div class="form-group">
        <label for="price">Prix</label>
        <input id="price" type="number" step="0.01" v-model="articleData.price" />
      </div>

      <div class="form-group">
        <label for="categorie">Catégorie</label>
        <input id="categorie" v-model="articleData.categorie" />
      </div>

      <div class="form-group">
        <label for="image">Image (URL)</label>
        <input id="image" v-model="articleData.image" />
      </div>

      <div class="buttons">
        <button type="submit" class="btn save-btn">Enregistrer</button>
        <router-link to="/admin" class="btn cancel-btn">Annuler</router-link>
      </div>
    </form>
  </div>
  </template>
  
  <script>
  import { articleStore } from '../store/articleStore'
  export default {
    name: 'EditArticle',
    data() {
      return {
        articleData: {
          id: null,
          titre: '',
          description: '',
          price: 0,
          categorie: '',
          image: ''
        }
      }
    },
    mounted() {
    const articleId = parseInt(this.$route.params.id, 10)
    const article = articleStore.articles.find(a => a.id === articleId)
    if (article) {
      this.articleData = { ...article }
    }
  },
  methods: {
    updateArticle() {
      articleStore.updateArticle(this.articleData)
      this.$router.push({ name: 'Admin' })
    }
  }
  }
  </script>
  
  <style scoped>
  .edit-article {
  max-width: 600px;
  margin: 2rem auto;
  padding: 2rem;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 8px 16px rgba(0,0,0,0.1);
  overflow: hidden; 
  box-sizing: border-box; 
}

h1 {
  text-align: center;
  margin-bottom: 1.5rem;
  color: #333;
}

.edit-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  width: 100%;
  box-sizing: border-box;
}

.form-group label {
  font-weight: 600;
  color: #555;
}

.form-group input,
.form-group textarea {
  width: 100%;
  box-sizing: border-box; 
  padding: 0.75rem;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 1rem;
}

.buttons {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
}

.btn {
  display: inline-block;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  text-decoration: none;
  font-size: 1rem;
  cursor: pointer;
  color: #fff;
}

.save-btn {
  background-color: #4169E1;
}

.save-btn:hover {
  background-color: #365fba;
}

.cancel-btn {
  background-color: #ff4d4f;
  text-decoration: none;
  display: flex;
  align-items: center;
}

.cancel-btn:hover {
  background-color: #e04345;
}
  </style>
  