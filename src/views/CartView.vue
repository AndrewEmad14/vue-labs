<script setup>
import { onMounted, onUnmounted, computed } from 'vue';
import { useCartStore } from '@/stores/cartStore';
import { useProductStore } from '@/stores/productStore';
import { storeToRefs } from 'pinia';
import cartCard from '@/components/CartCard.vue';
const cartStore = useCartStore();
const { cart, uniqueCartArray } = storeToRefs(cartStore);
const productStore = useProductStore();
const {setStockProductById} = productStore
const total = computed(() =>
  cart.value.reduce((sum, item) => sum + item.price, 0).toFixed(2)
);
const checkout = async () => {
    
    for (const targetItem of uniqueCartArray.value) {
    const quantity = cart.value.filter((item) => item.id === targetItem.id).length;
    await setStockProductById(targetItem.id, quantity);
  }
    cart.value= []
}
onMounted(() => console.log("cart mounted"));
onUnmounted(() => console.log("cart unmounted"));
</script>

<template>
  <div class="p-5 max-w-2xl mx-auto h-screen">

    <!-- Empty state -->
    <div v-if="cart.length === 0" class="flex flex-col items-center justify-center min-h-[60vh] text-center gap-3">
      <div class="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mb-1">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.5 6h13M7 13L5.4 5M10 21a1 1 0 1 0 2 0 1 1 0 0 0-2 0zm7 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0z"/>
        </svg>
      </div>
      <p class="text-gray-400 tracking-widest text-xs uppercase">Your cart is empty</p>
      <p class="text-gray-600 text-xs max-w-[200px] leading-relaxed">Looks like you haven't added anything yet</p>
      <router-link to="/" class="mt-2 px-6 py-2 border border-gray-700 text-gray-400 text-xs tracking-wide rounded hover:border-gray-500 hover:text-gray-300 transition-colors">
        Browse products
      </router-link>
    </div>

    <!-- Cart items -->
    <div v-else>
      <p class="text-xs tracking-widest uppercase text-gray-400 mb-6">Your Cart</p>

      <div v-for="item in uniqueCartArray" :key="item.id">
        <cart-card :product="item" />
      </div>

      <!-- Total + checkout -->
      <div class="mt-8 flex items-center justify-between">
        <div>
          <p class="text-xs text-gray-500 uppercase tracking-widest">Total</p>
          <p class="text-2xl font-normal text-gray-200 mt-1">${{ total }}</p>
        </div>
        <button @click="checkout()" class="px-8 py-2.5 bg-gray-200 text-gray-900 text-xs tracking-wide rounded hover:bg-white transition-colors">
          Checkout
        </button>
      </div>
    </div>

  </div>
</template>