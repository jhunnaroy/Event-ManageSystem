import { useEffect, useMemo, useState } from "react";

import {
    Search,
    Users,
    Mail,
    Phone,
    CheckCircle,
    Clock,
} from "lucide-react";

import registrationService from "../../services/registrationService.js";

const Attendees = () => {
    const [attendees, setAttendees] = useState([]);

    const [search, setSearch] = useState("");
    const [selectedEvent, setSelectedEvent] = useState("");
    const [events, setEvents] = useState([]);

    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState(null);

    useEffect(() => {
        fetchAttendees();
    }, []);

    const fetchAttendees = async () => {
        try {
            setLoading(true);

            const response =
                await registrationService.getAttendees();

            const list = Array.isArray(response?.attendees)
                ? response.attendees
                : [];

            setAttendees(list);

            const uniqueEvents = [
                ...new Map(
                    list
                        .filter((item) => item.eventId?._id)
                        .map((item) => [
                            item.eventId._id,
                            item.eventId,
                        ])
                ).values(),
            ];

            setEvents(uniqueEvents);

        } catch (error) {
            console.error("Attendee loading error:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCheckIn = async (registrationId, checkedIn) => {
        try {
            setUpdatingId(registrationId);

            if (checkedIn) {
                await registrationService.checkOut(registrationId);
            } else {
                await registrationService.checkIn(registrationId);
            }

            await fetchAttendees();

        } catch (error) {
            alert(error.message || "Unable to update attendance.");
        } finally {
            setUpdatingId(null);
        }
    };

    const filteredAttendees = useMemo(() => {
        return attendees.filter((person) => {

            const name = person.participantName || "";
            const email = person.participantEmail || "";
            const registrationId = person.registrationId || "";

            const matchesEvent =
                !selectedEvent ||
                person.eventId?._id === selectedEvent;

            const searchValue = search.toLowerCase();

            const matchesSearch =
                name.toLowerCase().includes(searchValue) ||
                email.toLowerCase().includes(searchValue) ||
                registrationId.toLowerCase().includes(searchValue);

            return matchesEvent && matchesSearch;
        });
    }, [attendees, search, selectedEvent]);

    const checkedInCount = attendees.filter(
        (person) => person.attendanceStatus === "checked_in"
    ).length;

    const notCheckedInCount = attendees.length - checkedInCount;

    return (
        <div className="space-y-6">

            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Attendees
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Manage participant attendance and event check-ins.
                </p>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                <StatCard
                    title="Total Participants"
                    value={attendees.length}
                    icon={Users}
                />

                <StatCard
                    title="Checked In"
                    value={checkedInCount}
                    icon={CheckCircle}
                />

                <StatCard
                    title="Not Checked In"
                    value={notCheckedInCount}
                    icon={Clock}
                />

            </div>

            {/* Filters */}
            <div className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm md:flex-row">

                <select
                    value={selectedEvent}
                    onChange={(e) => setSelectedEvent(e.target.value)}
                    className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                >
                    <option value="">All Events</option>

                    {events.map((event) => (
                        <option key={event._id} value={event._id}>
                            {event.eventName}
                        </option>
                    ))}

                </select>

                <div className="relative flex-1">

                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search attendees..."
                        className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
                    />

                </div>

            </div>

            {/* Attendees */}
            {loading ? (
                <div className="py-16 text-center text-gray-500">
                    Loading attendees...
                </div>
            ) : filteredAttendees.length === 0 ? (
                <div className="rounded-2xl bg-white py-16 text-center shadow-sm">

                    <Users
                        size={40}
                        className="mx-auto text-gray-300"
                    />

                    <p className="mt-3 text-sm text-gray-500">
                        No attendees found.
                    </p>

                </div>
            ) : (

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

                    {filteredAttendees.map((person) => {

                        const checkedIn =
                            person.attendanceStatus === "checked_in";

                        return (

                            <div
                                key={person._id}
                                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md"
                            >

                                <div className="flex items-center gap-3">

                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
                                        {person.participantName
                                            ?.charAt(0)
                                            .toUpperCase() || "P"}
                                    </div>

                                    <div className="min-w-0">

                                        <h3 className="truncate font-bold text-gray-900">
                                            {person.participantName}
                                        </h3>

                                        <p className="text-xs text-gray-500">
                                            {person.registrationId}
                                        </p>

                                    </div>

                                </div>

                                <div className="mt-5 space-y-3 border-t border-gray-100 pt-4">

                                    <p className="flex items-center gap-2 break-all text-sm text-gray-500">
                                        <Mail size={16} />
                                        {person.participantEmail}
                                    </p>

                                    <p className="flex items-center gap-2 text-sm text-gray-500">
                                        <Phone size={16} />
                                        {person.participantPhone || "No phone"}
                                    </p>

                                    <p className="text-sm text-gray-500">
                                        Event:{" "}
                                        <span className="font-medium text-gray-800">
                                            {person.eventId?.eventName || "Event"}
                                        </span>
                                    </p>

                                </div>

                                <div className="mt-5 border-t border-gray-100 pt-4">

                                    <div className="mb-3 flex items-center justify-between">

                                        <span className="text-sm font-medium text-gray-600">
                                            Attendance
                                        </span>

                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                checkedIn
                                                    ? "bg-green-50 text-green-600"
                                                    : "bg-yellow-50 text-yellow-600"
                                            }`}
                                        >
                                            {checkedIn
                                                ? "Checked In"
                                                : "Not Checked In"}
                                        </span>

                                    </div>

                                    <button
                                        disabled={updatingId === person._id}
                                        onClick={() =>
                                            handleCheckIn(
                                                person._id,
                                                checkedIn
                                            )
                                        }
                                        className={`w-full rounded-xl px-4 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50 ${
                                            checkedIn
                                                ? "bg-gray-600 hover:bg-gray-700"
                                                : "bg-indigo-600 hover:bg-indigo-700"
                                        }`}
                                    >
                                        {updatingId === person._id
                                            ? "Updating..."
                                            : checkedIn
                                                ? "Undo Check In"
                                                : "Check In"}
                                    </button>

                                </div>

                            </div>

                        );
                    })}

                </div>

            )}

        </div>
    );
};

const StatCard = ({ title, value, icon: Icon }) => (
    <div className="rounded-2xl bg-white p-5 shadow-sm">

        <div className="flex items-center justify-between">

            <p className="text-sm text-gray-500">
                {title}
            </p>

            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <Icon size={21} />
            </div>

        </div>

        <h2 className="mt-4 text-3xl font-bold text-gray-900">
            {value}
        </h2>

    </div>
);

export default Attendees;