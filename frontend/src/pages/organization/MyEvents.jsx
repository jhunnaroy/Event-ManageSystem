import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
    Plus,
    Search,
    CalendarDays,
    MapPin,
    Trash2,
    Edit,
    Clock,
    Users,
    Globe,
    Eye,
    EyeOff,
    RefreshCw,
    Ticket,
} from "lucide-react";

import eventService from "../../services/eventService.js";

const MyEvents = () => {
    const [events, setEvents] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(null);

    // ========================================
    // GET IMAGE URL
    // ========================================

    const getImageUrl = (banner) => {
        if (!banner) return "";

        if (typeof banner === "object") {
            banner = banner.url || banner.path;
        }

        if (!banner || typeof banner !== "string") return "";

        if (banner.startsWith("http")) {
            return banner;
        }

        return `http://localhost:5001${banner.startsWith("/") ? "" : "/"}${banner}`;
    };

    // ========================================
    // FETCH ORGANIZATION EVENTS
    // ========================================

    const fetchEvents = async () => {
        try {
            setLoading(true);

            const response = await eventService.getAllEvents();

            console.log("My Events API Response:", response);

            const eventList = Array.isArray(response?.data?.data)
                ? response.data.data
                : Array.isArray(response?.data)
                    ? response.data
                    : [];

            console.log("EVENT LIST:", eventList);

            eventList.forEach((event) => {
                console.log("EVENT NAME:", event.eventName);
                console.log("BANNER VALUE:", event.banner);
            });

            setEvents(eventList);

        } catch (error) {
            console.error("Fetch Events Error:", error);
            setEvents([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    // ========================================
    // SEARCH AND FILTER EVENTS
    // ========================================

    const filteredEvents = useMemo(() => {
        return events.filter((event) => {
            const searchValue = search.toLowerCase();

            const matchesSearch =
                event.eventName?.toLowerCase().includes(searchValue) ||
                event.category?.toLowerCase().includes(searchValue);

            const matchesStatus =
                status === "all" || event.status === status;

            return matchesSearch && matchesStatus;
        });
    }, [events, search, status]);

    // ========================================
    // PUBLISH EVENT
    // ========================================

    const handlePublish = async (eventId) => {
        try {
            setActionLoading(eventId);

            await eventService.publishEvent(eventId);

            alert("Event published successfully!");

            await fetchEvents();

        } catch (error) {
            console.error("Publish Event Error:", error);

            alert(
                error.response?.data?.message ||
                error.message ||
                "Unable to publish event"
            );
        } finally {
            setActionLoading(null);
        }
    };

    // ========================================
    // UNPUBLISH EVENT
    // ========================================

    const handleUnpublish = async (eventId) => {
        const confirmUnpublish = window.confirm(
            "Are you sure you want to unpublish this event? It will no longer appear publicly."
        );

        if (!confirmUnpublish) return;

        try {
            setActionLoading(eventId);

            await eventService.unpublishEvent(eventId);

            alert("Event unpublished successfully!");

            await fetchEvents();

        } catch (error) {
            console.error("Unpublish Event Error:", error);

            alert(
                error.response?.data?.message ||
                error.message ||
                "Unable to unpublish event"
            );
        } finally {
            setActionLoading(null);
        }
    };

    // ========================================
    // DELETE EVENT
    // ========================================

    const handleDelete = async (eventId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this event? This action cannot be undone."
        );

        if (!confirmDelete) return;

        try {
            setActionLoading(eventId);

            await eventService.deleteEvent(eventId);

            setEvents((prev) =>
                prev.filter((event) => event._id !== eventId)
            );

            alert("Event deleted successfully!");

        } catch (error) {
            console.error("Delete Event Error:", error);

            alert(
                error.response?.data?.message ||
                error.message ||
                "Unable to delete event"
            );
        } finally {
            setActionLoading(null);
        }
    };

    // ========================================
    // LOADING
    // ========================================

    if (loading) {
        return (
            <div className="flex min-h-[300px] items-center justify-center">
                <div className="text-center">

                    <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />

                    <p className="mt-4 text-sm text-gray-500">
                        Loading your events...
                    </p>

                </div>
            </div>
        );
    }

    // ========================================
    // UI
    // ========================================

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        My Events
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Create, publish and manage all your organization events.
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">

                    <button
                        onClick={fetchEvents}
                        className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                    >
                        <RefreshCw size={17} />
                        Refresh
                    </button>

                    <Link
                        to="/create-event"
                        className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
                    >
                        <Plus size={19} />
                        Create Event
                    </Link>

                </div>
            </div>

            {/* Event Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">
                            Total Events
                        </p>

                        <CalendarDays className="text-indigo-500" size={22} />
                    </div>

                    <h2 className="mt-3 text-2xl font-bold text-gray-900">
                        {events.length}
                    </h2>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">
                            Published Events
                        </p>

                        <Globe className="text-green-500" size={22} />
                    </div>

                    <h2 className="mt-3 text-2xl font-bold text-green-600">
                        {events.filter(
                            (event) => event.status === "published"
                        ).length}
                    </h2>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">
                            Draft Events
                        </p>

                        <Edit className="text-orange-500" size={22} />
                    </div>

                    <h2 className="mt-3 text-2xl font-bold text-orange-500">
                        {events.filter(
                            (event) => event.status === "draft"
                        ).length}
                    </h2>
                </div>

            </div>

            {/* Search and Filter */}
            <div className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm sm:flex-row">

                <div className="relative flex-1">
                    <Search
                        size={19}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        type="text"
                        placeholder="Search events by name or category..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                </div>

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500"
                >
                    <option value="all">All Events</option>
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                    <option value="cancelled">Cancelled</option>
                    <option value="completed">Completed</option>
                </select>

            </div>

            {/* Event Cards */}
            {filteredEvents.length === 0 ? (

                <div className="rounded-2xl bg-white px-5 py-20 text-center shadow-sm">

                    <CalendarDays
                        size={45}
                        className="mx-auto text-gray-300"
                    />

                    <h3 className="mt-4 font-semibold text-gray-800">
                        {events.length === 0
                            ? "No events created yet"
                            : "No matching events found"}
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                        {events.length === 0
                            ? "Create your first event to get started."
                            : "Try changing your search or status filter."}
                    </p>

                    {events.length === 0 && (
                        <Link
                            to="/create-event"
                            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
                        >
                            <Plus size={18} />
                            Create Event
                        </Link>
                    )}

                </div>

            ) : (

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

                    {filteredEvents.map((event) => {

                        const isPublished = event.status === "published";
                        const isProcessing = actionLoading === event._id;

                        return (
                            <div
                                key={event._id}
                                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                            >

                                {/* Banner */}
                                <div className="relative flex h-52 w-full items-center justify-center overflow-hidden bg-gray-100">

                                    {event.banner ? (
                                        <img
                                            src={getImageUrl(event.banner)}
                                            alt={event.eventName}
                                            className="h-full w-full object-contain"
                                            onError={(e) => {
                                                console.error(
                                                    "Banner image failed:",
                                                    e.currentTarget.src
                                                );
                                                e.currentTarget.style.display = "none";
                                            }}
                                        />
                                    ) : (
                                        <div className="flex flex-col items-center text-gray-400">
                                            <CalendarDays size={40} />
                                            <span className="mt-2 text-sm">
                                                No banner available
                                            </span>
                                        </div>
                                    )}

                                    {/* Event Status */}
                                    <span
                                        className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                                            isPublished
                                                ? "bg-green-100 text-green-700"
                                                : "bg-orange-100 text-orange-700"
                                        }`}
                                    >
                                        {event.status || "draft"}
                                    </span>

                                </div>

                                {/* Content */}
                                <div className="p-5">

                                    <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
                                        {event.category}
                                    </p>

                                    <h3 className="mt-2 truncate text-lg font-bold text-gray-900">
                                        {event.eventName}
                                    </h3>

                                    <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                                        {event.description || "No description available"}
                                    </p>

                                    {/* Event Information */}
                                    <div className="mt-4 space-y-3 text-sm text-gray-500">

                                        <p className="flex items-center gap-2">
                                            <CalendarDays size={16} className="shrink-0" />

                                            {event.eventDate
                                                ? new Date(event.eventDate).toLocaleDateString(
                                                    "en-IN",
                                                    {
                                                        day: "numeric",
                                                        month: "short",
                                                        year: "numeric",
                                                    }
                                                )
                                                : "Date not available"}
                                        </p>

                                        <p className="flex items-center gap-2">
                                            <Clock size={16} className="shrink-0" />

                                            {event.startTime || "Time not available"}
                                        </p>

                                        <p className="flex items-center gap-2">
                                            <MapPin size={16} className="shrink-0" />

                                            {event.location || event.venue || "Location not available"}
                                        </p>

                                        <p className="flex items-center gap-2">
                                            <Users size={16} className="shrink-0" />

                                            {event.totalRegistrations || 0} Registrations
                                        </p>

                                    </div>

                                    {/* Edit, Tickets and Delete */}
                                    <div className="mt-5 flex gap-2 border-t border-gray-100 pt-4">

                                        <Link
                                            to={`/edit-event/${event._id}`}
                                            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-50 py-2.5 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-100"
                                        >
                                            <Edit size={16} />
                                            Edit
                                        </Link>

                                        <Link
                                            to={`/tickets/${event._id}`}
                                            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-purple-50 py-2.5 text-sm font-semibold text-purple-600 transition hover:bg-purple-100"
                                        >
                                            <Ticket size={16} />
                                            Tickets
                                        </Link>

                                        <button
                                            onClick={() => handleDelete(event._id)}
                                            disabled={isProcessing}
                                            className="flex items-center justify-center rounded-lg bg-red-50 px-4 text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                                            aria-label="Delete event"
                                        >
                                            <Trash2 size={17} />
                                        </button>

                                    </div>

                                    {/* Publish / Unpublish */}
                                    <div className="mt-3">

                                        {isPublished ? (

                                            <button
                                                onClick={() => handleUnpublish(event._id)}
                                                disabled={isProcessing}
                                                className="flex w-full items-center justify-center gap-2 rounded-lg bg-yellow-50 py-3 text-sm font-semibold text-yellow-700 transition hover:bg-yellow-100 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                <EyeOff size={17} />

                                                {isProcessing
                                                    ? "Please wait..."
                                                    : "Unpublish Event"}
                                            </button>

                                        ) : (

                                            <button
                                                onClick={() => handlePublish(event._id)}
                                                disabled={isProcessing}
                                                className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                <Globe size={17} />

                                                {isProcessing
                                                    ? "Publishing..."
                                                    : "Publish Event"}
                                            </button>

                                        )}

                                    </div>

                                    {/* Public Event Status */}
                                    {isPublished && (
                                        <div className="mt-3 flex items-center justify-center gap-2 text-xs font-medium text-green-600">
                                            <Eye size={14} />
                                            This event is published
                                        </div>
                                    )}

                                </div>

                            </div>
                        );
                    })}

                </div>

            )}

        </div>
    );
};

export default MyEvents;