import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, CalendarDays, ChevronDown } from "lucide-react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Explore Events", path: "/events" },
        { name: "About Us", path: "/about" },
        { name: "Contact", path: "/contact" },
    ];

    const linkClass = ({ isActive }) =>
        `text-sm font-medium transition ${
            isActive
                ? "text-indigo-600"
                : "text-gray-600 hover:text-indigo-600"
        }`;

    return (
        <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-md">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
                        <CalendarDays size={23} />
                    </div>

                    <span className="text-xl font-extrabold tracking-tight text-gray-900">
                        Event<span className="text-indigo-600">Hub</span>
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 lg:flex">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            className={linkClass}
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </div>

                {/* Desktop Buttons */}
                <div className="hidden items-center gap-3 lg:flex">
                    <Link
                        to="/login"
                        className="rounded-lg px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
                    >
                        Login
                    </Link>

                    <Link
                        to="/signup"
                        className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                    >
                        Get Started
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 lg:hidden"
                    aria-label="Toggle navigation menu"
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X size={25} /> : <Menu size={25} />}
                </button>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="border-t border-gray-100 bg-white px-4 py-5 shadow-lg lg:hidden">
                    <div className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className={linkClass}
                            >
                                {link.name}
                            </NavLink>
                        ))}

                        <div className="mt-2 grid grid-cols-2 gap-3 border-t border-gray-100 pt-4">
                            <Link
                                to="/login"
                                onClick={() => setIsOpen(false)}
                                className="rounded-lg border border-gray-200 py-3 text-center text-sm font-semibold text-gray-700"
                            >
                                Login
                            </Link>

                            <Link
                                to="/signup"
                                onClick={() => setIsOpen(false)}
                                className="rounded-lg bg-indigo-600 py-3 text-center text-sm font-semibold text-white"
                            >
                                Get Started
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;