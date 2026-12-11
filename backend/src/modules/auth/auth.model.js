import mongoose from "mongoose";

const authSchema = new mongoose.Schema(
    {
        organizationName: {
            type: String,
            required: [true, "Organization name is required"],
            trim: true,
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
        },

        phone: {
            type: String,
            required: [true, "Phone number is required"],
        },

        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: 8,
            select: false,
        },

        logo: {
            type: String,
            default: "",
        },

        description: {
            type: String,
            default: "",
        },

        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

const Organization = mongoose.model("Organization", authSchema);

export default Organization;