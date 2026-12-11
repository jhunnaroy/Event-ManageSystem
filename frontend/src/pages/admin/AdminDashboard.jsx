import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    CalendarDays,
    Users,
    Building2,
    Ticket,
    TrendingUp,
    ArrowUpRight,
    RefreshCw,
    ShieldCheck,
    AlertCircle,
    UserCog,
    ClipboardList,
    Settings,
    BarChart3,
    Activity,
    CheckCircle2,
    Clock,
    ChevronRight,
    Globe,
} from "lucide-react";

import adminService from "../../services/adminService.js";

// =====================================
// STATISTICS CONFIGURATION
// =====================================

const statConfig = [
    {
        key: "organizations",
        title: "Total Organizations",
        icon: Building2,
        gradient: "from-violet-500 to-indigo-600",
        light: "bg-violet-50",
        iconColor: "text-violet-600",
    },
    {
        key: "events",
        title: "Total Events",
        icon: CalendarDays,
        gradient: "from-blue-500 to-cyan-500",
        light: "bg-blue-50",
        iconColor: "text-blue-600",
    },
    {
        key: "admins",
        title: "Active Admins",
        icon: Users,
        gradient: "from-emerald-500 to-teal-500",
        light: "bg-emerald-50",
        iconColor: "text-emerald-600",
    },
    {
        key: "registrations",
        title: "Total Registrations",
        icon: Ticket,
        gradient: "from-orange-500 to-amber-500",
        light: "bg-orange-50",
        iconColor: "text-orange-600",
    },
];

// =====================================
// MANAGEMENT FEATURES
// =====================================

const managementFeatures = [
    {
        title: "Organizations",
        description: "View organizations, manage accounts and control platform access.",
        path: "/admin/organizations",
        icon: Building2,
        gradient: "from-violet-500 to-indigo-600",
        bg: "bg-violet-50",
    },
    {
        title: "Events",
        description: "Manage events, review details and control publishing status.",
        path: "/admin/events",
        icon: CalendarDays,
        gradient: "from-blue-500 to-cyan-500",
        bg: "bg-blue-50",
    },
    {
        title: "Participants",
        description: "View and manage participants registered across the platform.",
        path: "/admin/users",
        icon: Users,
        gradient: "from-emerald-500 to-teal-500",
        bg: "bg-emerald-50",
    },
    {
        title: "Registrations",
        description: "Monitor participant registrations and their status.",
        path: "/admin/registrations",
        icon: ClipboardList,
        gradient: "from-orange-500 to-amber-500",
        bg: "bg-orange-50",
    },
    {
        title: "Admin Management",
        description: "Create admin accounts and manage roles and permissions.",
        path: "/admin/admins",
        icon: UserCog,
        gradient: "from-purple-500 to-fuchsia-500",
        bg: "bg-purple-50",
    },
];

const additionalFeatures = [
    {
        title: "Tickets Management",
        description: "Manage ticket categories, capacity and availability.",
        icon: Ticket,
        color: "text-pink-600",
        bg: "bg-pink-50",
    },
    {
        title: "Landing Pages",
        description: "Manage event landing pages and publishing.",
        icon: Globe,
        color: "text-cyan-600",
        bg: "bg-cyan-50",
    },
    {
        title: "Registration Forms",
        description: "Manage registration forms and custom fields.",
        icon: ClipboardList,
        color: "text-amber-600",
        bg: "bg-amber-50",
    },
    {
        title: "Reports & Analytics",
        description: "Monitor platform performance and export reports.",
        icon: BarChart3,
        color: "text-rose-600",
        bg: "bg-rose-50",
    },
];

// =====================================
// HELPER FUNCTIONS
// =====================================

const formatDate = (date) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "N/A";

    return parsedDate.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
        case "published":
        case "confirmed":
        case "active":
            return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200";

        case "cancelled":
        case "inactive":
            return "bg-red-50 text-red-700 ring-1 ring-red-200";

        case "draft":
        case "pending":
            return "bg-amber-50 text-amber-700 ring-1 ring-amber-200";

        default:
            return "bg-gray-100 text-gray-600 ring-1 ring-gray-200";
    }
};

