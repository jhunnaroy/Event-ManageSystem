import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    Upload,
    CalendarDays,
    MapPin,
    Clock,
    Users,
    User,
    Mail,
    Phone,
    FileText,
} from "lucide-react";

import eventService from "../../services/eventService.js";

const CreateEvent = () => {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [banner, setBanner] = useState(null);
    const [bannerPreview, setBannerPreview] = useState("");

    const [form, setForm] = useState({
        eventName: "",
        description: "",
        category: "",
        eventDate: "",
        startTime: "",
        endTime: "",
        venue: "",
        location: "",
        eventType: "offline",
        organizerName: "",
        contactEmail: "",
        contactPhone: "",
        maxCapacity: "100",
    });

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Handle banner upload
    const handleBannerChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("Banner image must be smaller than 5MB.");
            return;
        }

        setBanner(file);

        setBannerPreview(URL.createObjectURL(file));
    };

    // Submit event
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (form.endTime <= form.startTime) {
            alert("End time must be later than start time.");
            return;
        }

        if (Number(form.maxCapacity) <= 0) {
            alert("Maximum capacity must be greater than zero.");
            return;
        }

        setLoading(true);

        try {
            const formData = new FormData();

            Object.entries(form).forEach(([key, value]) => {
                formData.append(key, value);
            });

            if (banner) {
                formData.append("banner", banner);
            }

            await eventService.createEvent(formData);

            alert("Event created successfully!");

            navigate("/my-events");
        } catch (error) {
            console.error("Create event error:", error);

            alert(error.message || "Failed to create event.");
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

    const labelClass =
        "mb-2 block text-sm font-semibold text-gray-700";

    return (
        <div className="mx-auto max-w-5xl space-y-6 pb-10">

            {/* Back Button */}
            <button
                type="button"
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-indigo-600"
            >
                <ArrowLeft size={18} />
                Back
            </button>

            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                    Create New Event
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Fill in the details below to create your event.
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-8 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8"
            >

                {/* Basic Information */}
                <section>
                    <div className="mb-6 flex items-center gap-3">
                        <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                            <FileText size={22} />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-gray-900">
                                Basic Information
                            </h2>
                            <p className="text-xs text-gray-500">
                                Enter the basic details of your event.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-5">

                        <div>
                            <label className={labelClass}>
                                Event Name *
                            </label>

                            <input
                                type="text"
                                name="eventName"
                                value={form.eventName}
                                onChange={handleChange}
                                placeholder="e.g. Tech Innovation Summit 2026"
                                className={inputClass}
                                minLength={3}
                                required
                            />
                        </div>

                        <div>
                            <label className={labelClass}>
                                Event Description *
                            </label>

                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                rows={5}
                                placeholder="Describe your event..."
                                className={inputClass}
                                minLength={10}
                                required
                            />
                        </div>

                        <div>
                            <label className={labelClass}>
                                Event Category *
                            </label>

                            <select
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                                className={inputClass}
                                required
                            >
                                <option value="">
                                    Select category
                                </option>
                                <option value="Technology">Technology</option>
                                <option value="Education">Education</option>
                                <option value="Business">Business</option>
                                <option value="Music">Music</option>
                                <option value="Sports">Sports</option>
                                <option value="Workshop">Workshop</option>
                                <option value="Conference">Conference</option>
                                <option value="Networking">Networking</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                    </div>
                </section>

                {/* Date and Time */}
                <section className="border-t border-gray-100 pt-7">

                    <div className="mb-6 flex items-center gap-3">
                        <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                            <CalendarDays size={22} />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-gray-900">
                                Date & Time
                            </h2>
                            <p className="text-xs text-gray-500">
                                Select when your event will take place.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                        <div>
                            <label className={labelClass}>
                                Event Date *
                            </label>

                            <input
                                type="date"
                                name="eventDate"
                                value={form.eventDate}
                                onChange={handleChange}
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className={labelClass}>
                                Start Time *
                            </label>

                            <input
                                type="time"
                                name="startTime"
                                value={form.startTime}
                                onChange={handleChange}
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className={labelClass}>
                                End Time *
                            </label>

                            <input
                                type="time"
                                name="endTime"
                                value={form.endTime}
                                onChange={handleChange}
                                className={inputClass}
                                required
                            />
                        </div>

                    </div>
                </section>

                {/* Location */}
                <section className="border-t border-gray-100 pt-7">

                    <div className="mb-6 flex items-center gap-3">
                        <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                            <MapPin size={22} />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-gray-900">
                                Event Location
                            </h2>
                            <p className="text-xs text-gray-500">
                                Add the event type and location details.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                        <div>
                            <label className={labelClass}>
                                Event Type *
                            </label>

                            <select
                                name="eventType"
                                value={form.eventType}
                                onChange={handleChange}
                                className={inputClass}
                                required
                            >
                                <option value="offline">Offline</option>
                                <option value="online">Online</option>
                                <option value="hybrid">Hybrid</option>
                            </select>
                        </div>

                        <div>
                            <label className={labelClass}>
                                Venue *
                            </label>

                            <input
                                type="text"
                                name="venue"
                                value={form.venue}
                                onChange={handleChange}
                                placeholder="e.g. JIET College"
                                className={inputClass}
                                required
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label className={labelClass}>
                                Location / Address *
                            </label>

                            <input
                                type="text"
                                name="location"
                                value={form.location}
                                onChange={handleChange}
                                placeholder="e.g. Jodhpur, Rajasthan, India"
                                className={inputClass}
                                required
                            />
                        </div>

                    </div>
                </section>

                {/* Organizer Information */}
                <section className="border-t border-gray-100 pt-7">

                    <div className="mb-6 flex items-center gap-3">
                        <div className="rounded-xl bg-green-50 p-3 text-green-600">
                            <User size={22} />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-gray-900">
                                Organizer Details
                            </h2>
                            <p className="text-xs text-gray-500">
                                Add contact information for participants.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                        <div>
                            <label className={labelClass}>
                                Organizer Name
                            </label>

                            <div className="relative">
                                <User
                                    size={17}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    type="text"
                                    name="organizerName"
                                    value={form.organizerName}
                                    onChange={handleChange}
                                    placeholder="Organizer name"
                                    className={`${inputClass} pl-10`}
                                />
                            </div>
                        </div>

                        <div>
                            <label className={labelClass}>
                                Contact Email
                            </label>

                            <div className="relative">
                                <Mail
                                    size={17}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    type="email"
                                    name="contactEmail"
                                    value={form.contactEmail}
                                    onChange={handleChange}
                                    placeholder="example@email.com"
                                    className={`${inputClass} pl-10`}
                                />
                            </div>
                        </div>

                        <div>
                            <label className={labelClass}>
                                Contact Phone
                            </label>

                            <div className="relative">
                                <Phone
                                    size={17}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    type="tel"
                                    name="contactPhone"
                                    value={form.contactPhone}
                                    onChange={handleChange}
                                    placeholder="Enter phone number"
                                    className={`${inputClass} pl-10`}
                                />
                            </div>
                        </div>

                    </div>
                </section>

                {/* Registration Capacity */}
                <section className="border-t border-gray-100 pt-7">

                    <div className="mb-6 flex items-center gap-3">
                        <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                            <Users size={22} />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-gray-900">
                                Registration Capacity
                            </h2>
                            <p className="text-xs text-gray-500">
                                Set the maximum number of participants.
                            </p>
                        </div>
                    </div>

                    <div>
                        <label className={labelClass}>
                            Maximum Participants *
                        </label>

                        <input
                            type="number"
                            name="maxCapacity"
                            value={form.maxCapacity}
                            onChange={handleChange}
                            min="1"
                            placeholder="e.g. 200"
                            className={inputClass}
                            required
                        />
                    </div>
                </section>

                {/* Banner Upload */}
                <section className="border-t border-gray-100 pt-7">

                    <div className="mb-6 flex items-center gap-3">
                        <div className="rounded-xl bg-pink-50 p-3 text-pink-600">
                            <Upload size={22} />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-gray-900">
                                Event Banner
                            </h2>
                            <p className="text-xs text-gray-500">
                                Upload an attractive event cover image.
                            </p>
                        </div>
                    </div>

                    <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 p-8 text-center transition hover:border-indigo-500 hover:bg-indigo-50">

                        <Upload
                            size={35}
                            className="mb-3 text-indigo-600"
                        />

                        <span className="text-sm font-semibold text-gray-700">
                            Click to upload event banner
                        </span>

                        <span className="mt-2 text-xs text-gray-400">
                            PNG, JPG or WEBP (Maximum 5MB)
                        </span>

                        <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            onChange={handleBannerChange}
                            className="hidden"
                        />
                    </label>

                    {bannerPreview && (
                        <div className="mt-4">
                            <img
                                src={bannerPreview}
                                alt="Event banner preview"
                                className="h-48 w-full rounded-xl object-cover"
                            />

                            <p className="mt-2 text-sm text-green-600">
                                Selected: {banner?.name}
                            </p>
                        </div>
                    )}

                </section>

                {/* Submit Buttons */}
                <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">

                    <button
                        type="button"
                        onClick={() => navigate("/my-events")}
                        className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={loading}
                        className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? (
                            <>
                                <Clock size={18} className="animate-spin" />
                                Creating Event...
                            </>
                        ) : (
                            "Create Event"
                        )}
                    </button>

                </div>

            </form>
        </div>
    );
};

export default CreateEvent;