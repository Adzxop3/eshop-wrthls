<template>
    <div>
      <div class="articles">
        <ArticleItem 
          v-for="article in paginatedArticles" 
          :key="article.id" 
          :article="article" 
          @ajouter-panier="handleAjouterPanier"
          @supprimer="handleSupprimer"
        />
      </div>
      <div class="pagination">
        <button @click="prevPage" :disabled="page === 1">Précédent</button>
        <span>Page {{ page }} / {{ totalPages }}</span>
        <button @click="nextPage" :disabled="page === totalPages">Suivant</button>
      </div>
    </div>
  </template>
  
  <script>
  import ArticleItem from './ArticleItem.vue'
  
  export default {
    name: 'ListeArticles',
    components: { ArticleItem },
    props: {
      articles: {
        type: Array,
        required: true
      },
      itemsPerPage: {
        type: Number,
        default: 5
      }
    },
    data() {
      return {
        page: 1
      }
    },
    computed: {
      totalPages() {
        return Math.ceil(this.articles.length / this.itemsPerPage)
      },
      paginatedArticles() {
        const start = (this.page - 1) * this.itemsPerPage
        return this.articles.slice(start, start + this.itemsPerPage)
      }
    },
    methods: {
      nextPage() {
        if (this.page < this.totalPages) this.page++
      },
      prevPage() {
        if (this.page > 1) this.page--
      },
      handleAjouterPanier(article) {
        this.$emit('ajouter-panier', article)
      },
      handleSupprimer(articleId) {
        if (confirm('Voulez-vous vraiment supprimer cet article ?')) {
          this.$emit('supprimer', articleId)
        }
      }
    }
  }
  </script>
  
  <style scoped>
  .articles {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
  }
  .pagination {
    margin-top: 1rem;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1rem;
  }
  </style>
  