<script setup>
  import CarouselBanner from '@/components/CarouselBanner.vue';
  import ProductDetails from '@/components/ProductDetails.vue';
  import { onMounted, onUnmounted } from 'vue';
  import { watch } from 'vue';
  import { storeToRefs } from "pinia";

import { useProductStore } from "@/stores/productStore";
const props = defineProps({
  productId: {
    type: Number,
    required: true,
  }
})
const productsStore = useProductStore();
const { featuredProduct,relatedProducts} = storeToRefs(productsStore);
const {getProductById,getRelatedProducts,fetchAllProducts} = productsStore
onMounted(()=>console.log("prdouct view mounted"));
onUnmounted(()=>console.log("product view unmounted"));
const getPageData = async() => {
  await fetchAllProducts();
  await getProductById(props.productId);
  getRelatedProducts();
};
watch(() => props.productId, getPageData,{immediate:true});

</script>
<template>
      

      <!-- product-details -->
      <product-details :current-product="featuredProduct"/>

      <!-- related-products -->
      <p class="mt-6 font-semibold text-xl mb-5">Related Products</p>
      <carousel-banner :current-product="featuredProduct" :filtered_products="relatedProducts" />
     
</template>

<style scoped>
</style>