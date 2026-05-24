import ProductView from "@/views/ProductView.vue";
import { createRouter,createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    name: "home",
    component: () => import("@/views/HomeView.vue"),
  },
  {
    path: "/about",
    name: "about",
    component: () => import("@/views/AboutView.vue"),
  },
  {
    path: "/cart",
    name: "cart",
    component: () => import("@/views/CartView.vue"),
  },
  {
    path: "/product/:productId(\\d+)",
    name: "product",
    component: ProductView,
    // props: true, //First method
    props: (route) => ({ productId: Number(route.params.productId) })
    // meta: {
    //   auth: true,
    //   admin: true,
    //   requiredPermissions: ["product.read", "product.write"],
    // },
  },

  //wild card matching
  {
    path: "/:catchAll(.*)",
    name: "not-found",
    component: () => import("@/views/notFoundView.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});



export default router;
