import { createRouter, createWebHistory } from 'vue-router'

import SplashView from '../views/SplashView.vue'
import HomeView from '../views/HomeView.vue'
import PeriodBoxView from '../views/PeriodBoxView.vue'
import ConfirmView from '../views/ConfirmView.vue'
import BookingView from '../views/BookingView.vue'
import AnalyticsView from '../views/AnalyticsView.vue'
import RecordsView from '../views/RecordsView.vue'
import ProfileView from '../views/ProfileView.vue'
import MarketplaceView from '../views/MarketplaceView.vue'
import ClinicsView from '../views/ClinicsView.vue'
import CorporateView from '../views/CorporateView.vue'
import NotificationsView from '../views/NotificationsView.vue'

const routes = [
  { path: '/', name: 'splash', component: SplashView },
  { path: '/home', name: 'home', component: HomeView },
  { path: '/period-box', name: 'period-box', component: PeriodBoxView },
  { path: '/notifications', name: 'notifications', component: NotificationsView },
  { path: '/clinics', name: 'clinics', component: ClinicsView },
  { path: '/confirm', name: 'confirm', component: ConfirmView },
  { path: '/booking', name: 'booking', component: BookingView },
  { path: '/analytics', name: 'analytics', component: AnalyticsView },
  { path: '/records', name: 'records', component: RecordsView },
  { path: '/profile', name: 'profile', component: ProfileView },
  { path: '/marketplace', name: 'marketplace', component: MarketplaceView },
  { path: '/corporate', name: 'corporate', component: CorporateView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router