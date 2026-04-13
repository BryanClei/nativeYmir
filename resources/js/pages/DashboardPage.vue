<template>
    <div class="p-8">
        <!-- <div class="flex justify-between items-center mb-6 border-b pb-4">
            <h1 class="text-2xl font-bold">Dashboard</h1>
        </div> -->

        <!-- Loading state -->
        <!-- <p v-if="loading">Loading users...</p> -->

        <!-- Error state -->
        <!-- <p v-else-if="error" class="text-red-500">{{ error }}</p> -->

        <!-- Data -->
        <!-- <ul v-else>
            <li v-for="user in users" :key="user.id" class="border-b py-2">
                {{ user.name }} — {{ user.email }}
            </li>
        </ul> -->
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { userApi, authApi, parsePaginated } from "../services/index";

const router = useRouter();

const users = ref([]);
const pagination = ref({});
const loading = ref(false);
const error = ref("");

onMounted(async () => {
    loading.value = true;
    error.value = "";

    try {
        const response = await userApi.getAll({ status: "active" });
        const { data, pagination: pages } = parsePaginated(response); // ← use helper

        users.value = data;
        pagination.value = pages;

        // console.log("👥 Users:", users.value);
        // console.log("📄 Pagination:", pagination.value);
    } catch (e) {
        error.value = "Failed to load users.";
        console.error("❌ Error:", e);
    } finally {
        loading.value = false;
    }
});

async function logout() {
    try {
        await authApi.logout();
    } catch (e) {
        console.error("Logout failed:", e);
    } finally {
        localStorage.removeItem("token");
        router.push("/"); // ← use router.push not window.location.href
    }
}
</script>
