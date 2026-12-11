import Organization from "./auth.model.js";
import bcrypt from "bcryptjs";

import generateToken from "../../utils/generateToken.js";
import ApiError from "../../utils/ApiError.js";

// Register Organization
export const registerOrganization = async (data) => {
    const {
        organizationName,
        email,
        phone,
        password,
        logo,
        description,
    } = data;

    // Check existing organization
    const existingOrganization = await Organization.findOne({ email });

    if (existingOrganization) {
        throw ApiError.conflict(
            "Organization already exists with this email"
        );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create organization
    const organization = await Organization.create({
        organizationName,
        email,
        phone,
        password: hashedPassword,
        logo,
        description,
    });

    // Generate JWT token
    const token = generateToken(
        { organizationId: organization._id },
        process.env.JWT_SECRET,
        process.env.JWT_EXPIRES_IN || "7d"
    );

    return {
        organization: {
            id: organization._id,
            organizationName: organization.organizationName,
            email: organization.email,
            phone: organization.phone,
            logo: organization.logo,
            description: organization.description,
        },
        token,
    };
};

// Login Organization
export const loginOrganization = async (data) => {
    const { email, password } = data;

    // Find organization
    const organization = await Organization.findOne({ email })
        .select("+password");

    if (!organization) {
        throw ApiError.unauthorized("Invalid email or password");
    }

    // Check account status
    if (!organization.isActive) {
        throw ApiError.forbidden(
            "Your organization account is inactive"
        );
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(
        password,
        organization.password
    );

    if (!isPasswordValid) {
        throw ApiError.unauthorized("Invalid email or password");
    }

    // Generate JWT token
    const token = generateToken(
        { organizationId: organization._id },
        process.env.JWT_SECRET,
        process.env.JWT_EXPIRES_IN || "7d"
    );

    return {
        organization: {
            id: organization._id,
            organizationName: organization.organizationName,
            email: organization.email,
            phone: organization.phone,
            logo: organization.logo,
            description: organization.description,
        },
        token,
    };
};