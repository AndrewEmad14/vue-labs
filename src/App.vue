<script setup>
import data from '@/data';
import { ref,onMounted, onUnmounted, provide } from 'vue';
import Navbar from './components/Navbar.vue';
import CustomFooter from './components/CustomFooter.vue';
const cartCount=ref(0);
const products = ref(data);
provide ('addToCart',  (product)=>{
  if(product.stock>1){
    cartCount.value+=1
    product.stock-=1;
  }
});

onMounted(()=>console.log("mounted"));
onUnmounted(()=>console.log("unmounted"));
</script>

<template>
      <!-- navbar -->
      <navbar :cart-count="cartCount"/>

      <main class="space-y-8">
        
        <RouterView :products="products" />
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