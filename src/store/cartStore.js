import { reactive } from 'vue';

function loadCart() {
  const data = localStorage.getItem('cart');
  return data ? JSON.parse(data) : [];
}

function saveCart(items) {
  localStorage.setItem('cart', JSON.stringify(items));
}

export const cartStore = reactive({
  items: loadCart(),

  addArticle(article) {
    const exists = this.items.find(item => item.id === article.id);
    if (!exists) {
      this.items.push(article);
      saveCart(this.items);
    }
  },

  removeArticle(articleId) {
    this.items = this.items.filter(item => item.id !== articleId);
    saveCart(this.items);
  },

  clearCart() {
    this.items = [];
    saveCart(this.items);
  }
});
