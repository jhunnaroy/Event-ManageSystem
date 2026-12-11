import { Link } from "react-router-dom";

import {
    CalendarDays,
    Globe,
    Camera,
    BriefcaseBusiness,
    MessageCircle,
    Mail,
    MapPin,
    Phone,
    ArrowRight,
} from "lucide-react";

const Footer = () => {
    const socialLinks = [
        { icon: Globe, link: "#", label: "Facebook" },
        { icon: Camera, link: "#", label: "Instagram" },
        { icon: BriefcaseBusiness, link: "#", label: "LinkedIn" },
        { icon: MessageCircle, link: "#", label: "Twitter" },
    ];

    return (
        <footer className="bg-gray-950 text-gray-300">

            {/* Main Footer */}
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">

                {/* Brand */}
                <div>
                    <Link to="/" className="flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
                            <CalendarDays size={23} />
                        </div>

                        <span className="text-xl font-extrabold text-white">
                            Event<span className="text-indigo-400">Hub</span>
                        </span>
                    </Link>

                    <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
                        Discover, organize, and experience amazing events.
                        Bring people together with our event management platform.
                    </p>

                    {/* Social Links */}
                    <div className="mt-6 flex gap-3">
                        {socialLinks.map((item) => {
                            const Icon = item.icon;

                            return (
                                <a
                                    key={item.label}
                                    href={item.link}
                                    aria-label={item.label}
                                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-800 text-gray-300 transition hover:bg-indigo-600 hover:text-white"
                                >
                                    <Icon size={18} />
                                </a>
                            );
                        })}
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="mb-5 text-base font-bold text-white">
                        Quick Links
                    </h3>

                    <ul className="space-y-3 text-sm">
                        {[
                            ["Home", "/"],
                            ["Explore Events", "/events"],
                            ["About Us", "/about"],
                            ["Contact Us", "/contact"],
                        ].map(([name, path]) => (
                            <li key={name}>
                                <Link
                                    to={path}
                                    className="transition hover:text-indigo-400"
                                >
                                    {name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Organization */}
                <div>
                    <h3 className="mb-5 text-base font-bold text-white">
                        For Organizations
                    </h3>

                    <ul className="space-y-3 text-sm">
                        <li>
                            <Link to="/signup" className="transition hover:text-indigo-400">
                                Create Organization
                            </Link>
                        </li>

                        <li>
                            <Link to="/login" className="transition hover:text-indigo-400">
                                Organization Login
                            </Link>
                        </li>

                        <li>
                            <Link to="/signup" className="transition hover:text-indigo-400">
                                Create an Event
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="mb-5 text-base font-bold text-white">
                        Get in Touch
                    </h3>

                    <ul className="space-y-4 text-sm">
                        <li className="flex items-start gap-3">
                            <Mail size={18} className="mt-0.5 shrink-0 text-indigo-400" />
                            <span>support@example.com</span>
                        </li>

                        <li className="flex items-start gap-3">
                            <Phone size={18} className="mt-0.5 shrink-0 text-indigo-400" />
                            <span>+91 9162994657</span>
                        </li>

                        <li className="flex items-start gap-3">
                            <MapPin size={18} className="mt-0.5 shrink-0 text-indigo-400" />
                            <span>India</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Newsletter */}
            <div className="border-t border-gray-800">
                <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-4 py-8 sm:px-6 md:flex-row md:items-center lg:px-8">

                    <div>
                        <h3 className="font-bold text-white">
                            Stay updated with our events
                        </h3>

                        <p className="mt-1 text-sm text-gray-400">
                            Subscribe to receive the latest event updates.
                        </p>
                    </div>

                    <form
                        onSubmit={(e) => e.preventDefault()}
                        className="flex w-full max-w-md gap-2"
                    >
                        <input
                            type="email"
                            required
                            placeholder="Enter your email"
                            className="min-w-0 flex-1 rounded-lg border border-gray-700 bg-gray-900 px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-indigo-500"
                        />

                        <button
                            type="submit"
                            aria-label="Subscribe"
                            className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
                        >
                            Subscribe
                            <ArrowRight size={16} />
                        </button>
                    </form>
                </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-gray-800">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-center text-xs text-gray-500 sm:px-6 md:flex-row lg:px-8">

                    <p>
                        © {new Date().getFullYear()} EventHub. All rights reserved.
                    </p>

                    <div className="flex gap-5">
                        <Link to="/privacy" className="hover:text-white">
                            Privacy Policy
                        </Link>

                        <Link to="/terms" className="hover:text-white">
                            Terms & Conditions
                        </Link>
                    </div>
                </div>
            </div>

        </footer>
    );
};

export default Footer;