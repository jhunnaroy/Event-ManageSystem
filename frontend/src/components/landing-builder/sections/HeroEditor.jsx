import {
    Image,
    Type,
    Link,
    AlignLeft,
    Sparkles,
} from "lucide-react";

const HeroEditor = ({ value = {}, onChange }) => {
    const defaultData = {
        title: "",
        subtitle: "",
        banner: "",
        badge: "",
        buttonText: "Register Now",
        buttonLink: "#register",
        alignment: "left",
    };

    const data = { ...defaultData, ...value };

    const handleChange = (field, newValue) => {
        onChange?.({
            ...data,
            [field]: newValue,
        });
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl font-bold text-gray-900">
                    Hero Section
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Customize the main banner of your event page.
                </p>
            </div>

            {/* Title */}
            <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Event Title
                </label>
                <div className="relative">
                    <Type className="absolute left-3 top-3.5 text-gray-400" size={18} />
                    <input
                        type="text"
                        value={data.title}
                        onChange={(e) => handleChange("title", e.target.value)}
                        placeholder="Enter your event title"
                        className="w-full rounded-xl border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                </div>
            </div>

            {/* Subtitle */}
            <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Subtitle / Description
                </label>
                <textarea
                    rows="4"
                    value={data.subtitle}
                    onChange={(e) => handleChange("subtitle", e.target.value)}
                    placeholder="Write an engaging description..."
                    className="w-full resize-none rounded-xl border border-gray-300 p-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
            </div>

            {/* Badge */}
            <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Small Badge Text
                </label>
                <input
                    type="text"
                    value={data.badge}
                    onChange={(e) => handleChange("badge", e.target.value)}
                    placeholder="Example: Annual Tech Conference 2026"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                />
            </div>

            {/* Banner URL */}
            <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                    <Image size={17} />
                    Banner Image URL
                </label>
                <input
                    type="url"
                    value={data.banner}
                    onChange={(e) => handleChange("banner", e.target.value)}
                    placeholder="https://example.com/banner.jpg"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                />

                {data.banner && (
                    <img
                        src={data.banner}
                        alt="Hero banner preview"
                        className="mt-3 h-44 w-full rounded-xl object-cover"
                    />
                )}
            </div>

            {/* Button Settings */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Button Text
                    </label>
                    <input
                        type="text"
                        value={data.buttonText}
                        onChange={(e) => handleChange("buttonText", e.target.value)}
                        placeholder="Register Now"
                        className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                    />
                </div>

                <div>
                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                        <Link size={16} />
                        Button Link
                    </label>
                    <input
                        type="text"
                        value={data.buttonLink}
                        onChange={(e) => handleChange("buttonLink", e.target.value)}
                        placeholder="#register"
                        className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                    />
                </div>
            </div>

            {/* Alignment */}
            <div>
                <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700">
                    <AlignLeft size={17} />
                    Content Alignment
                </label>

                <div className="grid grid-cols-3 gap-2">
                    {["left", "center", "right"].map((alignment) => (
                        <button
                            key={alignment}
                            onClick={() => handleChange("alignment", alignment)}
                            className={`rounded-xl border px-3 py-3 text-sm font-semibold capitalize transition ${
                                data.alignment === alignment
                                    ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                                    : "border-gray-200 text-gray-600 hover:bg-gray-50"
                            }`}
                        >
                            {alignment}
                        </button>
                    ))}
                </div>
            </div>

            <div className="rounded-xl bg-indigo-50 p-4">
                <div className="flex items-center gap-2 text-indigo-700">
                    <Sparkles size={18} />
                    <span className="text-sm font-semibold">Design Tip</span>
                </div>
                <p className="mt-2 text-xs leading-6 text-indigo-600">
                    Use a high-quality banner image and a short, attractive
                    event title to make your landing page stand out.
                </p>
            </div>
        </div>
    );
};

export default HeroEditor;