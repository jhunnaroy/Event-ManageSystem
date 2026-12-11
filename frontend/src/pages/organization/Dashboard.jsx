import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    Plus,
    CalendarDays,
    ArrowRight,
    ArrowUpRight,
    Users,
    Ticket,
    TrendingUp,
    Activity,
    RefreshCw,
    ShieldCheck,
    AlertCircle,
    Clock,
    MapPin,
    CheckCircle2,
    BarChart3,
} from "lucide-react";

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

import StatCard from "../../components/dashboard/StatCard.jsx";
import eventService from "../../services/eventService.js";

// ========================================
// HELPERS
// ========================================

const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "Date unavailable";
    }

    return parsedDate.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
        case "confirmed":
        case "registered":
        case "approved":
            return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200";

        case "cancelled":
        case "rejected":
            return "bg-red-50 text-red-700 ring-1 ring-red-200";

        case "pending":
            return "bg-amber-50 text-amber-700 ring-1 ring-amber-200";

        default:
            return "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200";
    }
};

const getParticipantName = (registration) =>
    registration?.participantName ||
    registration?.name ||
    registration?.participantEmail ||
    registration?.email ||
    "Unknown Participant";

const getParticipantEmail = (registration) =>
    registration?.participantEmail ||
    registration?.email ||
    "";

const getEventName = (registration) =>
    registration?.eventId?.eventName ||
    registration?.event?.eventName ||
    registration?.eventName ||
    "Event";

// ========================================
// CUSTOM CHART TOOLTIP
// ========================================

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;

    return (
        <div className="rounded-xl border border-gray-100 bg-white p-3 shadow-xl">
            <p className="text-xs font-semibold text-gray-500">
                {label}
            </p>

            <p className="mt-1 text-lg font-bold text-indigo-600">
                {payload[0].value}
                <span className="ml-1 text-xs font-medium text-gray-500">
                    Registrations
                </span>
            </p>
        </div>
    );
};

// ========================================
// MAIN COMPONENT
// ========================================

