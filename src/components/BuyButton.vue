
<script setup>
  import { computed } from 'vue';
  import { useCartStore } from '@/stores/cartStore';
  import { storeToRefs } from 'pinia';
  const cartStore = useCartStore();
  const { cart } = storeToRefs(cartStore);
  const props = defineProps({product:Object});
  const addToCart = ()=>cart.value.push(props.product);
  
  const isBuyable = computed(()=>{
      let quantity = 0 ;
      cart.value.forEach((item)=>{
        if(item.id === props.product.id){
          quantity+=1;
        }
      });
      return quantity+1<props.product.stock 
  })
</script>
<template>
     <button
            :class="['rounded-md ',isBuyable?'bg-blue-500 p-3 ':'bg-blue-100 p-3  '] " 
            :disabled="!isBuyable"
            @click.stop.prevent="addToCart(product)">Buy Now</button>
</template>

<style scoped>
</style>