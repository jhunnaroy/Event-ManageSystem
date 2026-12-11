import { useState } from "react";

import {
    CalendarDays,
    Clock,
    MapPin,
    Users,
    Monitor,
    Smartphone,
    ArrowRight,
    Globe,
} from "lucide-react";

const LivePreview = ({
    event = {},
    pageData = {},
    theme = {},
    sections = [],
}) => {
    const [previewMode, setPreviewMode] = useState("desktop");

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

    const enabledSections = sections.filter(
        (section) => section.enabled
    );

    const hero = pageData.hero || {};
    const about = pageData.about || {};
    const schedule = pageData.schedule || [];
    const speakers = pageData.speakers || [];
    const venue = pageData.venue || {};

    const eventTitle =
        hero.title || event.name || "Your Event Title";

    const eventDescription =
        hero.subtitle ||
        event.description ||
        "Add an engaging description to attract your audience.";

    const banner =
        hero.banner ||
        event.banner?.url ||
        event.banner ||
        "";

    const isSectionEnabled = (type) =>
        enabledSections.some((section) => section.type === type);

    return (
        <div className="min-w-0 space-y-4">
            {/* Preview Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white p-3">
                <div>
                    <h3 className="text-sm font-bold text-gray-900">
                        Live Preview
                    </h3>

                    <p className="text-xs text-gray-500">
                        See how your event page looks.
                    </p>
                </div>

                <div className="flex items-center gap-1 rounded-lg bg-gray-100 p-1">
                    <button
                        onClick={() => setPreviewMode("desktop")}
                        className={`rounded-md p-2 transition ${
                            previewMode === "desktop"
                                ? "bg-white text-indigo-600 shadow-sm"
                                : "text-gray-500 hover:text-gray-800"
                        }`}
                        title="Desktop Preview"
                    >
                        <Monitor size={18} />
                    </button>

                    <button
                        onClick={() => setPreviewMode("mobile")}
                        className={`rounded-md p-2 transition ${
                            previewMode === "mobile"
                                ? "bg-white text-indigo-600 shadow-sm"
                                : "text-gray-500 hover:text-gray-800"
                        }`}
                        title="Mobile Preview"
                    >
                        <Smartphone size={18} />
                    </button>
                </div>
            </div>

            {/* Preview Container */}
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-gray-100 p-3 sm:p-5">
                <div
                    className={`
                        mx-auto overflow-hidden border border-gray-200 bg-white shadow-lg transition-all duration-300
                        ${
                            previewMode === "mobile"
                                ? "max-w-[390px] rounded-[28px]"
                                : "w-full max-w-6xl rounded-xl"
                        }
                    `}
                    style={{
                        fontFamily: currentTheme.fontFamily,
                        color: currentTheme.textColor,
                    }}
                >
                    {/* Public Navbar */}
                    <header className="flex items-center justify-between border-b border-gray-100 px-4 py-4 sm:px-8">
                        <div className="flex items-center gap-2">
                            <div
                                className="flex h-9 w-9 items-center justify-center text-white"
                                style={{
                                    backgroundColor: currentTheme.primaryColor,
                                    borderRadius: currentTheme.borderRadius,
                                }}
                            >
                                <Globe size={19} />
                            </div>

                            <span className="text-sm font-bold">
                                {event.organizer || "Event Organizer"}
                            </span>
                        </div>

                        <button
                            className="px-3 py-2 text-xs font-semibold text-white sm:px-5 sm:text-sm"
                            style={{
                                backgroundColor: currentTheme.primaryColor,
                                borderRadius: currentTheme.borderRadius,
                            }}
                        >
                            Register
                        </button>
                    </header>

                    {/* Hero Section */}
                    {isSectionEnabled("hero") && (
                        <section
                            className="relative flex min-h-[360px] flex-col justify-center overflow-hidden px-5 py-16 sm:min-h-[450px] sm:px-12"
                            style={{
                                backgroundColor: currentTheme.primaryColor,
                                backgroundImage: banner
                                    ? `linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.55)), url(${banner})`
                                    : "none",
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                                color: "#FFFFFF",
                            }}
                        >
                            <div className="relative z-10 max-w-2xl">
                                <span className="inline-flex rounded-full bg-white/20 px-4 py-2 text-xs font-semibold">
                                    {event.category || "Upcoming Event"}
                                </span>

                                <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">
                                    {eventTitle}
                                </h1>

                                <p className="mt-4 max-w-xl text-sm leading-7 text-white/85 sm:text-base">
                                    {eventDescription}
                                </p>

                                <div className="mt-6 flex flex-wrap gap-3">
                                    <button
                                        className="flex items-center gap-2 px-5 py-3 text-sm font-bold"
                                        style={{
                                            backgroundColor: "#FFFFFF",
                                            color: currentTheme.primaryColor,
                                            borderRadius:
                                                currentTheme.borderRadius,
                                        }}
                                    >
                                        Register Now
                                        <ArrowRight size={17} />
                                    </button>

                                    <button className="rounded-xl border border-white/50 px-5 py-3 text-sm font-semibold text-white">
                                        Learn More
                                    </button>
                                </div>
                            </div>
                        </section>
                    )}

                    {/* Event Information */}
                    <section className="grid grid-cols-1 gap-4 border-b border-gray-100 px-5 py-8 sm:grid-cols-3 sm:px-10">
                        <div className="flex items-center gap-3">
                            <CalendarDays
                                className="shrink-0"
                                style={{
                                    color: currentTheme.primaryColor,
                                }}
                            />

                            <div>
                                <p className="text-xs text-gray-500">
                                    Event Date
                                </p>

                                <p className="text-sm font-semibold">
                                    {event.date
                                        ? new Date(event.date).toLocaleDateString()
                                        : "Date to be announced"}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <Clock
                                className="shrink-0"
                                style={{
                                    color: currentTheme.primaryColor,
                                }}
                            />

                            <div>
                                <p className="text-xs text-gray-500">
                                    Event Time
                                </p>

                                <p className="text-sm font-semibold">
                                    {event.time || "Time to be announced"}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <MapPin
                                className="shrink-0"
                                style={{
                                    color: currentTheme.primaryColor,
                                }}
                            />

                            <div>
                                <p className="text-xs text-gray-500">
                                    Location
                                </p>

                                <p className="text-sm font-semibold">
                                    {event.venue || "Venue to be announced"}
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* About Section */}
                    {isSectionEnabled("about") && (
                        <section className="px-5 py-12 sm:px-10 sm:py-16">
                            <div className="mx-auto max-w-3xl text-center">
                                <p
                                    className="text-xs font-bold uppercase tracking-widest"
                                    style={{
                                        color: currentTheme.primaryColor,
                                    }}
                                >
                                    About The Event
                                </p>

                                <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                                    {about.title || "About This Event"}
                                </h2>

                                <p className="mt-4 text-sm leading-7 text-gray-500">
                                    {about.description ||
                                        event.description ||
                                        "Add information about your event here."}
                                </p>
                            </div>
                        </section>
                    )}

                    {/* Schedule Section */}
                    {isSectionEnabled("schedule") && (
                        <section className="bg-gray-50 px-5 py-12 sm:px-10 sm:py-16">
                            <div className="text-center">
                                <h2 className="text-2xl font-bold">
                                    Event Schedule
                                </h2>

                                <p className="mt-2 text-sm text-gray-500">
                                    Explore the event agenda.
                                </p>
                            </div>

                            <div className="mx-auto mt-8 max-w-2xl space-y-3">
                                {schedule.length > 0 ? (
                                    schedule.map((item, index) => (
                                        <div
                                            key={item.id || index}
                                            className="flex flex-col gap-2 rounded-xl bg-white p-4 shadow-sm sm:flex-row sm:items-center"
                                        >
                                            <div
                                                className="w-fit rounded-lg px-3 py-2 text-sm font-bold"
                                                style={{
                                                    backgroundColor: `${currentTheme.secondaryColor}25`,
                                                    color: currentTheme.primaryColor,
                                                }}
                                            >
                                                {item.time || "10:00 AM"}
                                            </div>

                                            <div>
                                                <h3 className="text-sm font-semibold">
                                                    {item.title ||
                                                        "Schedule Item"}
                                                </h3>

                                                <p className="mt-1 text-xs text-gray-500">
                                                    {item.description || ""}
                                                </p>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-center text-sm text-gray-500">
                                        Add schedule items to display them here.
                                    </p>
                                )}
                            </div>
                        </section>
                    )}

                    {/* Speakers Section */}
                    {isSectionEnabled("speakers") && (
                        <section className="px-5 py-12 sm:px-10 sm:py-16">
                            <div className="text-center">
                                <h2 className="text-2xl font-bold">
                                    Meet Our Speakers
                                </h2>

                                <p className="mt-2 text-sm text-gray-500">
                                    Learn from industry experts.
                                </p>
                            </div>

                            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                {speakers.length > 0 ? (
                                    speakers.map((speaker, index) => (
                                        <div
                                            key={speaker.id || index}
                                            className="rounded-xl border border-gray-100 p-5 text-center"
                                        >
                                            <div className="mx-auto flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-gray-100">
                                                {speaker.image ? (
                                                    <img
                                                        src={speaker.image}
                                                        alt={speaker.name}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <Users
                                                        size={30}
                                                        className="text-gray-400"
                                                    />
                                                )}
                                            </div>

                                            <h3 className="mt-4 font-bold">
                                                {speaker.name || "Speaker Name"}
                                            </h3>

                                            <p className="mt-1 text-xs text-gray-500">
                                                {speaker.designation ||
                                                    "Speaker"}
                                            </p>
                                        </div>
                                    ))
                                ) : (
                                    <p className="col-span-full text-center text-sm text-gray-500">
                                        Add speakers to display them here.
                                    </p>
                                )}
                            </div>
                        </section>
                    )}

                    {/* Venue Section */}
                    {isSectionEnabled("venue") && (
                        <section className="bg-gray-50 px-5 py-12 sm:px-10 sm:py-16">
                            <div className="text-center">
                                <MapPin
                                    className="mx-auto"
                                    style={{
                                        color: currentTheme.primaryColor,
                                    }}
                                    size={30}
                                />

                                <h2 className="mt-3 text-2xl font-bold">
                                    Event Venue
                                </h2>

                                <p className="mt-3 text-sm text-gray-500">
                                    {venue.address ||
                                        event.venue ||
                                        "Venue details will be updated soon."}
                                </p>
                            </div>
                        </section>
                    )}

                    {/* Registration CTA */}
                    <section
                        className="px-5 py-12 text-center sm:px-10 sm:py-16"
                        style={{
                            backgroundColor: currentTheme.primaryColor,
                            color: "#FFFFFF",
                        }}
                    >
                        <h2 className="text-2xl font-bold">
                            Don't Miss This Event!
                        </h2>

                        <p className="mt-3 text-sm text-white/80">
                            Reserve your spot today.
                        </p>

                        <button
                            className="mt-6 px-6 py-3 text-sm font-bold"
                            style={{
                                backgroundColor: "#FFFFFF",
                                color: currentTheme.primaryColor,
                                borderRadius: currentTheme.borderRadius,
                            }}
                        >
                            Register Now
                        </button>
                    </section>

                    {/* Footer */}
                    <footer className="px-5 py-6 text-center text-xs text-gray-500">
                        © {new Date().getFullYear()}{" "}
                        {event.organizer || "Event Organizer"}. All rights
                        reserved.
                    </footer>
                </div>
            </div>
        </div>
    );
};

export default LivePreview;