import { createRouter, createWebHashHistory } from "vue-router";

import LoginPage from "../pages/LoginPage.vue";
import DashboardPage from "../pages/DashboardPage.vue";
import UsersPage from "../pages/management/UsersPage.vue";
// import ProductsPage from "../pages/ProductsPage.vue";

const routes = [
    {
        path: "/",
        component: LoginPage,
        meta: { guest: true },
    },
    {
        path: "/dashboard",
        component: DashboardPage,
        meta: {
            requiresAuth: true,
            permission: "Dashboard", // ✅ matches backend
        },
    },
    {
        path: "/users",
        component: UsersPage,
        meta: {
            requiresAuth: true,
            permission: "User",
        },
    },
    // {
    //     path: "/products",
    //     component: ProductsPage,
    //     meta: {
    //         requiresAuth: true,
    //         permission: "One Charging",
    //     },
    // },
];

const router = createRouter({
    history: createWebHashHistory(),
    routes,
});

router.beforeEach((to) => {
    const token = localStorage.getItem("token");
    const roleRaw = localStorage.getItem("role");

    // ✅ NOT LOGGED IN
    if (to.meta.requiresAuth && !token) {
        return "/";
    }

    // ✅ ALREADY LOGGED IN (prevent going back to login)
    if (to.meta.guest && token) {
        return "/dashboard";
    }

    // ✅ PERMISSION CHECK
    if (to.meta.permission) {
        try {
            const role = roleRaw ? JSON.parse(roleRaw) : null;
            const permissions = role?.access_permission || [];

            // ❌ no permission
            if (!permissions.includes(to.meta.permission)) {
                console.warn("⛔ No permission:", to.meta.permission);
                return "/dashboard";
            }
        } catch (e) {
            console.error("Invalid role JSON");
            return "/";
        }
    }

    return true;
});

export default router;
