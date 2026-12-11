import { useCallback, useEffect, useMemo, useState } from "react";

import {
    AreaChart,
    Area,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

import {
    CalendarDays,
    Users,
    Ticket,
    RefreshCw,
    TrendingUp,
    ChartNoAxesCombined,
    CalendarCheck,
    AlertCircle,
} from "lucide-react";

import eventService from "../../services/eventService.js";

const MONTHS = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const formatNumber = (value) =>
    new Intl.NumberFormat("en-IN").format(Number(value) || 0);

const getDashboardData = (response) => {
    let result =
        response?.data?.data ||
        response?.data?.dashboard ||
        response?.dashboard ||
        response?.data ||
        response;

    // Handle nested dashboard responses.
    if (result?.dashboard) {
        result = result.dashboard;
    }

    return result || {};
};

const getRegistrationDate = (registration) => {
    return (
        registration?.createdAt ||
        registration?.registrationDate ||
        registration?.date ||
        null
    );
};

const getEventName = (event) => {
    return (
        event?.eventName ||
        event?.name ||
        event?.title ||
        "Untitled Event"
    );
};

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;

    return (
        <div className="rounded-xl border border-gray-100 bg-white px-4 py-3 shadow-xl">
            <p className="mb-1 text-xs font-medium text-gray-500">
                {label}
            </p>

            <p className="text-lg font-bold text-indigo-600">
                {formatNumber(payload[0].value)}
            </p>

            <p className="text-xs text-gray-400">
                Registrations
            </p>
        </div>
    );
};

