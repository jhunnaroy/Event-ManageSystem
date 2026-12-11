import { useState } from "react";
import {
    Mail,
    Phone,
    MapPin,
    Clock,
    Send,
    MessageCircle,
    CalendarDays,
    CheckCircle2,
} from "lucide-react";
import toast from "react-hot-toast";

const Contact = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const contactDetails = [
        {
            icon: Mail,
            title: "Email Us",
            value: "support@eventify.com",
            description: "Send us an email anytime.",
        },
        {
            icon: Phone,
            title: "Call Us",
            value: "+91 98765 43210",
            description: "Available during business hours.",
        },
        {
            icon: MapPin,
            title: "Our Location",
            value: "India",
            description: "Serving event organizers everywhere.",
        },
        {
            icon: Clock,
            title: "Working Hours",
            value: "Mon - Sat",
            description: "9:00 AM - 6:00 PM",
        },
    ];

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.subject.trim() ||
            !formData.message.trim()
        ) {
            toast.error("Please fill in all fields.");
            return;
        }

        if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
        ) {
            toast.error("Please enter a valid email address.");
            return;
        }

        // Connect this form to your contact API when implemented.
        setIsSubmitting(true);

        try {
            // API integration will go here.
            toast.success("Form validated! Contact API integration is pending.");

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: "",
            });
        } catch (error) {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="bg-gradient-to-br from-indigo-700 via-indigo-800 to-purple-900 px-4 py-20 text-center text-white sm:py-24">
                <div className="mx-auto max-w-3xl">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
                        <MessageCircle size={32} />
                    </div>

                    <h1 className="mt-6 text-4xl font-extrabold sm:text-5xl">
                        Let's talk
                    </h1>

                    <p className="mt-5 leading-8 text-indigo-100 sm:text-lg">
                        Have a question, need help, or want to work with us?
                        We'd love to hear from you.
                    </p>
                </div>
            </section>

            {/* Contact Information */}
            <section className="px-4 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {contactDetails.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                        <Icon size={23} />
                                    </div>

                                    <h3 className="mt-5 font-bold text-gray-900">
                                        {item.title}
                                    </h3>

                                    <p className="mt-2 break-words text-sm font-semibold text-indigo-600">
                                        {item.value}
                                    </p>

                                    <p className="mt-2 text-sm text-gray-500">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section className="bg-gray-50 px-4 py-16 sm:py-20">
                <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
                    {/* Left Content */}
                    <div>
                        <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
                            Contact Us
                        </span>

                        <h2 className="mt-4 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
                            We'd love to hear from you.
                        </h2>

                        <p className="mt-5 max-w-lg leading-8 text-gray-500">
                            Whether you have questions about creating an
                            event, managing registrations, or using Eventify,
                            our team is here to help.
                        </p>

                        <div className="mt-10 space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
                                    <CheckCircle2 size={22} />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        Quick Support
                                    </h3>
                                    <p className="mt-1 text-sm leading-6 text-gray-500">
                                        Get assistance with your event
                                        management questions.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
                                    <CalendarDays size={22} />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        Event Assistance
                                    </h3>
                                    <p className="mt-1 text-sm leading-6 text-gray-500">
                                        We can help you understand how to
                                        organize and manage your events.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-9">
                        <h3 className="text-2xl font-bold text-gray-900">
                            Send us a message
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            Fill out the form below and we'll get back to you.
                        </p>

                        <form
                            onSubmit={handleSubmit}
                            className="mt-8 space-y-5"
                        >
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Your Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="How can we help?"
                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Your Message
                                </label>

                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="5"
                                    placeholder="Write your message here..."
                                    className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {isSubmitting
                                    ? "Sending..."
                                    : "Send Message"}

                                <Send size={18} />
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;