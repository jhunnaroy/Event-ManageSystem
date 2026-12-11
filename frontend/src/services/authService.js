import api from "./api.js";

const authService = {
    register: async (userData) =>
        api.post("/auth/register", userData),

    login: async (credentials) =>
        api.post("/auth/login", credentials),

    logout: async () =>
        api.post("/auth/logout"),

    getProfile: async () =>
        api.get("/organizations/profile"),

    updateProfile: async (profileData) =>
        api.put("/organizations/profile", profileData),

    deleteAccount: async () =>
        api.delete("/organizations/profile"),

    forgotPassword: async (emailData) =>
        api.post("/auth/forgot-password", emailData),
};

export default authService;