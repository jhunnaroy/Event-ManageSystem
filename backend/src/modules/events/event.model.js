import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
    {
        // Organization Ownership
        organizationId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Organization",
            required: true,
            index: true,
        },

        // Basic Information
        eventName: {
            type: String,
            required: [true, "Event name is required"],
            trim: true,
            minlength: 3,
            maxlength: 150,
        },

        slug: {
            type: String,
            unique: true,
            lowercase: true,
            trim: true,
            index: true,
        },

        description: {
            type: String,
            required: [true, "Event description is required"],
            trim: true,
            minlength: 10,
        },

        category: {
            type: String,
            required: [true, "Event category is required"],
            trim: true,
        },

        // Date and Time
        eventDate: {
            type: Date,
            required: [true, "Event date is required"],
        },

        startTime: {
            type: String,
            required: [true, "Start time is required"],
        },

        endTime: {
            type: String,
            required: [true, "End time is required"],
        },

        // Location
        venue: {
            type: String,
            required: [true, "Event venue is required"],
            trim: true,
        },

        location: {
            type: String,
            required: [true, "Event location is required"],
            trim: true,
        },

        eventType: {
            type: String,
            enum: ["online", "offline", "hybrid"],
            default: "offline",
        },

        // Organizer Details
        organizerName: {
            type: String,
            trim: true,
            default: "",
        },

        contactEmail: {
            type: String,
            trim: true,
            lowercase: true,
            default: "",
        },

        contactPhone: {
            type: String,
            trim: true,
            default: "",
        },

        // Event Media
        banner: {
            type: String,
            default: "",
        },

        images: {
            type: [String],
            default: [],
        },

        // Event Status
        status: {
            type: String,
            enum: ["draft", "published", "cancelled", "completed"],
            default: "draft",
            index: true,
        },

        // Registration Settings
        registrationOpen: {
            type: Boolean,
            default: true,
        },

        registrationStartDate: {
            type: Date,
        },

        registrationEndDate: {
            type: Date,
        },

        // Participant Capacity
        maxCapacity: {
            type: Number,
            required: [true, "Maximum capacity is required"],
            min: [1, "Maximum capacity must be at least 1"],
            default: 100,
        },

        totalRegistrations: {
            type: Number,
            default: 0,
            min: 0,
        },
    },
    {
        timestamps: true,
    }
);

// Indexes
eventSchema.index({ organizationId: 1, createdAt: -1 });
eventSchema.index({ status: 1, eventDate: 1 });
eventSchema.index({ category: 1 });

const Event = mongoose.model("Event", eventSchema);

export default Event;