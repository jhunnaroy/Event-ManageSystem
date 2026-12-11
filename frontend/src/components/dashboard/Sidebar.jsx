import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    CalendarDays,
    PlusCircle,
    Users,
    ClipboardList,
    BarChart3,
    Settings,
    X,
    Ticket,
} from "lucide-react";

const navigation = [
    {
        name: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        name: "My Events",
        path: "/my-events",
        icon: CalendarDays,
    },
    {
        name: "Create Event",
        path: "/create-event",
        icon: PlusCircle,
    },
    {
        name: "Registrations",
        path: "/registrations",
        icon: ClipboardList,
    },
    {
        name: "Attendees",
        path: "/attendees",
        icon: Users,
    },
    {
        name: "Analytics",
        path: "/analytics",
        icon: BarChart3,
    },
];

const Sidebar = ({ isOpen, onClose }) => {
    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    onClick={onClose}
                    className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
                    fixed left-0 top-0 z-50 flex h-screen w-72
                    flex-col border-r border-gray-200 bg-white
                    transition-transform duration-300
                    lg:sticky lg:top-0 lg:z-30 lg:translate-x-0
                    ${isOpen ? "translate-x-0" : "-translate-x-full"}
                `}
            >
                {/* Logo */}
                <div className="flex h-20 items-center justify-between border-b border-gray-100 px-6">
                    <NavLink
                        to="/dashboard"
                        onClick={onClose}
                        className="flex items-center gap-3"
                    >
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white">
                            <Ticket size={25} />
                        </div>

                        <div>
                            <h1 className="text-xl font-bold text-gray-900">
                                Eventify
                            </h1>
                            <p className="text-xs text-gray-500">
                                Event Management
                            </p>
                        </div>
                    </NavLink>

                    {/* Mobile Close Button */}
                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
                        aria-label="Close sidebar"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* Navigation */}
                <div className="flex-1 overflow-y-auto px-4 py-6">
                    <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Main Menu
                    </p>

                    <nav className="space-y-2">
                        {navigation.map((item) => {
                            const Icon = item.icon;

                            return (
                                <NavLink
                                    key={item.name}
                                    to={item.path}
                                    end={item.path === "/dashboard"}
                                    onClick={onClose}
                                    className={({ isActive }) =>
                                        `group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                                            isActive
                                                ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                                                : "text-gray-600 hover:bg-indigo-50 hover:text-indigo-600"
                                        }`
                                    }
                                >
                                    <Icon size={20} />

                                    <span>{item.name}</span>
                                </NavLink>
                            );
                        })}
                    </nav>

                    {/* Settings */}
                    <div className="mt-10">
                        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                            Preferences
                        </p>

                        <NavLink
                            to="/organization-profile"
                            onClick={onClose}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                                    isActive
                                        ? "bg-indigo-600 text-white"
                                        : "text-gray-600 hover:bg-indigo-50 hover:text-indigo-600"
                                }`
                            }
                        >
                            <Settings size={20} />
                            <span>Organization Profile</span>
                        </NavLink>
                    </div>
                </div>

                {/* Bottom Card */}
                <div className="border-t border-gray-100 p-4">
                    <div className="rounded-xl bg-indigo-50 p-4">
                        <h3 className="text-sm font-semibold text-indigo-900">
                            Need Help?
                        </h3>

                        <p className="mt-1 text-xs leading-5 text-indigo-700">
                            Have questions about managing your events?
                        </p>

                        <a
                            href="mailto:support@example.com"
                            className="mt-3 inline-block text-xs font-semibold text-indigo-600 hover:underline"
                        >
                            Contact Support →
                        </a>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;