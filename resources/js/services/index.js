import api from "./api";

// ==================
// AUTH
// ==================
export const authApi = {
    login: (credentials) => api.post("/api/login", credentials),
    logout: () => api.post("/api/logout"),
};

// ==================
// HELPER
// ==================
export function parsePaginated(response) {
    return {
        data: response.data.result.data,
        pagination: {
            current_page: response.data.result.current_page,
            last_page: response.data.result.last_page,
            total: response.data.result.total,
            per_page: response.data.result.per_page,
            from: response.data.result.from,
            to: response.data.result.to,
        },
    };
}

// ==================
// USERS
// ==================
export const userApi = {
    getAll: (params = {}) => api.get("/api/users", { params }),
    getOne: (id) => api.get(`/api/users/${id}`),
    create: (data) => api.post("/api/users", data),
    update: (id, data) => api.put(`/api/users/${id}`, data),
    delete: (id) => api.delete(`/api/users/${id}`),
};

// ==================
// ADD MORE HERE
// ==================
export const productApi = {
    getAll: (params = {}) => api.get("/api/products", { params }),
    getOne: (id) => api.get(`/api/products/${id}`),
    create: (data) => api.post("/api/products", data),
    update: (id, data) => api.put(`/api/products/${id}`, data),
    delete: (id) => api.delete(`/api/products/${id}`),
};
