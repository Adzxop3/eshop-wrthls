import { createRouter, createWebHistory } from 'vue-router'
import Accueil from '../views/Accueil.vue'
import Articles from '../views/Articles.vue'
import PanierPage from '../views/PanierPage.vue'
import Admin from '../views/Admin.vue'
import Login from '../views/Login.vue'
import Inscription from '../views/Inscription.vue'
import ArticleDetail from '../views/ArticleDetail.vue'
import EditArticle from '@/views/EditArticle.vue'
import { auth } from '@/auth'
import { userStore } from '@/store/userStore'

const routes = [
  { path: '/', name: 'Accueil', component: Accueil },
  { path: '/articles', name: 'Articles', component: Articles },
  { path: '/article/:id', name: 'ArticleDetail', component: ArticleDetail },
  { path: '/panier', name: 'Panier', component: PanierPage },
  { path: '/admin', name: 'Admin', component: Admin, meta: { requiresAuth: true, requiresAdmin: true } },
  { path: '/login', name: 'Login', component: Login },
  { path: '/admin/edit/:id', name: 'EditArticle', component: EditArticle, meta: { requiresAuth: true, requiresAdmin: true } },
  { path: '/inscription', name: 'Inscription', component: Inscription }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  const requiresAdmin = to.matched.some(record => record.meta.requiresAdmin)
  if (requiresAuth && !auth.isAuthenticated) {
    return next({ name: 'Login', query: { message: 'Veuillez vous connecter.' } })
  }
  if (requiresAdmin) {
    const currentUser = userStore.users.find(u => u.email === auth.user?.email)
    if (!currentUser || !currentUser.isAdmin) {
      return next({ name: 'Accueil', query: { message: 'Accès refusé.' } })
    }
  }
  next()
})

export default router
