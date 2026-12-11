import bcrypt from "bcryptjs";

import Admin from "./admin.model.js";
import Organization from "../auth/auth.model.js";
import Event from "../events/event.model.js";
import Registration from "../registrations/registration.model.js";

import generateToken from "../../utils/generateToken.js";
import ApiError from "../../utils/ApiError.js";

// Generate Admin JWT
const generateAdminToken = (adminId, role) => {
    return generateToken(
        { adminId, role },
        process.env.ADMIN_JWT_SECRET,
        "1d"
    );
};

// Admin Login
export const loginAdmin = async (data) => {
    const email = data.email?.trim().toLowerCase();

    if (!email || !data.password) {
        throw ApiError.badRequest("Email and password are required");
    }

    const admin = await Admin.findOne({ email }).select("+password");

    if (!admin) {
        throw ApiError.unauthorized("Invalid email or password");
    }

    if (!admin.isActive) {
        throw ApiError.forbidden("Admin account is deactivated");
    }

    const isMatch = await bcrypt.compare(
        data.password,
        admin.password
    );

    if (!isMatch) {
        throw ApiError.unauthorized("Invalid email or password");
    }

    const token = generateAdminToken(admin._id, admin.role);

    return {
        admin: {
            id: admin._id,
            name: admin.name,
            email: admin.email,
            role: admin.role,
        },
        token,
    };
};

// Get Admin Dashboard Statistics
export const getAdminDashboard = async () => {

    const [
        totalOrganizations,
        activeOrganizations,
        inactiveOrganizations,
        totalEvents,
        publishedEvents,
        draftEvents,
        cancelledEvents,
        totalRegistrations,
        cancelledRegistrations,
        activeAdmins,
    ] = await Promise.all([

        Organization.countDocuments(),

        Organization.countDocuments({
            isActive: true,
        }),

        Organization.countDocuments({
            isActive: false,
        }),

        Event.countDocuments(),

        Event.countDocuments({
            status: "published",
        }),

        Event.countDocuments({
            status: "draft",
        }),

        Event.countDocuments({
            status: "cancelled",
        }),

        Registration.countDocuments({
            status: "confirmed",
        }),

        Registration.countDocuments({
            status: "cancelled",
        }),

        Admin.countDocuments({
            isActive: true,
        }),
    ]);

    return {
        organizations: {
            total: totalOrganizations,
            active: activeOrganizations,
            inactive: inactiveOrganizations,
        },

        events: {
            total: totalEvents,
            published: publishedEvents,
            draft: draftEvents,
            cancelled: cancelledEvents,
        },

        registrations: {
            total: totalRegistrations + cancelledRegistrations,
            confirmed: totalRegistrations,
            cancelled: cancelledRegistrations,
        },

        activeAdmins,
    };
};

// Get All Organizations
export const getAllOrganizations = async () => {
    return Organization.find()
        .select("-password")
        .sort({ createdAt: -1 });
};

// Get Single Organization
export const getOrganizationById = async (organizationId) => {

    const organization = await Organization.findById(organizationId)
        .select("-password");

    if (!organization) {
        throw ApiError.notFound("Organization not found");
    }

    return organization;
};

// Activate Organization
export const activateOrganization = async (organizationId) => {

    const organization = await Organization.findByIdAndUpdate(
        organizationId,
        {
            isActive: true,
        },
        {
            new: true,
            runValidators: true,
        }
    ).select("-password");

    if (!organization) {
        throw ApiError.notFound("Organization not found");
    }

    return organization;
};

// Deactivate Organization
export const deactivateOrganization = async (organizationId) => {

    const organization = await Organization.findByIdAndUpdate(
        organizationId,
        {
            isActive: false,
        },
        {
            new: true,
            runValidators: true,
        }
    ).select("-password");

    if (!organization) {
        throw ApiError.notFound("Organization not found");
    }

    return organization;
};

// Get All Platform Events
export const getAllEvents = async () => {

    return Event.find()
        .populate("organizationId", "organizationName email")
        .sort({ createdAt: -1 });
};

// Get All Registrations
export const getAllRegistrations = async () => {

    return Registration.find()
        .populate("eventId", "eventName slug")
        .populate("organizationId", "organizationName")
        .populate("ticketId", "ticketName category")
        .sort({ createdAt: -1 });
};

// Moderate Event
export const moderateEvent = async (eventId, status) => {

    const allowedStatuses = [
        "draft",
        "published",
        "cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
        throw ApiError.badRequest("Invalid event status");
    }

    const event = await Event.findByIdAndUpdate(
        eventId,
        {
            status,
        },
        {
            new: true,
            runValidators: true,
        }
    );

    if (!event) {
        throw ApiError.notFound("Event not found");
    }

    return event;
};



