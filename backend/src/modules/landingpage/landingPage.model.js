import mongoose from "mongoose";

const landingPageSchema = new mongoose.Schema(
    {
        eventId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Event",
            required: true,
            unique: true,
        },

        organizationId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Organization",
            required: true,
            index: true,
        },

        template: {
            type: String,
            enum: ["modern", "professional", "creative"],
            default: "modern",
        },

        theme: {
            primaryColor: {
                type: String,
                default: "#2563eb",
            },
            secondaryColor: {
                type: String,
                default: "#0f172a",
            },
            backgroundColor: {
                type: String,
                default: "#ffffff",
            },
            fontFamily: {
                type: String,
                default: "Inter",
            },
        },

        sections: [
            {
                type: {
                    type: String,
                    enum: [
                        "hero",
                        "about",
                        "highlights",
                        "schedule",
                        "speakers",
                        "sponsors",
                        "venue",
                        "faq",
                        "contact",
                    ],
                    required: true,
                },

                title: {
                    type: String,
                    default: "",
                },

                subtitle: {
                    type: String,
                    default: "",
                },

                description: {
                    type: String,
                    default: "",
                },

                image: {
                    type: String,
                    default: "",
                },

                content: {
                    type: mongoose.Schema.Types.Mixed,
                    default: {},
                },

                enabled: {
                    type: Boolean,
                    default: true,
                },

                order: {
                    type: Number,
                    default: 0,
                },
            },
        ],

        isPublished: {
            type: Boolean,
            default: false,
        },

        publishedAt: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

const LandingPage = mongoose.model("LandingPage", landingPageSchema);

export default LandingPage;