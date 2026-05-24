<script setup>
  import CarouselBanner from '@/components/CarouselBanner.vue';
  import ProductDetails from '@/components/ProductDetails.vue';
  import { onMounted, onUnmounted } from 'vue';
  import { ref,watch } from 'vue';
  const props = defineProps({
  productId: {
    type: Number,
    required: true,
  },
  products:[Object]
})
const featuredProduct = ref({});
const relatedProducts = ref([]);
onMounted(()=>console.log("prdouct view mounted"));
onUnmounted(()=>console.log("product view unmounted"));
const getPageData = () => {
  console.log("Getting page data");
  featuredProduct.value = props.products.find((p) => p.id === props.productId);
  relatedProducts.value = props.products.filter(product=>{
  const currentProductTags = new Set(featuredProduct.value.tags);
  return product.tags.some(tag => currentProductTags.has(tag)) && product.id !== featuredProduct.value.id;

})};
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