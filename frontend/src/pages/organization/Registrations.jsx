import { useCallback, useEffect, useMemo, useState } from "react";

import {
    Search,
    Users,
    CheckCircle,
    XCircle,
    Clock,
    RefreshCw,
    Download,
    CalendarDays,
    ClipboardList,
    Eye,
    X,
    Mail,
    Hash,
    Filter,
    UserRound,
    ChevronDown,
    AlertCircle,
    Trash2,
    AlertTriangle,
} from "lucide-react";

import eventService from "../../services/eventService.js";
import registrationService from "../../services/registrationService.js";

// ==========================================
// HELPER FUNCTIONS
// ==========================================

const getArray = (...values) => {
    return values.find((value) => Array.isArray(value)) || [];
};

const getEventName = (registration) => {
    return (
        registration?.eventId?.eventName ||
        registration?.eventId?.name ||
        registration?.eventName ||
        "Unknown Event"
    );
};

const getParticipantName = (registration) => {
    return (
        registration?.participantName ||
        registration?.formData?.participantName ||
        registration?.formData?.name ||
        registration?.name ||
        "Unknown Participant"
    );
};

const getParticipantEmail = (registration) => {
    return (
        registration?.participantEmail ||
        registration?.formData?.participantEmail ||
        registration?.formData?.email ||
        registration?.email ||
        "No email"
    );
};

const getStatus = (status) => {
    return (status || "pending").toLowerCase();
};

const getDate = (value) => {
    if (!value) return "—";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "—";

    return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
};

// ==========================================
// STATUS STYLES
// ==========================================

const statusStyles = {
    confirmed: "bg-emerald-50 text-emerald-700 border-emerald-100",
    cancelled: "bg-red-50 text-red-700 border-red-100",
    pending: "bg-amber-50 text-amber-700 border-amber-100",
};

// ==========================================
// STATUS BADGE
// ==========================================

