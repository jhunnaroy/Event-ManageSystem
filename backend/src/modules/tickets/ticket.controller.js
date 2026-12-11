import {
  createTicket,
  getEventTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
  activateTicket,
  deactivateTicket,
  getPublicEventTickets,
} from "./ticket.service.js";

// Create ticket
export const create = async (req, res) => {
  try {
    const ticket = await createTicket(
      req.organization.organizationId,
      req.params.eventId,
      req.body
    );

    res.status(201).json({
      success: true,
      message: "Ticket created successfully",
      ticket,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get event tickets
export const getAll = async (req, res) => {
  try {
    const tickets = await getEventTickets(
      req.organization.organizationId,
      req.params.eventId
    );

    res.status(200).json({
      success: true,
      count: tickets.length,
      tickets,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get single ticket
export const getSingle = async (req, res) => {
  try {
    const ticket = await getTicketById(
      req.organization.organizationId,
      req.params.ticketId
    );

    res.status(200).json({
      success: true,
      ticket,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Update ticket
export const update = async (req, res) => {
  try {
    const ticket = await updateTicket(
      req.organization.organizationId,
      req.params.ticketId,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Ticket updated successfully",
      ticket,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete ticket
export const remove = async (req, res) => {
  try {
    await deleteTicket(
      req.organization.organizationId,
      req.params.ticketId
    );

    res.status(200).json({
      success: true,
      message: "Ticket deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Activate ticket
export const activate = async (req, res) => {
  try {
    const ticket = await activateTicket(
      req.organization.organizationId,
      req.params.ticketId
    );

    res.status(200).json({
      success: true,
      message: "Ticket activated successfully",
      ticket,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Deactivate ticket
export const deactivate = async (req, res) => {
  try {
    const ticket = await deactivateTicket(
      req.organization.organizationId,
      req.params.ticketId
    );

    res.status(200).json({
      success: true,
      message: "Ticket deactivated successfully",
      ticket,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// Get public event tickets
export const getPublicTickets = async (req, res) => {
    const tickets = await getPublicEventTickets(req.params.eventId);

    res.status(200).json({
        success: true,
        count: tickets.length,
        data: tickets,
    });
};