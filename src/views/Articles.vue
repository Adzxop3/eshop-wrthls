<template>
  <div class="articles-page">
    <h1>Nos Articles</h1>
    <div class="search-bar">
      <input type="text" v-model="searchQuery" placeholder="Rechercher un article..." />
    </div>
    <div class="articles-grid">
      <ArticleItem
        v-for="article in filteredArticles"
        :key="article.id"
        :article="article"
        @ajouter-panier="handleAjouterPanier"
      />
    </div>
    <div class="pagination" v-if="totalPages > 1">
      <button @click="prevPage" :disabled="currentPage === 1">Précédent</button>
      <span>Page {{ currentPage }} sur {{ totalPages }}</span>
      <button @click="nextPage" :disabled="currentPage === totalPages">Suivant</button>
    </div>
  </div>
</template>

<script>
import ArticleItem from '@/components/ArticleItem.vue';

export default {
  name: 'ArticlesView',
  components: { ArticleItem },
  data() {
    return {
      searchQuery: '',
      currentPage: 1,
      itemsPerPage: 6,
      articles: [
        {
          id: 1,
          titre: 'Manette PS5',
          description: 'Manette DualSense pour PlayStation 5',
          categorie: 'Accessoires',
          image: 'https://telefonika.com/wp-content/uploads/2021/02/61hhSbfrdtL._SL1500_.jpg',
          price: 69.99
        },
        {
          id: 2,
          titre: 'Console Xbox Series X',
          description: 'Console de nouvelle génération',
          categorie: 'Consoles',
          image: 'https://cms-assets.xboxservices.com/assets/5c/5b/5c5bf348-d948-4c48-b7cc-55aaf94f2782.png?n=642227_Hero-Gallery-0_B1_857x676.png',
          price: 499.99
        },
        {
          id: 3,
          titre: 'Téléviseur 4K',
          description: 'Ultra HD, Smart TV',
          categorie: 'Téléviseurs',
          image: 'https://res.cloudinary.com/sharp-consumer-eu/image/fetch/w_3000,f_auto/https://s3.infra.brandquad.io/accounts-media/SHRP/DAM/origin/5cc24c3c-4e73-11ef-b07e-0a7512694fc0.jpg',
          price: 799.99
        },
        {
          id: 4,
          titre: 'Ordinateur Portable',
          description: 'Puissant et léger pour le gaming et le travail',
          categorie: 'Ordinateurs',
          image: 'https://imagedelivery.net/JAV112JY973Crznn4xb8Sg/426cd6a9-d477-4ec7-1fc2-cb6804fa9400/mobile',
          price: 899.99
        },
        {
          id: 5,
          titre: 'Casque Audio',
          description: 'Casque sans fil avec réduction de bruit',
          categorie: 'Accessoires',
          image: 'https://www.busiboutique.com/medias/boutique/333644/2fa2f1b0-df38-4536-9872-4ac699ad14ef.jpg',
          price: 129.99
        },
        {
          id: 6,
          titre: 'Clavier Mécanique',
          description: 'Rétroéclairé, idéal pour le gaming',
          categorie: 'Accessoires',
          image: 'https://media.topachat.com/media/s1200/619fa8762cd9fe16f23beb72.jpg',
          price: 89.99
        }
      ]
    }
  },
  computed: {
    filteredArticles() {
      const query = this.searchQuery.toLowerCase();
      let filtered = this.articles.filter(article =>
        article.titre.toLowerCase().includes(query)
      );
      const start = (this.currentPage - 1) * this.itemsPerPage;
      return filtered.slice(start, start + this.itemsPerPage);
    },
    totalPages() {
      const count = this.articles.filter(article =>
        article.titre.toLowerCase().includes(this.searchQuery.toLowerCase())
      ).length;
      return Math.ceil(count / this.itemsPerPage);
    }
  },
  methods: {
    nextPage() {
      if (this.currentPage < this.totalPages) this.currentPage++;
    },
    prevPage() {
      if (this.currentPage > 1) this.currentPage--;
    },
    handleAjouterPanier(article) {
      console.log('Article ajouté:', article);
    }
  }
}
</script>

<style scoped>
.articles-page {
  max-width: 1200px;
  margin: 2rem auto;
  padding: 1rem;
}

.articles-page h1 {
  text-align: center;
  margin-bottom: 1.5rem;
  color: #333;
}

.search-bar {
  display: flex;
  justify-content: center;
  margin-bottom: 2rem;
}

.search-bar input {
  width: 300px;
  padding: 0.75rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 1rem;
}

.articles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.pagination {
  text-align: center;
  margin-top: 2rem;
}

.pagination button {
  background-color: #4169E1;
  color: #fff;
  border: none;
  padding: 0.5rem 1rem;
  margin: 0 0.5rem;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.pagination button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.pagination span {
  font-size: 1rem;
  color: #333;
}
</style>
