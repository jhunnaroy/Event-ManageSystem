import {
    LayoutDashboard,
    Layers,
    Palette,
    Eye,
    Save,
    Globe,
    ChevronLeft,
    Menu,
    X,
} from "lucide-react";

const BuilderSidebar = ({
    activeTab = "sections",
    onTabChange,
    onSave,
    onPublish,
    isSaving = false,
    isPublished = false,
    isOpen = false,
    onClose,
}) => {
    const menuItems = [
        {
            id: "sections",
            label: "Page Sections",
            description: "Manage page content",
            icon: Layers,
        },
        {
            id: "theme",
            label: "Theme Settings",
            description: "Customize appearance",
            icon: Palette,
        },
        {
            id: "preview",
            label: "Live Preview",
            description: "Preview your page",
            icon: Eye,
        },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                    onClick={onClose}
                />
            )}

            <aside
                className={`
                    fixed inset-y-0 left-0 z-50 flex w-72 flex-col
                    border-r border-gray-200 bg-white
                    transition-transform duration-300
                    lg:static lg:z-auto lg:translate-x-0
                    ${isOpen ? "translate-x-0" : "-translate-x-full"}
                `}
            >
                {/* Header */}
                <div className="flex h-16 items-center justify-between border-b border-gray-200 px-5">
                    <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
                            <LayoutDashboard size={20} />
                        </div>

                        <div>
                            <h2 className="text-sm font-bold text-gray-900">
                                Page Builder
                            </h2>
                            <p className="text-xs text-gray-500">
                                Customize your event
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Back to Dashboard */}
                <div className="border-b border-gray-200 p-4">
                    <button
                        onClick={() => window.history.back()}
                        className="flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-indigo-600"
                    >
                        <ChevronLeft size={18} />
                        Back to Dashboard
                    </button>
                </div>

                {/* Navigation */}
                <div className="flex-1 overflow-y-auto p-4">
                    <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Website Editor
                    </p>

                    <nav className="space-y-2">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = activeTab === item.id;

                            return (
                                <button
                                    key={item.id}
                                    onClick={() => {
                                        onTabChange?.(item.id);
                                        onClose?.();
                                    }}
                                    className={`
                                        flex w-full items-center gap-3 rounded-xl
                                        px-3 py-3 text-left transition
                                        ${
                                            isActive
                                                ? "bg-indigo-50 text-indigo-700"
                                                : "text-gray-600 hover:bg-gray-50"
                                        }
                                    `}
                                >
                                    <div
                                        className={`
                                            flex h-10 w-10 items-center justify-center rounded-lg
                                            ${
                                                isActive
                                                    ? "bg-indigo-100"
                                                    : "bg-gray-100"
                                            }
                                        `}
                                    >
                                        <Icon size={19} />
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold">
                                            {item.label}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {item.description}
                                        </p>
                                    </div>
                                </button>
                            );
                        })}
                    </nav>
                </div>

                {/* Publish Status */}
                <div className="border-t border-gray-200 p-4">
                    <div className="mb-4 flex items-center gap-2">
                        <span
                            className={`h-2.5 w-2.5 rounded-full ${
                                isPublished
                                    ? "bg-green-500"
                                    : "bg-orange-400"
                            }`}
                        />

                        <span className="text-sm text-gray-600">
                            {isPublished ? "Published" : "Draft"}
                        </span>
                    </div>

                    <button
                        onClick={onSave}
                        disabled={isSaving}
                        className="mb-2 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-300 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <Save size={17} />
                        {isSaving ? "Saving..." : "Save Changes"}
                    </button>

                    <button
                        onClick={onPublish}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
                    >
                        <Globe size={17} />
                        {isPublished ? "Update Published Page" : "Publish Page"}
                    </button>
                </div>
            </aside>
        </>
    );
};

export default BuilderSidebar;