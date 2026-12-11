import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    Search,
    CalendarDays,
    ArrowRight,
    Users,
    Ticket,
    Sparkles,
    ShieldCheck,
    Laptop,
    Building2,
} from "lucide-react";

import Navbar from "../../components/common/Navbar.jsx";
import Loader from "../../components/common/Loader.jsx";
import EventCard from "../../components/events/EventCard.jsx";

import eventService from "../../services/eventService.js";

// ========================================
// CATEGORIES
// ========================================

const categories = [
    { name: "Technology", icon: Laptop },
    { name: "Business", icon: Building2 },
    { name: "Education", icon: Users },
    { name: "Entertainment", icon: Sparkles },
    { name: "Workshop", icon: CalendarDays },
];

// ========================================
// FEATURES
// ========================================

const features = [
    {
        icon: CalendarDays,
        title: "Discover Events",
        description:
            "Explore exciting events, conferences, workshops and meetups happening around you.",
    },
    {
        icon: Ticket,
        title: "Easy Registration",
        description:
            "Register for your favorite events with a simple and hassle-free process.",
    },
    {
        icon: ShieldCheck,
        title: "Free Registration",
        description:
            "Discover and register for free events without complicated payment processes.",
    },
];

// ========================================
// HOME COMPONENT
// ========================================

