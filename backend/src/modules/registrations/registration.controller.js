
import {
    createRegistration,
    getEventRegistrations,
    getRegistrationById,
    cancelRegistration,
    getOrganizationRegistrations as getOrgRegistrationsService,
    getAttendees as getAttendeesService,
    checkInRegistration,
    checkOutRegistration,
    deleteRegistration as deleteRegistrationService,
} from "./registration.service.js";

// ==========================================
// PUBLIC PARTICIPANT REGISTRATION
// ==========================================

export const register = async (req, res) => {
    try {
        const registration = await createRegistration(
            req.params.eventSlug,
            req.body
        );

        return res.status(201).json({
            success: true,
            message: "Registration completed successfully",
            registration,
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// ==========================================
// GET REGISTRATIONS FOR A SPECIFIC EVENT
// ==========================================

export const getAll = async (req, res) => {
    try {
        const registrations = await getEventRegistrations(
            req.organization.organizationId,
            req.params.eventId
        );

        return res.status(200).json({
            success: true,
            count: registrations.length,
            registrations,
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// ==========================================
// GET ALL ORGANIZATION REGISTRATIONS
// ==========================================

export const getOrganizationRegistrations = async (req, res) => {
    try {
        const registrations = await getOrgRegistrationsService(
            req.organization.organizationId
        );

        return res.status(200).json({
            success: true,
            count: registrations.length,
            registrations,
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// ==========================================
// GET ALL CONFIRMED ATTENDEES
// ==========================================

export const getAttendees = async (req, res) => {
    try {
        const attendees = await getAttendeesService(
            req.organization.organizationId
        );

        return res.status(200).json({
            success: true,
            count: attendees.length,
            attendees,
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// ==========================================
// GET SINGLE REGISTRATION
// ==========================================

export const getSingle = async (req, res) => {
    try {
        const registration = await getRegistrationById(
            req.organization.organizationId,
            req.params.registrationId
        );

        return res.status(200).json({
            success: true,
            registration,
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// ==========================================
// CANCEL REGISTRATION
// ==========================================

export const cancel = async (req, res) => {
    try {
        const registration = await cancelRegistration(
            req.organization.organizationId,
            req.params.registrationId
        );

        return res.status(200).json({
            success: true,
            message: "Registration cancelled successfully",
            registration,
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// ==========================================
// CHECK IN PARTICIPANT
// ==========================================

export const checkIn = async (req, res) => {
    try {
        const registration = await checkInRegistration(
            req.organization.organizationId,
            req.params.registrationId
        );

        return res.status(200).json({
            success: true,
            message: "Participant checked in successfully",
            registration,
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// ==========================================
// CHECK OUT PARTICIPANT
// ==========================================

export const checkOut = async (req, res) => {
    try {
        const registration = await checkOutRegistration(
            req.organization.organizationId,
            req.params.registrationId
        );

        return res.status(200).json({
            success: true,
            message: "Participant checked out successfully",
            registration,
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};








// ==========================================
// DELETE REGISTRATION
// ==========================================

export const remove = async (req, res) => {
    try {
        const registration = await deleteRegistrationService(
            req.organization.organizationId,
            req.params.registrationId
        );

        return res.status(200).json({
            success: true,
            message: "Registration deleted successfully",
            registration,
        });

    } catch (error) {
        return res.status(error.statusCode || 400).json({
            success: false,
            message: error.message,
        });
    }
};