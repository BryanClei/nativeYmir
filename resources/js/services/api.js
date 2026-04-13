import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
    },
});

// Log the baseURL on startup so you know what it's pointing to
// console.log("🔧 API Base URL:", import.meta.env.VITE_API_BASE_URL);

// Log every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    // console.log(
    //     "📤 REQUEST:",
    //     config.method?.toUpperCase(),
    //     config.baseURL + config.url,
    //     {
    //         headers: config.headers,
    //         data: config.data,
    //     },
    // );

    return config;
});

// Log every response
api.interceptors.response.use(
    (response) => {
        // console.log(
        //     "✅ RESPONSE:",
        //     response.status,
        //     response.config.url,
        //     response.data,
        // );
        return response;
    },
    (error) => {
        console.error("❌ ERROR:", {
            status: error.response?.status,
            url: error.config?.url,
            message: error.response?.data?.message,
            errors: error.response?.data?.errors,
            raw: error.response?.data,
        });

        if (error.response?.status === 401) {
            localStorage.removeItem("token");
            window.location.href = "/#/";
        }

        return Promise.reject(error);
    },
);

export default api;