const Home = () => {
    const navigate = useNavigate();

    const [events, setEvents] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [search, setSearch] = useState("");

    // ========================================
    // FETCH PUBLIC EVENTS
    // ========================================

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                setIsLoading(true);

                const response = await eventService.getPublicEvents();

                console.log("PUBLIC EVENTS RESPONSE:", response);

                const eventList =
                    response?.data?.data?.events ||
                    response?.data?.events ||
                    response?.data?.data ||
                    response?.events ||
                    response?.data ||
                    [];

                const validEvents = Array.isArray(eventList)
                    ? eventList
                    : [];

                console.log("PUBLIC EVENT LIST:", validEvents);

                setEvents(validEvents);

            } catch (error) {
                console.error("Failed to load public events:", error);
                setEvents([]);
            } finally {
                setIsLoading(false);
            }
        };

        fetchEvents();
    }, []);

    // ========================================
    // SEARCH EVENTS
    // ========================================

    const handleSearch = (e) => {
        e.preventDefault();

        navigate(`/events?search=${encodeURIComponent(search.trim())}`);
    };

    // ========================================
    // FEATURED EVENTS
    // ========================================

    const featuredEvents = events
        .filter((event) => event.status === "published")
        .slice(0, 6);

    // ========================================
    // RENDER
    // ========================================

    return (
        <>
            {/* NAVBAR */}
            <Navbar />

            <main>

                {/* ========================================
                    HERO SECTION
                ======================================== */}

                <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-purple-900">

                    <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-purple-500/20 blur-3xl" />

                    <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-indigo-400/20 blur-3xl" />

                    <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:px-8">

                        <div>

                            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-indigo-100 backdrop-blur">

                                <Sparkles size={15} />

                                Discover experiences that matter

                            </span>

                            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">

                                Find Your Next

                                <span className="block text-indigo-300">
                                    Great Experience.
                                </span>

                            </h1>

                            <p className="mt-6 max-w-xl text-base leading-8 text-indigo-100 sm:text-lg">

                                Discover amazing events, connect with
                                people, learn new skills and create
                                unforgettable memories.

                            </p>

                            {/* SEARCH */}

                            <form
                                onSubmit={handleSearch}
                                className="mt-9 flex flex-col gap-3 rounded-2xl bg-white p-3 shadow-2xl sm:flex-row sm:items-center"
                            >

                                <div className="flex min-w-0 flex-1 items-center gap-3 px-3">

                                    <Search
                                        size={21}
                                        className="shrink-0 text-gray-400"
                                    />

                                    <input
                                        type="text"
                                        placeholder="Search events..."
                                        value={search}
                                        onChange={(e) =>
                                            setSearch(e.target.value)
                                        }
                                        className="w-full min-w-0 py-3 text-sm text-gray-800 outline-none placeholder:text-gray-400"
                                    />

                                </div>

                                <button
                                    type="submit"
                                    className="rounded-xl bg-indigo-600 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-indigo-700"
                                >
                                    Find Events
                                </button>

                            </form>

                            <div className="mt-8 flex flex-wrap gap-6 text-sm text-indigo-100">

                                <div className="flex items-center gap-2">
                                    <ShieldCheck size={18} />
                                    Easy Registration
                                </div>

                                <div className="flex items-center gap-2">
                                    <Ticket size={18} />
                                    Free Events
                                </div>

                            </div>

                        </div>

                        {/* HERO IMAGE */}

                        <div className="relative hidden lg:block">

                            <div className="relative overflow-hidden rounded-3xl border border-white/20 shadow-2xl">

                                <img
                                    src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1000"
                                    alt="People attending an event"
                                    className="h-[480px] w-full object-cover"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/60 to-transparent" />

                            </div>

                            <div className="absolute -bottom-7 -left-10 rounded-2xl bg-white p-5 shadow-xl">

                                <div className="flex items-center gap-3">

                                    <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
                                        <Users size={25} />
                                    </div>

                                    <div>
                                        <p className="text-xl font-bold text-gray-900">
                                            Great Events
                                        </p>

                                        <p className="text-xs text-gray-500">
                                            Amazing Experiences
                                        </p>
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

                {/* ========================================
                    CATEGORIES SECTION
                ======================================== */}

                <section className="bg-white py-16">

                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                        <div className="text-center">

                            <span className="text-sm font-bold uppercase tracking-wider text-indigo-600">
                                Explore Categories
                            </span>

                            <h2 className="mt-3 text-3xl font-extrabold text-gray-900">
                                What Are You Interested In?
                            </h2>

                            <p className="mt-3 text-sm text-gray-500 sm:text-base">
                                Find events that match your interests.
                            </p>

                        </div>

                        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">

                            {categories.map((category) => {

                                const Icon = category.icon;

                                return (
                                    <button
                                        key={category.name}
                                        onClick={() =>
                                            navigate(
                                                `/events?category=${encodeURIComponent(category.name)}`
                                            )
                                        }
                                        className="group rounded-2xl border border-gray-100 bg-gray-50 p-6 text-center transition hover:-translate-y-1 hover:border-indigo-200 hover:bg-indigo-50 hover:shadow-lg"
                                    >

                                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-sm transition group-hover:bg-indigo-600 group-hover:text-white">

                                            <Icon size={25} />

                                        </div>

                                        <h3 className="mt-4 text-sm font-bold text-gray-800">
                                            {category.name}
                                        </h3>

                                    </button>
                                );

                            })}

                        </div>

                    </div>

                </section>

                {/* ========================================
                    FEATURED EVENTS SECTION
                ======================================== */}

                <section className="bg-gray-50 py-16 sm:py-20">

                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

                            <div>

                                <span className="text-sm font-bold uppercase tracking-wider text-indigo-600">
                                    Don't Miss Out
                                </span>

                                <h2 className="mt-3 text-3xl font-extrabold text-gray-900">
                                    Featured Events
                                </h2>

                                <p className="mt-3 text-sm text-gray-500">
                                    Discover the latest events and experiences.
                                </p>

                            </div>

                            <Link
                                to="/events"
                                className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800"
                            >
                                Explore All Events

                                <ArrowRight size={18} />

                            </Link>

                        </div>

                        {/* LOADING */}

                        {isLoading ? (

                            <Loader message="Loading events..." />

                        ) : featuredEvents.length === 0 ? (

                            /* EMPTY STATE */

                            <div className="mt-10 rounded-2xl border border-dashed border-gray-300 bg-white py-16 text-center">

                                <CalendarDays
                                    size={40}
                                    className="mx-auto text-gray-400"
                                />

                                <h3 className="mt-4 font-bold text-gray-800">
                                    No events available yet
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    Please check back later for upcoming events.
                                </p>

                            </div>

                        ) : (

                            /* EVENT CARDS */

                            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                                {featuredEvents.map((event) => (

                                    <EventCard
                                        key={event._id}
                                        event={event}
                                    />

                                ))}

                            </div>

                        )}

                    </div>

                </section>

                {/* ========================================
                    FEATURES SECTION
                ======================================== */}

                <section className="bg-white py-16 sm:py-20">

                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                        <div className="mx-auto max-w-2xl text-center">

                            <span className="text-sm font-bold uppercase tracking-wider text-indigo-600">
                                Why EventHub
                            </span>

                            <h2 className="mt-3 text-3xl font-extrabold text-gray-900">
                                Everything You Need in One Place
                            </h2>

                            <p className="mt-4 text-sm leading-7 text-gray-500">
                                We make discovering and attending events
                                simple, convenient and enjoyable.
                            </p>

                        </div>

                        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">

                            {features.map((feature) => {

                                const Icon = feature.icon;

                                return (
                                    <div
                                        key={feature.title}
                                        className="rounded-2xl border border-gray-100 p-7 transition hover:border-indigo-200 hover:shadow-lg"
                                    >

                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                                            <Icon size={27} />
                                        </div>

                                        <h3 className="mt-6 text-xl font-bold text-gray-900">
                                            {feature.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-gray-500">
                                            {feature.description}
                                        </p>

                                    </div>

                                );

                            })}

                        </div>

                    </div>

                </section>

                {/* ========================================
                    CTA SECTION
                ======================================== */}

                <section className="bg-indigo-700 py-16">

                    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">

                        <div>

                            <h2 className="text-3xl font-extrabold text-white">
                                Ready to Host Your Own Event?
                            </h2>

                            <p className="mt-3 text-sm text-indigo-100">
                                Create your organization account and start
                                managing events today.
                            </p>

                        </div>

                        <Link
                            to="/signup"
                            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-bold text-indigo-700 transition hover:bg-indigo-50"
                        >
                            Get Started

                            <ArrowRight size={18} />

                        </Link>

                    </div>

                </section>

            </main>

        </>
    );
};

export default Home;