import { defineStore } from 'pinia';

export const useAppStore = defineStore('app', {
  state: () => ({
    token: ''
  }),
  getters: {
    /**
     * 后台API的地址
     */
    apiUrl: () => import.meta.env.VITE_API_URL
  },
  actions: {},
  persist: {
    // 需要持久化的state
    pick: []
  }
});
