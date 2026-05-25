<script setup>
import { onMounted, onUnmounted } from 'vue';
import { useProductStore } from "@/stores/productStore";
import { storeToRefs } from "pinia";
import ProductCard from '@/components/ProductCard.vue';
import CarouselBanner from '@/components/CarouselBanner.vue';
const productsStore = useProductStore();
const { products} = storeToRefs(productsStore);
const {fetchAllProducts} = productsStore
onMounted(async ()=>{
    await fetchAllProducts()
});
onUnmounted(()=>console.log("home view unmounted"));


</script>
<template>
  <div class="p-5">
    <div class="flex flex-col items-center justify-center min-h-[60vh] text-center gap-3 bg">
    <p class="text-xs tracking-widest uppercase text-gray-400">Welcome to</p>
    <div class="w-10 h-px bg-gray-300"></div>
    <h1 class="text-5xl font-normal italic">Andrew's <span class="not-italic">Store</span></h1>
  </div>
  <p class="mt-6 font-semibold text-xl mb-5">Popular Products</p>
  <carousel-banner :filtered_products="products?.slice(0,5) ?? []"/>
  <div class="grid grid-cols-4 gap-4 p-6">
    <div  v-for="product in products" :key="product.id">
      <ProductCard :product="product" />
    </div>
  </div>
  </div>


</template>

<style scoped>
</style>