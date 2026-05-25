<script setup>
import { onMounted, onUnmounted,computed } from 'vue';
import BuyButton from './BuyButton.vue';
const props = defineProps({
  currentProduct: Object
})
const discountedPrice = computed(() => {
  if (!props.currentProduct) return 0;
  const { price, discount } = props.currentProduct;
  const finalPrice = price * (1 - discount / 100);
  
  return Math.round(finalPrice * 100) / 100;
});
const isAvailable = computed(() => {
  if (!props.currentProduct) return false;
  return props.currentProduct.stock > 1;
});
onMounted(()=>console.log("product details mounted"));
onUnmounted(()=>console.log("product details unmounted"));
</script>
<template>
<div v-if="currentProduct">
  <div class="grid grid-cols-2 grid-flow-row gap-4">
          <img class="w-full h-80 object-cover rounded-2xl"  :src="currentProduct.image" alt="Product Image">
          <div class="flex flex-col gap-5">
            <h3>{{ currentProduct.name }}</h3>
            <h4 class="text-lg font-bold">Description</h4>
            <p>{{ currentProduct.description }}</p>
            <div class="flex-flow-col grid-rows-2 gap-2">
              <div v-if="currentProduct.discount !== 0">
                    <h4 class="text-lg font-bold"> original Price</h4>
                    <p class="line-through text-gray-500" >${{ currentProduct.price }}</p>
                    <h4 class="text-lg font-bold">discounted price</h4>
                    <p class="" >${{ discountedPrice }}</p>
              </div>
              <div v-else>
                    <h4> original Price</h4>
                    <p  >${{ currentProduct.price }}</p>
              </div>
            
            <p 
                class="text-white text-center p-2 w-28 rounded-full font-medium"
                :class="isAvailable ? 'bg-green-600' : 'bg-red-600'"
              >
                {{isAvailable ? 'In Stock' : 'Out of Stock' }}
              </p>
            </div>
              <div class="flex flex-wrap gap-2">
                <span 
                  v-for="tag in currentProduct.tags" 
                  :key="tag" 
                  class="bg-gray-100 text-gray-800 text-sm font-medium px-3 py-1 rounded-full"
                >
                  {{ tag }}
                </span>
              </div>
              <div class="w-25">
                <buy-button :product="currentProduct" />

              </div>

          </div>
      </div>
</div>
</template>

<style scoped>
</style>