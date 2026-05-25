<script setup>

import { ref,onMounted, onUnmounted, provide } from 'vue';
import Navbar from './components/Navbar.vue';
import CustomFooter from './components/CustomFooter.vue';
import { useLocalStorage } from '@vueuse/core';

const cartCount=ref(0);

// provide ('addToCart',  (product)=>{
//   if(product.stock>1){
//     cartCount.value+=1
//     product.stock-=1;
//   }
// });

onMounted(()=>console.log("mounted"));
onUnmounted(()=>console.log("unmounted"));
</script>

<template>
      <!-- navbar -->
      <navbar :cart-count="cartCount"/>

      <main class="space-y-8">
        
        <RouterView  />
      </main>
      <!-- footer -->
       <custom-footer/>
     
</template>

<style scoped></style>



<!-- <script setup>
</script>
<template>

</template>

<style scoped>
</style> -->