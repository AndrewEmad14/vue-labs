<script setup>
import { computed } from 'vue';
import { useCartStore } from '@/stores/cartStore';
import { storeToRefs } from 'pinia';

const cartStore = useCartStore();
const { cart } = storeToRefs(cartStore);
const props = defineProps({ product: Object });

const quantity = computed(() =>
  cart.value.filter((item) => item.id === props.product.id).length ?? 0
);
const increaseQuantity = () => {
  cart.value.push(props.product);
};

const decreaseQuantity = () => {
  const index = cart.value.findIndex((item) => item.id === props.product.id);
  if (index === -1) return;
  cart.value.splice(index, 1);
};

const removeItem = () => {
  cart.value = cart.value.filter((item) => item.id !== props.product.id);
};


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
  <div class="flex items-center justify-between gap-4 w-full py-4 px-2 border-b border-gray-800 hover:bg-gray-900/30 transition-all">
    
    <div class="w-16 h-16 shrink-0">
      <img :src="product.image" :alt="product.title" class="w-full h-full object-cover rounded bg-gray-900" />
    </div>

    <div class="flex-1 min-w-0 flex flex-col justify-center">
      <p class="text-sm font-medium text-gray-200 truncate pr-2">{{ product.title }}</p>
      <p class="text-xs text-gray-500 mt-1">${{ product.price }}</p>
    </div>

    <div class="flex items-center gap-6 shrink-0">
      
      <div class="flex items-center gap-1.5 bg-gray-900/50 p-1 border border-gray-800 rounded-md">
        <button @click="decreaseQuantity()" class="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-200 hover:bg-gray-800 rounded active:scale-95 transition-all text-sm">−</button>
        <span class="w-6 text-center text-xs font-semibold text-gray-300 select-none">{{ quantity }}</span>
        <button :disabled="!isBuyable" @click="increaseQuantity()" class="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-200 hover:bg-gray-800 rounded active:scale-95 transition-all text-sm">+</button>
      </div>

      <p class="text-sm font-medium text-gray-200 w-20 text-right tabular-nums">
        ${{ (product.price * quantity).toFixed(2) }}
      </p>
    </div>

    <div class="flex items-center justify-end shrink-0 pl-2">
      <button @click="removeItem()" class="text-gray-500 hover:text-red-400 p-1.5 rounded-full hover:bg-red-500/10 transition-all">
        <font-awesome-icon :icon="['fas', 'trash']" class="w-3.5 h-3.5" />
      </button>
    </div>

  </div>
</template>

<style scoped>
/* Added font helper for consistent currency alignments */
.tabular-nums {
  font-variant-numeric: tabular-nums;
}
</style>