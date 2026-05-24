<script setup>
import { onMounted, onUnmounted } from 'vue';
onMounted(()=>console.log("cart mounted"));
onUnmounted(()=>console.log("cart unmounted"));
</script>
<template>
  <div class="flex flex-col items-center justify-center min-h-[60vh] text-center gap-3">
    <p class="text-xs tracking-widest uppercase text-gray-400">This</p>
    <div class="w-10 h-px bg-gray-300"></div>
    <h1 class="text-5xl font-normal italic">a <span class="not-italic">Cart</span></h1>
  </div>
</template>

<style scoped>
</style>