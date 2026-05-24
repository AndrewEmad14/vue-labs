
<script setup>
  import { computed, inject } from 'vue';
  const props = defineProps({product:Object});
  const addToCart = inject('addToCart')
  const isAvailable = computed(()=>{
    if(!props.product)return false;
    return props.product.stock>1?true:false
  })
</script>
<template>
     <button
            :class="['rounded-md ',isAvailable?'bg-blue-500 p-3 ':'bg-blue-100 p-3  '] " 
            :disabled="!isAvailable"
            @click.stop.prevent="addToCart(product)">Buy Now</button>
</template>

<style scoped>
</style>