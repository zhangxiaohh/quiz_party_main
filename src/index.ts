import { createApp } from 'vue';
import App from './App.vue';
import router from '@/config/router';
import '@/assets/styles/index.css';

createApp(App).use(router).mount('#app');
