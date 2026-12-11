import api from "./api.js";

const registrationService = {
    // =====================================
    // PUBLIC REGISTRATION
    // =====================================

    registerParticipant: async (eventSlug, registrationData) => {
        return api.post(
            `/registrations/public/${eventSlug}`,
            registrationData
        );
    },

    // =====================================
    // ORGANIZATION REGISTRATIONS
    // =====================================

    getOrganizationRegistrations: async () => {
        return api.get("/registrations/organization");
    },

    getAttendees: async () => {
        return api.get("/registrations/attendees");
    },

    getEventRegistrations: async (eventId) => {
        return api.get(`/registrations/event/${eventId}`);
    },

    getRegistration: async (registrationId) => {
        return api.get(`/registrations/${registrationId}`);
    },

    cancelRegistration: async (registrationId) => {
        return api.patch(`/registrations/${registrationId}/cancel`);
    },

    // Delete registration
    deleteRegistration: async (registrationId) => {
        return api.delete(`/registrations/${registrationId}`);
    },

    checkIn: async (registrationId) => {
        return api.patch(`/registrations/${registrationId}/check-in`);
    },

    checkOut: async (registrationId) => {
        return api.patch(`/registrations/${registrationId}/check-out`);
    },

    // =====================================
    // REGISTRATION FORMS
    // =====================================

    // Organization: protected routes
    createForm: async (eventId) =>
        api.post(`/registration-forms/${eventId}`),

    getForm: async (eventId) =>
        api.get(`/registration-forms/${eventId}`),

    updateForm: async (eventId, formData) =>
        api.put(`/registration-forms/${eventId}`, formData),

    publishForm: async (eventId) =>
        api.patch(`/registration-forms/${eventId}/publish`),

    unpublishForm: async (eventId) =>
        api.patch(`/registration-forms/${eventId}/unpublish`),

    deleteForm: async (eventId) =>
        api.delete(`/registration-forms/${eventId}`),

    // Public: published registration form
    getPublicForm: async (eventId) =>
        api.get(`/registration-forms/public/${eventId}`),

    // =====================================
    // TICKETS
    // =====================================

    // Organization: protected routes
    getTickets: async (eventId) =>
        api.get(`/tickets/event/${eventId}`),

    createTicket: async (eventId, ticketData) =>
        api.post(`/tickets/${eventId}`, ticketData),

    updateTicket: async (ticketId, ticketData) =>
        api.put(`/tickets/${ticketId}`, ticketData),

    deleteTicket: async (ticketId) =>
        api.delete(`/tickets/${ticketId}`),

    // Public: available tickets for published event
    getPublicTickets: async (eventId) =>
        api.get(`/tickets/public/${eventId}`),
};

export default registrationService;