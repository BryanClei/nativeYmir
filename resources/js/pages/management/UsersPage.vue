<script setup>
import { ref, onMounted } from "vue"
import { userApi, parsePaginated } from "../../services/index"
import "../../../css/userpage.css"

const users = ref([])
const pagination = ref({})
const loading = ref(false)
const error = ref("")

const formatName = (name) => {
    if (!name) return "N/A"
    return [name.first_name, name.middle_name, name.last_name, name.suffix]
        .filter(Boolean)
        .join(" ")
}

const formatDate = (date) => {
    if (!date) return "N/A"
    return new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    })
}

const fetchUsers = async (page = 1) => {
    loading.value = true
    error.value = ""
    try {
        const response = await userApi.getAll({ status: "active", page, per_page: 10 })
        const { data, pagination: pages } = parsePaginated(response)
        users.value = data
        pagination.value = pages
    } catch (e) {
        error.value = "Failed to load users."
        console.error(e)
    } finally {
        loading.value = false
    }
}

onMounted(() => fetchUsers())
</script>

<template>
    <div class="page">

        <!-- Page Header -->
        <div class="page-header">
            <h1>Users</h1>
            <button class="btn-primary">
                <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                </svg>
                Add User
            </button>
        </div>

        <!-- Error -->
        <p v-if="error" class="error-msg">{{ error }}</p>

        <!-- Table -->
        <div class="table-wrap">
            <div class="overflow-x-auto">
                <table class="users-table">
                    <thead>
                        <tr>
                            <th>NO.</th>
                            <th>ID</th>
                            <th>USERNAME</th>
                            <th>NAME</th>
                            <th>POSITION</th>
                            <th>ROLE</th>
                            <th>STATUS</th>
                            <th>UPDATED AT</th>
                            <th>ACTION</th>
                        </tr>
                    </thead>

                    <!-- Loading -->
                    <tbody v-if="loading">
                        <tr>
                            <td colspan="9" class="empty-cell">
                                <div class="loading-wrap">
                                    <svg class="spin" width="18" height="18" fill="none" viewBox="0 0 24 24">
                                        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" style="opacity:0.25"/>
                                        <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 14 6.373 14 12h-4z" style="opacity:0.75"/>
                                    </svg>
                                    Loading users...
                                </div>
                            </td>
                        </tr>
                    </tbody>

                    <!-- Data -->
                    <tbody v-else-if="users.length">
                        <tr v-for="(user, index) in users" :key="user.id">
                            <td class="td-no">{{ index + 1 }}</td>
                            <td class="td-id">{{ user.prefix_id }}-{{ user.id_number }}</td>
                            <td class="td-username">{{ user.username }}</td>
                            <td class="td-name">{{ formatName(user.name) }}</td>
                            <td class="td-position">{{ user.position }}</td>
                            <td class="td-role">{{ user.role?.name ?? 'N/A' }}</td>
                            <td>
                                <span class="badge-active">Active</span>
                            </td>
                            <td class="td-date">{{ formatDate(user.updated_at) }}</td>
                            <td class="td-action">
                                <button class="action-btn">
                                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                                        <circle cx="12" cy="5" r="1.5"/>
                                        <circle cx="12" cy="12" r="1.5"/>
                                        <circle cx="12" cy="19" r="1.5"/>
                                    </svg>
                                </button>
                            </td>
                        </tr>
                    </tbody>

                    <!-- Empty -->
                    <tbody v-else>
                        <tr>
                            <td colspan="9" class="empty-cell">No users found.</td>
                        </tr>
                    </tbody>

                </table>
            </div>

            <!-- Pagination -->
            <div class="pagination" v-if="pagination.last_page > 1">
                <span class="pagination-info">
                    Page {{ pagination.current_page }} of {{ pagination.last_page }}
                    ({{ pagination.total }} total)
                </span>
                <div class="pagination-btns">
                    <button
                        class="page-btn"
                        :disabled="pagination.current_page === 1"
                        @click="fetchUsers(pagination.current_page - 1)"
                    >
                        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
                        </svg>
                        Prev
                    </button>
                    <button
                        class="page-btn"
                        :disabled="pagination.current_page === pagination.last_page"
                        @click="fetchUsers(pagination.current_page + 1)"
                    >
                        Next
                        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>