const Dashboard = () => {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");

    // ========================================
    // FETCH DASHBOARD DATA
    // ========================================

    const fetchDashboard = useCallback(async (isRefresh = false) => {
        try {
            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            setError("");

            const response = await eventService.getDashboard();

            console.log("Dashboard API Response:", response);

            const dashboardData =
                response?.data?.data ||
                response?.data?.dashboard ||
                response?.dashboard ||
                response?.data ||
                response;

            console.log("Dashboard Data:", dashboardData);

            setDashboard(dashboardData || {});
        } catch (err) {
            console.error("Dashboard Error:", err);

            setError(
                err.message || "Unable to load dashboard information."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchDashboard();
    }, [fetchDashboard]);

    // ========================================
    // DASHBOARD DATA
    // ========================================

    const stats = dashboard?.overview || dashboard?.stats || {};

    const upcomingEvents = Array.isArray(dashboard?.upcomingEvents)
        ? dashboard.upcomingEvents
        : [];

    const recentRegistrations = Array.isArray(
        dashboard?.recentRegistrations
    )
        ? dashboard.recentRegistrations
        : [];

    const chartData = Array.isArray(
        dashboard?.eventRegistrationStats
    )
        ? dashboard.eventRegistrationStats
        : Array.isArray(dashboard?.registrationChart)
            ? dashboard.registrationChart
            : [];

    // ========================================
    // STATISTICS
    // ========================================

    const totalEvents = stats.totalEvents ?? 0;
    const activeEvents = stats.activeEvents ?? 0;
    const totalRegistrations = stats.totalRegistrations ?? 0;

    const upcomingEventsCount =
        stats.upcomingEvents ?? upcomingEvents.length;

    const statistics = [
        {
            title: "Total Events",
            value: totalEvents,
            subtitle: "All created events",
            icon: CalendarDays,
            gradient: "from-violet-500 to-indigo-600",
            iconBg: "bg-violet-50",
            iconColor: "text-violet-600",
        },
        {
            title: "Active Events",
            value: activeEvents,
            subtitle: "Currently published",
            icon: Ticket,
            gradient: "from-emerald-500 to-teal-500",
            iconBg: "bg-emerald-50",
            iconColor: "text-emerald-600",
        },
        {
            title: "Total Registrations",
            value: totalRegistrations,
            subtitle: "All participants",
            icon: Users,
            gradient: "from-blue-500 to-cyan-500",
            iconBg: "bg-blue-50",
            iconColor: "text-blue-600",
        },
        {
            title: "Upcoming Events",
            value: upcomingEventsCount,
            subtitle: "Scheduled events",
            icon: TrendingUp,
            gradient: "from-orange-500 to-amber-500",
            iconBg: "bg-orange-50",
            iconColor: "text-orange-600",
        },
    ];

    // ========================================
    // LOADING STATE
    // ========================================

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
                        Fetching your organization data...
                    </p>
                </div>
            </div>
        );
    }

    // ========================================
    // ERROR STATE
    // ========================================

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
                        Dashboard Unavailable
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

    // ========================================
    // MAIN DASHBOARD UI
    // ========================================

    return (
        <div className="min-h-screen space-y-7 pb-8">

            {/* ========================================
                WELCOME HEADER
            ======================================== */}

            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-700 p-6 text-white shadow-xl shadow-indigo-200 sm:p-8 lg:p-10">

                <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-white/10" />

                <div className="pointer-events-none absolute -bottom-28 right-1/4 h-64 w-64 rounded-full bg-white/5 blur-2xl" />

                <div className="relative z-10 flex flex-col justify-between gap-7 lg:flex-row lg:items-center">

                    <div className="max-w-2xl">

                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-indigo-50 backdrop-blur-sm">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                            ORGANIZATION WORKSPACE
                        </div>

                        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
                            Dashboard Overview
                        </h1>

                        <p className="mt-3 max-w-xl text-sm leading-7 text-indigo-100 sm:text-base">
                            Welcome back! Manage your events, monitor
                            registrations and track your organization's
                            performance from one place.
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-3">

                            <div className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-medium backdrop-blur-sm">
                                <ShieldCheck size={17} />
                                Organization Workspace
                            </div>

                            <div className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-medium backdrop-blur-sm">
                                <Activity size={17} />
                                Event Analytics
                            </div>

                        </div>
                    </div>

                    <div className="relative z-10 flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">

                        <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
                            <p className="text-xs font-medium text-indigo-100">
                                Workspace Status
                            </p>

                            <div className="mt-2 flex items-center gap-2">
                                <CheckCircle2
                                    size={20}
                                    className="text-emerald-300"
                                />

                                <span className="text-lg font-bold">
                                    Active
                                </span>
                            </div>
                        </div>

                        <Link
                            to="/create-event"
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-indigo-50"
                        >
                            <Plus size={18} />
                            Create New Event
                        </Link>

                    </div>
                </div>
            </section>

            {/* ========================================
                STATISTICS
            ======================================== */}

            <section>

                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-1 rounded-full bg-indigo-600" />

                            <h2 className="text-xl font-bold text-gray-900">
                                Overview Statistics
                            </h2>
                        </div>

                        <p className="mt-2 text-sm text-gray-500">
                            A quick summary of your event performance.
                        </p>
                    </div>

                    <button
                        onClick={() => fetchDashboard(true)}
                        disabled={refreshing}
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-600 shadow-sm transition hover:bg-gray-50 disabled:opacity-60"
                    >
                        <RefreshCw
                            size={15}
                            className={refreshing ? "animate-spin" : ""}
                        />

                        {refreshing ? "Refreshing..." : "Refresh"}
                    </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {statistics.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.title}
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

            {/* ========================================
                CHART + UPCOMING EVENTS
            ======================================== */}

            <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

                {/* REGISTRATION CHART */}

                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6 xl:col-span-2">

                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

                        <div>
                            <div className="flex items-center gap-2">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                    <BarChart3 size={21} />
                                </div>

                                <div>
                                    <h2 className="text-lg font-bold text-gray-900">
                                        Registration Overview
                                    </h2>

                                    <p className="text-xs text-gray-500">
                                        Your registration activity over time
                                    </p>
                                </div>
                            </div>
                        </div>

                        <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600">
                            Analytics
                        </span>
                    </div>

                    <div className="h-64 w-full sm:h-72">

                        {chartData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart
                                    data={chartData}
                                    margin={{
                                        top: 10,
                                        right: 10,
                                        left: -20,
                                        bottom: 0,
                                    }}
                                >
                                    <defs>
                                        <linearGradient
                                            id="registrationColor"
                                            x1="0"
                                            y1="0"
                                            x2="0"
                                            y2="1"
                                        >
                                            <stop
                                                offset="5%"
                                                stopColor="#4F46E5"
                                                stopOpacity={0.25}
                                            />

                                            <stop
                                                offset="95%"
                                                stopColor="#4F46E5"
                                                stopOpacity={0}
                                            />
                                        </linearGradient>
                                    </defs>

                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        vertical={false}
                                        stroke="#E5E7EB"
                                    />

                                    <XAxis
                                        dataKey="month"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: "#9CA3AF", fontSize: 11 }}
                                    />

                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: "#9CA3AF", fontSize: 11 }}
                                        allowDecimals={false}
                                    />

                                    <Tooltip content={<CustomTooltip />} />

                                    <Area
                                        type="monotone"
                                        dataKey="registrations"
                                        stroke="#4F46E5"
                                        strokeWidth={3}
                                        fill="url(#registrationColor)"
                                        activeDot={{
                                            r: 6,
                                            strokeWidth: 0,
                                            fill: "#4F46E5",
                                        }}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="flex h-full flex-col items-center justify-center text-center">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 text-gray-400">
                                    <BarChart3 size={27} />
                                </div>

                                <p className="mt-3 text-sm font-semibold text-gray-600">
                                    No Chart Data Available
                                </p>

                                <p className="mt-1 text-xs text-gray-400">
                                    Registration analytics will appear here.
                                </p>
                            </div>
                        )}

                    </div>
                </div>

                {/* UPCOMING EVENTS */}

                <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

                    <div className="flex items-center justify-between border-b border-gray-100 p-5">
                        <div>
                            <div className="flex items-center gap-2">
                                <CalendarDays
                                    size={20}
                                    className="text-indigo-600"
                                />

                                <h2 className="font-bold text-gray-900">
                                    Upcoming Events
                                </h2>
                            </div>

                            <p className="mt-1 text-xs text-gray-500">
                                Your next scheduled events.
                            </p>
                        </div>

                        <Link
                            to="/my-events"
                            className="text-xs font-bold text-indigo-600 transition hover:text-indigo-800"
                        >
                            View All
                        </Link>
                    </div>

                    <div className="space-y-1 p-4">

                        {upcomingEvents.length > 0 ? (
                            upcomingEvents.slice(0, 5).map((event) => (
                                <div
                                    key={event._id}
                                    className="group flex gap-3 rounded-xl p-3 transition hover:bg-indigo-50/60"
                                >
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-100">
                                        <CalendarDays size={20} />
                                    </div>

                                    <div className="min-w-0 flex-1">

                                        <h3 className="truncate text-sm font-bold text-gray-800">
                                            {event.eventName || "Untitled Event"}
                                        </h3>

                                        <div className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                                            <Clock size={12} />

                                            <span>
                                                {formatDate(event.eventDate)}
                                            </span>
                                        </div>

                                        <div className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                                            <Users size={12} />

                                            <span>
                                                {event.totalRegistrations ?? 0} Registrations
                                            </span>
                                        </div>
                                    </div>

                                    <ArrowUpRight
                                        size={16}
                                        className="mt-1 shrink-0 text-gray-300 transition group-hover:text-indigo-600"
                                    />
                                </div>
                            ))
                        ) : (
                            <div className="flex flex-col items-center justify-center py-10 text-center">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 text-gray-400">
                                    <CalendarDays size={26} />
                                </div>

                                <p className="mt-3 text-sm font-semibold text-gray-600">
                                    No Upcoming Events
                                </p>

                                <p className="mt-1 text-xs text-gray-400">
                                    Create an event to get started.
                                </p>

                                <Link
                                    to="/create-event"
                                    className="mt-4 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
                                >
                                    <Plus size={14} />
                                    Create Event
                                </Link>
                            </div>
                        )}

                    </div>
                </div>

            </section>

            {/* ========================================
                RECENT REGISTRATIONS
            ======================================== */}

            <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-5 sm:p-6">

                    <div>
                        <div className="flex items-center gap-2">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                                <Users size={20} />
                            </div>

                            <div>
                                <h2 className="text-lg font-bold text-gray-900">
                                    Recent Registrations
                                </h2>

                                <p className="mt-1 text-xs text-gray-500">
                                    Latest participants registered for your events.
                                </p>
                            </div>
                        </div>
                    </div>

                    <Link
                        to="/registrations"
                        className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-600 transition hover:bg-indigo-100"
                    >
                        View All
                        <ArrowRight size={15} />
                    </Link>

                </div>

                {/* DESKTOP TABLE */}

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
                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 font-bold text-indigo-600">
                                                    {getParticipantName(registration)
                                                        .charAt(0)
                                                        .toUpperCase()}
                                                </div>

                                                <div className="min-w-0">
                                                    <p className="font-semibold text-gray-800">
                                                        {getParticipantName(registration)}
                                                    </p>

                                                    <p className="max-w-[200px] truncate text-xs text-gray-400">
                                                        {getParticipantEmail(registration)}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 text-gray-600">
                                            {getEventName(registration)}
                                        </td>

                                        <td className="px-6 py-4 text-gray-500">
                                            {formatDate(registration.createdAt)}
                                        </td>

                                        <td className="px-6 py-4">
                                            <span
                                                className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${getStatusStyle(registration.status)}`}
                                            >
                                                {registration.status || "Registered"}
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

                {/* MOBILE CARDS */}

                <div className="divide-y divide-gray-100 md:hidden">

                    {recentRegistrations.length > 0 ? (
                        recentRegistrations.map((registration) => (
                            <div
                                key={registration._id}
                                className="flex items-start gap-3 p-4 transition hover:bg-gray-50"
                            >
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo-50 font-bold text-indigo-600">
                                    {getParticipantName(registration)
                                        .charAt(0)
                                        .toUpperCase()}
                                </div>

                                <div className="min-w-0 flex-1">

                                    <div className="flex flex-wrap items-start justify-between gap-2">
                                        <h3 className="break-all text-sm font-bold text-gray-800">
                                            {getParticipantName(registration)}
                                        </h3>

                                        <span
                                            className={`rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize ${getStatusStyle(registration.status)}`}
                                        >
                                            {registration.status || "Registered"}
                                        </span>
                                    </div>

                                    <p className="mt-1 break-all text-xs text-gray-500">
                                        {getParticipantEmail(registration)}
                                    </p>

                                    <div className="mt-3 space-y-1">
                                        <p className="text-xs text-gray-600">
                                            Event: {getEventName(registration)}
                                        </p>

                                        <p className="text-xs text-gray-400">
                                            {formatDate(registration.createdAt)}
                                        </p>
                                    </div>

                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="p-10 text-center">
                            <Users
                                size={28}
                                className="mx-auto text-gray-300"
                            />

                            <p className="mt-3 text-sm text-gray-400">
                                No registrations available.
                            </p>
                        </div>
                    )}

                </div>

            </section>

            {/* ========================================
                QUICK ACTIONS
            ======================================== */}

            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">

                <div className="mb-5">
                    <h2 className="text-lg font-bold text-gray-900">
                        Quick Actions
                    </h2>

                    <p className="mt-1 text-xs text-gray-500">
                        Frequently used organization tools.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                    <Link
                        to="/create-event"
                        className="group flex items-center gap-3 rounded-xl border border-gray-100 p-4 transition hover:border-indigo-200 hover:bg-indigo-50/50"
                    >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                            <Plus size={21} />
                        </div>

                        <div className="min-w-0 flex-1">
                            <h3 className="text-sm font-bold text-gray-800">
                                Create Event
                            </h3>

                            <p className="mt-1 text-xs text-gray-500">
                                Launch a new event
                            </p>
                        </div>

                        <ArrowUpRight
                            size={17}
                            className="text-gray-400 transition group-hover:text-indigo-600"
                        />
                    </Link>

                    <Link
                        to="/my-events"
                        className="group flex items-center gap-3 rounded-xl border border-gray-100 p-4 transition hover:border-blue-200 hover:bg-blue-50/50"
                    >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                            <CalendarDays size={21} />
                        </div>

                        <div className="min-w-0 flex-1">
                            <h3 className="text-sm font-bold text-gray-800">
                                My Events
                            </h3>

                            <p className="mt-1 text-xs text-gray-500">
                                Manage your events
                            </p>
                        </div>

                        <ArrowUpRight
                            size={17}
                            className="text-gray-400 transition group-hover:text-blue-600"
                        />
                    </Link>

                    <Link
                        to="/registrations"
                        className="group flex items-center gap-3 rounded-xl border border-gray-100 p-4 transition hover:border-orange-200 hover:bg-orange-50/50"
                    >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                            <Users size={21} />
                        </div>

                        <div className="min-w-0 flex-1">
                            <h3 className="text-sm font-bold text-gray-800">
                                Registrations
                            </h3>

                            <p className="mt-1 text-xs text-gray-500">
                                View participants
                            </p>
                        </div>

                        <ArrowUpRight
                            size={17}
                            className="text-gray-400 transition group-hover:text-orange-600"
                        />
                    </Link>

                </div>
            </section>

            {/* ========================================
                FOOTER
            ======================================== */}

            <div className="flex flex-col items-center justify-between gap-2 border-t border-gray-100 pt-5 text-center sm:flex-row sm:text-left">

                <p className="text-xs text-gray-400">
                    Event Management System · Organization Workspace
                </p>

                <div className="flex items-center gap-2 text-xs font-medium text-emerald-600">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Workspace Connected
                </div>

            </div>

        </div>
    );
};

export default Dashboard;