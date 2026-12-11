import mongoose from "mongoose";

const fieldSchema = new mongoose.Schema(
    {
        fieldId: {
            type: String,
            required: true,
        },

        label: {
            type: String,
            required: true,
            trim: true,
        },

        name: {
            type: String,
            required: true,
            trim: true,
        },

        type: {
            type: String,
            enum: [
                "text",
                "textarea",
                "email",
                "phone",
                "number",
                "dropdown",
                "radio",
                "checkbox",
                "date",
                "file",
            ],
            required: true,
        },

        placeholder: {
            type: String,
            default: "",
        },

        required: {
            type: Boolean,
            default: false,
        },

        options: {
            type: [String],
            default: [],
        },

        validation: {
            minLength: Number,
            maxLength: Number,
            min: Number,
            max: Number,
        },

        order: {
            type: Number,
            default: 0,
        },

        enabled: {
            type: Boolean,
            default: true,
        },
    },
    {
        _id: false,
    }
);

const registrationFormSchema = new mongoose.Schema(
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

        title: {
            type: String,
            default: "Event Registration Form",
        },

        description: {
            type: String,
            default: "Please fill in your details to register.",
        },

        fields: {
            type: [fieldSchema],
            default: [],
        },

        isPublished: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

const RegistrationForm = mongoose.model(
    "RegistrationForm",
    registrationFormSchema
);

export default RegistrationForm;