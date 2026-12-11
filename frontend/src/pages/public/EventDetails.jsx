
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
    CalendarDays,
    Clock,
    MapPin,
    Users,
    ArrowLeft,
    Ticket,
    LoaderCircle,
    CheckCircle,
    AlertCircle,
} from "lucide-react";

import toast from "react-hot-toast";

import Navbar from "../../components/common/Navbar.jsx";

import eventService from "../../services/eventService.js";
import registrationService from "../../services/registrationService.js";

const EventDetails = () => {
    const { slug } = useParams();

    const [event, setEvent] = useState(null);
    const [tickets, setTickets] = useState([]);
    const [registrationForm, setRegistrationForm] = useState(null);

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        participantName: "",
        participantEmail: "",
        participantPhone: "",
    });

    const [selectedTicket, setSelectedTicket] = useState("");
    const [answers, setAnswers] = useState({});

    // =====================================
    // IMAGE URL
    // =====================================

    const getBannerUrl = (banner) => {
        if (!banner) return "";

        if (typeof banner === "object") {
            banner = banner.url || banner.path || "";
        }

        if (typeof banner !== "string" || !banner) {
            return "";
        }

        if (banner.startsWith("http")) {
            return banner;
        }

        return `http://localhost:5001/${banner.replace(/^\/+/, "")}`;
    };

    // =====================================
    // FETCH EVENT, TICKETS AND FORM
    // =====================================

    useEffect(() => {
        if (slug) {
            fetchEventDetails();
        }
    }, [slug]);

    const fetchEventDetails = async () => {
        try {
            setLoading(true);

            // FETCH EVENT

            const eventResponse =
                await eventService.getPublicEvent(slug);

            const eventPayload =
                eventResponse?.data?.data ??
                eventResponse?.data ??
                eventResponse;

            const eventData =
                eventPayload?.event ??
                eventPayload;

            if (!eventData?._id) {
                throw new Error("Event not found");
            }

            setEvent(eventData);

            // FETCH TICKETS AND FORM

            const [ticketResult, formResult] =
                await Promise.allSettled([
                    registrationService.getPublicTickets(eventData._id),
                    registrationService.getPublicForm(eventData._id),
                ]);

            // =====================================
            // HANDLE TICKETS
            // =====================================

            if (ticketResult.status === "fulfilled") {
                const response = ticketResult.value;

                console.log("Public Tickets Response:", response);

                const ticketPayload =
                    response?.data?.data ??
                    response?.data ??
                    response;

                const ticketList = Array.isArray(ticketPayload)
                    ? ticketPayload
                    : Array.isArray(ticketPayload?.tickets)
                        ? ticketPayload.tickets
                        : [];

                const availableTickets = ticketList.filter((ticket) => {
                    const isActive = ticket.isActive !== false;

                    const hasRemainingTickets =
                        ticket.remaining === undefined ||
                        ticket.remaining === null ||
                        Number(ticket.remaining) > 0;

                    return isActive && hasRemainingTickets;
                });

                setTickets(availableTickets);

                setSelectedTicket((previousTicket) => {
                    const stillAvailable = availableTickets.find(
                        (ticket) => ticket._id === previousTicket
                    );

                    return stillAvailable
                        ? previousTicket
                        : availableTickets[0]?._id || "";
                });
            } else {
                console.error(
                    "Tickets API Error:",
                    ticketResult.reason
                );

                setTickets([]);
                setSelectedTicket("");
            }

            // =====================================
            // HANDLE REGISTRATION FORM
            // =====================================

            if (formResult.status === "fulfilled") {
                const response = formResult.value;

                console.log(
                    "Public Registration Form Response:",
                    response
                );

                const formPayload =
                    response?.data?.data ??
                    response?.data ??
                    response;

                const form =
                    formPayload?.form ??
                    formPayload?.registrationForm ??
                    formPayload;

                console.log("Extracted Registration Form:", form);

                const isPublished =
                    form?.isPublished === true ||
                    form?.status === "published";

                if (form && isPublished) {
                    setRegistrationForm(form);
                } else {
                    setRegistrationForm(null);

                    console.warn(
                        "Registration form is not published:",
                        form
                    );
                }
            } else {
                console.error(
                    "Registration Form API Error:",
                    formResult.reason
                );

                setRegistrationForm(null);
            }
        } catch (error) {
            console.error("Event details error:", error);

            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Unable to load event details"
            );
        } finally {
            setLoading(false);
        }
    };

    // =====================================
    // PARTICIPANT INPUT HANDLER
    // =====================================

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // =====================================
    // DYNAMIC FORM HANDLERS
    // =====================================

    const handleAnswerChange = (fieldId, value) => {
        setAnswers((previous) => ({
            ...previous,
            [fieldId]: value,
        }));
    };

    const handleCheckboxChange = (fieldId, option, checked) => {
        setAnswers((previous) => {
            const currentValues = previous[fieldId] || [];

            return {
                ...previous,
                [fieldId]: checked
                    ? [...currentValues, option]
                    : currentValues.filter(
                        (item) => item !== option
                    ),
            };
        });
    };

    // =====================================
    // DEFAULT PARTICIPANT FIELD DETECTION
    // =====================================

    const isDefaultParticipantField = (field) => {
        const defaultNames = [
            "full_name",
            "fullname",
            "participant_name",
            "participantname",
            "name",
            "email",
            "participant_email",
            "participantemail",
            "phone",
            "participant_phone",
            "participantphone",
        ];

        const fieldName = String(field.name || "")
            .toLowerCase()
            .replace(/[\s-]/g, "_");

        const fieldId = String(field.fieldId || "")
            .toLowerCase();

        return (
            defaultNames.includes(fieldName) ||
            defaultNames.includes(fieldId)
        );
    };

    // =====================================
    // VALIDATE REGISTRATION FORM
    // =====================================

    const validateForm = () => {
        if (!event?.registrationOpen) {
            toast.error("Registration is currently closed");
            return false;
        }

        if (!formData.participantName.trim()) {
            toast.error("Please enter your name");
            return false;
        }

        if (!formData.participantEmail.trim()) {
            toast.error("Please enter your email");
            return false;
        }

        if (!selectedTicket) {
            toast.error("Please select a ticket");
            return false;
        }

        if (!registrationForm) {
            toast.error("Registration form is not available");
            return false;
        }

        for (const field of registrationForm.fields || []) {
            if (!field.enabled || !field.required) continue;

            if (isDefaultParticipantField(field)) {
                continue;
            }

            const value = answers[field.fieldId];

            const isEmpty =
                value === undefined ||
                value === null ||
                value === "" ||
                (Array.isArray(value) && value.length === 0);

            if (isEmpty) {
                toast.error(`${field.label} is required`);
                return false;
            }
        }

        return true;
    };

    // =====================================
    // SUBMIT REGISTRATION
    // =====================================

    const handleRegister = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        try {
            setSubmitting(true);

            const registrationAnswers = (
                registrationForm.fields || []
            )
                .filter((field) => field.enabled)
                .map((field) => {
                    let value = answers[field.fieldId];

                    const fieldName = String(field.name || "")
                        .toLowerCase();

                    const fieldId = String(field.fieldId || "")
                        .toLowerCase();

                    // FULL NAME

                    if (
                        [
                            "full_name",
                            "fullname",
                            "participant_name",
                            "name",
                        ].includes(fieldName) ||
                        [
                            "full_name",
                            "participant_name",
                        ].includes(fieldId)
                    ) {
                        value = formData.participantName.trim();
                    }

                    // EMAIL

                    if (
                        [
                            "email",
                            "participant_email",
                        ].includes(fieldName) ||
                        fieldId === "email"
                    ) {
                        value = formData.participantEmail.trim();
                    }

                    // PHONE

                    if (
                        [
                            "phone",
                            "participant_phone",
                        ].includes(fieldName) ||
                        fieldId === "phone"
                    ) {
                        value = formData.participantPhone.trim();
                    }

                    return {
                        fieldId: field.fieldId,
                        value: value ?? "",
                    };
                });

            const registrationData = {
                participantName: formData.participantName.trim(),
                participantEmail: formData.participantEmail.trim(),
                participantPhone: formData.participantPhone.trim(),
                ticketId: selectedTicket,
                answers: registrationAnswers,
            };

            console.log(
                "Registration Payload:",
                registrationData
            );

            const response =
                await registrationService.registerParticipant(
                    slug,
                    registrationData
                );

            const responseData =
                response?.data?.data ??
                response?.data ??
                response;

            if (
                responseData?.success === false ||
                response?.success === false
            ) {
                throw new Error(
                    responseData?.message ||
                    response?.message ||
                    "Registration failed"
                );
            }

            toast.success("Registration successful!");

            setFormData({
                participantName: "",
                participantEmail: "",
                participantPhone: "",
            });

            setAnswers({});

            await fetchEventDetails();
        } catch (error) {
            console.error("Registration error:", error);

            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Registration failed"
            );
        } finally {
            setSubmitting(false);
        }
    };

    // =====================================
    // DYNAMIC FIELD RENDERER
    // =====================================

    const renderDynamicField = (field) => {
        if (!field.enabled) return null;

        if (isDefaultParticipantField(field)) return null;

        const commonProps = {
            id: field.fieldId,
            name: field.fieldId,
            required: field.required,
            placeholder:
                field.placeholder || `Enter ${field.label}`,
            value: answers[field.fieldId] ?? "",
            onChange: (e) =>
                handleAnswerChange(
                    field.fieldId,
                    e.target.value
                ),
            className:
                "w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100",
        };

        return (
            <div
                key={field.fieldId}
                className="space-y-2"
            >
                <label
                    htmlFor={field.fieldId}
                    className="block text-sm font-semibold text-gray-700"
                >
                    {field.label}

                    {field.required && (
                        <span className="ml-1 text-red-500">
                            *
                        </span>
                    )}
                </label>

                {field.type === "textarea" ? (
                    <textarea
                        {...commonProps}
                        rows={4}
                    />
                ) : field.type === "dropdown" ? (
                    <select {...commonProps}>
                        <option value="">
                            Select {field.label}
                        </option>

                        {field.options?.map((option) => (
                            <option
                                key={option}
                                value={option}
                            >
                                {option}
                            </option>
                        ))}
                    </select>
                ) : field.type === "radio" ? (
                    <div className="space-y-2">
                        {field.options?.map((option) => (
                            <label
                                key={option}
                                className="flex items-center gap-2 text-sm text-gray-700"
                            >
                                <input
                                    type="radio"
                                    name={field.fieldId}
                                    value={option}
                                    checked={
                                        answers[field.fieldId] === option
                                    }
                                    required={field.required}
                                    onChange={() =>
                                        handleAnswerChange(
                                            field.fieldId,
                                            option
                                        )
                                    }
                                />

                                {option}
                            </label>
                        ))}
                    </div>
                ) : field.type === "checkbox" ? (
                    <div className="space-y-2">
                        {field.options?.map((option) => (
                            <label
                                key={option}
                                className="flex items-center gap-2 text-sm text-gray-700"
                            >
                                <input
                                    type="checkbox"
                                    checked={(
                                        answers[field.fieldId] || []
                                    ).includes(option)}
                                    onChange={(e) =>
                                        handleCheckboxChange(
                                            field.fieldId,
                                            option,
                                            e.target.checked
                                        )
                                    }
                                />

                                {option}
                            </label>
                        ))}
                    </div>
                ) : (
                    <input
                        {...commonProps}
                        type={
                            [
                                "text",
                                "email",
                                "number",
                                "date",
                            ].includes(field.type)
                                ? field.type
                                : "text"
                        }
                        min={
                            field.type === "number"
                                ? field.validation?.min
                                : undefined
                        }
                        max={
                            field.type === "number"
                                ? field.validation?.max
                                : undefined
                        }
                        minLength={field.validation?.minLength}
                        maxLength={field.validation?.maxLength}
                    />
                )}
            </div>
        );
    };

    // =====================================
    // LOADING
    // =====================================

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <LoaderCircle className="w-10 h-10 animate-spin text-blue-600" />
            </div>
        );
    }

    // =====================================
    // EVENT NOT FOUND
    // =====================================

    if (!event) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold text-gray-800">
                    Event not found
                </h2>

                <Link
                    to="/events"
                    className="mt-4 text-blue-600 hover:underline"
                >
                    Back to Events
                </Link>
            </div>
        );
    }

    // =====================================
    // EVENT DATE
    // =====================================

    const eventDate = event.eventDate
        ? new Date(event.eventDate).toLocaleDateString(
            "en-IN",
            {
                day: "numeric",
                month: "long",
                year: "numeric",
            }
        )
        : "Date not available";

    // =====================================
    // REGISTRATION STATUS
    // =====================================

    const registrationAvailable = Boolean(
        event.registrationOpen &&
        registrationForm?.isPublished
    );

    // =====================================
    // MAIN UI
    // =====================================

    return (
        <div className="min-h-screen bg-gray-50">

            <Navbar />

            <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

                <Link
                    to="/events"
                    className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600"
                >
                    <ArrowLeft size={18} />
                    Back to Events
                </Link>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">

                    {/* EVENT DETAILS */}

                    <div className="space-y-7 lg:col-span-2">

                        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

                            {/* EVENT BANNER - SHOW FULL IMAGE */}

                            {event.banner && (
                                <div className="flex h-[300px] w-full items-center justify-center overflow-hidden rounded-t-2xl bg-gray-100 sm:h-[400px] lg:h-[500px]">

                                    <img
                                        src={getBannerUrl(event.banner)}
                                        alt={
                                            event.eventName ||
                                            "Event Banner"
                                        }
                                        className="block h-full w-full object-contain object-center"
                                        onError={(e) => {
                                            e.currentTarget.style.display =
                                                "none";
                                        }}
                                    />

                                </div>
                            )}

                            {/* EVENT INFORMATION */}

                            <div className="p-6 sm:p-8">

                                <span className="rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold capitalize text-blue-700">
                                    {event.category}
                                </span>

                                <h1 className="mt-5 text-3xl font-bold text-gray-900 sm:text-4xl">
                                    {event.eventName}
                                </h1>

                                <p className="mt-5 whitespace-pre-line leading-7 text-gray-600">
                                    {event.description}
                                </p>

                                <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">

                                    {/* DATE */}

                                    <div className="flex items-center gap-3">
                                        <CalendarDays className="text-blue-600" />

                                        <div>
                                            <p className="text-sm text-gray-500">
                                                Event Date
                                            </p>

                                            <p className="font-semibold">
                                                {eventDate}
                                            </p>
                                        </div>
                                    </div>

                                    {/* TIME */}

                                    <div className="flex items-center gap-3">
                                        <Clock className="text-blue-600" />

                                        <div>
                                            <p className="text-sm text-gray-500">
                                                Event Time
                                            </p>

                                            <p className="font-semibold">
                                                {event.startTime} - {event.endTime}
                                            </p>
                                        </div>
                                    </div>

                                    {/* VENUE */}

                                    <div className="flex items-center gap-3">
                                        <MapPin className="text-blue-600" />

                                        <div>
                                            <p className="text-sm text-gray-500">
                                                Venue
                                            </p>

                                            <p className="font-semibold">
                                                {event.venue}, {event.location}
                                            </p>
                                        </div>
                                    </div>

                                    {/* REGISTRATIONS */}

                                    <div className="flex items-center gap-3">
                                        <Users className="text-blue-600" />

                                        <div>
                                            <p className="text-sm text-gray-500">
                                                Registrations
                                            </p>

                                            <p className="font-semibold">
                                                {event.totalRegistrations || 0}
                                            </p>
                                        </div>
                                    </div>

                                </div>

                                {/* ORGANIZER */}

                                {event.organizerName && (
                                    <div className="mt-8 border-t pt-6">

                                        <p className="text-sm text-gray-500">
                                            Organized by
                                        </p>

                                        <p className="mt-1 font-semibold text-gray-900">
                                            {event.organizerName}
                                        </p>

                                    </div>
                                )}

                            </div>
                        </div>
                    </div>

                    {/* TICKETS AND REGISTRATION */}

                    <aside>

                        <div className="sticky top-6 rounded-2xl bg-white p-6 shadow-sm">

                            <h2 className="text-2xl font-bold text-gray-900">
                                Event Registration
                            </h2>

                            {/* AVAILABLE TICKETS */}

                            <div className="mt-6">

                                <h3 className="mb-4 flex items-center gap-2 font-semibold text-gray-900">
                                    <Ticket size={20} />
                                    Available Tickets
                                </h3>

                                {tickets.length > 0 ? (

                                    <div className="space-y-3">

                                        {tickets.map((ticket) => (

                                            <label
                                                key={ticket._id}
                                                className={`block cursor-pointer rounded-xl border p-4 transition ${
                                                    selectedTicket === ticket._id
                                                        ? "border-blue-600 bg-blue-50"
                                                        : "border-gray-200 hover:border-blue-300"
                                                }`}
                                            >

                                                <div className="flex items-start justify-between gap-3">

                                                    <div className="flex gap-3">

                                                        <input
                                                            type="radio"
                                                            name="ticket"
                                                            value={ticket._id}
                                                            checked={
                                                                selectedTicket === ticket._id
                                                            }
                                                            onChange={() =>
                                                                setSelectedTicket(ticket._id)
                                                            }
                                                            className="mt-1"
                                                        />

                                                        <div>

                                                            <p className="font-semibold text-gray-900">
                                                                {ticket.ticketName}
                                                            </p>

                                                            <p className="mt-1 text-xs capitalize text-gray-500">
                                                                {ticket.category}
                                                            </p>

                                                            {ticket.description && (
                                                                <p className="mt-1 text-sm text-gray-500">
                                                                    {ticket.description}
                                                                </p>
                                                            )}

                                                            <p className="mt-1 text-xs text-gray-500">
                                                                {ticket.remaining ??
                                                                    ticket.quantity ??
                                                                    "Available"}{" "}
                                                                tickets left
                                                            </p>

                                                        </div>

                                                    </div>

                                                    <p className="font-bold text-gray-900">
                                                        {Number(ticket.price) === 0
                                                            ? "Free"
                                                            : `₹${ticket.price}`}
                                                    </p>

                                                </div>

                                            </label>

                                        ))}

                                    </div>

                                ) : (

                                    <div className="rounded-xl bg-yellow-50 p-4 text-sm text-yellow-800">

                                        <AlertCircle
                                            size={18}
                                            className="mb-2"
                                        />

                                        No tickets are currently available.

                                    </div>

                                )}

                            </div>

                            {/* REGISTRATION FORM */}

                            {registrationAvailable ? (

                                <form
                                    onSubmit={handleRegister}
                                    className="mt-6 space-y-5 border-t pt-6"
                                >

                                    <h3 className="font-semibold text-gray-900">
                                        Participant Details
                                    </h3>

                                    {/* FULL NAME */}

                                    <div>

                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Full Name *
                                        </label>

                                        <input
                                            type="text"
                                            name="participantName"
                                            value={formData.participantName}
                                            onChange={handleInputChange}
                                            placeholder="Enter your full name"
                                            required
                                            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                                        />

                                    </div>

                                    {/* EMAIL */}

                                    <div>

                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Email Address *
                                        </label>

                                        <input
                                            type="email"
                                            name="participantEmail"
                                            value={formData.participantEmail}
                                            onChange={handleInputChange}
                                            placeholder="Enter your email"
                                            required
                                            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                                        />

                                    </div>

                                    {/* PHONE */}

                                    <div>

                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Phone Number
                                        </label>

                                        <input
                                            type="tel"
                                            name="participantPhone"
                                            value={formData.participantPhone}
                                            onChange={handleInputChange}
                                            placeholder="Enter your phone number"
                                            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                                        />

                                    </div>

                                    {/* DYNAMIC FORM */}

                                    <div className="border-t pt-5">

                                        <h3 className="mb-4 font-semibold text-gray-900">
                                            {registrationForm.title}
                                        </h3>

                                        {registrationForm.description && (
                                            <p className="mb-5 text-sm text-gray-500">
                                                {registrationForm.description}
                                            </p>
                                        )}

                                        <div className="space-y-5">

                                            {[...(registrationForm.fields || [])]
                                                .sort(
                                                    (a, b) =>
                                                        (a.order || 0) -
                                                        (b.order || 0)
                                                )
                                                .map(renderDynamicField)}

                                        </div>

                                    </div>

                                    {/* SUBMIT BUTTON */}

                                    <button
                                        type="submit"
                                        disabled={
                                            submitting ||
                                            !selectedTicket
                                        }
                                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                                    >

                                        {submitting ? (
                                            <>
                                                <LoaderCircle
                                                    className="animate-spin"
                                                    size={20}
                                                />
                                                Registering...
                                            </>
                                        ) : (
                                            <>
                                                <CheckCircle size={20} />
                                                Register Now
                                            </>
                                        )}

                                    </button>

                                    {!selectedTicket && (
                                        <p className="text-center text-xs text-red-500">
                                            Please select an available ticket to register.
                                        </p>
                                    )}

                                    <p className="text-center text-xs text-gray-500">
                                        Your registration will be confirmed after successful submission.
                                    </p>

                                </form>

                            ) : (

                                <div className="mt-6 rounded-xl bg-yellow-50 p-4 text-sm text-yellow-800">

                                    {!event.registrationOpen
                                        ? "Registration is currently closed."
                                        : !registrationForm
                                            ? "Registration form has not been published."
                                            : "Registration is currently unavailable."}

                                </div>

                            )}

                        </div>

                    </aside>

                </div>

            </main>

        </div>
    );
};

export default EventDetails;
