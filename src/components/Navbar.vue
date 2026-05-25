<script setup>
import { onMounted, onUnmounted } from 'vue';
import { useCartStore } from '@/stores/cartStore';
import { storeToRefs } from 'pinia';
const cartStore = useCartStore();
const { cart } = storeToRefs(cartStore);
onMounted(() => console.log("nav bar mounted"));
onUnmounted(() => console.log("nav bar unmounted"));
</script>

<template>
  <div class="flex justify-between text-2xl m-5">
    <!-- Home Link -->
    <RouterLink to="/">
      <font-awesome-icon :icon="['fas', 'house']" /> 
      Home
    </RouterLink> 

    <!-- About Link -->
    <RouterLink to="/about">
      <font-awesome-icon :icon="['fas', 'circle-info']" />
      About
    </RouterLink> 

    <!-- Cart Link -->
    <RouterLink to="/cart">
      <div class="relative inline-block m-1">
        <font-awesome-icon :icon="['fas', 'shopping-cart']" class="text-2xl" />
        <span class="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
          {{ cart.length }}
        </span>
      </div>
    </RouterLink>
  </div>
</template>

<style scoped></style>