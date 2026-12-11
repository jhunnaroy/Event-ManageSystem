import api from "./api.js";

const ticketService = {
    // Get all tickets for an event
    getTickets: async (eventId) => {
        return await api.get(`/tickets/event/${eventId}`);
    },

    // Get single ticket
    getTicket: async (ticketId) => {
        return await api.get(`/tickets/${ticketId}`);
    },

    // Create ticket
    createTicket: async (eventId, ticketData) => {
        return await api.post(`/tickets/${eventId}`, ticketData);
    },

    // Update ticket
    updateTicket: async (ticketId, ticketData) => {
        return await api.put(`/tickets/${ticketId}`, ticketData);
    },

    // Delete ticket
    deleteTicket: async (ticketId) => {
        return await api.delete(`/tickets/${ticketId}`);
    },

    // Activate ticket
    activateTicket: async (ticketId) => {
        return await api.patch(`/tickets/${ticketId}/activate`);
    },

    // Deactivate ticket
    deactivateTicket: async (ticketId) => {
        return await api.patch(`/tickets/${ticketId}/deactivate`);
    },
};

export default ticketService;