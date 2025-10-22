<template>
    <form @submit.prevent="ajouterArticle">
      <div>
        <label for="titre">Titre :</label>
        <input type="text" id="titre" v-model="nouvelArticle.titre" required />
      </div>
      <div>
        <label for="description">Description :</label>
        <textarea id="description" v-model="nouvelArticle.description" required></textarea>
      </div>
      <div>
        <label for="categorie">Catégorie :</label>
        <input type="text" id="categorie" v-model="nouvelArticle.categorie" />
      </div>
      <button type="submit">Ajouter l'article</button>
    </form>
  </template>
  
  <script>
  export default {
    name: 'FormulaireArticle',
    data() {
      return {
        nouvelArticle: {
          titre: '',
          description: '',
          categorie: ''
        }
      }
    },
    methods: {
      ajouterArticle() {
        const article = { 
          ...this.nouvelArticle, 
          id: Date.now() 
        }
        this.$emit('article-ajoute', article)
        alert("Article ajouté avec succès !");
     
        this.nouvelArticle = { titre: '', description: '', categorie: '' }
      }
    }
  }
  </script>
  
  <style scoped>
  form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  label {
    font-weight: bold;
  }
  input, textarea {
    width: 100%;
    padding: 0.5rem;
  }
  </style>
  