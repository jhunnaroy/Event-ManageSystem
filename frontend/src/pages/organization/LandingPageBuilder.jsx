import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    Menu,
    X,
    Save,
    Eye,
    Layers,
    Loader2,
    ArrowLeft,
} from "lucide-react";
import toast from "react-hot-toast";

// Components
import BuilderSidebar from "../../components/landing-builder/BuilderSidebar.jsx";
import SectionManager from "../../components/landing-builder/SectionManager.jsx";
import ThemeCustomizer from "../../components/landing-builder/ThemeCustomizer.jsx";
import LivePreview from "../../components/landing-builder/LivePreview.jsx";

// Section Editors
import HeroEditor from "../../components/landing-builder/sections/HeroEditor.jsx";
import AboutEditor from "../../components/landing-builder/sections/AboutEditor.jsx";
import ScheduleEditor from "../../components/landing-builder/sections/ScheduleEditor.jsx";
import SpeakersEditor from "../../components/landing-builder/sections/SpeakersEditor.jsx";
import SponsorsEditor from "../../components/landing-builder/sections/SponsorsEditor.jsx";
import VenueEditor from "../../components/landing-builder/sections/VenueEditor.jsx";
import FAQEditor from "../../components/landing-builder/sections/FAQEditor.jsx";
import ContactEditor from "../../components/landing-builder/sections/ContactEditor.jsx";

// Services
import eventService from "../../services/eventService.js";

// Default Sections
const defaultSections = [
    {
        id: "hero",
        type: "hero",
        title: "Hero Section",
        enabled: true,
    },
    {
        id: "about",
        type: "about",
        title: "About Event",
        enabled: true,
    },
    {
        id: "schedule",
        type: "schedule",
        title: "Event Schedule",
        enabled: true,
    },
    {
        id: "speakers",
        type: "speakers",
        title: "Speakers",
        enabled: true,
    },
    {
        id: "sponsors",
        type: "sponsors",
        title: "Sponsors",
        enabled: true,
    },
    {
        id: "venue",
        type: "venue",
        title: "Venue",
        enabled: true,
    },
    {
        id: "faq",
        type: "faq",
        title: "FAQs",
        enabled: true,
    },
    {
        id: "contact",
        type: "contact",
        title: "Contact",
        enabled: true,
    },
];

// Default Page Data
const initialPageData = {
    hero: {
        title: "",
        subtitle: "",
        banner: "",
        badge: "",
        buttonText: "Register Now",
        buttonLink: "#register",
        alignment: "left",
    },

    about: {
        title: "",
        description: "",
        highlights: [],
    },

    schedule: [],
    speakers: [],
    sponsors: [],

    venue: {
        name: "",
        address: "",
        city: "",
        state: "",
        country: "",
        mapUrl: "",
        description: "",
    },

    faq: [],

    contact: {
        email: "",
        phone: "",
        website: "",
        address: "",
        instagram: "",
        linkedin: "",
        message: "",
    },
};

// Default Theme
const initialTheme = {
    primaryColor: "#4F46E5",
    secondaryColor: "#818CF8",
    backgroundColor: "#FFFFFF",
    textColor: "#111827",
    fontFamily: "Inter",
    borderRadius: "12px",
};

