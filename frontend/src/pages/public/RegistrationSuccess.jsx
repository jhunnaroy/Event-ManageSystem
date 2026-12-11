import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import {
    CheckCircle2,
    CalendarDays,
    MapPin,
    Clock,
    Copy,
    Ticket,
    ArrowRight,
    Home,
    Mail,
    User,
} from "lucide-react";
import toast from "react-hot-toast";

import Navbar from "../../components/common/Navbar.jsx";
import Footer from "../../components/common/Footer.jsx";
import Loader from "../../components/common/Loader.jsx";

import registrationService from "../../services/registrationService.js";

const RegistrationSuccess = () => {
    const { registrationId } = useParams();
    const location = useLocation();

    const [registration, setRegistration] = useState(
        location.state?.registration || null
    );

    const [event, setEvent] = useState(
        location.state?.event || null
    );

    const [isLoading, setIsLoading] = useState(
        !location.state?.registration
    );

    useEffect(() => {
        const fetchRegistration = async () => {
            if (registration) {
                setIsLoading(false);
                return;
            }

            try {
                const response =
                    await registrationService.getRegistration(
                        registrationId
                    );

                const registrationData =
                    response?.registration ||
                    response?.data?.registration ||
                    response?.data ||
                    response;

                setRegistration(registrationData);

                if (registrationData?.event) {
                    setEvent(registrationData.event);
                }
            } catch (error) {
                toast.error(
                    error.message || "Unable to load registration"
                );
            } finally {
                setIsLoading(false);
            }
        };

        fetchRegistration();
    }, [registrationId]);

    const copyRegistrationId = async () => {
        try {
            await navigator.clipboard.writeText(
                registration?.registrationId || registrationId
            );

            toast.success("Registration ID copied!");
        } catch {
            toast.error("Unable to copy registration ID");
        }
    };

    if (isLoading) {
        return (
            <>
                <Navbar />
                <Loader fullScreen message="Loading registration details..." />
                <Footer />
            </>
        );
    }

    const participant =
        registration?.participant ||
        registration?.user ||
        registration;

    const displayRegistrationId =
        registration?.registrationId || registrationId;

    const eventName =
        event?.name ||
        registration?.eventName ||
        "Your Event";

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-gradient-to-b from-indigo-50 to-gray-50 px-4 py-12 sm:px-6 sm:py-16">

                <div className="mx-auto max-w-3xl">

                    {/* Success Card */}
                    <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl">

                        {/* Success Header */}
                        <div className="bg-gradient-to-r from-indigo-700 to-purple-700 px-6 py-12 text-center text-white sm:px-10">
                            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white/15">
                                <CheckCircle2
                                    size={48}
                                    className="text-white"
                                />
                            </div>

                            <h1 className="mt-6 text-3xl font-extrabold sm:text-4xl">
                                Registration Successful!
                            </h1>

                            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-indigo-100">
                                Congratulations! Your event registration
                                has been submitted successfully.
                            </p>
                        </div>

                        {/* Registration Details */}
                        <div className="p-5 sm:p-9">

                            {/* Registration ID */}
                            <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
                                <p className="text-center text-xs font-bold uppercase tracking-wider text-indigo-600">
                                    Your Registration ID
                                </p>

                                <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
                                    <h2 className="break-all text-xl font-extrabold text-indigo-950 sm:text-2xl">
                                        {displayRegistrationId}
                                    </h2>

                                    <button
                                        onClick={copyRegistrationId}
                                        className="rounded-lg bg-white p-2 text-indigo-600 shadow-sm transition hover:bg-indigo-100"
                                        title="Copy Registration ID"
                                    >
                                        <Copy size={18} />
                                    </button>
                                </div>

                                <p className="mt-3 text-center text-xs text-indigo-600">
                                    Keep this ID for future reference.
                                </p>
                            </div>

                            {/* Event Information */}
                            <div className="mt-8">
                                <h2 className="text-lg font-bold text-gray-900">
                                    Event Information
                                </h2>

                                <div className="mt-5 rounded-2xl border border-gray-200 p-5">
                                    <h3 className="text-xl font-bold text-gray-900">
                                        {eventName}
                                    </h3>

                                    <div className="mt-5 space-y-4">
                                        <div className="flex items-center gap-3 text-sm text-gray-600">
                                            <CalendarDays
                                                size={19}
                                                className="text-indigo-600"
                                            />

                                            {event?.date
                                                ? new Date(event.date).toLocaleDateString(
                                                      "en-IN",
                                                      {
                                                          day: "numeric",
                                                          month: "long",
                                                          year: "numeric",
                                                      }
                                                  )
                                                : "Date information unavailable"}
                                        </div>

                                        <div className="flex items-center gap-3 text-sm text-gray-600">
                                            <Clock
                                                size={19}
                                                className="text-indigo-600"
                                            />

                                            {event?.time || "Time information unavailable"}
                                        </div>

                                        <div className="flex items-center gap-3 text-sm text-gray-600">
                                            <MapPin
                                                size={19}
                                                className="text-indigo-600"
                                            />

                                            {event?.venue || "Location information unavailable"}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Participant Information */}
                            <div className="mt-8">
                                <h2 className="text-lg font-bold text-gray-900">
                                    Participant Information
                                </h2>

                                <div className="mt-5 space-y-4 rounded-2xl border border-gray-200 p-5">
                                    <div className="flex items-center gap-3">
                                        <User
                                            size={19}
                                            className="text-indigo-600"
                                        />

                                        <div>
                                            <p className="text-xs text-gray-400">
                                                Full Name
                                            </p>

                                            <p className="mt-1 text-sm font-semibold text-gray-800">
                                                {participant?.name || "Not available"}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Mail
                                            size={19}
                                            className="text-indigo-600"
                                        />

                                        <div>
                                            <p className="text-xs text-gray-400">
                                                Email Address
                                            </p>

                                            <p className="mt-1 break-all text-sm font-semibold text-gray-800">
                                                {participant?.email || "Not available"}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Ticket
                                            size={19}
                                            className="text-indigo-600"
                                        />

                                        <div>
                                            <p className="text-xs text-gray-400">
                                                Registration Status
                                            </p>

                                            <span className="mt-1 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                                                {registration?.status || "Registered"}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Notice */}
                            <div className="mt-7 rounded-xl bg-green-50 p-4">
                                <p className="text-sm leading-6 text-green-800">
                                    Your registration has been recorded.
                                    Please keep your registration ID safe.
                                    Check your email for confirmation if
                                    email notifications are enabled.
                                </p>
                            </div>

                            {/* Buttons */}
                            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                                <Link
                                    to="/events"
                                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-4 text-sm font-bold text-white transition hover:bg-indigo-700"
                                >
                                    Explore More Events
                                    <ArrowRight size={18} />
                                </Link>

                                <Link
                                    to="/"
                                    className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-4 text-sm font-bold text-gray-700 transition hover:bg-gray-50"
                                >
                                    <Home size={18} />
                                    Home
                                </Link>
                            </div>
                        </div>
                    </div>

                    <p className="mt-7 text-center text-xs text-gray-400">
                        Thank you for registering. We look forward to seeing you!
                    </p>
                </div>
            </main>

            <Footer />
        </>
    );
};

export default RegistrationSuccess;