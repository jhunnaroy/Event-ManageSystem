import jwt from "jsonwebtoken";
import Organization from "../modules/auth/auth.model.js";

export const protectOrganization = async (req, res, next) => {
  try {
    // Get token from cookie or Authorization header
    const token =
      req.cookies?.token ||
      req.headers.authorization?.startsWith("Bearer ")
        ? req.cookies?.token ||
          req.headers.authorization.split(" ")[1]
        : null;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Please login to access this resource",
      });
    }

    // Verify JWT
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    if (!decoded.organizationId) {
      return res.status(401).json({
        success: false,
        message: "Invalid organization token",
      });
    }

    // Verify organization still exists and is active
    const organization = await Organization.findById(
      decoded.organizationId
    ).select("_id organizationName email isActive");

    if (!organization) {
      return res.status(401).json({
        success: false,
        message: "Organization account not found",
      });
    }

    if (!organization.isActive) {
      return res.status(403).json({
        success: false,
        message: "Your organization account has been deactivated",
      });
    }

    // Attach organization information to request
    req.organization = {
      organizationId: organization._id,
      organizationName: organization.organizationName,
      email: organization.email,
    };

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired authentication token",
    });
  }
};