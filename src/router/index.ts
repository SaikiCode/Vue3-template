import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/Home/index.vue'),
    meta: { requiresAuth: true }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// 导航守卫
router.beforeEach((to, from, next) => {
  next();
  //   const store = useAppStore();

  //   // 检查路由是否需要验证登录状态
  //   if (to.meta.requiresAuth) {
  //     // 检查 Sotre 中是否有 token
  //     const token = store.token;
  //     if (token) {
  //       // 如果有 token，则放行
  //       next();
  //     } else {
  //       // 如果没有 token，则跳转到登录页面
  //       next({
  //         name: "silentLogin",
  //         query: {
  //           path: to.fullPath
  //         }
  //       });
  //     }
  //   } else {
  //     // 不需要验证登录状态的页面直接放行
  //     next();
  //   }
});

export default router;
