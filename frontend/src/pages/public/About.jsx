import { Link } from "react-router-dom";

import {
    CalendarDays,
    Users,
    Target,
    Heart,
    Lightbulb,
    ShieldCheck,
    ArrowRight,
    CheckCircle2,
} from "lucide-react";

const About = () => {
    const values = [
        {
            icon: Target,
            title: "Our Mission",
            description:
                "To make event management simple and accessible for everyone, from small communities to large organizations.",
        },
        {
            icon: Lightbulb,
            title: "Our Vision",
            description:
                "To build a platform where people can discover, organize, and experience meaningful events.",
        },
        {
            icon: Heart,
            title: "Our Values",
            description:
                "We believe in simplicity, creativity, transparency, and creating memorable experiences.",
        },
    ];

    const features = [
        "Easy event creation and management",
        "Custom event landing pages",
        "Flexible registration forms",
        "Real-time attendee management",
        "Event analytics and insights",
        "Simple ticket management",
    ];

    return (
        <div className="min-h-screen bg-white">

            {/* HERO SECTION */}

            <section className="relative overflow-hidden bg-gradient-to-br from-indigo-700 via-indigo-800 to-purple-900 px-4 py-20 text-white sm:py-28">

                <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

                <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-purple-400/20 blur-3xl" />

                <div className="relative mx-auto max-w-7xl text-center">

                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
                        <CalendarDays size={16} />
                        About Eventify
                    </span>

                    <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                        Bringing people together through
                        <span className="text-indigo-200">
                            {" "}meaningful events.
                        </span>
                    </h1>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-indigo-100 sm:text-lg">
                        We help organizations create, manage, and grow
                        unforgettable events with simple and powerful tools.
                    </p>

                    <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">

                        {/* EXPLORE EVENTS */}

                        <Link
                            to="/events"
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-indigo-700 transition hover:bg-indigo-50"
                        >
                            Explore Events
                            <ArrowRight size={18} />
                        </Link>

                        {/* CONTACT */}

                        <Link
                            to="/contact"
                            className="rounded-xl border border-white/30 px-6 py-3.5 text-center font-semibold transition hover:bg-white/10"
                        >
                            Contact Us
                        </Link>

                    </div>
                </div>
            </section>

            {/* INTRODUCTION SECTION */}

            <section className="px-4 py-20 sm:py-24">

                <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

                    <div>

                        <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
                            Who We Are
                        </span>

                        <h2 className="mt-4 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
                            Making every event easier to organize.
                        </h2>

                        <p className="mt-6 leading-8 text-gray-600">
                            Eventify is an event management platform designed
                            to simplify the way organizations plan and manage
                            events. We bring essential event tools together in
                            one place.
                        </p>

                        <p className="mt-4 leading-8 text-gray-600">
                            Whether you are organizing a conference, workshop,
                            seminar, college fest, or community gathering,
                            Eventify helps you manage everything from event
                            creation to attendee registration.
                        </p>

                        <div className="mt-8 space-y-4">

                            {features.map((feature) => (
                                <div
                                    key={feature}
                                    className="flex items-center gap-3"
                                >
                                    <CheckCircle2
                                        size={20}
                                        className="shrink-0 text-indigo-600"
                                    />

                                    <span className="text-sm font-medium text-gray-700 sm:text-base">
                                        {feature}
                                    </span>
                                </div>
                            ))}

                        </div>
                    </div>

                    {/* INTRODUCTION CARD */}

                    <div className="relative">

                        <div className="rounded-3xl bg-gradient-to-br from-indigo-100 to-purple-100 p-8 sm:p-12">

                            <div className="rounded-2xl bg-white p-7 shadow-xl sm:p-10">

                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 text-white">
                                    <CalendarDays size={32} />
                                </div>

                                <h3 className="mt-7 text-2xl font-bold text-gray-900">
                                    Every event starts with an idea.
                                </h3>

                                <p className="mt-4 leading-7 text-gray-500">
                                    We provide the tools to turn your ideas
                                    into organized, engaging, and memorable
                                    experiences.
                                </p>

                                <div className="mt-8 flex items-center gap-3 border-t border-gray-100 pt-6">

                                    <div className="flex -space-x-3">

                                        {["A", "B", "C", "D"].map((item) => (
                                            <div
                                                key={item}
                                                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-indigo-100 text-sm font-bold text-indigo-700"
                                            >
                                                {item}
                                            </div>
                                        ))}

                                    </div>

                                    <span className="text-sm font-medium text-gray-600">
                                        Built for event organizers
                                    </span>

                                </div>
                            </div>
                        </div>

                        <div className="absolute -bottom-5 -right-2 hidden rounded-2xl bg-indigo-600 p-5 text-white shadow-lg sm:block">

                            <Users size={28} />

                            <p className="mt-2 text-sm font-semibold">
                                Community First
                            </p>

                        </div>
                    </div>
                </div>
            </section>

            {/* MISSION VISION VALUES */}

            <section className="bg-gray-50 px-4 py-20 sm:py-24">

                <div className="mx-auto max-w-7xl">

                    <div className="mx-auto mb-14 max-w-2xl text-center">

                        <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
                            What Drives Us
                        </span>

                        <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
                            Our purpose and values
                        </h2>

                        <p className="mt-4 leading-7 text-gray-500">
                            Everything we build is guided by our commitment
                            to making event experiences better.
                        </p>

                    </div>

                    <div className="grid gap-6 md:grid-cols-3">

                        {values.map((value) => {
                            const Icon = value.icon;

                            return (
                                <div
                                    key={value.title}
                                    className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                                >

                                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                        <Icon size={27} />
                                    </div>

                                    <h3 className="mt-6 text-xl font-bold text-gray-900">
                                        {value.title}
                                    </h3>

                                    <p className="mt-4 leading-7 text-gray-500">
                                        {value.description}
                                    </p>

                                </div>
                            );
                        })}

                    </div>
                </div>
            </section>

            {/* CTA SECTION */}

            <section className="px-4 py-20">

                <div className="mx-auto max-w-5xl rounded-3xl bg-indigo-700 px-6 py-14 text-center text-white sm:px-12">

                    <ShieldCheck
                        size={38}
                        className="mx-auto text-indigo-200"
                    />

                    <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
                        Ready to create your next event?
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl leading-7 text-indigo-100">
                        Join Eventify and make organizing your events easier
                        than ever.
                    </p>

                    {/* GET STARTED */}

                    <Link
                        to="/signup"
                        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-semibold text-indigo-700 transition hover:bg-indigo-50"
                    >
                        Get Started
                        <ArrowRight size={18} />
                    </Link>

                </div>
            </section>

        </div>
    );
};

export default About;