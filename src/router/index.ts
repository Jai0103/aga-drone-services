import { createRouter, createWebHashHistory } from 'vue-router'
const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: () => import('../views/HomeView.vue'), meta: { title: 'Drone Services' } },
    { path: '/aerial-photography', name: 'aerial', component: () => import('../views/AerialPhotographyView.vue'), meta: { title: 'Aerial Photography & Videography' } },
    { path: '/construction-monitoring', name: 'construction', component: () => import('../views/ConstructionMonitoringView.vue'), meta: { title: 'Construction Progress Monitoring' } },
    { path: '/pest-monitoring', name: 'pest', component: () => import('../views/PestMonitoringView.vue'), meta: { title: 'Drone Pest Control Monitoring' } },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../views/NotFoundView.vue'), meta: { title: 'Page Not Found' } },
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 110 }
    if (to.path !== from.path) return { top: 0 }
    return { top: 0 }
  },
})
router.afterEach(to => { document.title = `${String(to.meta.title)} | Apollo Global Academy` })
export default router
