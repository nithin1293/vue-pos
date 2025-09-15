import { createRouter, createWebHistory } from "vue-router";
import Register from "../components/Register.vue";
import Login from "../components/Login.vue";
import Dashboard from "../components/Dashboard.vue"; // 👈 make sure this exists
import Profile from "../components/Profile.vue";
import ProductDetails from "../components/ProductDetails.vue";

const routes = [
  { path: "/register", name: "Register", component: Register },
  { path: "/login", name: "Login", component: Login },
    { 
    path: "/profile", 
    name: "Profile", 
    component: Profile, 
    meta: { requiresAuth: true } // 🔒 protected route
  },
  
  { 
    path: "/dashboard", 
    name: "Dashboard", 
    component: Dashboard, 
    meta: { requiresAuth: true } // 🔒 protected route
  },
  { path: "/product/:id", name: "ProductDetails", component: ProductDetails, props: true },
  
  
  { path: "/", redirect: { name: "Login" } } // 👈 default to login
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// ✅ Navigation Guard
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token");

  if (to.meta.requiresAuth && !token) {
    // 🚫 Not logged in → redirect to login
    next({ name: "Login" });
  } else if ((to.name === "Login" || to.name === "Register") && token) {
    // 🔑 Already logged in → redirect to dashboard
    next({ name: "Dashboard" });
  } else {
    next(); // ✅ allow
  }
});

export default router;
