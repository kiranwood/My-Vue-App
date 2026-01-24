import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import LandingPage from "../views/LandingPage.vue";
import AboutPage from "../views/AboutPage.vue";
import LeaderboardPage from "../views/LeaderboardPage.vue";
import ContactPage from "../views/ContactPage.vue";

// Array of routes to pages
const routes: RouteRecordRaw[] = [
    { path: "/", name: "Landing", component: LandingPage },
    { path: "/about", name: "About", component: AboutPage },
    { path: "/leaderboard", name: "Leaderboard", component: LeaderboardPage },
    { path: "/contact", name: "ContactPage", component: ContactPage }
];

// Creates the router
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL), // Adds web history
  routes,
})

export default router
