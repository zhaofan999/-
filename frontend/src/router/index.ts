import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Home from '../views/Home.vue'
import Content from '../views/Content.vue'
import ContentEdit from '../views/ContentEdit.vue'
import User from '../views/User.vue'
import Setting from '../views/Setting.vue'
import Category from '../views/Category.vue'
import Site from '../views/Site.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: Login,
    },
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/content',
      name: 'content',
      component: Content,
    },
    {
      path: '/content/edit/:id?',
      name: 'contentEdit',
      component: ContentEdit,
    },
    {
      path: '/user',
      name: 'user',
      component: User,
    },
    {
      path: '/setting',
      name: 'setting',
      component: Setting,
    },
    {
      path: '/category',
      name: 'category',
      component: Category,
    },
    {
      path: '/site',
      name: 'site',
      component: Site,
    },
  ],
})

export default router