import { useMemo, useState } from "react";
import {
    Search,
    CalendarDays,
    Eye,
    Trash2,
    Filter,
} from "lucide-react";

const initialEvents = [
    {
        id: 1,
        name: "Tech Summit 2026",
        organization: "Tech Community",
        date: "2026-12-15",
        registrations: 250,
        status: "Published",
    },
    {
        id: 2,
        name: "Startup Conference",
        organization: "Startup India",
        date: "2026-12-20",
        registrations: 180,
        status: "Published",
    },
    {
        id: 3,
        name: "AI Innovation Day",
        organization: "AI Society",
        date: "2026-12-25",
        registrations: 90,
        status: "Pending",
    },
    {
        id: 4,
        name: "Developer Meetup",
        organization: "Dev Network",
        date: "2026-12-28",
        registrations: 120,
        status: "Draft",
    },
];

const ManageEvents = () => {
    const [events, setEvents] = useState(initialEvents);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");

    const filteredEvents = useMemo(() => {
        return events.filter((event) => {
            const matchesSearch =
                event.name.toLowerCase().includes(search.toLowerCase()) ||
                event.organization.toLowerCase().includes(search.toLowerCase());

            const matchesStatus =
                status === "All" || event.status === status;

            return matchesSearch && matchesStatus;
        });
    }, [events, search, status]);

    const deleteEvent = (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to remove this event from the list?"
        );

        if (!confirmed) return;

        setEvents((previous) =>
            previous.filter((event) => event.id !== id)
        );
    };

    const changeStatus = (id, newStatus) => {
        setEvents((previous) =>
            previous.map((event) =>
                event.id === id
                    ? { ...event, status: newStatus }
                    : event
            )
        );
    };

    return (
        <div className="space-y-6">

            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Manage Events
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Monitor and manage all platform events.
                </p>
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4 sm:flex-row">
                <div className="relative flex-1">
                    <Search
                        size={19}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        type="text"
                        placeholder="Search events or organizations..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                </div>

                <div className="relative">
                    <Filter
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-8 text-sm outline-none focus:border-indigo-500 sm:w-44"
                    >
                        <option value="All">All Status</option>
                        <option value="Published">Published</option>
                        <option value="Pending">Pending</option>
                        <option value="Draft">Draft</option>
                    </select>
                </div>
            </div>

            {/* Events Table */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <div className="flex items-center justify-between border-b border-gray-100 p-5">
                    <div>
                        <h2 className="font-bold text-gray-900">
                            All Events
                        </h2>
                        <p className="mt-1 text-xs text-gray-500">
                            {filteredEvents.length} events found
                        </p>
                    </div>

                    <CalendarDays className="text-indigo-600" />
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[750px] text-left text-sm">
                        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                            <tr>
                                <th className="px-5 py-4">Event Name</th>
                                <th className="px-5 py-4">Organization</th>
                                <th className="px-5 py-4">Date</th>
                                <th className="px-5 py-4">Registrations</th>
                                <th className="px-5 py-4">Status</th>
                                <th className="px-5 py-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {filteredEvents.map((event) => (
                                <tr key={event.id} className="hover:bg-gray-50">
                                    <td className="px-5 py-4 font-semibold text-gray-800">
                                        {event.name}
                                    </td>

                                    <td className="px-5 py-4 text-gray-500">
                                        {event.organization}
                                    </td>

                                    <td className="px-5 py-4 text-gray-500">
                                        {new Date(event.date).toLocaleDateString()}
                                    </td>

                                    <td className="px-5 py-4 text-gray-700">
                                        {event.registrations}
                                    </td>

                                    <td className="px-5 py-4">
                                        <select
                                            value={event.status}
                                            onChange={(e) =>
                                                changeStatus(event.id, e.target.value)
                                            }
                                            className="rounded-full border-0 bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700 outline-none"
                                        >
                                            <option>Published</option>
                                            <option>Pending</option>
                                            <option>Draft</option>
                                        </select>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <button
                                                title="View event"
                                                className="text-indigo-600 hover:text-indigo-800"
                                            >
                                                <Eye size={18} />
                                            </button>

                                            <button
                                                onClick={() => deleteEvent(event.id)}
                                                title="Delete event"
                                                className="text-red-500 hover:text-red-700"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {filteredEvents.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="px-5 py-12 text-center text-gray-500">
                                        No events found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ManageEvents;