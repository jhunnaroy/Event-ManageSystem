import {
    CalendarDays,
    Users,
    TrendingUp,
    Ticket,
} from "lucide-react";

const iconMap = {
    calendar: CalendarDays,
    users: Users,
    trending: TrendingUp,
    ticket: Ticket,
};

const colorMap = {
    indigo: {
        bg: "bg-indigo-100",
        text: "text-indigo-600",
        ring: "group-hover:ring-indigo-100",
    },
    blue: {
        bg: "bg-blue-100",
        text: "text-blue-600",
        ring: "group-hover:ring-blue-100",
    },
    green: {
        bg: "bg-green-100",
        text: "text-green-600",
        ring: "group-hover:ring-green-100",
    },
    orange: {
        bg: "bg-orange-100",
        text: "text-orange-600",
        ring: "group-hover:ring-orange-100",
    },
    purple: {
        bg: "bg-purple-100",
        text: "text-purple-600",
        ring: "group-hover:ring-purple-100",
    },
};

const StatCard = ({
    title,
    value = 0,
    icon = "calendar",
    color = "indigo",
    change,
    subtitle,
}) => {
    const Icon = iconMap[icon] || CalendarDays;

    const selectedColor = colorMap[color] || colorMap.indigo;

    return (
        <div className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6">
            {/* Top Section */}
            <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500">
                    {title}
                </p>

                <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${selectedColor.bg} ${selectedColor.text} ring-4 ring-transparent transition-all ${selectedColor.ring}`}
                >
                    <Icon size={23} />
                </div>
            </div>

            {/* Value */}
            <div className="mt-5">
                <h3 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                    {value}
                </h3>

                {subtitle && (
                    <p className="mt-2 text-xs text-gray-500">
                        {subtitle}
                    </p>
                )}

                {change && (
                    <div className="mt-3 flex items-center gap-2">
                        <span
                            className={`rounded-full px-2 py-1 text-xs font-semibold ${
                                change.type === "down"
                                    ? "bg-red-50 text-red-600"
                                    : "bg-green-50 text-green-600"
                            }`}
                        >
                            {change.type === "down" ? "↓" : "↑"}{" "}
                            {change.value}
                        </span>

                        <span className="text-xs text-gray-400">
                            vs last month
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StatCard;