import {
    GripVertical,
    Eye,
    EyeOff,
    Plus,
    Trash2,
    ChevronUp,
    ChevronDown,
    Layout,
    CalendarDays,
    Users,
    MapPin,
    HelpCircle,
    Image,
    Info,
    Phone,
} from "lucide-react";

const availableSections = [
    { type: "hero", title: "Hero Section", icon: Image },
    { type: "about", title: "About Event", icon: Info },
    { type: "schedule", title: "Event Schedule", icon: CalendarDays },
    { type: "speakers", title: "Speakers", icon: Users },
    { type: "sponsors", title: "Sponsors", icon: Layout },
    { type: "venue", title: "Venue", icon: MapPin },
    { type: "faq", title: "FAQs", icon: HelpCircle },
    { type: "contact", title: "Contact", icon: Phone },
];

const SectionManager = ({
    sections = [],
    activeSection,
    onSelectSection,
    onAddSection,
    onToggleSection,
    onDeleteSection,
    onMoveSection,
}) => {
    const existingTypes = sections.map((section) => section.type);

    const remainingSections = availableSections.filter(
        (section) => !existingTypes.includes(section.type)
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h2 className="text-xl font-bold text-gray-900">
                    Page Sections
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    Manage and organize your event landing page.
                </p>
            </div>

            {/* Section List */}
            <div className="space-y-3">
                {sections.map((section, index) => {
                    const sectionInfo = availableSections.find(
                        (item) => item.type === section.type
                    );

                    const Icon = sectionInfo?.icon || Layout;
                    const isActive = activeSection === section.id;

                    return (
                        <div
                            key={section.id}
                            className={`
                                rounded-xl border bg-white p-3 transition
                                ${
                                    isActive
                                        ? "border-indigo-500 ring-2 ring-indigo-100"
                                        : "border-gray-200 hover:border-gray-300"
                                }
                            `}
                        >
                            <div className="flex items-center gap-3">
                                {/* Drag Handle */}
                                <GripVertical
                                    size={19}
                                    className="shrink-0 text-gray-400"
                                />

                                {/* Section Icon */}
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                                    <Icon size={19} />
                                </div>

                                {/* Section Details */}
                                <button
                                    onClick={() =>
                                        onSelectSection?.(section.id)
                                    }
                                    className="min-w-0 flex-1 text-left"
                                >
                                    <p className="truncate text-sm font-semibold text-gray-800">
                                        {section.title}
                                    </p>

                                    <p className="text-xs text-gray-500">
                                        {section.enabled
                                            ? "Visible on page"
                                            : "Hidden from page"}
                                    </p>
                                </button>

                                {/* Actions */}
                                <div className="flex shrink-0 items-center gap-1">
                                    <button
                                        onClick={() =>
                                            onToggleSection?.(section.id)
                                        }
                                        title={
                                            section.enabled
                                                ? "Hide section"
                                                : "Show section"
                                        }
                                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                                    >
                                        {section.enabled ? (
                                            <Eye size={17} />
                                        ) : (
                                            <EyeOff size={17} />
                                        )}
                                    </button>

                                    <button
                                        onClick={() =>
                                            onDeleteSection?.(section.id)
                                        }
                                        title="Delete section"
                                        className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            </div>

                            {/* Reorder and Edit */}
                            <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
                                <div className="flex gap-1">
                                    <button
                                        disabled={index === 0}
                                        onClick={() =>
                                            onMoveSection?.(index, index - 1)
                                        }
                                        className="rounded-md p-1.5 text-gray-500 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
                                        title="Move up"
                                    >
                                        <ChevronUp size={17} />
                                    </button>

                                    <button
                                        disabled={index === sections.length - 1}
                                        onClick={() =>
                                            onMoveSection?.(index, index + 1)
                                        }
                                        className="rounded-md p-1.5 text-gray-500 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
                                        title="Move down"
                                    >
                                        <ChevronDown size={17} />
                                    </button>
                                </div>

                                <button
                                    onClick={() =>
                                        onSelectSection?.(section.id)
                                    }
                                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                                >
                                    Edit Section
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Add Section */}
            <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-4">
                <div className="mb-4 flex items-center gap-2">
                    <Plus size={19} className="text-indigo-600" />

                    <h3 className="text-sm font-semibold text-gray-800">
                        Add New Section
                    </h3>
                </div>

                {remainingSections.length > 0 ? (
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {remainingSections.map((section) => {
                            const Icon = section.icon;

                            return (
                                <button
                                    key={section.type}
                                    onClick={() =>
                                        onAddSection?.(section)
                                    }
                                    className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white p-3 text-left text-sm text-gray-700 transition hover:border-indigo-400 hover:bg-indigo-50"
                                >
                                    <Icon
                                        size={17}
                                        className="shrink-0 text-indigo-600"
                                    />

                                    <span className="font-medium">
                                        {section.title}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                ) : (
                    <p className="text-sm text-gray-500">
                        All available sections have been added.
                    </p>
                )}
            </div>
        </div>
    );
};

export default SectionManager;