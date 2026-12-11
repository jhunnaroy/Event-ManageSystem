import Ticket from "./ticket.model.js";
import Event from "../events/event.model.js";

// Create ticket category
export const createTicket = async (organizationId, eventId, data) => {
  const event = await Event.findOne({
    _id: eventId,
    organizationId,
  });

  if (!event) {
    throw new Error("Event not found");
  }

  if (!data.ticketName || !data.quantity) {
    throw new Error("Ticket name and quantity are required");
  }

  if (!Number.isInteger(Number(data.quantity)) || Number(data.quantity) < 1) {
    throw new Error("Ticket quantity must be a positive integer");
  }

  const existingTickets = await Ticket.find({
    eventId,
    organizationId,
  });

  const allocatedQuantity = existingTickets.reduce(
    (total, ticket) => total + ticket.quantity,
    0
  );

  if (
    event.maxCapacity > 0 &&
    allocatedQuantity + Number(data.quantity) > event.maxCapacity
  ) {
    throw new Error("Ticket quantity exceeds event capacity");
  }

  const ticket = await Ticket.create({
    eventId,
    organizationId,
    ticketName: data.ticketName,
    description: data.description || "",
    category: data.category || "general",
    quantity: Number(data.quantity),
    remaining: Number(data.quantity),
    price: 0,
  });

  return ticket;
};

// Get all tickets for an event
export const getEventTickets = async (organizationId, eventId) => {
  const event = await Event.findOne({
    _id: eventId,
    organizationId,
  });

  if (!event) {
    throw new Error("Event not found");
  }

  return await Ticket.find({
    eventId,
    organizationId,
  }).sort({ createdAt: 1 });
};

// Get single ticket
export const getTicketById = async (organizationId, ticketId) => {
  const ticket = await Ticket.findOne({
    _id: ticketId,
    organizationId,
  });

  if (!ticket) {
    throw new Error("Ticket not found");
  }

  return ticket;
};

// Update ticket
export const updateTicket = async (organizationId, ticketId, data) => {
  const ticket = await Ticket.findOne({
    _id: ticketId,
    organizationId,
  });

  if (!ticket) {
    throw new Error("Ticket not found");
  }

  const allowedFields = [
    "ticketName",
    "description",
    "category",
    "isActive",
  ];

  allowedFields.forEach((field) => {
    if (data[field] !== undefined) {
      ticket[field] = data[field];
    }
  });

  if (data.quantity !== undefined) {
    const newQuantity = Number(data.quantity);

    if (!Number.isInteger(newQuantity) || newQuantity < ticket.sold) {
      throw new Error("Quantity cannot be less than tickets already sold");
    }

    const otherTickets = await Ticket.find({
      eventId: ticket.eventId,
      organizationId,
      _id: { $ne: ticketId },
    });

    const otherAllocated = otherTickets.reduce(
      (total, item) => total + item.quantity,
      0
    );

    const event = await Event.findById(ticket.eventId);

    if (
      event.maxCapacity > 0 &&
      otherAllocated + newQuantity > event.maxCapacity
    ) {
      throw new Error("Ticket quantity exceeds event capacity");
    }

    ticket.quantity = newQuantity;
    ticket.remaining = newQuantity - ticket.sold;
  }

  return await ticket.save();
};

// Delete ticket
export const deleteTicket = async (organizationId, ticketId) => {
  const ticket = await Ticket.findOne({
    _id: ticketId,
    organizationId,
  });

  if (!ticket) {
    throw new Error("Ticket not found");
  }

  if (ticket.sold > 0) {
    throw new Error("Cannot delete a ticket that has registrations");
  }

  await ticket.deleteOne();

  return true;
};

// Activate ticket
export const activateTicket = async (organizationId, ticketId) => {
  const ticket = await Ticket.findOneAndUpdate(
    { _id: ticketId, organizationId },
    { isActive: true },
    { new: true }
  );

  if (!ticket) {
    throw new Error("Ticket not found");
  }

  return ticket;
};

// Deactivate ticket
export const deactivateTicket = async (organizationId, ticketId) => {
  const ticket = await Ticket.findOneAndUpdate(
    { _id: ticketId, organizationId },
    { isActive: false },
    { new: true }
  );

  if (!ticket) {
    throw new Error("Ticket not found");
  }

  return ticket;
};

// Get available tickets for public event page
export const getPublicEventTickets = async (eventId) => {
    const event = await Event.findOne({
        _id: eventId,
        status: "published",
        registrationOpen: true,
    });

    if (!event) {
        throw new Error("Event not found or registration is closed");
    }

    return Ticket.find({
        eventId,
        organizationId: event.organizationId,
        isActive: true,
        remaining: { $gt: 0 },
    }).sort({ createdAt: 1 });
};