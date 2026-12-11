import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { ArrowLeft, Save } from "lucide-react";
import eventService from "../../services/eventService.js";

const EditEvent = () => {
    const { eventId } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [form, setForm] = useState({
        name: "",
        description: "",
        category: "",
        date: "",
        time: "",
        venue: "",
        eventType: "offline",
        organizer: "",
        contactEmail: "",
        contactPhone: "",
    });

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const response = await eventService.getEvent(eventId);

                const event =
                    response.event ||
                    response.data?.event ||
                    response.data;

                setForm({
                    name: event.name || "",
                    description: event.description || "",
                    category: event.category || "",
                    date: event.date
                        ? new Date(event.date).toISOString().split("T")[0]
                        : "",
                    time: event.time || "",
                    venue: event.venue || "",
                    eventType: event.eventType || "offline",
                    organizer: event.organizer || "",
                    contactEmail: event.contactEmail || "",
                    contactPhone: event.contactPhone || "",
                });
            } catch (error) {
                alert(error.message || "Unable to load event");
            } finally {
                setLoading(false);
            }
        };

        fetchEvent();
    }, [eventId]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);

        try {
            await eventService.updateEvent(eventId, form);

            alert("Event updated successfully!");
            navigate("/my-events");
        } catch (error) {
            alert(error.message || "Unable to update event");
        } finally {
            setSaving(false);
        }
    };

    const inputClass =
        "w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

    if (loading) {
        return <div className="py-20 text-center">Loading event...</div>;
    }

    return (
        <div className="mx-auto max-w-4xl space-y-6">

            <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600"
            >
                <ArrowLeft size={18} />
                Back
            </button>

            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Edit Event
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Update your event information.
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-5 rounded-2xl bg-white p-5 shadow-sm sm:p-8"
            >
                {[
                    ["name", "Event Name"],
                    ["category", "Category"],
                    ["date", "Event Date"],
                    ["time", "Event Time"],
                    ["venue", "Venue"],
                    ["organizer", "Organizer"],
                    ["contactEmail", "Contact Email"],
                    ["contactPhone", "Contact Phone"],
                ].map(([name, label]) => (
                    <div key={name}>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            {label}
                        </label>

                        <input
                            required={name === "name"}
                            type={
                                name === "date"
                                    ? "date"
                                    : name === "time"
                                    ? "time"
                                    : name === "contactEmail"
                                    ? "email"
                                    : "text"
                            }
                            name={name}
                            value={form[name]}
                            onChange={handleChange}
                            className={inputClass}
                        />
                    </div>
                ))}

                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Event Type
                    </label>

                    <select
                        name="eventType"
                        value={form.eventType}
                        onChange={handleChange}
                        className={inputClass}
                    >
                        <option value="offline">Offline</option>
                        <option value="online">Online</option>
                        <option value="hybrid">Hybrid</option>
                    </select>
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Description
                    </label>

                    <textarea
                        rows="5"
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        className={inputClass}
                    />
                </div>

                <button
                    disabled={saving}
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60 sm:w-auto"
                >
                    <Save size={18} />
                    {saving ? "Saving..." : "Update Event"}
                </button>
            </form>
        </div>
    );
};

export default EditEvent;