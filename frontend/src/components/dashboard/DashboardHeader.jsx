import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
    Menu,
    Bell,
    ChevronDown,
    LogOut,
    User,
} from "lucide-react";

import { logoutOrganization } from "../../redux/slices/authSlice.js";

const DashboardHeader = ({ onMenuClick }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { organization } = useSelector((state) => state.auth);

    const [dropdownOpen, setDropdownOpen] = useState(false);

    const organizationName = organization?.name || "Organization";

    const organizationLogo = organization?.logo?.url || organization?.logo;

    const handleLogout = async () => {
        try {
            await dispatch(logoutOrganization()).unwrap();
            navigate("/login", { replace: true });
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    return (
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6 lg:px-8">
            {/* Left Section */}
            <div className="flex items-center gap-4">
                {/* Mobile Menu Button */}
                <button
                    onClick={onMenuClick}
                    className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
                    aria-label="Open sidebar"
                >
                    <Menu size={24} />
                </button>

                <div>
                    <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                        Dashboard
                    </h2>

                    <p className="hidden text-xs text-gray-500 sm:block">
                        Welcome back! Manage your events here.
                    </p>
                </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3 sm:gap-5">
                {/* Notification */}
                <button
                    className="relative rounded-full p-2.5 text-gray-500 transition hover:bg-gray-100 hover:text-indigo-600"
                    aria-label="Notifications"
                >
                    <Bell size={21} />

                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
                </button>

                {/* Profile Dropdown */}
                <div className="relative">
                    <button
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                        className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-gray-50 sm:gap-3"
                    >
                        {/* Organization Logo */}
                        {organizationLogo ? (
                            <img
                                src={organizationLogo}
                                alt="Organization"
                                className="h-10 w-10 rounded-full border border-gray-200 object-cover"
                            />
                        ) : (
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
                                {organizationName.charAt(0).toUpperCase()}
                            </div>
                        )}

                        {/* Organization Name */}
                        <div className="hidden text-left sm:block">
                            <p className="max-w-36 truncate text-sm font-semibold text-gray-800">
                                {organizationName}
                            </p>

                            <p className="text-xs text-gray-500">
                                Organization
                            </p>
                        </div>

                        <ChevronDown
                            size={17}
                            className="hidden text-gray-500 sm:block"
                        />
                    </button>

                    {/* Dropdown Menu */}
                    {dropdownOpen && (
                        <>
                            <div
                                className="fixed inset-0 z-40"
                                onClick={() => setDropdownOpen(false)}
                            />

                            <div className="absolute right-0 top-14 z-50 w-56 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl">
                                <div className="border-b border-gray-100 px-4 py-3">
                                    <p className="truncate text-sm font-semibold text-gray-800">
                                        {organizationName}
                                    </p>

                                    <p className="text-xs text-gray-500">
                                        Organization Account
                                    </p>
                                </div>

                                <div className="p-2">
                                    <button
                                        onClick={() => {
                                            setDropdownOpen(false);
                                            navigate("/organization-profile");
                                        }}
                                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-600 hover:bg-gray-100"
                                    >
                                        <User size={18} />
                                        My Profile
                                    </button>

                                    <button
                                        onClick={handleLogout}
                                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-600 hover:bg-red-50"
                                    >
                                        <LogOut size={18} />
                                        Logout
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
};

export default DashboardHeader;