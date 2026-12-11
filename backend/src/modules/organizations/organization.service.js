import Organization from "./organization.model.js";
import ApiError from "../../utils/ApiError.js";

// Get Organization Profile
export const getOrganizationProfile = async (organizationId) => {
    const organization = await Organization.findById(organizationId)
        .select("-password");

    if (!organization) {
        throw ApiError.notFound("Organization not found");
    }

    return organization;
};

// Update Organization Profile
export const updateOrganizationProfile = async (organizationId, data) => {

    const allowedFields = [
        "organizationName",
        "phone",
        "description",
        "logo",
    ];

    const updateData = {};

    // Pick only allowed fields
    allowedFields.forEach((field) => {
        if (data[field] !== undefined) {
            updateData[field] = data[field];
        }
    });

    // Check empty update
    if (Object.keys(updateData).length === 0) {
        throw ApiError.badRequest("Please provide at least one field to update");
    }

    // Validate organization name
    if (
        updateData.organizationName !== undefined &&
        updateData.organizationName.trim().length < 3
    ) {
        throw ApiError.badRequest(
            "Organization name must be at least 3 characters"
        );
    }

    // Validate phone
    if (
        updateData.phone !== undefined &&
        updateData.phone.trim().length < 10
    ) {
        throw ApiError.badRequest(
            "Phone number must be at least 10 digits"
        );
    }

    const organization = await Organization.findByIdAndUpdate(
        organizationId,
        { $set: updateData },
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

// Delete Organization Account
export const deleteOrganizationAccount = async (organizationId) => {

    const organization = await Organization.findById(organizationId);

    if (!organization) {
        throw ApiError.notFound("Organization not found");
    }

    // Deactivate account instead of permanently deleting it
    organization.isActive = false;

    await organization.save();

    return organization;
};