const LandingPageBuilder = () => {
    const { eventId } = useParams();
    const navigate = useNavigate();

    // UI State
    const [activeTab, setActiveTab] = useState("sections");
    const [activeSection, setActiveSection] = useState("hero");
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Data State
    const [event, setEvent] = useState({});
    const [pageData, setPageData] = useState(initialPageData);
    const [sections, setSections] = useState(defaultSections);
    const [theme, setTheme] = useState(initialTheme);

    // Loading State
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [isPublished, setIsPublished] = useState(false);

    // Load Event
    useEffect(() => {
        const fetchEvent = async () => {
            if (!eventId) {
                setIsLoading(false);
                return;
            }

            try {
                const response = await eventService.getEvent(eventId);

                const eventData =
                    response?.event ||
                    response?.data?.event ||
                    response?.data ||
                    response;

                setEvent(eventData || {});

                // Prefill hero fields from event details
                setPageData((previous) => ({
                    ...previous,
                    hero: {
                        ...previous.hero,
                        title: eventData?.name || "",
                        subtitle: eventData?.description || "",
                        banner:
                            eventData?.banner?.url ||
                            eventData?.banner ||
                            "",
                    },
                }));
            } catch (error) {
                toast.error(error.message || "Failed to load event");
            } finally {
                setIsLoading(false);
            }
        };

        fetchEvent();
    }, [eventId]);

    // Update Page Data
    const updatePageData = (section, value) => {
        setPageData((previous) => ({
            ...previous,
            [section]: value,
        }));
    };

    // Update Theme
    const updateTheme = (newTheme) => {
        setTheme(newTheme);
    };

    // Reset Theme
    const resetTheme = () => {
        setTheme(initialTheme);
        toast.success("Theme reset successfully");
    };

    // Select Section
    const handleSelectSection = (sectionId) => {
        setActiveSection(sectionId);
        setActiveTab("sections");
    };

    // Add Section
    const handleAddSection = (section) => {
        const newSection = {
            id: `${section.type}-${Date.now()}`,
            type: section.type,
            title: section.title,
            enabled: true,
        };

        setSections((previous) => [...previous, newSection]);

        setActiveSection(newSection.id);

        toast.success(`${section.title} added`);
    };

    // Toggle Section
    const handleToggleSection = (sectionId) => {
        setSections((previous) =>
            previous.map((section) =>
                section.id === sectionId
                    ? {
                          ...section,
                          enabled: !section.enabled,
                      }
                    : section
            )
        );
    };

    // Delete Section
    const handleDeleteSection = (sectionId) => {
        const section = sections.find(
            (item) => item.id === sectionId
        );

        if (section?.type === "hero") {
            toast.error("Hero section cannot be deleted");
            return;
        }

        setSections((previous) =>
            previous.filter((item) => item.id !== sectionId)
        );

        if (activeSection === sectionId) {
            setActiveSection("hero");
        }

        toast.success("Section deleted");
    };

    // Reorder Sections
    const handleMoveSection = (fromIndex, toIndex) => {
        setSections((previous) => {
            const updatedSections = [...previous];

            if (
                toIndex < 0 ||
                toIndex >= updatedSections.length
            ) {
                return previous;
            }

            const [movedSection] = updatedSections.splice(
                fromIndex,
                1
            );

            updatedSections.splice(
                toIndex,
                0,
                movedSection
            );

            return updatedSections;
        });
    };

    // Render Section Editor
    const renderSectionEditor = () => {
        const selectedSection = sections.find(
            (section) => section.id === activeSection
        );

        if (!selectedSection) {
            return (
                <div className="rounded-xl border border-dashed border-gray-300 p-10 text-center">
                    <Layers
                        size={35}
                        className="mx-auto text-gray-400"
                    />

                    <h3 className="mt-3 font-semibold text-gray-800">
                        Select a section
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                        Select a page section to start editing.
                    </p>
                </div>
            );
        }

        const editorProps = {
            value: pageData[selectedSection.type],
            onChange: (value) =>
                updatePageData(selectedSection.type, value),
        };

        switch (selectedSection.type) {
            case "hero":
                return <HeroEditor {...editorProps} />;

            case "about":
                return <AboutEditor {...editorProps} />;

            case "schedule":
                return <ScheduleEditor {...editorProps} />;

            case "speakers":
                return <SpeakersEditor {...editorProps} />;

            case "sponsors":
                return <SponsorsEditor {...editorProps} />;

            case "venue":
                return <VenueEditor {...editorProps} />;

            case "faq":
                return <FAQEditor {...editorProps} />;

            case "contact":
                return <ContactEditor {...editorProps} />;

            default:
                return null;
        }
    };

    // Save Page
    const handleSave = async () => {
        try {
            setIsSaving(true);

            const landingPageData = {
                eventId,
                sections,
                pageData,
                theme,
            };

            /*
             * TODO:
             * Connect this function to your backend
             * landing-page create/update API.
             *
             * Example:
             * await landingPageService.saveLandingPage(
             *     eventId,
             *     landingPageData
             * );
             */

            console.log("Landing Page Data:", landingPageData);

            toast.success(
                "Editor data is ready. Connect the landing-page API to save it permanently."
            );
        } catch (error) {
            toast.error(error.message || "Unable to save landing page");
        } finally {
            setIsSaving(false);
        }
    };

    // Publish Page
    const handlePublish = async () => {
        try {
            if (!eventId) {
                toast.error("Event ID is missing");
                return;
            }

            /*
             * TODO:
             * Connect this function to your backend
             * landing-page publish API.
             */

            setIsPublished(true);

            toast.success(
                "Preview publish state updated. Backend publishing is not connected yet."
            );
        } catch (error) {
            toast.error(error.message || "Unable to publish page");
        }
    };

    // Loading Screen
    if (isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50">
                <div className="text-center">
                    <Loader2
                        size={35}
                        className="mx-auto animate-spin text-indigo-600"
                    />

                    <p className="mt-3 text-sm font-medium text-gray-600">
                        Loading Landing Page Builder...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-gray-50">

            {/* Sidebar */}
            <BuilderSidebar
                activeTab={activeTab}
                onTabChange={setActiveTab}
                onSave={handleSave}
                onPublish={handlePublish}
                isSaving={isSaving}
                isPublished={isPublished}
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            {/* Main Content */}
            <div className="flex min-w-0 flex-1 flex-col">

                {/* Top Header */}
                <header className="sticky top-0 z-30 flex min-h-16 flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 py-3 sm:px-6">

                    <div className="flex min-w-0 items-center gap-3">
                        <button
                            onClick={() =>
                                setIsSidebarOpen(true)
                            }
                            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
                        >
                            <Menu size={22} />
                        </button>

                        <button
                            onClick={() => navigate("/my-events")}
                            className="hidden items-center gap-2 text-sm font-medium text-gray-500 hover:text-indigo-600 sm:flex"
                        >
                            <ArrowLeft size={17} />
                            My Events
                        </button>

                        <div className="min-w-0">
                            <h1 className="truncate text-sm font-bold text-gray-900 sm:text-base">
                                {event.name || "Landing Page Builder"}
                            </h1>

                            <p className="text-xs text-gray-500">
                                Customize your event website
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="hidden rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-600 sm:inline-flex">
                            {isPublished ? "Published" : "Draft"}
                        </span>

                        <button
                            onClick={handleSave}
                            disabled={isSaving}
                            className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-60 sm:px-4 sm:text-sm"
                        >
                            {isSaving ? (
                                <Loader2
                                    size={16}
                                    className="animate-spin"
                                />
                            ) : (
                                <Save size={16} />
                            )}

                            <span className="hidden sm:inline">
                                Save
                            </span>
                        </button>

                        <button
                            onClick={() => setActiveTab("preview")}
                            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700 sm:px-4 sm:text-sm"
                        >
                            <Eye size={16} />
                            Preview
                        </button>
                    </div>
                </header>

                {/* Builder Workspace */}
                <main className="flex-1 p-3 sm:p-5 lg:p-6">
                    <div className="mx-auto max-w-7xl">

                        {/* Sections Tab */}
                        {activeTab === "sections" && (
                            <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">

                                {/* Section Manager */}
                                <div className="xl:col-span-4">
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
                                        <SectionManager
                                            sections={sections}
                                            activeSection={activeSection}
                                            onSelectSection={handleSelectSection}
                                            onAddSection={handleAddSection}
                                            onToggleSection={handleToggleSection}
                                            onDeleteSection={handleDeleteSection}
                                            onMoveSection={handleMoveSection}
                                        />
                                    </div>
                                </div>

                                {/* Section Editor */}
                                <div className="xl:col-span-8">
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-6">
                                        {renderSectionEditor()}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Theme Tab */}
                        {activeTab === "theme" && (
                            <div className="mx-auto max-w-4xl">
                                <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-6">
                                    <ThemeCustomizer
                                        theme={theme}
                                        onChange={updateTheme}
                                        onReset={resetTheme}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Preview Tab */}
                        {activeTab === "preview" && (
                            <LivePreview
                                event={event}
                                pageData={pageData}
                                theme={theme}
                                sections={sections}
                            />
                        )}
                    </div>
                </main>

                {/* Mobile Bottom Navigation */}
                <div className="sticky bottom-0 z-20 grid grid-cols-3 border-t border-gray-200 bg-white p-2 lg:hidden">
                    <button
                        onClick={() => setActiveTab("sections")}
                        className={`flex flex-col items-center gap-1 rounded-lg py-2 text-xs font-semibold ${
                            activeTab === "sections"
                                ? "bg-indigo-50 text-indigo-600"
                                : "text-gray-500"
                        }`}
                    >
                        <Layers size={19} />
                        Sections
                    </button>

                    <button
                        onClick={() => setActiveTab("theme")}
                        className={`flex flex-col items-center gap-1 rounded-lg py-2 text-xs font-semibold ${
                            activeTab === "theme"
                                ? "bg-indigo-50 text-indigo-600"
                                : "text-gray-500"
                        }`}
                    >
                        <span className="text-lg">🎨</span>
                        Theme
                    </button>

                    <button
                        onClick={() => setActiveTab("preview")}
                        className={`flex flex-col items-center gap-1 rounded-lg py-2 text-xs font-semibold ${
                            activeTab === "preview"
                                ? "bg-indigo-50 text-indigo-600"
                                : "text-gray-500"
                        }`}
                    >
                        <Eye size={19} />
                        Preview
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LandingPageBuilder;