import { createRouter, createWebHashHistory } from 'vue-router'
import Home from './views/Home.vue'
import Game from './views/Game.vue'
import Puzzle from './views/Puzzle.vue'
import Ending from './views/Ending.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/game', component: Game },
  { path: '/puzzle', component: Puzzle },
  { path: '/ending', component: Ending },
]

const router = createRouter({
  // 使用 Hash 歷史，部署到 GitHub Pages 不會有 404
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

export default router
