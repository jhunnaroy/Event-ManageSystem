import {
    createEvent,
    getMyEvents,
    getEventById,
    updateEvent,
    deleteEvent,
    publishEvent,
    unpublishEvent,
    getPublishedEvents,
    getPublishedEventById,
} from "./event.service.js";

import asyncHandler from "../../utils/asyncHandler.js";
import ApiError from "../../utils/ApiError.js";

// ========================================
// ORGANIZATION CONTROLLERS
// ========================================

// Create Event
// export const create = asyncHandler(async (req, res) => {
//     const event = await createEvent(
//         req.organization.organizationId,
//         req.body
//     );

//     if (!event) {
//         throw ApiError.badRequest("Unable to create event");
//     }

//     return res.status(201).json({
//         success: true,
//         message: "Event created successfully",
//         data: event,
//     });
// });
// Create Event

// Create Event
export const create = asyncHandler(async (req, res) => {

    

    const eventData = {
        ...req.body,
        banner: req.file
            ? `/uploads/${req.file.filename}`
            : "",
    };

    console.log("Banner sent to service:", eventData.banner);

    const event = await createEvent(
        req.organization.organizationId,
        eventData
    );

    

    if (!event) {
        throw ApiError.badRequest("Unable to create event");
    }

    return res.status(201).json({
        success: true,
        message: "Event created successfully",
        data: event,
    });
});
// Get Organization's Events
export const getAll = asyncHandler(async (req, res) => {
    const events = await getMyEvents(
        req.organization.organizationId
    );

    return res.status(200).json({
        success: true,
        count: events.length,
        data: events,
    });
});

// Get Single Organization Event
export const getSingle = asyncHandler(async (req, res) => {
    const event = await getEventById(
        req.organization.organizationId,
        req.params.id
    );

    if (!event) {
        throw ApiError.notFound("Event not found");
    }

    return res.status(200).json({
        success: true,
        data: event,
    });
});

// Update Event
// export const update = asyncHandler(async (req, res) => {
//     const event = await updateEvent(
//         req.organization.organizationId,
//         req.params.id,
//         req.body
//     );

//     if (!event) {
//         throw ApiError.notFound("Event not found");
//     }

//     return res.status(200).json({
//         success: true,
//         message: "Event updated successfully",
//         data: event,
//     });
// });
export const update = asyncHandler(async (req, res) => {

    const eventData = {
        ...req.body,
        ...(req.file && {
            banner: `/uploads/${req.file.filename}`,
        }),
    };

    const event = await updateEvent(
        req.organization.organizationId,
        req.params.id,
        eventData
    );

    if (!event) {
        throw ApiError.notFound("Event not found");
    }

    return res.status(200).json({
        success: true,
        message: "Event updated successfully",
        data: event,
    });
});

// Delete Event
export const remove = asyncHandler(async (req, res) => {
    const event = await deleteEvent(
        req.organization.organizationId,
        req.params.id
    );

    if (!event) {
        throw ApiError.notFound("Event not found");
    }

    return res.status(200).json({
        success: true,
        message: "Event deleted successfully",
    });
});

// Publish Event
export const publish = asyncHandler(async (req, res) => {
    const event = await publishEvent(
        req.organization.organizationId,
        req.params.id
    );

    if (!event) {
        throw ApiError.notFound("Event not found");
    }

    return res.status(200).json({
        success: true,
        message: "Event published successfully",
        data: event,
    });
});

// Unpublish Event
export const unpublish = asyncHandler(async (req, res) => {
    const event = await unpublishEvent(
        req.organization.organizationId,
        req.params.id
    );

    if (!event) {
        throw ApiError.notFound("Event not found");
    }

    return res.status(200).json({
        success: true,
        message: "Event unpublished successfully",
        data: event,
    });
});


// ========================================
// PUBLIC EVENT CONTROLLERS
// ========================================

// Get All Published Events
export const getPublicEvents = asyncHandler(async (req, res) => {
    const events = await getPublishedEvents();

    return res.status(200).json({
        success: true,
        count: events.length,
        data: events,
    });
});

// Get Single Published Event
export const getPublicEventById = asyncHandler(async (req, res) => {
    const event = await getPublishedEventById(req.params.id);

    if (!event) {
        throw ApiError.notFound("Event not found");
    }

    return res.status(200).json({
        success: true,
        data: event,
    });
});