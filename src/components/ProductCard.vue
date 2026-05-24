<script setup>
import BuyButton from './BuyButton.vue';
import { computed, onMounted, onUnmounted } from 'vue';
  const props = defineProps({product:Object})
  onMounted(()=>console.log("product card mounted"));
  onUnmounted(()=>console.log("product card unmounted"));
  const isAvailable = computed(()=>{
    if(!props.product)return false;
    return props.product.stock>1?true:false
  })
</script>
<template>
 <RouterLink :to="`/product/${product.id}`">

        <div class="bg-white rounded-md p-2 text-black">
            <img :src="product.image" class="w-full h-48 object-cover rounded " alt="">
            <p class="text-sm text-black font-semibold mt-5 truncate">{{ product.name }}</p>
            <p>Price: {{ product.price }}</p>
              
            <div :class="['rounded-md p-1 w-25 mb-5', isAvailable ? 'bg-green-600' : 'bg-red-600']">
              <p class="text-white">{{ isAvailable? "inStock":"out of stock" }}</p>
            </div>
            <buy-button :product="product" />
       
      
        </div>
    </RouterLink>
</template>

<style scoped>
</style>