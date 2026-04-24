import { createRouter, createWebHistory } from 'vue-router'

import SplashView from '../views/SplashView.vue'
import HomeView from '../views/HomeView.vue'
import PeriodBoxView from '../views/PeriodBoxView.vue'
import ConfirmView from '../views/ConfirmView.vue'
import BookingView from '../views/BookingView.vue'
import AnalyticsView from '../views/AnalyticsView.vue'

const routes = [
  { path: '/', name: 'splash', component: SplashView },
  { path: '/home', name: 'home', component: HomeView },
  { path: '/period-box', name: 'period-box', component: PeriodBoxView },
  { path: '/confirm', name: 'confirm', component: ConfirmView },
  { path: '/booking', name: 'booking', component: BookingView },
  { path: '/analytics', name: 'analytics', component: AnalyticsView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router