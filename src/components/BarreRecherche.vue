<template>
    <input 
      type="text" 
      v-model="query" 
      placeholder="Rechercher un article..."
      @input="onInput" 
    />
  </template>
  
  <script>
  export default {
    name: 'BarreRecherche',
    data() {
      return {
        query: ''
      }
    },
    methods: {
      onInput() {
        this.$emit('update:query', this.query)
      }
    }
  }
  </script>
  
  <style scoped>
  input {
    width: 100%;
    padding: 0.5rem;
    margin-bottom: 1rem;
  }
  </style>
  