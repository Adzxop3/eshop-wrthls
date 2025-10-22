<template>
  <div class="ajouter-article">
    <h1>Ajouter un Article</h1>
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="titre">Titre</label>
        <input type="text" id="titre" v-model="article.titre" required />
      </div>
      <div class="form-group">
        <label for="description">Description</label>
        <textarea id="description" v-model="article.description" required></textarea>
      </div>
      <div class="form-group">
        <label for="categorie">Catégorie</label>
        <input type="text" id="categorie" v-model="article.categorie" />
      </div>
      <button type="submit" class="btn-primary">Ajouter l'article</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'AjouterArticle',
  data() {
    return {
      article: {
        titre: '',
        description: '',
        categorie: ''
      }
    }
  },
  methods: {
    handleSubmit() {
      alert('Article ajouté !');
      this.$router.push({ name: 'Accueil', query: { message: 'Article ajouté avec succès !' } });
      this.article = { titre: '', description: '', categorie: '' };
    }
  }
}
</script>

<style scoped>
.ajouter-article {
  max-width: 600px;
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
input,
textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 1rem;
}
button.btn-primary {
  width: 100%;
  background-color: #42b983;
  color: #fff;
  border: none;
  padding: 0.75rem;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
}
button.btn-primary:hover {
  background-color: #369970;
}
</style>
