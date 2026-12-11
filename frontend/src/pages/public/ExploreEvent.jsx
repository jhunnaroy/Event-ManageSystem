import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import {
    Search,
    CalendarDays,
    MapPin,
    Filter,
    X,
    ArrowRight,
    SlidersHorizontal,
} from "lucide-react";

import Navbar from "../../components/common/Navbar.jsx";
import Loader from "../../components/common/Loader.jsx";

import eventService from "../../services/eventService.js";

const ExploreEvent = () => {
    const [searchParams] = useSearchParams();

    const [events, setEvents] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const [search, setSearch] = useState(
        searchParams.get("search") || ""
    );

    const [category, setCategory] = useState(
        searchParams.get("category") || "All"
    );

    const [eventType, setEventType] = useState("All");

    const categories = [
        "All",
        "Technology",
        "Business",
        "Education",
        "Entertainment",
        "Workshop",
        "Sports",
    ];

    // ========================================
    // FETCH PUBLIC EVENTS
    // ========================================

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                setIsLoading(true);

                const response = await eventService.getPublicEvents();

                console.log("Public Events API Response:", response);

                const eventList =
                    response?.data?.data?.events ||
                    response?.data?.events ||
                    response?.data?.data ||
                    response?.data ||
                    response?.events ||
                    [];

                setEvents(
                    Array.isArray(eventList) ? eventList : []
                );

            } catch (error) {
                console.error("Fetch Public Events Error:", error);
                setEvents([]);
            } finally {
                setIsLoading(false);
            }
        };

        fetchEvents();
    }, []);

    // ========================================
    // IMAGE URL
    // ========================================

    const getImage = (event) => {
        let banner = event?.banner;

        if (typeof banner === "object" && banner !== null) {
            banner = banner.url || banner.path;
        }

        if (!banner || typeof banner !== "string") {
            return "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800";
        }

        if (banner.startsWith("http")) {
            return banner;
        }

        return `http://localhost:5001/${banner.replace(/^\/+/, "")}`;
    };

    // ========================================
    // FORMAT DATE
    // ========================================

    const formatDate = (date) => {
        if (!date) return "Date TBA";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Date TBA";
        }

        return parsedDate.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    };

    // ========================================
    // SEARCH AND FILTER
    // ========================================

    const filteredEvents = useMemo(() => {
        return events.filter((event) => {
            const matchesSearch =
                event.eventName?.toLowerCase().includes(search.toLowerCase()) ||
                event.description?.toLowerCase().includes(search.toLowerCase()) ||
                event.venue?.toLowerCase().includes(search.toLowerCase()) ||
                event.location?.toLowerCase().includes(search.toLowerCase());

            const matchesCategory =
                category === "All" ||
                event.category?.toLowerCase() === category.toLowerCase();

            const matchesType =
                eventType === "All" ||
                event.eventType?.toLowerCase() === eventType.toLowerCase();

            return (
                matchesSearch &&
                matchesCategory &&
                matchesType &&
                event.status === "published"
            );
        });
    }, [events, search, category, eventType]);

    // ========================================
    // CLEAR FILTERS
    // ========================================

    const clearFilters = () => {
        setSearch("");
        setCategory("All");
        setEventType("All");
    };

    // ========================================
    // JSX
    // ========================================

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-gray-50">

                {/* PAGE HEADER */}

                <section className="bg-gradient-to-r from-indigo-950 to-purple-900 px-4 py-16 text-white sm:px-6 sm:py-20">
                    <div className="mx-auto max-w-7xl">

                        <span className="text-sm font-bold uppercase tracking-widest text-indigo-300">
                            Discover Experiences
                        </span>

                        <h1 className="mt-4 text-3xl font-extrabold sm:text-5xl">
                            Explore Amazing Events
                        </h1>

                        <p className="mt-4 max-w-2xl text-sm leading-7 text-indigo-100 sm:text-base">
                            Find conferences, workshops, networking events
                            and experiences that inspire you.
                        </p>

                        <div className="mt-8 flex max-w-2xl items-center gap-3 rounded-xl bg-white p-2">

                            <Search
                                size={21}
                                className="ml-2 shrink-0 text-gray-400"
                            />

                            <input
                                type="text"
                                placeholder="Search by event name, location..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="min-w-0 flex-1 py-3 text-sm text-gray-900 outline-none"
                            />

                            {search && (
                                <button
                                    onClick={() => setSearch("")}
                                    className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
                                >
                                    <X size={18} />
                                </button>
                            )}

                        </div>
                    </div>
                </section>

                {/* EVENTS SECTION */}

                <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">

                        {/* FILTERS */}

                        <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-5 lg:sticky lg:top-24">

                            <div className="flex items-center justify-between">

                                <div className="flex items-center gap-2">
                                    <SlidersHorizontal
                                        size={19}
                                        className="text-indigo-600"
                                    />

                                    <h2 className="font-bold text-gray-900">
                                        Filters
                                    </h2>
                                </div>

                                <button
                                    onClick={clearFilters}
                                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                                >
                                    Clear All
                                </button>

                            </div>

                            {/* CATEGORY */}

                            <div className="mt-7">

                                <h3 className="mb-4 text-sm font-bold text-gray-800">
                                    Categories
                                </h3>

                                <div className="space-y-3">

                                    {categories.map((item) => (
                                        <label
                                            key={item}
                                            className="flex cursor-pointer items-center gap-3 text-sm text-gray-600"
                                        >
                                            <input
                                                type="radio"
                                                name="category"
                                                value={item}
                                                checked={category === item}
                                                onChange={() => setCategory(item)}
                                                className="h-4 w-4 accent-indigo-600"
                                            />

                                            {item}
                                        </label>
                                    ))}

                                </div>
                            </div>

                            {/* EVENT TYPE */}

                            <div className="mt-8 border-t border-gray-100 pt-6">

                                <h3 className="mb-4 text-sm font-bold text-gray-800">
                                    Event Type
                                </h3>

                                <div className="space-y-3">

                                    {["All", "Online", "Offline", "Hybrid"].map(
                                        (item) => (
                                            <label
                                                key={item}
                                                className="flex cursor-pointer items-center gap-3 text-sm text-gray-600"
                                            >
                                                <input
                                                    type="radio"
                                                    name="eventType"
                                                    value={item}
                                                    checked={eventType === item}
                                                    onChange={() => setEventType(item)}
                                                    className="h-4 w-4 accent-indigo-600"
                                                />

                                                {item}
                                            </label>
                                        )
                                    )}

                                </div>
                            </div>

                        </aside>

                        {/* EVENT RESULTS */}

                        <div className="lg:col-span-3">

                            <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

                                <div>
                                    <h2 className="text-xl font-bold text-gray-900">
                                        Available Events
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Find your next experience.
                                    </p>
                                </div>

                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                    <Filter size={17} />
                                    {filteredEvents.length} events found
                                </div>

                            </div>

                            {/* LOADING */}

                            {isLoading ? (

                                <Loader message="Finding amazing events..." />

                            ) : filteredEvents.length === 0 ? (

                                /* NO EVENTS */

                                <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-20 text-center">

                                    <CalendarDays
                                        size={45}
                                        className="mx-auto text-gray-300"
                                    />

                                    <h3 className="mt-5 text-lg font-bold text-gray-800">
                                        No events found
                                    </h3>

                                    <p className="mt-2 text-sm text-gray-500">
                                        Try changing your search or filters.
                                    </p>

                                    <button
                                        onClick={clearFilters}
                                        className="mt-6 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                                    >
                                        Clear Filters
                                    </button>

                                </div>

                            ) : (

                                /* EVENT CARDS */

                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">

                                    {filteredEvents.map((event) => (

                                        <Link
                                            key={event._id}
                                            to={`/events/${event.slug}`}
                                            className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
                                        >

                                            {/* EVENT IMAGE */}

                                            <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gray-100">

                                                <img
                                                    src={getImage(event)}
                                                    alt={event.eventName || "Event"}
                                                    className="h-full w-full object-contain transition duration-300"
                                                    onError={(e) => {
                                                        e.currentTarget.src =
                                                            "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800";
                                                    }}
                                                />

                                                <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-indigo-600 shadow">
                                                    {event.category || "Event"}
                                                </span>

                                            </div>

                                            {/* EVENT DETAILS */}

                                            <div className="p-5">

                                                <h3 className="line-clamp-1 text-lg font-bold text-gray-900">
                                                    {event.eventName || "Untitled Event"}
                                                </h3>

                                                <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
                                                    {event.description || "No description available"}
                                                </p>

                                                {/* DATE AND LOCATION */}

                                                <div className="mt-5 space-y-3 border-t border-gray-100 pt-4">

                                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                                        <CalendarDays
                                                            size={16}
                                                            className="shrink-0 text-indigo-600"
                                                        />

                                                        {formatDate(event.eventDate)}
                                                    </div>

                                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                                        <MapPin
                                                            size={16}
                                                            className="shrink-0 text-indigo-600"
                                                        />

                                                        <span className="line-clamp-1">
                                                            {event.venue || event.location || "Location TBA"}
                                                        </span>
                                                    </div>

                                                </div>

                                                {/* VIEW EVENT */}

                                                <div className="mt-5 flex items-center justify-between">

                                                    <span className="text-sm font-bold text-indigo-600">
                                                        View Event
                                                    </span>

                                                    <ArrowRight
                                                        size={18}
                                                        className="text-indigo-600 transition group-hover:translate-x-1"
                                                    />

                                                </div>

                                            </div>

                                        </Link>

                                    ))}

                                </div>

                            )}

                        </div>
                    </div>
                </section>

            </main>
        </>
    );
};

export default ExploreEvent;