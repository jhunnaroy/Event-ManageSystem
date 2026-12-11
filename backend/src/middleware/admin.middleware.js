import jwt from "jsonwebtoken";
import Admin from "../modules/admin/admin.model.js";

export const protectAdmin = async (req, res, next) => {
  try {
    const token = req.cookies.adminToken;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Admin authentication required",
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.ADMIN_JWT_SECRET
    );

    if (!decoded.adminId) {
      return res.status(401).json({
        success: false,
        message: "Invalid admin token",
      });
    }

    const admin = await Admin.findById(decoded.adminId);

    if (!admin || !admin.isActive) {
      return res.status(403).json({
        success: false,
        message: "Admin account is not authorized",
      });
    }

    req.admin = {
      adminId: admin._id,
      role: admin.role,
    };

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired admin token",
    });
  }
};

// Restrict routes to superadmin
export const superAdminOnly = (req, res, next) => {
  if (req.admin?.role !== "superadmin") {
    return res.status(403).json({
      success: false,
      message: "Superadmin permission required",
    });
  }

  next();
};