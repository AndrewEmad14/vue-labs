import { defineStore } from 'pinia'
import { useApi } from "@/composables/useapi";
import { ref } from 'vue';

export const useProductStore = defineStore('products',()=> {
  const apiUrl = import.meta.env.VITE_API_URL;
  const relatedProducts = ref([]); 
  const currentProductId = ref(0);
  const currentQuantity = ref(0);
  const {
    data: products,
    error: productsError,
    loading: productsLoading,
    fetchData: fetchAllProducts,
  } = useApi(apiUrl, "products");
  const {
    data: featuredProduct,
    error: productError,
    loading: productLoading,
    fetchData: fetchProductById,
  } = useApi(apiUrl,()=>`products/${currentProductId.value}`);
  const {
    data: modifiedProduct,
    error: modifiedProductError,
    loading: modifiedProductLoading,
    fetchData: decreaseStock,
  } = useApi(apiUrl,()=>`products/${currentProductId.value}`,{
  method: 'PUT',
  body:()=> JSON.stringify({
    ...featuredProduct.value,
  stock: featuredProduct.value.stock - currentQuantity.value,
  }),
});
  
  const getProductById = async(id)=>{
      currentProductId.value = id;
      await fetchProductById();
  }
  const getRelatedProducts = ()=>{

      const currentProductTags = new Set(featuredProduct.value.tags);
     
      relatedProducts.value = products.value.filter(product=>{
          return product.tags.some(tag => currentProductTags.has(tag)) && product.id !== featuredProduct.value.id;
      })
  }
  const setStockProductById = async (id,quantity)=>{
    currentProductId.value = id;
    currentQuantity.value = quantity
    await fetchProductById();
    await decreaseStock()
    featuredProduct.value.stock-=quantity;
  }


  return {
    //State
    products,
    featuredProduct,
    relatedProducts,
    productsLoading,
    productsError,
    productLoading,
    productError,
    //Getters
    //Actions
    fetchProductById,
    fetchAllProducts,
    getProductById,
    getRelatedProducts,
    setStockProductById
  };
  
})
