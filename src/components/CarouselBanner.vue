
<script setup>
import { onMounted, onUnmounted } from 'vue';
import ProductCard from './ProductCard.vue';
defineProps({currentProduct:Object,
filtered_products:[Object]
})
onMounted(()=>console.log("carosul banner mounted"));
onUnmounted(()=>console.log("carsould banner unmounted"));

</script>
<template>
<div class="flex gap-4 overflow-x-auto pb-3 snap-x">
        <div 
          class="w-1/3 min-w-[150px] flex-shrink-0 border p-2 rounded text-left snap-start bg-white" 
          v-for="product in filtered_products" 
          :key="product.id"
        >
          <ProductCard :product="product"/>
        </div>
</div>
</template>

<style scoped>
</style>