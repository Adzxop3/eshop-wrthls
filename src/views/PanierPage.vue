<template>
  <div class="panier-page">
    <Panier />
  </div>
</template>

<script>
import Panier from '@/components/Panier.vue';
export default {
  name: 'PanierPage',
  components: { Panier }
}
</script>

<style scoped>
.panier-page {
  padding: 2rem;
  background: #f9f9f9;
  min-height: 80vh;
}
</style>
