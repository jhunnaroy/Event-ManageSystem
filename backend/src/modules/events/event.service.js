import Event from "./event.model.js";
import slugify from "slugify";

// ========================================
// GENERATE UNIQUE SLUG
// ========================================
import {
    autoPublishRegistrationForm,
    autoUnpublishRegistrationForm,
} from "../registration-form/registrationForm.service.js";
const generateUniqueSlug = async (eventName, excludeId = null) => {
    const baseSlug = slugify(eventName, {
        lower: true,
        strict: true,
    });

    let slug = baseSlug;
    let count = 1;

    while (true) {
        const query = { slug };

        // Exclude current event when updating
        if (excludeId) {
            query._id = { $ne: excludeId };
        }

        const existingEvent = await Event.findOne(query);

        if (!existingEvent) {
            return slug;
        }

        slug = `${baseSlug}-${count}`;
        count++;
    }
};


// ========================================
// CREATE EVENT
// ========================================

export const createEvent = async (organizationId, data) => {
    const {
        eventName,
        description,
        category,
        eventDate,
        startTime,
        endTime,
        venue,
        location,
        eventType,
        organizerName,
        contactEmail,
        contactPhone,
        banner,
        images,
        registrationStartDate,
        registrationEndDate,
        maxCapacity,
    } = data;

    if (
        !eventName ||
        !description ||
        !category ||
        !eventDate ||
        !startTime ||
        !endTime ||
        !venue ||
        !location
    ) {
        throw new Error("Please provide all required event details");
    }

    const slug = await generateUniqueSlug(eventName);

    const event = await Event.create({
        organizationId,
        eventName,
        slug,
        description,
        category,
        eventDate,
        startTime,
        endTime,
        venue,
        location,
        eventType,
        organizerName,
        contactEmail,
        contactPhone,
        banner,
        images,
        registrationStartDate,
        registrationEndDate,
        maxCapacity,
        status: "draft",
        registrationOpen: true,
        totalRegistrations: 0,
    });

    return event;
};


// ========================================
// GET ALL ORGANIZATION EVENTS
// ========================================

export const getMyEvents = async (organizationId) => {
    return await Event.find({
        organizationId,
    }).sort({
        createdAt: -1,
    });
};


// ========================================
// GET SINGLE ORGANIZATION EVENT
// ========================================

export const getEventById = async (organizationId, eventId) => {
    return await Event.findOne({
        _id: eventId,
        organizationId,
    });
};


// ========================================
// UPDATE EVENT
// ========================================

export const updateEvent = async (organizationId, eventId, data) => {
    const allowedFields = [
        "eventName",
        "description",
        "category",
        "eventDate",
        "startTime",
        "endTime",
        "venue",
        "location",
        "eventType",
        "organizerName",
        "contactEmail",
        "contactPhone",
        "banner",
        "images",
        "registrationStartDate",
        "registrationEndDate",
        "maxCapacity",
    ];

    const updateData = {};

    // Only allow approved fields to be updated
    allowedFields.forEach((field) => {
        if (data[field] !== undefined) {
            updateData[field] = data[field];
        }
    });

    // Generate a new unique slug if event name changes
    if (updateData.eventName) {
        updateData.slug = await generateUniqueSlug(
            updateData.eventName,
            eventId
        );
    }

    const event = await Event.findOneAndUpdate(
        {
            _id: eventId,
            organizationId,
        },
        {
            $set: updateData,
        },
        {
            new: true,
            runValidators: true,
        }
    );

    return event;
};


// ========================================
// DELETE EVENT
// ========================================

export const deleteEvent = async (organizationId, eventId) => {
    return await Event.findOneAndDelete({
        _id: eventId,
        organizationId,
    });
};


// ========================================
// PUBLISH EVENT
// ========================================



// ========================================
// PUBLISH EVENT + REGISTRATION FORM
// ========================================

export const publishEvent = async (organizationId, eventId) => {

    const event = await Event.findOne({
        _id: eventId,
        organizationId,
    });

    if (!event) {
        throw new Error("Event not found");
    }

    // Automatically create and publish registration form
    await autoPublishRegistrationForm(
        organizationId,
        eventId
    );

    // Publish event
    event.status = "published";

    await event.save();

    return event;
};
// ========================================
// UNPUBLISH EVENT
// ========================================

// ========================================
// UNPUBLISH EVENT + REGISTRATION FORM
// ========================================

export const unpublishEvent = async (organizationId, eventId) => {

    const event = await Event.findOne({
        _id: eventId,
        organizationId,
    });

    if (!event) {
        throw new Error("Event not found");
    }

    // Automatically unpublish registration form
    await autoUnpublishRegistrationForm(
        organizationId,
        eventId
    );

    // Unpublish event
    event.status = "draft";

    await event.save();

    return event;
};

// ========================================
// PUBLIC: GET ALL PUBLISHED EVENTS
// ========================================

export const getPublishedEvents = async () => {
    return await Event.find({
        status: "published",
        registrationOpen: true,
    }).sort({
        eventDate: 1,
    });
};


// ========================================
// PUBLIC: GET SINGLE PUBLISHED EVENT
// ========================================

// export const getPublishedEventById = async (eventId) => {
//     return await Event.findOne({
//         _id: eventId,
//         status: "published",
//     });
// };

// ========================================
// PUBLIC: GET SINGLE PUBLISHED EVENT BY SLUG
// ========================================

export const getPublishedEventById = async (slug) => {
    return await Event.findOne({
        slug,
        status: "published",
    });
};