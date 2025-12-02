import { createApp } from 'vue';
import App from './App.vue';
import './style.css';

import router from './router';
// pinia
import pinia from './store';

createApp(App).use(pinia).use(router).mount('#app');
