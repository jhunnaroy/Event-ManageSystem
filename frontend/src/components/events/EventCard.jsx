import { Link } from "react-router-dom";

import {
    CalendarDays,
    MapPin,
    ArrowRight,
} from "lucide-react";

const EventCard = ({ event }) => {

    // ========================================
    // IMAGE URL
    // ========================================

    const getImage = () => {
        let banner = event?.banner;

        if (typeof banner === "object" && banner !== null) {
            banner = banner.url || banner.path;
        }

        if (!banner) {
            return "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800";
        }

        if (banner.startsWith("http")) {
            return banner;
        }

        return `http://localhost:5001${banner.startsWith("/") ? "" : "/"}${banner}`;
    };

    // ========================================
    // FORMAT DATE
    // ========================================

    const formatDate = (date) => {
        if (!date) return "Date to be announced";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    return (
        <Link
            to={`/events/${event.slug}`}
            className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
        >

            {/* EVENT BANNER */}

            <div className="relative flex h-52 items-center justify-center overflow-hidden bg-gray-100">

                <img
                    src={getImage()}
                    alt={event.eventName || "Event"}
                    className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                    onError={(e) => {
                        e.currentTarget.src =
                            "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800";
                    }}
                />

                {/* CATEGORY */}

                <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-indigo-600 shadow">
                    {event.category || "Event"}
                </span>

            </div>

            {/* EVENT DETAILS */}

            <div className="p-5">

                <h3 className="line-clamp-1 text-lg font-bold text-gray-900">
                    {event.eventName || "Untitled Event"}
                </h3>

                <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
                    {event.description || "No description available"}
                </p>

                {/* DATE AND LOCATION */}

                <div className="mt-5 space-y-3 border-t border-gray-100 pt-4">

                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <CalendarDays
                            size={17}
                            className="shrink-0 text-indigo-600"
                        />

                        {formatDate(event.eventDate)}
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <MapPin
                            size={17}
                            className="shrink-0 text-indigo-600"
                        />

                        <span className="line-clamp-1">
                            {event.location || event.venue || "Location TBA"}
                        </span>
                    </div>

                </div>

                {/* VIEW DETAILS */}

                <div className="mt-5 flex items-center justify-between">

                    <span className="text-sm font-bold text-indigo-600">
                        View Details
                    </span>

                    <ArrowRight
                        size={19}
                        className="text-indigo-600 transition group-hover:translate-x-1"
                    />

                </div>

            </div>

        </Link>
    );
};

export default EventCard;