const getEventName = (event) =>
    event?.eventName || event?.name || "Untitled Event";

const getOrganizationName = (event) =>
    event?.organizationId?.organizationName ||
    event?.organization?.organizationName ||
    event?.organization?.name ||
    "N/A";

const getRegistrationName = (registration) =>
    registration?.participantName ||
    registration?.name ||
    registration?.formData?.name ||
    registration?.formData?.fullName ||
    registration?.email ||
    registration?.formData?.email ||
    "Participant";

const getRegistrationEmail = (registration) =>
    registration?.email ||
    registration?.formData?.email ||
    "";

// =====================================
// MAIN COMPONENT
// =====================================

const AdminDashboard = () => {
    const [dashboard, setDashboard] = useState(null);
    const [recentEvents, setRecentEvents] = useState([]);
    const [recentRegistrations, setRecentRegistrations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");

    // =====================================
    // FETCH DASHBOARD DATA
    // =====================================

    const fetchDashboard = useCallback(async (isRefresh = false) => {
        try {
            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            setError("");

            const [
                dashboardResponse,
                eventsResponse,
                registrationsResponse,
            ] = await Promise.all([
                adminService.getDashboard(),
                adminService.getEvents(),
                adminService.getRegistrations(),
            ]);

            const dashboardData =
                dashboardResponse?.dashboard ||
                dashboardResponse?.data?.dashboard ||
                dashboardResponse?.data ||
                dashboardResponse ||
                {};

            const events =
                eventsResponse?.events ||
                eventsResponse?.data?.events ||
                [];

            const registrations =
                registrationsResponse?.registrations ||
                registrationsResponse?.data?.registrations ||
                [];

            setDashboard(dashboardData);

            setRecentEvents(
                Array.isArray(events) ? events.slice(0, 5) : []
            );

            setRecentRegistrations(
                Array.isArray(registrations)
                    ? registrations.slice(0, 5)
                    : []
            );
        } catch (err) {
            setError(
                err.message || "Failed to load dashboard data."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchDashboard();
    }, [fetchDashboard]);

    // =====================================
    // DASHBOARD VALUES
    // =====================================

    const organizations = dashboard?.organizations || {};
    const events = dashboard?.events || {};
    const registrations = dashboard?.registrations || {};

    const stats = [
        {
            ...statConfig[0],
            value: organizations.total ?? 0,
            subtitle: `${organizations.active ?? 0} active organizations`,
        },
        {
            ...statConfig[1],
            value: events.total ?? 0,
            subtitle: `${events.published ?? 0} published events`,
        },
        {
            ...statConfig[2],
            value: dashboard?.activeAdmins ?? 0,
            subtitle: "Platform administrators",
        },
        {
            ...statConfig[3],
            value: registrations.total ?? 0,
            subtitle: `${registrations.confirmed ?? 0} confirmed registrations`,
        },
    ];

    const organizationPercentage =
        organizations.total > 0
            ? Math.round(
                  ((organizations.active ?? 0) / organizations.total) * 100
              )
            : 0;

    const eventPercentage =
        events.total > 0
            ? Math.round(
                  ((events.published ?? 0) / events.total) * 100
              )
            : 0;

    // =====================================
    // LOADING SCREEN
    // =====================================

    if (loading) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center">
                <div className="text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50">
                        <RefreshCw
                            size={30}
                            className="animate-spin text-indigo-600"
                        />
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-gray-800">
                        Loading Dashboard
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                        Fetching your platform information...
                    </p>
                </div>
            </div>
        );
    }

    // =====================================
    // ERROR SCREEN
    // =====================================

    if (error) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center p-4">
                <div className="w-full max-w-md rounded-3xl border border-red-100 bg-white p-7 text-center shadow-lg">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50">
                        <AlertCircle
                            size={32}
                            className="text-red-500"
                        />
                    </div>

                    <h2 className="mt-5 text-xl font-bold text-gray-900">
                        Unable to Load Dashboard
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                        {error}
                    </p>

                    <button
                        onClick={() => fetchDashboard()}
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
                    >
                        <RefreshCw size={16} />
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    // =====================================
    // MAIN DASHBOARD UI
    // =====================================

    return (
        <div className="min-h-screen space-y-7 pb-8">

            {/* =====================================
                HEADER
            ===================================== */}

            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-700 p-6 text-white shadow-xl shadow-indigo-200 sm:p-8 lg:p-10">

                <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-white/10" />

                <div className="pointer-events-none absolute -bottom-28 right-1/4 h-64 w-64 rounded-full bg-white/5 blur-2xl" />

                <div className="relative z-10 flex flex-col justify-between gap-7 lg:flex-row lg:items-center">

                    <div className="max-w-2xl">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-indigo-50 backdrop-blur-sm">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                            ADMIN CONTROL CENTER
                        </div>

                        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
                            Welcome to Admin Dashboard
                        </h1>

                        <p className="mt-3 max-w-xl text-sm leading-7 text-indigo-100 sm:text-base">
                            Monitor your event management platform, manage
                            organizations, track registrations and control
                            platform activities from one place.
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <div className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-medium backdrop-blur-sm">
                                <ShieldCheck size={17} />
                                Secure Admin Access
                            </div>

                            <div className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-medium backdrop-blur-sm">
                                <Activity size={17} />
                                Platform Overview
                            </div>
                        </div>
                    </div>

                    <div className="relative z-10 flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
                        <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
                            <p className="text-xs font-medium text-indigo-100">
                                Platform Status
                            </p>

                            <div className="mt-2 flex items-center gap-2">
                                <CheckCircle2
                                    size={20}
                                    className="text-emerald-300"
                                />

                                <span className="text-lg font-bold">
                                    Operational
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={() => fetchDashboard(true)}
                            disabled={refreshing}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-70"
                        >
                            <RefreshCw
                                size={17}
                                className={refreshing ? "animate-spin" : ""}
                            />
                            {refreshing ? "Refreshing..." : "Refresh Data"}
                        </button>
                    </div>
                </div>
            </section>

            {/* =====================================
                STATISTICS CARDS
            ===================================== */}

            <section>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">
                            Platform Statistics
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            A quick summary of your platform activity.
                        </p>
                    </div>

                    <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                        Live Overview
                    </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {stats.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.key}
                                className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >
                                <div className="flex items-start justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">
                                            {item.title}
                                        </p>

                                        <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900">
                                            {Number(item.value).toLocaleString("en-IN")}
                                        </h3>
                                    </div>

                                    <div
                                        className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient} text-white shadow-lg transition duration-300 group-hover:scale-110`}
                                    >
                                        <Icon size={23} />
                                    </div>
                                </div>

                                <div className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-4">
                                    <TrendingUp
                                        size={15}
                                        className="text-emerald-500"
                                    />

                                    <span className="text-xs font-medium text-gray-500">
                                        {item.subtitle}
                                    </span>
                                </div>

                                <div
                                    className={`absolute -bottom-10 -right-10 h-28 w-28 rounded-full bg-gradient-to-br ${item.gradient} opacity-[0.04] transition group-hover:scale-150`}
                                />
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* =====================================
                MANAGEMENT FEATURES
            ===================================== */}

            <section>
                <div className="mb-5">
                    <div className="flex items-center gap-2">
                        <div className="h-8 w-1 rounded-full bg-indigo-600" />

                        <h2 className="text-xl font-bold text-gray-900">
                            Platform Management
                        </h2>
                    </div>

                    <p className="mt-2 text-sm text-gray-500">
                        Access and manage all major platform resources.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {managementFeatures.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <Link
                                key={feature.title}
                                to={feature.path}
                                className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl sm:p-6"
                            >
                                <div className="flex items-start justify-between">
                                    <div
                                        className={`flex h-14 w-14 items-center justify-center rounded-2xl ${feature.bg} transition duration-300 group-hover:scale-110`}
                                    >
                                        <Icon
                                            size={26}
                                            className={`bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent`}
                                            strokeWidth={2}
                                        />
                                    </div>

                                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-50 text-gray-400 transition group-hover:bg-indigo-600 group-hover:text-white">
                                        <ArrowUpRight size={19} />
                                    </div>
                                </div>

                                <h3 className="mt-5 text-lg font-bold text-gray-900 transition group-hover:text-indigo-700">
                                    {feature.title}
                                </h3>

                                <p className="mt-2 min-h-[48px] text-sm leading-6 text-gray-500">
                                    {feature.description}
                                </p>

                                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                                    <span className="text-sm font-bold text-indigo-600">
                                        Open Management
                                    </span>

                                    <ChevronRight
                                        size={18}
                                        className="text-indigo-600 transition group-hover:translate-x-1"
                                    />
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </section>

            {/* =====================================
                ADDITIONAL MODULES
            ===================================== */}

            <section>
                <div className="mb-5">
                    <div className="flex items-center gap-2">
                        <div className="h-8 w-1 rounded-full bg-violet-500" />

                        <h2 className="text-xl font-bold text-gray-900">
                            Additional Platform Modules
                        </h2>
                    </div>

                    <p className="mt-2 text-sm text-gray-500">
                        More tools to expand platform-wide administration.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {additionalFeatures.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div
                                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${feature.bg} ${feature.color}`}
                                >
                                    <Icon size={23} />
                                </div>

                                <h3 className="mt-4 font-bold text-gray-900">
                                    {feature.title}
                                </h3>

                                <p className="mt-2 min-h-[40px] text-xs leading-5 text-gray-500">
                                    {feature.description}
                                </p>

                                <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
                                    <Clock size={13} />
                                    Coming Soon
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* =====================================
                RECENT EVENTS
            ===================================== */}

            <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-5 sm:p-6">
                    <div>
                        <div className="flex items-center gap-2">
                            <CalendarDays
                                size={20}
                                className="text-indigo-600"
                            />

                            <h2 className="text-lg font-bold text-gray-900">
                                Recent Events
                            </h2>
                        </div>

                        <p className="mt-1 text-xs text-gray-500">
                            Latest events created on your platform.
                        </p>
                    </div>

                    <Link
                        to="/admin/events"
                        className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-600 transition hover:bg-indigo-100"
                    >
                        View All
                        <ArrowUpRight size={15} />
                    </Link>
                </div>

                {/* Desktop Table */}
                <div className="hidden overflow-x-auto md:block">
                    <table className="w-full min-w-[650px] text-left text-sm">
                        <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                            <tr>
                                <th className="px-6 py-4 font-semibold">
                                    Event
                                </th>
                                <th className="px-6 py-4 font-semibold">
                                    Organization
                                </th>
                                <th className="px-6 py-4 font-semibold">
                                    Date
                                </th>
                                <th className="px-6 py-4 font-semibold">
                                    Status
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {recentEvents.length > 0 ? (
                                recentEvents.map((event) => (
                                    <tr
                                        key={event._id}
                                        className="transition hover:bg-gray-50/80"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                                    <CalendarDays size={18} />
                                                </div>

                                                <span className="font-semibold text-gray-800">
                                                    {getEventName(event)}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 text-gray-500">
                                            {getOrganizationName(event)}
                                        </td>

                                        <td className="px-6 py-4 text-gray-500">
                                            {formatDate(event.date || event.eventDate)}
                                        </td>

                                        <td className="px-6 py-4">
                                            <span
                                                className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${getStatusStyle(event.status)}`}
                                            >
                                                {event.status || "Pending"}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan="4"
                                        className="px-6 py-12 text-center text-sm text-gray-400"
                                    >
                                        No events available yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Mobile Cards */}
                <div className="divide-y divide-gray-100 md:hidden">
                    {recentEvents.length > 0 ? (
                        recentEvents.map((event) => (
                            <div
                                key={event._id}
                                className="flex items-start gap-3 p-4"
                            >
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                    <CalendarDays size={20} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-start justify-between gap-2">
                                        <h3 className="break-words text-sm font-bold text-gray-800">
                                            {getEventName(event)}
                                        </h3>

                                        <span
                                            className={`rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize ${getStatusStyle(event.status)}`}
                                        >
                                            {event.status || "Pending"}
                                        </span>
                                    </div>

                                    <p className="mt-1 text-xs text-gray-500">
                                        {getOrganizationName(event)}
                                    </p>

                                    <p className="mt-2 text-xs text-gray-400">
                                        {formatDate(event.date || event.eventDate)}
                                    </p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="p-8 text-center text-sm text-gray-400">
                            No events available yet.
                        </p>
                    )}
                </div>
            </section>

            {/* =====================================
                RECENT REGISTRATIONS
            ===================================== */}

            <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-5 sm:p-6">
                    <div>
                        <div className="flex items-center gap-2">
                            <Users
                                size={20}
                                className="text-orange-500"
                            />

                            <h2 className="text-lg font-bold text-gray-900">
                                Recent Registrations
                            </h2>
                        </div>

                        <p className="mt-1 text-xs text-gray-500">
                            Latest participant registration activity.
                        </p>
                    </div>

                    <Link
                        to="/admin/registrations"
                        className="inline-flex items-center gap-1 rounded-lg bg-orange-50 px-4 py-2 text-xs font-bold text-orange-600 transition hover:bg-orange-100"
                    >
                        View All
                        <ArrowUpRight size={15} />
                    </Link>
                </div>

                {/* Desktop Table */}
                <div className="hidden overflow-x-auto md:block">
                    <table className="w-full min-w-[650px] text-left text-sm">
                        <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                            <tr>
                                <th className="px-6 py-4 font-semibold">
                                    Participant
                                </th>
                                <th className="px-6 py-4 font-semibold">
                                    Event
                                </th>
                                <th className="px-6 py-4 font-semibold">
                                    Registration Date
                                </th>
                                <th className="px-6 py-4 font-semibold">
                                    Status
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {recentRegistrations.length > 0 ? (
                                recentRegistrations.map((registration) => (
                                    <tr
                                        key={registration._id}
                                        className="transition hover:bg-gray-50/80"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-50 font-bold text-orange-600">
                                                    {getRegistrationName(registration)
                                                        .charAt(0)
                                                        .toUpperCase()}
                                                </div>

                                                <div className="min-w-0">
                                                    <p className="font-semibold text-gray-800">
                                                        {getRegistrationName(registration)}
                                                    </p>

                                                    <p className="max-w-[180px] truncate text-xs text-gray-400">
                                                        {getRegistrationEmail(registration)}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 text-gray-500">
                                            {registration.eventId?.eventName ||
                                                registration.event?.name ||
                                                registration.event?.eventName ||
                                                "N/A"}
                                        </td>

                                        <td className="px-6 py-4 text-gray-500">
                                            {formatDate(registration.createdAt)}
                                        </td>

                                        <td className="px-6 py-4">
                                            <span
                                                className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${getStatusStyle(registration.status)}`}
                                            >
                                                {registration.status || "Pending"}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan="4"
                                        className="px-6 py-12 text-center text-sm text-gray-400"
                                    >
                                        No registrations available yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Mobile Cards */}
                <div className="divide-y divide-gray-100 md:hidden">
                    {recentRegistrations.length > 0 ? (
                        recentRegistrations.map((registration) => (
                            <div
                                key={registration._id}
                                className="flex items-start gap-3 p-4"
                            >
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-50 font-bold text-orange-600">
                                    {getRegistrationName(registration)
                                        .charAt(0)
                                        .toUpperCase()}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-start justify-between gap-2">
                                        <h3 className="break-all text-sm font-bold text-gray-800">
                                            {getRegistrationName(registration)}
                                        </h3>

                                        <span
                                            className={`rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize ${getStatusStyle(registration.status)}`}
                                        >
                                            {registration.status || "Pending"}
                                        </span>
                                    </div>

                                    <p className="mt-1 break-all text-xs text-gray-500">
                                        {getRegistrationEmail(registration)}
                                    </p>

                                    <p className="mt-2 text-xs text-gray-500">
                                        Event:{" "}
                                        {registration.eventId?.eventName ||
                                            registration.event?.name ||
                                            registration.event?.eventName ||
                                            "N/A"}
                                    </p>

                                    <p className="mt-1 text-xs text-gray-400">
                                        {formatDate(registration.createdAt)}
                                    </p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="p-8 text-center text-sm text-gray-400">
                            No registrations available yet.
                        </p>
                    )}
                </div>
            </section>

            {/* =====================================
                PLATFORM OVERVIEW
            ===================================== */}

            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <div className="flex items-center gap-2">
                            <BarChart3
                                size={21}
                                className="text-indigo-600"
                            />

                            <h2 className="text-lg font-bold text-gray-900">
                                Platform Overview
                            </h2>
                        </div>

                        <p className="mt-1 text-xs text-gray-500">
                            Monitor platform activation and publishing progress.
                        </p>
                    </div>

                    <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600">
                        Performance
                    </span>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">

                    {/* Organizations Progress */}
                    <div>
                        <div className="mb-3 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2">
                                <Building2
                                    size={17}
                                    className="text-violet-600"
                                />

                                <span className="text-sm font-semibold text-gray-700">
                                    Active Organizations
                                </span>
                            </div>

                            <span className="text-sm font-bold text-gray-900">
                                {organizationPercentage}%
                            </span>
                        </div>

                        <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                            <div
                                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-600 transition-all duration-700"
                                style={{
                                    width: `${organizationPercentage}%`,
                                }}
                            />
                        </div>

                        <p className="mt-3 text-xs text-gray-400">
                            {organizations.active ?? 0} active out of{" "}
                            {organizations.total ?? 0} organizations
                        </p>
                    </div>

                    {/* Events Progress */}
                    <div>
                        <div className="mb-3 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2">
                                <CalendarDays
                                    size={17}
                                    className="text-blue-600"
                                />

                                <span className="text-sm font-semibold text-gray-700">
                                    Published Events
                                </span>
                            </div>

                            <span className="text-sm font-bold text-gray-900">
                                {eventPercentage}%
                            </span>
                        </div>

                        <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                            <div
                                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-700"
                                style={{
                                    width: `${eventPercentage}%`,
                                }}
                            />
                        </div>

                        <p className="mt-3 text-xs text-gray-400">
                            {events.published ?? 0} published out of{" "}
                            {events.total ?? 0} events
                        </p>
                    </div>
                </div>

                {/* Platform Status */}
                <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-emerald-100 bg-gradient-to-r from-emerald-50 to-teal-50 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm">
                            <ShieldCheck size={24} />
                        </div>

                        <div>
                            <h3 className="text-sm font-bold text-emerald-900">
                                Platform is Connected
                            </h3>

                            <p className="mt-1 text-xs text-emerald-700">
                                Admin dashboard is successfully connected to your platform.
                            </p>
                        </div>
                    </div>

                    <div className="flex w-fit items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-bold text-emerald-700 shadow-sm">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        All Systems Operational
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <div className="flex flex-col items-center justify-between gap-2 border-t border-gray-100 pt-5 text-center sm:flex-row sm:text-left">
                <p className="text-xs text-gray-400">
                    Event Management System · Admin Control Center
                </p>

                <p className="text-xs font-medium text-gray-400">
                    Manage your platform with confidence.
                </p>
            </div>
        </div>
    );
};

export default AdminDashboard;