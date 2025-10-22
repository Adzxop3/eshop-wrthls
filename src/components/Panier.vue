<template>
  <div class="cart-container">
    <h2>Votre Panier</h2>
    <div v-if="cartStore.items.length" class="cart-items">
      <div
        v-for="article in cartStore.items"
        :key="article.id"
        class="cart-item"
      >
        <div class="item-details">
          <h3>{{ article.titre }}</h3>
          <p>{{ article.description }}</p>
        </div>
        <button class="remove-button" @click="confirmRemove(article.id)">
          Retirer
        </button>
      </div>
    </div>
    <p v-else class="empty-message">Votre panier est vide.</p>
  </div>
</template>

<script>
import { cartStore } from '@/store/cartStore'
import Swal from 'sweetalert2'

export default {
  name: 'PanierView',
  setup() {
    const confirmRemove = (id) => {
      const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
          confirmButton: 'btn btn-success',
          cancelButton: 'btn btn-danger'
        },
        buttonsStyling: false
      })

      swalWithBootstrapButtons
        .fire({
          title: 'Êtes vous sûr ?',
          text: "Cet article sera supprimé de votre panier !",
          icon: 'warning',
          showCancelButton: true,
          confirmButtonText: 'Oui, supprimer !',
          cancelButtonText: 'Non, annuler !',
          reverseButtons: true
        })
        .then((result) => {
          if (result.isConfirmed) {
            cartStore.removeArticle(id)
            swalWithBootstrapButtons.fire({
              title: 'Supprimé !',
              text: "L'article a bien été supprimé.",
              icon: 'success'
            })
          } else if (result.dismiss === Swal.DismissReason.cancel) {
            swalWithBootstrapButtons.fire({
              title: 'Annulé',
              text: 'Votre panier reste intacte :)',
              icon: 'error'
            })
          }
        })
    }

    return { cartStore, confirmRemove }
  }
}
</script>

<style scoped>
.cart-container {
  max-width: 800px;
  margin: 2rem auto;
  padding: 1.5rem;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  font-family: 'Helvetica Neue', Arial, sans-serif;
  transition: background 0.3s ease;
}

h2 {
  text-align: center;
  color: #333;
  margin-bottom: 1.5rem;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(145deg, #f0f0f0, #ffffff);
  padding: 1rem;
  border-radius: 8px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.cart-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
}

.item-details {
  flex: 1;
  margin-right: 1rem;
}

.item-details h3 {
  margin: 0 0 0.5rem;
  color: #222;
  font-weight: 500;
}

.item-details p {
  margin: 0;
  color: #555;
  font-size: 0.95rem;
}

.remove-button {
  background: #ff4d4f;
  color: #fff;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s ease;
  font-size: 0.9rem;
}

.remove-button:hover {
  background: #e04345;
}

.empty-message {
  text-align: center;
  font-size: 1.1rem;
  color: #999;
  margin-top: 2rem;
}
</style>

<style>
.swal2-popup {
  font-family: 'Helvetica Neue', Arial, sans-serif !important;
}

.btn {
  font-family: 'Helvetica Neue', Arial, sans-serif;
  font-weight: 600;
  padding: 0.5rem 1rem;
  margin: 0 0.3rem;
  border-radius: 6px;
  cursor: pointer;
  border: none;
}

.btn-success {
  background-color: #28a745;
  color: #fff;
}

.btn-danger {
  background-color: #dc3545;
  color: #fff;
}
</style>
