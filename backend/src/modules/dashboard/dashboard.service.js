import Event from "../events/event.model.js";
import Registration from "../registrations/registration.model.js";

import ApiError from "../../utils/ApiError.js";

// Get Organization Dashboard
export const getDashboardStats = async (organizationId) => {

    const organizationEvents = await Event.find({
        organizationId,
    }).select("_id eventName eventDate status totalRegistrations");

    const eventIds = organizationEvents.map((event) => event._id);

    const now = new Date();

    // Event Statistics
    const totalEvents = organizationEvents.length;

    const activeEvents = organizationEvents.filter(
        (event) => event.status === "published"
    ).length;

    const upcomingEvents = organizationEvents.filter(
        (event) => new Date(event.eventDate) >= now
    );

    const pastEvents = organizationEvents.filter(
        (event) => new Date(event.eventDate) < now
    );

    // Registration Statistics
    const totalRegistrations = await Registration.countDocuments({
        organizationId,
        status: "confirmed",
    });

    // Recent Registrations
    const recentRegistrations = await Registration.find({
        organizationId,
    })
        .populate("eventId", "eventName eventDate")
        .populate("ticketId", "ticketName category")
        .sort({ createdAt: -1 })
        .limit(5)
        .select(
            "registrationId participantName participantEmail participantPhone status createdAt eventId ticketId"
        );

    // Event-wise registration statistics
    const eventRegistrationStats = await Registration.aggregate([
        {
            $match: {
                organizationId: organizationEvents[0]?.organizationId || null,
                status: "confirmed",
            },
        },
        {
            $group: {
                _id: "$eventId",
                registrations: { $sum: 1 },
            },
        },
    ]);

    return {
        overview: {
            totalEvents,
            activeEvents,
            totalRegistrations,
            upcomingEvents: upcomingEvents.length,
            pastEvents: pastEvents.length,
        },

        recentRegistrations,

        upcomingEvents,

        pastEvents,

        eventRegistrationStats,
    };
};