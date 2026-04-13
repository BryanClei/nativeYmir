<template>
    <div class="login-wrapper">
        <div class="login-container">

            <!-- Header -->
            <div class="form-header">
                <div class="header-logo">
                    <img :src="ymirLogo" alt="Ymir Logo" class="logo-img" />
                </div>
                <h1 class="header-title">Welcome to NativeYmir!</h1>
            </div>

            <!-- General Error -->
            <div v-if="errors.general" class="alert-error">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
                </svg>
                {{ errors.general }}
            </div>

            <!-- Username -->
            <div class="field-group">
                <label>Username</label>
                <div class="input-wrap" :class="{ 'input-error': errors.username }">
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                    </svg>
                    <input
                        v-model="form.username"
                        type="text"
                        placeholder=""
                        @keyup.enter="login"
                    />
                </div>
                <span v-if="errors.username" class="field-error">{{ errors.username }}</span>
            </div>

            <!-- Password -->
            <div class="field-group">
                <label>Password</label>
                <div class="input-wrap" :class="{ 'input-error': errors.password }">
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                    </svg>
                    <input
                        v-model="form.password"
                        :type="showPassword ? 'text' : 'password'"
                        placeholder=""
                        @keyup.enter="login"
                    />
                    <button type="button" class="toggle-pass" @click="showPassword = !showPassword">
                        <svg v-if="!showPassword" width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                        </svg>
                        <svg v-else width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 4.411m0 0L21 21"/>
                        </svg>
                    </button>
                </div>
                <span v-if="errors.password" class="field-error">{{ errors.password }}</span>
            </div>

            <!-- Show password checkbox -->
            <div class="checkbox-wrap">
                <input type="checkbox" id="showpass" v-model="showPassword" />
                <label for="showpass">Show password</label>
            </div>

            <!-- Submit -->
            <button class="btn-login" @click="login" :disabled="loading">
                <svg v-if="loading" class="spin" width="16" height="16" fill="none" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" style="opacity:0.25"/>
                    <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 14 6.373 14 12h-4z" style="opacity:0.75"/>
                </svg>
                {{ loading ? 'LOGGING IN...' : 'LOGIN' }}
            </button>

            <!-- Footer -->
            <div class="form-footer">
                <img :src="misLogo" alt="MIS Logo" class="footer-logo-img" />
                <p>Powered by MIS All rights reserved</p>
                <p>Copyright © {{ new Date().getFullYear() }}</p>
            </div>
        </div>
    </div>
</template>

<script setup>
import "../../css/loginPage.css";
import misLogo from "../../images/mis-logo.png";
import ymirLogo from "../../images/ymir-logo.png";  // adjust path

import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import { authApi } from "../services/index";

const router = useRouter();
const loading = ref(false);
const showPassword = ref(false);

const form = reactive({ username: "", password: "" });
const errors = reactive({ username: "", password: "", general: "" });

function validate() {
    errors.username = "";
    errors.password = "";
    errors.general = "";
    let valid = true;
    if (!form.username) {
        errors.username = "Username is required.";
        valid = false;
    }
    if (!form.password) {
        errors.password = "Password is required.";
        valid = false;
    }
    // } else if (form.password.length < 6) {
    //     errors.password = "At least 6 characters.";
    //     valid = false;
    // }
    return valid;
}

async function login() {
    if (!validate()) return;

    loading.value = true;

    // reset errors
    errors.username = "";
    errors.password = "";
    errors.general = "";

    try {
        const response = await authApi.login({
            username: form.username,
            password: form.password,
        });

        // ✅ Save data
        localStorage.setItem("token", response.data.result.token);
        localStorage.setItem("username", response.data.result.username);
        localStorage.setItem(
            "role",
            JSON.stringify(response.data.result.role)
        );

        // ✅ Redirect
        router.push("/dashboard");

    } catch (error) {
        console.error("❌ Login failed:", error);

        // ✅ No internet check (most user-friendly)
        if (!navigator.onLine) {
            errors.general = "No internet connection.";
            return;
        }

        if (error.response) {
            // ✅ Server responded with error

            if (error.response.status === 422) {
                const e = error.response.data.errors;
                errors.username = e.username?.[0] || "";
                errors.password = e.password?.[0] || "";
            } else if (error.response.status === 401) {
                errors.general = "Invalid username or password.";
            } else {
                errors.general =
                    error.response.data?.message ||
                    "Server error. Please try again.";
            }

        } else if (error.request) {
            // ❌ Request sent but no response (timeout / server down)
            errors.general =
                "Server is not responding. Please try again later.";

        } else {
            // ❌ Other unexpected errors
            errors.general = "Something went wrong. Please try again.";
        }

    } finally {
        loading.value = false;
    }
}
</script>