const StatusBadge = ({ status }) => {
    const normalizedStatus = getStatus(status);

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold capitalize ${
                statusStyles[normalizedStatus] ||
                "border-gray-200 bg-gray-50 text-gray-600"
            }`}
        >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {normalizedStatus}
        </span>
    );
};

// ==========================================
// STAT CARD
// ==========================================

const StatCard = ({ title, value, icon: Icon, color, description }) => (
    <div className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-6">
        <div className="flex items-start justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500">
                    {title}
                </p>

                <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
                    {value}
                </h2>
            </div>

            <div className={`rounded-2xl p-3 ${color}`}>
                <Icon size={23} />
            </div>
        </div>

        <p className="mt-4 text-xs text-gray-400">
            {description}
        </p>
    </div>
);

// ==========================================
// MAIN REGISTRATIONS COMPONENT
// ==========================================

const Registrations = () => {
    const [events, setEvents] = useState([]);
    const [registrations, setRegistrations] = useState([]);

    const [selectedEvent, setSelectedEvent] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("all");
    const [search, setSearch] = useState("");

    const [selectedRegistration, setSelectedRegistration] = useState(null);

    // Delete states
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");

    // ==========================================
    // FETCH EVENTS AND REGISTRATIONS
    // ==========================================

    const fetchData = useCallback(async (isRefresh = false) => {
        try {
            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            setError("");

            const [eventResponse, registrationResponse] =
                await Promise.all([
                    eventService.getAllEvents(),
                    registrationService.getOrganizationRegistrations(),
                ]);

            const eventList = getArray(
                eventResponse?.data?.data?.events,
                eventResponse?.data?.events,
                eventResponse?.events,
                eventResponse?.data?.data,
                eventResponse?.data
            );

            const registrationList = getArray(
                registrationResponse?.data?.data?.registrations,
                registrationResponse?.data?.registrations,
                registrationResponse?.registrations,
                registrationResponse?.data?.data,
                registrationResponse?.data
            );

            setEvents(eventList);
            setRegistrations(registrationList);
        } catch (err) {
            console.error("Registration loading error:", err);

            setError(
                err?.message ||
                "Unable to load registrations. Please try again."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    // ==========================================
    // FILTER REGISTRATIONS
    // ==========================================

    const filteredRegistrations = useMemo(() => {
        const searchValue = search.trim().toLowerCase();

        return registrations.filter((item) => {
            const eventId =
                item?.eventId?._id ||
                item?.eventId ||
                item?.event?._id ||
                "";

            const name = getParticipantName(item).toLowerCase();
            const email = getParticipantEmail(item).toLowerCase();

            const registrationId = (
                item?.registrationId ||
                item?._id ||
                ""
            ).toString().toLowerCase();

            const matchesEvent =
                !selectedEvent ||
                eventId.toString() === selectedEvent;

            const matchesStatus =
                selectedStatus === "all" ||
                getStatus(item.status) === selectedStatus;

            const matchesSearch =
                !searchValue ||
                name.includes(searchValue) ||
                email.includes(searchValue) ||
                registrationId.includes(searchValue) ||
                getEventName(item).toLowerCase().includes(searchValue);

            return matchesEvent && matchesStatus && matchesSearch;
        });
    }, [registrations, selectedEvent, selectedStatus, search]);

    // ==========================================
    // STATISTICS
    // ==========================================

    const confirmedCount = registrations.filter(
        (item) => getStatus(item.status) === "confirmed"
    ).length;

    const cancelledCount = registrations.filter(
        (item) => getStatus(item.status) === "cancelled"
    ).length;

    const pendingCount = registrations.filter(
        (item) => getStatus(item.status) === "pending"
    ).length;

    // ==========================================
    // DELETE REGISTRATION
    // ==========================================

    const handleDeleteRegistration = async () => {
        if (!deleteTarget?._id || deleting) return;

        try {
            setDeleting(true);
            setError("");

            await registrationService.deleteRegistration(
                deleteTarget._id
            );

            // Remove deleted registration from frontend state
            setRegistrations((prev) =>
                prev.filter(
                    (item) => item._id !== deleteTarget._id
                )
            );

            // Close details modal if the same registration is open
            setSelectedRegistration((prev) =>
                prev?._id === deleteTarget._id ? null : prev
            );

            // Close confirmation modal
            setDeleteTarget(null);

        } catch (err) {
            console.error("Delete registration error:", err);

            setError(
                err?.message ||
                "Unable to delete registration. Please try again."
            );
        } finally {
            setDeleting(false);
        }
    };

    // ==========================================
    // EXPORT CSV
    // ==========================================

    const exportCSV = () => {
        if (!filteredRegistrations.length) return;

        const headers = [
            "Participant Name",
            "Email",
            "Event",
            "Registration ID",
            "Status",
            "Registration Date",
        ];

        const rows = filteredRegistrations.map((item) => [
            getParticipantName(item),
            getParticipantEmail(item),
            getEventName(item),
            item.registrationId || item._id || "",
            getStatus(item.status),
            getDate(item.createdAt),
        ]);

        const escapeCSV = (value) =>
            `"${String(value ?? "").replace(/"/g, '""')}"`;

        const csvContent = [
            headers,
            ...rows,
        ]
            .map((row) => row.map(escapeCSV).join(","))
            .join("\n");

        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "organization-registrations.csv";
        link.click();

        URL.revokeObjectURL(url);
    };

    // ==========================================
    // RESET FILTERS
    // ==========================================

    const resetFilters = () => {
        setSearch("");
        setSelectedEvent("");
        setSelectedStatus("all");
    };

    // ==========================================
    // RENDER
    // ==========================================

    return (
        <div className="min-w-0 space-y-7 pb-10">

            {/* Header */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-600 p-6 text-white shadow-lg sm:p-8">
                <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

                <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-indigo-50">
                            <ClipboardList size={14} />
                            Organization Management
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                            Registrations
                        </h1>

                        <p className="mt-2 max-w-lg text-sm leading-6 text-indigo-100 sm:text-base">
                            Manage participants, track event registrations, and monitor registration activity in one place.
                        </p>
                    </div>

                    <div className="flex flex-col gap-2 sm:flex-row">
                        <button
                            onClick={() => fetchData(true)}
                            disabled={refreshing}
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20 disabled:opacity-60"
                        >
                            <RefreshCw
                                size={16}
                                className={refreshing ? "animate-spin" : ""}
                            />
                            Refresh
                        </button>

                        <button
                            onClick={exportCSV}
                            disabled={!filteredRegistrations.length}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-indigo-700 shadow-sm transition hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <Download size={17} />
                            Export CSV
                        </button>
                    </div>
                </div>
            </div>

            {/* Error */}
            {error && (
                <div className="flex flex-col gap-3 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2">
                        <AlertCircle size={18} />
                        {error}
                    </div>

                    <button
                        onClick={() => fetchData(true)}
                        className="font-semibold underline"
                    >
                        Try again
                    </button>
                </div>
            )}

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    title="Total Registrations"
                    value={registrations.length}
                    icon={Users}
                    color="bg-indigo-50 text-indigo-600"
                    description="All event registrations"
                />

                <StatCard
                    title="Confirmed"
                    value={confirmedCount}
                    icon={CheckCircle}
                    color="bg-emerald-50 text-emerald-600"
                    description="Successfully registered"
                />

                <StatCard
                    title="Pending"
                    value={pendingCount}
                    icon={Clock}
                    color="bg-amber-50 text-amber-600"
                    description="Awaiting confirmation"
                />

                <StatCard
                    title="Cancelled"
                    value={cancelledCount}
                    icon={XCircle}
                    color="bg-red-50 text-red-600"
                    description="Cancelled registrations"
                />
            </div>

            {/* Filters */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-5 flex items-center gap-2">
                    <Filter size={19} className="text-indigo-600" />

                    <h2 className="font-bold text-gray-900">
                        Filter Registrations
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

                    {/* Event Filter */}
                    <div className="relative">
                        <CalendarDays
                            size={18}
                            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <select
                            value={selectedEvent}
                            onChange={(e) => setSelectedEvent(e.target.value)}
                            className="w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-10 text-sm text-gray-700 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                        >
                            <option value="">All Events</option>

                            {events.map((event) => (
                                <option
                                    key={event._id}
                                    value={event._id}
                                >
                                    {event.eventName || event.name || "Untitled Event"}
                                </option>
                            ))}
                        </select>

                        <ChevronDown
                            size={16}
                            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                    </div>

                    {/* Status Filter */}
                    <div className="relative">
                        <CheckCircle
                            size={18}
                            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <select
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value)}
                            className="w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-10 text-sm text-gray-700 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                        >
                            <option value="all">All Statuses</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="pending">Pending</option>
                            <option value="cancelled">Cancelled</option>
                        </select>

                        <ChevronDown
                            size={16}
                            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                    </div>

                    {/* Search */}
                    <div className="relative">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search participant, email, ID..."
                            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                        />
                    </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-gray-500">
                        Showing{" "}
                        <span className="font-bold text-gray-900">
                            {filteredRegistrations.length}
                        </span>{" "}
                        of{" "}
                        <span className="font-bold text-gray-900">
                            {registrations.length}
                        </span>{" "}
                        registrations
                    </p>

                    {(search || selectedEvent || selectedStatus !== "all") && (
                        <button
                            onClick={resetFilters}
                            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                        >
                            Clear all filters
                        </button>
                    )}
                </div>
            </div>

            {/* Registration List */}
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

                <div className="flex flex-col gap-2 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <div>
                        <h2 className="font-bold text-gray-900">
                            Registration List
                        </h2>

                        <p className="mt-1 text-xs text-gray-500">
                            View and manage participant registrations.
                        </p>
                    </div>

                    <div className="inline-flex w-fit items-center gap-2 rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-600">
                        <Users size={15} />
                        {filteredRegistrations.length} Results
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <RefreshCw
                            size={30}
                            className="animate-spin text-indigo-600"
                        />

                        <p className="mt-4 text-sm font-medium text-gray-500">
                            Loading registrations...
                        </p>
                    </div>
                ) : error && !registrations.length ? (
                    <div className="px-5 py-16 text-center">
                        <AlertCircle
                            size={35}
                            className="mx-auto text-red-400"
                        />

                        <p className="mt-3 text-sm font-semibold text-gray-700">
                            Unable to load registrations
                        </p>
                    </div>
                ) : filteredRegistrations.length === 0 ? (
                    <div className="px-5 py-16 text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 text-gray-400">
                            <ClipboardList size={30} />
                        </div>

                        <h3 className="mt-4 font-bold text-gray-800">
                            No registrations found
                        </h3>

                        <p className="mt-2 text-sm text-gray-400">
                            Try changing your filters or search for another participant.
                        </p>

                        <button
                            onClick={resetFilters}
                            className="mt-5 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                        >
                            Clear filters
                        </button>
                    </div>
                ) : (
                    <>
                        {/* Desktop Table */}
                        <div className="hidden overflow-x-auto lg:block">
                            <table className="w-full min-w-[1050px] text-left">
                                <thead className="bg-gray-50">
                                    <tr className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                                        <th className="px-6 py-4">Participant</th>
                                        <th className="px-6 py-4">Event</th>
                                        <th className="px-6 py-4">Registration ID</th>
                                        <th className="px-6 py-4">Date</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {filteredRegistrations.map((item) => (
                                        <tr
                                            key={item._id}
                                            className="transition hover:bg-indigo-50/30"
                                        >
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                                        <UserRound size={19} />
                                                    </div>

                                                    <div className="min-w-0">
                                                        <p className="font-semibold text-gray-800">
                                                            {getParticipantName(item)}
                                                        </p>

                                                        <p className="mt-1 text-xs text-gray-400">
                                                            {getParticipantEmail(item)}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-6 py-4">
                                                <p className="max-w-[180px] truncate text-sm font-medium text-gray-700">
                                                    {getEventName(item)}
                                                </p>
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-500">
                                                    <Hash size={13} />
                                                    {item.registrationId || item._id}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                {getDate(item.createdAt)}
                                            </td>

                                            <td className="px-6 py-4">
                                                <StatusBadge status={item.status} />
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button
                                                        onClick={() => setSelectedRegistration(item)}
                                                        className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                                                    >
                                                        <Eye size={15} />
                                                        View
                                                    </button>

                                                    <button
                                                        onClick={() => setDeleteTarget(item)}
                                                        className="inline-flex items-center gap-2 rounded-lg border border-red-100 px-3 py-2 text-xs font-semibold text-red-600 transition hover:border-red-200 hover:bg-red-50"
                                                    >
                                                        <Trash2 size={15} />
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Mobile and Tablet Cards */}
                        <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 lg:hidden">
                            {filteredRegistrations.map((item) => (
                                <div
                                    key={item._id}
                                    className="rounded-2xl border border-gray-100 p-4 transition hover:border-indigo-200 hover:shadow-sm"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex min-w-0 items-center gap-3">
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                                <UserRound size={20} />
                                            </div>

                                            <div className="min-w-0">
                                                <h3 className="truncate text-sm font-bold text-gray-900">
                                                    {getParticipantName(item)}
                                                </h3>

                                                <p className="mt-1 truncate text-xs text-gray-400">
                                                    {getParticipantEmail(item)}
                                                </p>
                                            </div>
                                        </div>

                                        <StatusBadge status={item.status} />
                                    </div>

                                    <div className="mt-4 space-y-2 border-t border-gray-100 pt-3">
                                        <div className="flex items-center gap-2 text-xs text-gray-500">
                                            <CalendarDays size={14} />
                                            <span className="truncate">
                                                {getEventName(item)}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2 text-xs text-gray-500">
                                            <Hash size={14} />
                                            <span className="truncate">
                                                {item.registrationId || item._id}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2 text-xs text-gray-500">
                                            <Clock size={14} />
                                            {getDate(item.createdAt)}
                                        </div>
                                    </div>

                                    <div className="mt-4 grid grid-cols-2 gap-2">
                                        <button
                                            onClick={() => setSelectedRegistration(item)}
                                            className="flex items-center justify-center gap-2 rounded-xl bg-indigo-50 py-2.5 text-xs font-bold text-indigo-600 transition hover:bg-indigo-100"
                                        >
                                            <Eye size={15} />
                                            View Details
                                        </button>

                                        <button
                                            onClick={() => setDeleteTarget(item)}
                                            className="flex items-center justify-center gap-2 rounded-xl bg-red-50 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-100"
                                        >
                                            <Trash2 size={15} />
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>

            {/* ==========================================
                REGISTRATION DETAILS MODAL
            ========================================== */}

            {selectedRegistration && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-gray-950/50 p-4 backdrop-blur-sm"
                    onClick={() => setSelectedRegistration(null)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="registration-modal-title"
                        className="my-auto w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between bg-gradient-to-r from-indigo-700 to-violet-600 p-6 text-white">
                            <div>
                                <h2
                                    id="registration-modal-title"
                                    className="text-lg font-bold"
                                >
                                    Registration Details
                                </h2>

                                <p className="mt-1 text-xs text-indigo-100">
                                    Participant information
                                </p>
                            </div>

                            <button
                                onClick={() => setSelectedRegistration(null)}
                                className="rounded-xl bg-white/10 p-2 transition hover:bg-white/20"
                                aria-label="Close registration details"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-5 p-6">
                            <div className="flex items-center gap-4 rounded-2xl bg-indigo-50 p-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-sm">
                                    <UserRound size={26} />
                                </div>

                                <div className="min-w-0">
                                    <h3 className="truncate font-bold text-gray-900">
                                        {getParticipantName(selectedRegistration)}
                                    </h3>

                                    <p className="mt-1 truncate text-sm text-gray-500">
                                        {getParticipantEmail(selectedRegistration)}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <DetailRow
                                    icon={CalendarDays}
                                    label="Event"
                                    value={getEventName(selectedRegistration)}
                                />

                                <DetailRow
                                    icon={Hash}
                                    label="Registration ID"
                                    value={
                                        selectedRegistration.registrationId ||
                                        selectedRegistration._id
                                    }
                                />

                                <DetailRow
                                    icon={Mail}
                                    label="Participant Email"
                                    value={getParticipantEmail(selectedRegistration)}
                                />

                                <DetailRow
                                    icon={Clock}
                                    label="Registration Date"
                                    value={getDate(selectedRegistration.createdAt)}
                                />

                                <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-4">
                                    <span className="text-sm text-gray-500">
                                        Registration Status
                                    </span>

                                    <StatusBadge status={selectedRegistration.status} />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    onClick={() => setSelectedRegistration(null)}
                                    className="rounded-xl border border-gray-200 py-3 text-sm font-bold text-gray-600 transition hover:bg-gray-50"
                                >
                                    Close
                                </button>

                                <button
                                    onClick={() => setDeleteTarget(selectedRegistration)}
                                    className="flex items-center justify-center gap-2 rounded-xl bg-red-50 py-3 text-sm font-bold text-red-600 transition hover:bg-red-100"
                                >
                                    <Trash2 size={16} />
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* ==========================================
                DELETE CONFIRMATION MODAL
            ========================================== */}

            {deleteTarget && (
                <div
                    className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-950/50 p-4 backdrop-blur-sm"
                    onClick={() => !deleting && setDeleteTarget(null)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="delete-modal-title"
                        className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                            <AlertTriangle size={30} />
                        </div>

                        <h2
                            id="delete-modal-title"
                            className="mt-5 text-center text-xl font-bold text-gray-900"
                        >
                            Delete Registration?
                        </h2>

                        <p className="mt-3 text-center text-sm leading-6 text-gray-500">
                            Are you sure you want to delete the registration of{" "}
                            <span className="font-bold text-gray-800">
                                {getParticipantName(deleteTarget)}
                            </span>
                            ?

                            <br />

                            <span className="text-red-600">
                                This action cannot be undone.
                            </span>
                        </p>

                        <div className="mt-7 grid grid-cols-2 gap-3">
                            <button
                                disabled={deleting}
                                onClick={() => setDeleteTarget(null)}
                                className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                            >
                                Cancel
                            </button>

                            <button
                                disabled={deleting}
                                onClick={handleDeleteRegistration}
                                className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {deleting ? (
                                    <>
                                        <RefreshCw
                                            size={16}
                                            className="animate-spin"
                                        />
                                        Deleting...
                                    </>
                                ) : (
                                    <>
                                        <Trash2 size={16} />
                                        Delete
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// ==========================================
// DETAIL ROW
// ==========================================

const DetailRow = ({ icon: Icon, label, value }) => (
    <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
        <div className="flex items-center gap-2 text-sm text-gray-500">
            <Icon size={16} className="shrink-0 text-gray-400" />
            {label}
        </div>

        <p className="max-w-[60%] break-all text-right text-sm font-semibold text-gray-800">
            {value || "—"}
        </p>
    </div>
);

export default Registrations;