import { reactive } from 'vue';

export const articleStore = reactive({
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
  ],

  addArticle(article) {
    this.articles.push(article);
  },

  removeArticle(id) {
    this.articles = this.articles.filter(a => a.id !== id);
  },

  updateArticle(updated) {
    const index = this.articles.findIndex(a => a.id === updated.id)
    if (index !== -1) {
      this.articles[index] = { ...updated }
    }
  }
});
