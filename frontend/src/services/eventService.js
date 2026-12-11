import api from "./api.js";

const eventService = {

    // ========================================
    // PUBLIC EVENT APIs
    // ========================================

    // Get All Published Events (Home / Explore)
    getPublicEvents: async () => {
        return await api.get("/events/public");
    },

    // Get Single Published Event
    getPublicEvent: async (eventId) => {
        return await api.get(`/events/public/${eventId}`);
    },


    // ========================================
    // ORGANIZATION EVENT APIs
    // ========================================

    // Get All Organization Events
    getAllEvents: async () => {
        return await api.get("/events/my-events");
    },

    // Get Single Organization Event
    getEvent: async (eventId) => {
        return await api.get(`/events/${eventId}`);
    },

    // Create Event
    createEvent: async (eventData) => {
        return await api.post("/events", eventData);
    },

    // Update Event
    updateEvent: async (eventId, eventData) => {
        return await api.put(`/events/${eventId}`, eventData);
    },

    // Delete Event
    deleteEvent: async (eventId) => {
        return await api.delete(`/events/${eventId}`);
    },

    // Publish Event
    publishEvent: async (eventId) => {
        return await api.patch(`/events/${eventId}/publish`);
    },

    // Unpublish Event
    unpublishEvent: async (eventId) => {
        return await api.patch(`/events/${eventId}/unpublish`);
    },


    // ========================================
    // DASHBOARD API
    // ========================================

    getDashboard: async () => {
        return await api.get("/dashboard");
    },

};

export default eventService;