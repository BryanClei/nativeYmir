import { ref, watch } from "vue";

const isDark = ref(localStorage.getItem("theme") === "dark");

// Apply theme on load
if (isDark.value) {
    document.documentElement.classList.add("dark");
} else {
    document.documentElement.classList.remove("dark");
}

export function useTheme() {
    function toggleTheme() {
        isDark.value = !isDark.value;
        if (isDark.value) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }

    return { isDark, toggleTheme };
}
