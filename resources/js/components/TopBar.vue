<template>
    <div class="topbar">
        <!-- Page Title -->
        <div class="topbar-left">
            <!-- Burger button -->
            <button class="burger-btn" @click="$emit('toggle-sidebar')">
                <span></span>
                <span></span>
                <span></span>
            </button>
            <!-- <h1 class="page-title">{{ title }}</h1> -->
        </div>

        <!-- Right Side -->
        <div class="topbar-right">

            <!-- ✅ Dark mode toggle -->
            <button class="icon-btn" @click="toggleTheme" :title="isDark ? 'Light mode' : 'Dark mode'">
                <!-- Sun icon (show when dark) -->
                <svg v-if="isDark" width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"/>
                </svg>
                <!-- Moon icon (show when light) -->
                <svg v-else width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
                </svg>
            </button>

            <!-- Notifications -->
            <button class="icon-btn">
                <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
                </svg>
            </button>

            <!-- Divider -->
            <div class="divider"></div>

            <!-- User Dropdown -->
            <div class="user-menu" @click="toggleDropdown" ref="menuRef">
                <div class="user-avatar">
                    {{ userInitial }}
                </div>
                <div class="user-info">
                    <span class="user-name">{{ username }}</span>
                    <span class="user-role">Administrator</span>
                </div>
                <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    :style="{ transform: showDropdown ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                </svg>

                <!-- Dropdown -->
                <div class="dropdown" v-if="showDropdown">
                    <div class="dropdown-header">
                        <span class="dropdown-name">{{ username }}</span>
                        <span class="dropdown-email">Administrator</span>
                    </div>
                    <div class="dropdown-divider"></div>
                    <button class="dropdown-item" @click="router.push('/profile')">
                        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                        </svg>
                        Profile
                    </button>
                    <button class="dropdown-item" @click="router.push('/settings')">
                        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                        </svg>
                        Settings
                    </button>
                    <div class="dropdown-divider"></div>
                    <button class="dropdown-item danger" @click="logout">
                        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
                        </svg>
                        Logout
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import "../../css/TopBar.css"
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { authApi } from '../services/index'
import {useTheme} from "../stores/theme.js";

const { isDark, toggleTheme } = useTheme()

defineEmits(['toggle-sidebar'])

const props = defineProps({
    title: {
        type: String,
        default: 'Dashboard'
    }
})

const router = useRouter()
const showDropdown = ref(false)
const menuRef = ref(null)

// Get username from localStorage
const username = computed(() => {
    return localStorage.getItem('username') || 'Admin'
})

const userInitial = computed(() => {
    return username.value.charAt(0).toUpperCase()
})

function toggleDropdown() {
    showDropdown.value = !showDropdown.value
}

// Close dropdown when clicking outside
function handleClickOutside(event) {
    if (menuRef.value && !menuRef.value.contains(event.target)) {
        showDropdown.value = false
    }
}

onMounted(() => document.addEventListener('click', handleClickOutside))
onUnmounted(() => document.removeEventListener('click', handleClickOutside))

async function logout() {
    try {
        await authApi.logout()
    } catch (e) {
        console.error('Logout failed:', e)
    } finally {
        localStorage.removeItem('token')
        localStorage.removeItem('username')
        router.push('/')
    }
}
</script>