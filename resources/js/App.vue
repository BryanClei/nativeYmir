<template>
    <div class="app-shell">
        <!-- Overlay for mobile -->
        <div 
            class="sidebar-overlay" 
            v-if="isAuthenticated && sidebarOpen"
            @click="sidebarOpen = false"
        />

        <aside 
            class="sidebar" 
            :class="{ 'sidebar-open': sidebarOpen }"
            v-if="isAuthenticated"
        >
            <!-- Close button (mobile only) -->
            <button class="sidebar-close-btn" @click="sidebarOpen = false">
                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
            </button>

            <Sidebar :role="role" @logout="logout" @navigate="sidebarOpen = false" />
        </aside>

        <div class="main-wrapper" :class="{ 'full-width': !isAuthenticated }">
            <TopBar 
                v-if="isAuthenticated" 
                :title="currentPageTitle"
                @toggle-sidebar="sidebarOpen = !sidebarOpen"
            />
            <main class="main-content">
                <router-view />
            </main>
        </div>
    </div>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { useRouter, useRoute } from "vue-router";
import Sidebar from "./components/Sidebar.vue";
import TopBar from "./components/TopBar.vue";
import { authApi } from "./services/index";

const router = useRouter();
const route = useRoute();
const sidebarOpen = ref(false);

// Close sidebar on route change (mobile)
watch(() => route.path, () => { sidebarOpen.value = false });

const isAuthenticated = computed(() => {
    route.path;
    return !!localStorage.getItem("token");
});

const role = computed(() => {
    route.path;
    try {
        const stored = localStorage.getItem("role");
        return stored ? JSON.parse(stored) : null;
    } catch (e) {
        console.error("Invalid role JSON");
        return null;
    }
});

const currentPageTitle = computed(() => {
    const titles = {
        '/dashboard': 'Dashboard',
        '/users': 'Users',
        '/products': 'Products',
    };
    return titles[route.path] || 'NativeYmir';
});

async function logout() {
    try {
        await authApi.logout();
    } catch (e) {
        console.error("Logout failed:", e);
    } finally {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        router.push("/");
    }
}
</script>

<style>
.main-wrapper {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    min-width: 0;
}

.main-content {
    flex: 1;
    overflow-y: auto;
    background: #0f1117;
}

.main-wrapper.full-width {
    width: 100%;
}
</style>