import mongoose from "mongoose";

import LandingPage from "./landingPage.model.js";
import Event from "../events/event.model.js";

import ApiError from "../../utils/ApiError.js";

// ========================================
// Default Landing Page Sections
// ========================================

const defaultSections = [
    {
        type: "hero",
        title: "Welcome to Our Event",
        subtitle: "Join us for an amazing experience",
        description: "Discover, connect and learn with us.",
        enabled: true,
        order: 1,
    },
    {
        type: "about",
        title: "About This Event",
        description: "Learn more about our event.",
        enabled: true,
        order: 2,
    },
    {
        type: "highlights",
        title: "Event Highlights",
        enabled: true,
        order: 3,
    },
    {
        type: "schedule",
        title: "Event Schedule",
        enabled: true,
        order: 4,
    },
    {
        type: "speakers",
        title: "Our Speakers",
        enabled: true,
        order: 5,
    },
    {
        type: "sponsors",
        title: "Our Sponsors",
        enabled: true,
        order: 6,
    },
    {
        type: "venue",
        title: "Event Venue",
        enabled: true,
        order: 7,
    },
    {
        type: "faq",
        title: "Frequently Asked Questions",
        enabled: true,
        order: 8,
    },
    {
        type: "contact",
        title: "Contact Us",
        enabled: true,
        order: 9,
    },
];

// ========================================
// Validate MongoDB ObjectId
// ========================================

const validateIds = (organizationId, eventId) => {
    if (
        !mongoose.Types.ObjectId.isValid(organizationId) ||
        !mongoose.Types.ObjectId.isValid(eventId)
    ) {
        throw ApiError.badRequest("Invalid organization or event ID");
    }
};

// ========================================
// Check Event Ownership
// ========================================

const checkEventOwnership = async (organizationId, eventId) => {
    const event = await Event.findOne({
        _id: eventId,
        organizationId,
    });

    if (!event) {
        throw ApiError.notFound("Event not found");
    }

    return event;
};

// ========================================
// Create Landing Page
// ========================================

export const createLandingPage = async (organizationId, eventId) => {
    validateIds(organizationId, eventId);

    await checkEventOwnership(organizationId, eventId);

    const existingPage = await LandingPage.findOne({
        eventId,
        organizationId,
    });

    if (existingPage) {
        throw ApiError.conflict(
            "Landing page already exists for this event"
        );
    }

    const landingPage = await LandingPage.create({
        eventId,
        organizationId,
        sections: defaultSections,
    });

    return landingPage;
};

// ========================================
// Get Landing Page
// ========================================

export const getLandingPage = async (organizationId, eventId) => {
    validateIds(organizationId, eventId);

    const landingPage = await LandingPage.findOne({
        eventId,
        organizationId,
    });

    if (!landingPage) {
        throw ApiError.notFound("Landing page not found");
    }

    return landingPage;
};

// ========================================
// Update Landing Page
// ========================================

export const updateLandingPage = async (
    organizationId,
    eventId,
    data
) => {
    validateIds(organizationId, eventId);

    const landingPage = await LandingPage.findOne({
        eventId,
        organizationId,
    });

    if (!landingPage) {
        throw ApiError.notFound("Landing page not found");
    }

    // Update template
    if (data.template !== undefined) {
        landingPage.template = data.template;
    }

    // Update theme
    if (data.theme !== undefined) {
        landingPage.theme = {
            ...landingPage.theme.toObject(),
            ...data.theme,
        };
    }

    // Update sections
    if (data.sections !== undefined) {
        landingPage.sections = data.sections;
    }

    await landingPage.save();

    return landingPage;
};

// ========================================
// Publish Landing Page
// ========================================

export const publishLandingPage = async (organizationId, eventId) => {
    validateIds(organizationId, eventId);

    const event = await checkEventOwnership(organizationId, eventId);

    const landingPage = await LandingPage.findOne({
        eventId,
        organizationId,
    });

    if (!landingPage) {
        throw ApiError.notFound("Landing page not found");
    }

    // Check event status
    if (event.status === "cancelled") {
        throw ApiError.badRequest(
            "Cannot publish landing page for a cancelled event"
        );
    }

    // Check whether at least one section is enabled
    const hasEnabledSection = landingPage.sections.some(
        (section) => section.enabled
    );

    if (!hasEnabledSection) {
        throw ApiError.badRequest(
            "Enable at least one landing page section before publishing"
        );
    }

    landingPage.isPublished = true;
    landingPage.publishedAt = new Date();

    await landingPage.save();

    return landingPage;
};

// ========================================
// Unpublish Landing Page
// ========================================

export const unpublishLandingPage = async (organizationId, eventId) => {
    validateIds(organizationId, eventId);

    const landingPage = await LandingPage.findOneAndUpdate(
        {
            eventId,
            organizationId,
        },
        {
            $set: {
                isPublished: false,
                publishedAt: null,
            },
        },
        {
            new: true,
            runValidators: true,
        }
    );

    if (!landingPage) {
        throw ApiError.notFound("Landing page not found");
    }

    return landingPage;
};

// ========================================
// Delete Landing Page
// ========================================

export const deleteLandingPage = async (organizationId, eventId) => {
    validateIds(organizationId, eventId);

    const landingPage = await LandingPage.findOneAndDelete({
        eventId,
        organizationId,
    });

    if (!landingPage) {
        throw ApiError.notFound("Landing page not found");
    }

    return landingPage;
};