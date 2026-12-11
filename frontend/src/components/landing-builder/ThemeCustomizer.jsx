import {
    Palette,
    Type,
    Layout,
    RotateCcw,
} from "lucide-react";

const colorPresets = [
    {
        name: "Indigo",
        primary: "#4F46E5",
        secondary: "#818CF8",
        background: "#FFFFFF",
    },
    {
        name: "Blue",
        primary: "#2563EB",
        secondary: "#60A5FA",
        background: "#FFFFFF",
    },
    {
        name: "Purple",
        primary: "#9333EA",
        secondary: "#C084FC",
        background: "#FFFFFF",
    },
    {
        name: "Rose",
        primary: "#E11D48",
        secondary: "#FB7185",
        background: "#FFFFFF",
    },
    {
        name: "Orange",
        primary: "#EA580C",
        secondary: "#FB923C",
        background: "#FFFFFF",
    },
    {
        name: "Emerald",
        primary: "#059669",
        secondary: "#34D399",
        background: "#FFFFFF",
    },
];

const fontOptions = [
    "Inter",
    "Poppins",
    "Roboto",
    "Montserrat",
    "Open Sans",
];

const ThemeCustomizer = ({
    theme = {},
    onChange,
    onReset,
}) => {
    const defaultTheme = {
        primaryColor: "#4F46E5",
        secondaryColor: "#818CF8",
        backgroundColor: "#FFFFFF",
        textColor: "#111827",
        fontFamily: "Inter",
        borderRadius: "12px",
    };

    const currentTheme = {
        ...defaultTheme,
        ...theme,
    };

    const updateTheme = (key, value) => {
        onChange?.({
            ...currentTheme,
            [key]: value,
        });
    };

    const applyPreset = (preset) => {
        onChange?.({
            ...currentTheme,
            primaryColor: preset.primary,
            secondaryColor: preset.secondary,
            backgroundColor: preset.background,
        });
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
                <div>
                    <h2 className="text-xl font-bold text-gray-900">
                        Theme Customizer
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Customize your event page design.
                    </p>
                </div>

                <button
                    onClick={onReset}
                    className="flex shrink-0 items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
                >
                    <RotateCcw size={15} />
                    Reset
                </button>
            </div>

            {/* Color Presets */}
            <section className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
                <div className="mb-4 flex items-center gap-2">
                    <Palette size={19} className="text-indigo-600" />

                    <h3 className="font-semibold text-gray-900">
                        Color Presets
                    </h3>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {colorPresets.map((preset) => {
                        const isSelected =
                            currentTheme.primaryColor === preset.primary;

                        return (
                            <button
                                key={preset.name}
                                onClick={() => applyPreset(preset)}
                                className={`
                                    rounded-xl border p-3 text-left transition
                                    ${
                                        isSelected
                                            ? "border-indigo-500 bg-indigo-50 ring-2 ring-indigo-100"
                                            : "border-gray-200 hover:border-gray-300"
                                    }
                                `}
                            >
                                <div className="mb-2 flex gap-1">
                                    <span
                                        className="h-6 flex-1 rounded"
                                        style={{
                                            backgroundColor: preset.primary,
                                        }}
                                    />

                                    <span
                                        className="h-6 flex-1 rounded"
                                        style={{
                                            backgroundColor: preset.secondary,
                                        }}
                                    />
                                </div>

                                <p className="text-xs font-semibold text-gray-700">
                                    {preset.name}
                                </p>
                            </button>
                        );
                    })}
                </div>
            </section>

            {/* Custom Colors */}
            <section className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
                <div className="mb-4 flex items-center gap-2">
                    <Palette size={19} className="text-indigo-600" />

                    <h3 className="font-semibold text-gray-900">
                        Custom Colors
                    </h3>
                </div>

                <div className="space-y-4">
                    {[
                        {
                            label: "Primary Color",
                            key: "primaryColor",
                        },
                        {
                            label: "Secondary Color",
                            key: "secondaryColor",
                        },
                        {
                            label: "Background Color",
                            key: "backgroundColor",
                        },
                        {
                            label: "Text Color",
                            key: "textColor",
                        },
                    ].map((color) => (
                        <div
                            key={color.key}
                            className="flex items-center justify-between gap-3"
                        >
                            <label className="text-sm font-medium text-gray-700">
                                {color.label}
                            </label>

                            <div className="flex items-center gap-2">
                                <span className="text-xs uppercase text-gray-500">
                                    {currentTheme[color.key]}
                                </span>

                                <input
                                    type="color"
                                    value={currentTheme[color.key]}
                                    onChange={(e) =>
                                        updateTheme(
                                            color.key,
                                            e.target.value
                                        )
                                    }
                                    className="h-9 w-10 cursor-pointer rounded-lg border border-gray-200 bg-white p-1"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Typography */}
            <section className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
                <div className="mb-4 flex items-center gap-2">
                    <Type size={19} className="text-indigo-600" />

                    <h3 className="font-semibold text-gray-900">
                        Typography
                    </h3>
                </div>

                <label className="mb-2 block text-sm font-medium text-gray-700">
                    Font Family
                </label>

                <select
                    value={currentTheme.fontFamily}
                    onChange={(e) =>
                        updateTheme("fontFamily", e.target.value)
                    }
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                    {fontOptions.map((font) => (
                        <option key={font} value={font}>
                            {font}
                        </option>
                    ))}
                </select>

                <div
                    className="mt-4 rounded-lg bg-gray-50 p-4"
                    style={{
                        fontFamily: currentTheme.fontFamily,
                    }}
                >
                    <h4 className="text-lg font-bold text-gray-900">
                        Event Title Preview
                    </h4>

                    <p className="mt-1 text-sm text-gray-500">
                        This is how your event page typography will look.
                    </p>
                </div>
            </section>

            {/* Layout Settings */}
            <section className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
                <div className="mb-4 flex items-center gap-2">
                    <Layout size={19} className="text-indigo-600" />

                    <h3 className="font-semibold text-gray-900">
                        Layout Settings
                    </h3>
                </div>

                <label className="mb-2 block text-sm font-medium text-gray-700">
                    Border Radius
                </label>

                <select
                    value={currentTheme.borderRadius}
                    onChange={(e) =>
                        updateTheme("borderRadius", e.target.value)
                    }
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                    <option value="0px">Square</option>
                    <option value="8px">Small</option>
                    <option value="12px">Medium</option>
                    <option value="20px">Large</option>
                    <option value="30px">Extra Large</option>
                </select>
            </section>

            {/* Theme Preview */}
            <section
                className="overflow-hidden border p-5"
                style={{
                    backgroundColor: currentTheme.backgroundColor,
                    borderColor: currentTheme.secondaryColor,
                    borderRadius: currentTheme.borderRadius,
                    color: currentTheme.textColor,
                    fontFamily: currentTheme.fontFamily,
                }}
            >
                <p className="text-xs font-semibold uppercase tracking-wider opacity-60">
                    Theme Preview
                </p>

                <h3 className="mt-3 text-xl font-bold">
                    Create Amazing Events
                </h3>

                <p className="mt-2 text-sm opacity-70">
                    Customize your event page with your brand colors.
                </p>

                <button
                    className="mt-4 px-5 py-2.5 text-sm font-semibold text-white"
                    style={{
                        backgroundColor: currentTheme.primaryColor,
                        borderRadius: currentTheme.borderRadius,
                    }}
                >
                    Register Now
                </button>
            </section>
        </div>
    );
};

export default ThemeCustomizer;