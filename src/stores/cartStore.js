import { defineStore } from 'pinia'
import { useLocalStorage } from '@vueuse/core';
import { computed } from 'vue';
export const useCartStore = defineStore('cart',()=> {
  const cart = useLocalStorage('cart',[]);
  const addToCart = (product)=>{
      cart.value.push(product);
  }
  const removeFromCart = (targetProduct)=>{
    cart.value.filter((product)=>product!==targetProduct)
  }
  const uniqueCartArray = computed(() => {
  return cart.value.filter((item, index, self) => 
    self.findIndex(t => t.id === item.id) === index
  );
  });
  return {
    //State
    cart,
    uniqueCartArray,
    //Getters
    //Actions
    addToCart,
    removeFromCart
  };

});