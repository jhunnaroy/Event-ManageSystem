import api from "./api.js";

const adminService = {
    // Admin Login
    login: async (credentials) => {
        return api.post("/admin/login", credentials);
    },

    // Admin Logout
    logout: async () => {
        return api.post("/admin/logout");
    },

    // Admin Dashboard
    getDashboard: async () => {
        return api.get("/admin/dashboard");
    },

    // Organizations
    getOrganizations: async () => {
        return api.get("/admin/organizations");
    },

    getOrganization: async (organizationId) => {
        return api.get(`/admin/organizations/${organizationId}`);
    },

    activateOrganization: async (organizationId) => {
        return api.patch(
            `/admin/organizations/${organizationId}/activate`
        );
    },

    deactivateOrganization: async (organizationId) => {
        return api.patch(
            `/admin/organizations/${organizationId}/deactivate`
        );
    },

    // Events
    getEvents: async () => {
        return api.get("/admin/events");
    },

    updateEventStatus: async (eventId, status) => {
        return api.patch(`/admin/events/${eventId}/status`, {
            status,
        });
    },

    // Registrations
    getRegistrations: async () => {
        return api.get("/admin/registrations");
    },
};

export default adminService;