const Analytics = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");

    const fetchAnalytics = useCallback(async (isRefresh = false) => {
        try {
            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            setError("");

            const response = await eventService.getDashboard();
            const dashboard = getDashboardData(response);

            if (!dashboard || typeof dashboard !== "object") {
                throw new Error("Invalid analytics response.");
            }

            setData(dashboard);
        } catch (err) {
            console.error("Analytics error:", err);

            setError(
                err?.message ||
                "Unable to load analytics. Please try again."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchAnalytics();
    }, [fetchAnalytics]);

    // Extract dashboard statistics.
    const overview = useMemo(() => {
        return data?.overview || data?.stats || data || {};
    }, [data]);

    // Actual registrations received from backend.
    const registrations = useMemo(() => {
        return Array.isArray(data?.recentRegistrations)
            ? data.recentRegistrations
            : Array.isArray(data?.registrations)
                ? data.registrations
                : [];
    }, [data]);

    // Actual events received from backend.
    const events = useMemo(() => {
        return Array.isArray(data?.eventPerformance)
            ? data.eventPerformance
            : Array.isArray(data?.upcomingEvents)
                ? data.upcomingEvents
                : Array.isArray(data?.events)
                    ? data.events
                    : [];
    }, [data]);

    // Generate monthly registration chart.
    // Prefer backend-provided monthly analytics.
    const registrationChart = useMemo(() => {
        const backendChart =
            data?.registrationChart ||
            data?.eventRegistrationStats;

        if (Array.isArray(backendChart) && backendChart.length > 0) {
            return backendChart.map((item) => ({
                month: item.month || item.label || "Unknown",
                registrations: Number(
                    item.registrations ??
                    item.totalRegistrations ??
                    item.count ??
                    0
                ),
            }));
        }

        // Fallback: calculate from actual registration records.
        // This represents only the registrations returned by the API.
        const monthlyData = {};

        registrations.forEach((registration) => {
            const dateValue = getRegistrationDate(registration);
            if (!dateValue) return;

            const date = new Date(dateValue);

            if (Number.isNaN(date.getTime())) return;

            const key = `${date.getFullYear()}-${date.getMonth()}`;

            if (!monthlyData[key]) {
                monthlyData[key] = {
                    month: MONTHS[date.getMonth()],
                    registrations: 0,
                    year: date.getFullYear(),
                    monthIndex: date.getMonth(),
                };
            }

            monthlyData[key].registrations += 1;
        });

        return Object.values(monthlyData)
            .sort((a, b) => {
                return (
                    a.year - b.year ||
                    a.monthIndex - b.monthIndex
                );
            })
            .map(({ month, registrations: count }) => ({
                month,
                registrations: count,
            }));
    }, [data, registrations]);

    // Generate event performance from real event records.
    const eventChart = useMemo(() => {
        return events
            .map((event) => ({
                name: getEventName(event),
                registrations: Number(
                    event?.totalRegistrations ??
                    event?.registrationCount ??
                    event?.registrationsCount ??
                    (typeof event?.registrations === "number"
                        ? event.registrations
                        : 0)
                ),
            }))
            .filter((event) => event.name);
    }, [events]);

    const cards = [
        {
            title: "Total Events",
            value: overview.totalEvents,
            icon: CalendarDays,
            description: "Events created",
            iconStyle: "bg-blue-50 text-blue-600",
        },
        {
            title: "Total Registrations",
            value: overview.totalRegistrations,
            icon: Users,
            description: "Participants registered",
            iconStyle: "bg-violet-50 text-violet-600",
        },
        {
            title: "Active Events",
            value: overview.activeEvents,
            icon: Ticket,
            description: "Currently active events",
            iconStyle: "bg-emerald-50 text-emerald-600",
        },
        {
            title: "Upcoming Events",
            value: overview.upcomingEventsCount ??
                (Array.isArray(data?.upcomingEvents)
                    ? data.upcomingEvents.length
                    : 0),
            icon: CalendarCheck,
            description: "Events coming soon",
            iconStyle: "bg-orange-50 text-orange-600",
        },
    ];

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <div className="text-center">
                    <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />

                    <p className="mt-4 text-sm font-medium text-gray-500">
                        Loading your analytics...
                    </p>
                </div>
            </div>
        );
    }

    if (error && !data) {
        return (
            <div className="flex min-h-[50vh] items-center justify-center px-4">
                <div className="max-w-md rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
                    <AlertCircle className="mx-auto text-red-500" size={42} />

                    <h2 className="mt-4 text-lg font-bold text-gray-900">
                        Analytics unavailable
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        {error}
                    </p>

                    <button
                        onClick={() => fetchAnalytics()}
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
                    >
                        <RefreshCw size={16} />
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-w-0 space-y-7 pb-8">

            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex items-center gap-2">
                        <div className="rounded-xl bg-indigo-100 p-2 text-indigo-600">
                            <ChartNoAxesCombined size={22} />
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                            Analytics
                        </h1>
                    </div>

                    <p className="mt-2 text-sm text-gray-500 sm:text-base">
                        Track registrations and understand your event performance.
                    </p>
                </div>

                <button
                    onClick={() => fetchAnalytics(true)}
                    disabled={refreshing}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                    <RefreshCw
                        size={16}
                        className={refreshing ? "animate-spin" : ""}
                    />
                    {refreshing ? "Refreshing..." : "Refresh"}
                </button>
            </div>

            {error && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
                    <span>{error}</span>

                    <button
                        onClick={() => fetchAnalytics(true)}
                        className="shrink-0 font-semibold underline"
                    >
                        Retry
                    </button>
                </div>
            )}

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {cards.map((card) => {
                    const Icon = card.icon;

                    return (
                        <div
                            key={card.title}
                            className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6"
                        >
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-500">
                                        {card.title}
                                    </p>

                                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
                                        {formatNumber(card.value)}
                                    </h2>
                                </div>

                                <div className={`rounded-2xl p-3 ${card.iconStyle} transition group-hover:scale-110`}>
                                    <Icon size={23} />
                                </div>
                            </div>

                            <p className="mt-4 text-xs text-gray-400">
                                {card.description}
                            </p>
                        </div>
                    );
                })}
            </div>

            {/* Registration Trends */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-lg font-bold text-gray-900">
                            Registration Trends
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Monthly participant registration activity.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 text-sm font-medium text-indigo-600">
                        <span className="h-2.5 w-2.5 rounded-full bg-indigo-600" />
                        Registrations
                    </div>
                </div>

                <div className="mt-6 h-64 min-w-0 sm:h-80">
                    {registrationChart.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart
                                data={registrationChart}
                                margin={{
                                    top: 10,
                                    right: 10,
                                    left: -20,
                                    bottom: 0,
                                }}
                            >
                                <defs>
                                    <linearGradient
                                        id="registrationGradient"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="0%"
                                            stopColor="#6366F1"
                                            stopOpacity={0.3}
                                        />

                                        <stop
                                            offset="95%"
                                            stopColor="#6366F1"
                                            stopOpacity={0.02}
                                        />
                                    </linearGradient>
                                </defs>

                                <CartesianGrid
                                    strokeDasharray="4 4"
                                    vertical={false}
                                    stroke="#E5E7EB"
                                />

                                <XAxis
                                    dataKey="month"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                                    dy={10}
                                />

                                <YAxis
                                    allowDecimals={false}
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                                />

                                <Tooltip content={<CustomTooltip />} />

                                <Area
                                    type="monotone"
                                    dataKey="registrations"
                                    stroke="#4F46E5"
                                    fill="url(#registrationGradient)"
                                    strokeWidth={3}
                                    activeDot={{
                                        r: 6,
                                        strokeWidth: 3,
                                        stroke: "#fff",
                                    }}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="flex h-full flex-col items-center justify-center rounded-xl bg-gray-50 px-4 text-center">
                            <TrendingUp size={35} className="text-gray-300" />

                            <p className="mt-3 text-sm font-semibold text-gray-700">
                                No registration trends available
                            </p>

                            <p className="mt-1 max-w-sm text-xs text-gray-400">
                                Monthly analytics will appear when your backend provides chart data or registration records.
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Event Performance */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                <div>
                    <h2 className="text-lg font-bold text-gray-900">
                        Event Performance
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Compare participant registrations across your events.
                    </p>
                </div>

                <div className="mt-6 h-72 min-w-0 sm:h-80">
                    {eventChart.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={eventChart}
                                margin={{
                                    top: 10,
                                    right: 10,
                                    left: -20,
                                    bottom: 5,
                                }}
                            >
                                <CartesianGrid
                                    strokeDasharray="4 4"
                                    vertical={false}
                                    stroke="#E5E7EB"
                                />

                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: "#9CA3AF", fontSize: 11 }}
                                    interval={0}
                                    angle={-15}
                                    textAnchor="end"
                                    height={65}
                                />

                                <YAxis
                                    allowDecimals={false}
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                                />

                                <Tooltip content={<CustomTooltip />} />

                                <Bar
                                    dataKey="registrations"
                                    fill="#6366F1"
                                    radius={[7, 7, 0, 0]}
                                    maxBarSize={55}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="flex h-full flex-col items-center justify-center rounded-xl bg-gray-50 px-4 text-center">
                            <CalendarDays size={35} className="text-gray-300" />

                            <p className="mt-3 text-sm font-semibold text-gray-700">
                                No event performance data
                            </p>

                            <p className="mt-1 max-w-sm text-xs text-gray-400">
                                Event-wise registration counts will appear when your backend returns event performance data.
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Event Performance Summary */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-5">
                    <h2 className="text-lg font-bold text-gray-900">
                        Event Summary
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Registration overview for available events.
                    </p>
                </div>

                {eventChart.length > 0 ? (
                    <div className="space-y-5">
                        {eventChart.map((event, index) => {
                            const maxRegistrations = Math.max(
                                ...eventChart.map((item) => item.registrations),
                                1
                            );

                            const percentage = Math.round(
                                (event.registrations / maxRegistrations) * 100
                            );

                            return (
                                <div key={`${event.name}-${index}`}>
                                    <div className="mb-2 flex items-center justify-between gap-3">
                                        <p className="truncate text-sm font-medium text-gray-700">
                                            {event.name}
                                        </p>

                                        <span className="shrink-0 text-sm font-bold text-gray-900">
                                            {formatNumber(event.registrations)}
                                        </span>
                                    </div>

                                    <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
                                        <div
                                            className="h-full rounded-full bg-indigo-600 transition-all duration-500"
                                            style={{ width: `${percentage}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <p className="py-8 text-center text-sm text-gray-400">
                        Event summary will appear when event data is available.
                    </p>
                )}
            </div>
        </div>
    );
};

export default Analytics;