import { createApp } from 'vue'
import App from './App.vue'
import router from './router';
import "./style.css";
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { createPinia } from 'pinia'
import { faShoppingCart,faHouse,faCircleInfo,faTrash } from '@fortawesome/free-solid-svg-icons'

library.add(faShoppingCart,faHouse,faCircleInfo,faTrash)


const app = createApp(App)

const pinia = createPinia()

app.component('font-awesome-icon', FontAwesomeIcon)
app.use(router)
app.use(pinia)
app.mount('#app')
