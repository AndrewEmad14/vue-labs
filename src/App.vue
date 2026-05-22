<script setup>
import data from '@/data';
import { ref,computed } from 'vue';
const cartCount=ref(0);
const products = ref(data);
const currentProduct = ref(products.value[0]);
const goToProduct = (product) => currentProduct.value=product;
const addToCart = ()=>cartCount.value+=1;
const discountedPrice = computed(() => {
  if (!currentProduct.value) return 0;
  
  const price = currentProduct.value.price;
  const discount = currentProduct.value.discount;
  console.log(price,discount);
  const finalPrice = price * (1 - discount / 100);
  
  return Math.round(finalPrice * 100) / 100;
});

</script>

<template>
  <!-- navbar -->
  <div class="flex justify-between  text-2xl m-5">

    <h1>Andrew Store</h1> 
    <div class="relative inline-block m-1">
      
      <font-awesome-icon :icon="['fas', 'shopping-cart']" class="text-2xl " />

      <span class="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
        {{cartCount}}
      </span>

    </div>
  </div>
  <main class="p-10">
          <!-- product-details -->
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
                :class="currentProduct.isAvailable ? 'bg-green-600' : 'bg-red-600'"
              >
                {{ currentProduct.isAvailable ? 'In Stock' : 'Out of Stock' }}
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
            
            <button
            :class="currentProduct.isAvailable?'bg-blue-500 p-3 rounded-full':'bg-blue-400 p-3 rounded-full ' " 
            :disabled="!currentProduct.isAvailable"
            @click="addToCart()">Buy Now</button>
          </div>
      </div>

      <!-- related-products -->

      <p class="mt-6 font-semibold text-xl mb-5">Related Products</p>
      <div class="flex gap-4 overflow-x-auto pb-3 snap-x">
        <button 
          @click="goToProduct(product)"
          class="w-1/3 min-w-[150px] flex-shrink-0 border p-2 rounded text-left snap-start bg-white" 
          v-for="product in products.filter(product=>{
            const currentProductTags = new Set(currentProduct.tags);
            return product.tags.some(tag => currentProductTags.has(tag)) && product.id !== currentProduct.id;
          })" 
          :key="product.id"
        >
          <img :src="product.image" class="w-full h-50 object-cover rounded" alt="">
          <!-- Fix 3: Added 'truncate' to handle long names gracefully on a single line -->
          <p class="text-sm text-black font-semibold mt-5">{{ product.name }}</p>
          <p :class="product.isAvailable? 'text-green-900' : 'text-red-900'">{{ product.isAvailable? "inStock":"out of stock" }}</p>
        </button>

      
    </div >
  </main>
 
  <!-- footer -->
    <div class="flex justify-center text-center">
        <h1 class="mt-6 w-full text-2xl font-bold">Contact Us</h1>
      </div>
</template>

<style scoped></style>