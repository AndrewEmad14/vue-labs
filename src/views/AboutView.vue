
<script setup>
import { onMounted, onUnmounted } from 'vue';
onMounted(()=>console.log("about mounted"));
onUnmounted(()=>console.log("about unmounted"));
</script>
<template>
  <div class="flex flex-col items-center justify-center min-h-[60vh] text-center gap-4 px-6">
    <h1 class="text-4xl font-normal">About <span class="italic">Us</span></h1>
    <div class="w-10 h-px bg-gray-300"></div>
    <p class="text-gray-500 max-w-md leading-relaxed">
      Welcome to Andrew's Store. We're passionate about bringing you the best products 
      with a simple, honest shopping experience.
    </p>
  </div>
  
</template>

<style scoped>
</style>