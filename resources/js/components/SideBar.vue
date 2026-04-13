<template>
    <aside class="sidebar-inner">
        <div class="sidebar-brand">
            <!-- ✅ use your logo image -->
            <img :src="ymirLogo" alt="MIS" class="brand-logo" />
            <span class="brand-name">NativeYmir</span>
        </div>

        
        <nav class="sidebar-nav">
            <router-link
                v-for="item in filteredMenu"
                :key="item.path"
                :to="item.path"
                class="nav-item"
                @click="$emit('navigate')"
            >
                <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24" v-html="item.icon" />
                {{ item.name }}
            </router-link>
        </nav>


        <div class="sidebar-footer">
            <button @click="$emit('logout')" class="logout-btn">
                <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
                </svg>
                Logout
            </button>
        </div>
    </aside>
</template>

<script setup>
import { computed } from "vue";
import ymirLogo from "../../images/ymir-logo.png";

const props = defineProps({ role: Object });
defineEmits(['logout', 'navigate']);

const permissions = computed(() => props.role?.access_permission || []);

import { navItems } from "./config/nav";

// const menu = [
    // { 
    //    name: "Dashboard", path: "/dashboard", permission: "Dashboard",
    //    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>'
    // },
    // { name: "Users", path: "/users", permission: "User", icon: '...' },
    // { name: "Products", path: "/products", permission: "One Charging", icon: '...' },
// ];

const filteredMenu = computed(() =>
    navItems.filter(item => permissions.value.includes(item.permission))
);
</script>

<style scoped>
.brand-logo {
    width: 32px;
    height: 32px;
    object-fit: contain;
    flex-shrink: 0;
}
</style>