// ========================================
// ADMIN MANAGEMENT
// ========================================

// Get All Admins
export const getAllAdmins = async () => {
    return Admin.find()
        .select("-password")
        .sort({ createdAt: -1 });
};

// Create Admin
export const createAdmin = async (data) => {
    const { name, email, password, role } = data;

    if (!name || !email || !password) {
        throw ApiError.badRequest(
            "Name, email and password are required"
        );
    }

    if (password.length < 8) {
        throw ApiError.badRequest(
            "Password must be at least 8 characters"
        );
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingAdmin = await Admin.findOne({
        email: normalizedEmail,
    });

    if (existingAdmin) {
        throw ApiError.badRequest(
            "Admin with this email already exists"
        );
    }

    const allowedRoles = ["admin", "superadmin"];
    const adminRole = role || "admin";

    if (!allowedRoles.includes(adminRole)) {
        throw ApiError.badRequest("Invalid admin role");
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const admin = await Admin.create({
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword,
        role: adminRole,
    });

    return {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        isActive: admin.isActive,
        createdAt: admin.createdAt,
    };
};

// Update Admin
export const updateAdmin = async (
    adminId,
    data,
    currentAdminId
) => {
    const admin = await Admin.findById(adminId);

    if (!admin) {
        throw ApiError.notFound("Admin not found");
    }

    const isSelf = admin._id.toString() === currentAdminId.toString();

    // Prevent self role/status changes
    if (
        isSelf &&
        (data.role !== undefined || data.isActive !== undefined)
    ) {
        throw ApiError.forbidden(
            "You cannot change your own role or account status"
        );
    }

    if (data.name !== undefined) {
        if (!data.name.trim()) {
            throw ApiError.badRequest("Name cannot be empty");
        }

        admin.name = data.name.trim();
    }

    if (data.email !== undefined) {
        const normalizedEmail = data.email.trim().toLowerCase();

        if (!normalizedEmail) {
            throw ApiError.badRequest("Email cannot be empty");
        }

        const existingAdmin = await Admin.findOne({
            email: normalizedEmail,
            _id: { $ne: adminId },
        });

        if (existingAdmin) {
            throw ApiError.badRequest(
                "Email is already being used"
            );
        }

        admin.email = normalizedEmail;
    }

    if (data.role !== undefined) {
        if (!["admin", "superadmin"].includes(data.role)) {
            throw ApiError.badRequest("Invalid admin role");
        }

        if (
            admin.role === "superadmin" &&
            (data.role !== "superadmin" ||
                data.isActive === false)
        ) {
            const activeSuperAdmins = await Admin.countDocuments({
                role: "superadmin",
                isActive: true,
            });

            if (activeSuperAdmins <= 1) {
                throw ApiError.badRequest(
                    "The last active Super Admin cannot be demoted or deactivated"
                );
            }
        }

        admin.role = data.role;
    }

    if (data.isActive !== undefined) {
        if (typeof data.isActive !== "boolean") {
            throw ApiError.badRequest(
                "isActive must be true or false"
            );
        }

        if (
            admin.role === "superadmin" &&
            data.isActive === false
        ) {
            const activeSuperAdmins = await Admin.countDocuments({
                role: "superadmin",
                isActive: true,
            });

            if (activeSuperAdmins <= 1) {
                throw ApiError.badRequest(
                    "The last active Super Admin cannot be deactivated"
                );
            }
        }

        admin.isActive = data.isActive;
    }

    if (data.password !== undefined) {
        if (data.password.length < 8) {
            throw ApiError.badRequest(
                "Password must be at least 8 characters"
            );
        }

        admin.password = await bcrypt.hash(data.password, 12);
    }

    await admin.save();

    return {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        isActive: admin.isActive,
        createdAt: admin.createdAt,
    };
};

// Delete Admin
export const deleteAdmin = async (
    adminId,
    currentAdminId
) => {
    if (adminId.toString() === currentAdminId.toString()) {
        throw ApiError.forbidden(
            "You cannot delete your own admin account"
        );
    }

    const admin = await Admin.findById(adminId);

    if (!admin) {
        throw ApiError.notFound("Admin not found");
    }

    if (admin.role === "superadmin" && admin.isActive) {
        const activeSuperAdmins = await Admin.countDocuments({
            role: "superadmin",
            isActive: true,
        });

        if (activeSuperAdmins <= 1) {
            throw ApiError.badRequest(
                "The last active Super Admin cannot be deleted"
            );
        }
    }

    await Admin.findByIdAndDelete(adminId);

    return true;
};