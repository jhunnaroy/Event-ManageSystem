import {
    Mail,
    Phone,
    Globe,
    MapPin,
    Camera,
    BriefcaseBusiness,
} from "lucide-react";

const ContactEditor = ({ value = {}, onChange }) => {
    const defaultData = {
        email: "",
        phone: "",
        website: "",
        address: "",
        instagram: "",
        linkedin: "",
        message: "",
    };

    const data = { ...defaultData, ...value };

    const update = (field, newValue) => {
        onChange?.({ ...data, [field]: newValue });
    };

    const fields = [
        {
            key: "email",
            label: "Contact Email",
            placeholder: "contact@example.com",
            icon: Mail,
            type: "email",
        },
        {
            key: "phone",
            label: "Contact Phone",
            placeholder: "+91 9876543210",
            icon: Phone,
            type: "tel",
        },
        {
            key: "website",
            label: "Website",
            placeholder: "https://example.com",
            icon: Globe,
            type: "url",
        },
        {
            key: "instagram",
            label: "Instagram URL",
            placeholder: "https://instagram.com/yourpage",
            icon: Camera,
            type: "url",
        },
        {
            key: "linkedin",
            label: "LinkedIn URL",
            placeholder: "https://linkedin.com/company/yourpage",
            icon: BriefcaseBusiness,
            type: "url",
        },
    ];

    return (
        <div className="space-y-6">

            {/* Header */}
            <div>
                <h2 className="text-xl font-bold text-gray-900">
                    Contact Information
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    Let participants know how they can contact you.
                </p>
            </div>

            {/* Contact Fields */}
            <div className="space-y-4">
                {fields.map((field) => {
                    const Icon = field.icon;

                    return (
                        <div key={field.key}>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                {field.label}
                            </label>

                            <div className="relative">
                                <Icon
                                    size={18}
                                    className="absolute left-3 top-3.5 text-gray-400"
                                />

                                <input
                                    type={field.type}
                                    value={data[field.key]}
                                    onChange={(e) =>
                                        update(field.key, e.target.value)
                                    }
                                    placeholder={field.placeholder}
                                    className="w-full rounded-xl border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                />
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Address */}
            <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                    <MapPin size={17} />
                    Contact Address
                </label>

                <textarea
                    rows="3"
                    value={data.address}
                    onChange={(e) => update("address", e.target.value)}
                    placeholder="Enter your organization address..."
                    className="w-full resize-none rounded-xl border border-gray-300 p-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
            </div>

            {/* Message */}
            <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Contact Section Message
                </label>

                <textarea
                    rows="4"
                    value={data.message}
                    onChange={(e) => update("message", e.target.value)}
                    placeholder="Have questions about this event? Contact our team..."
                    className="w-full resize-none rounded-xl border border-gray-300 p-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
            </div>

            {/* Preview */}
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                <h3 className="font-semibold text-gray-900">
                    Contact Preview
                </h3>

                <div className="mt-4 space-y-3 text-sm text-gray-600">

                    {data.email && (
                        <p className="flex items-center gap-2 break-all">
                            <Mail size={16} className="shrink-0 text-indigo-600" />
                            {data.email}
                        </p>
                    )}

                    {data.phone && (
                        <p className="flex items-center gap-2">
                            <Phone size={16} className="shrink-0 text-indigo-600" />
                            {data.phone}
                        </p>
                    )}

                    {data.website && (
                        <p className="flex items-center gap-2 break-all">
                            <Globe size={16} className="shrink-0 text-indigo-600" />
                            {data.website}
                        </p>
                    )}

                    {data.instagram && (
                        <p className="flex items-center gap-2 break-all">
                            <Camera size={16} className="shrink-0 text-indigo-600" />
                            {data.instagram}
                        </p>
                    )}

                    {data.linkedin && (
                        <p className="flex items-center gap-2 break-all">
                            <BriefcaseBusiness size={16} className="shrink-0 text-indigo-600" />
                            {data.linkedin}
                        </p>
                    )}

                    {!data.email &&
                        !data.phone &&
                        !data.website &&
                        !data.instagram &&
                        !data.linkedin && (
                            <p className="text-xs text-gray-400">
                                Your contact information will appear here.
                            </p>
                        )}
                </div>
            </div>
        </div>
    );
};

export default ContactEditor;