import { createApp } from 'vue';
import router from '@/router/index.ts';

// import Antd from 'ant-design-vue';
// import 'ant-design-vue/dist/reset.css';

import App from './App.vue';

createApp(App)
  .use(router)
  // .use(Antd)
  .mount('#app');
