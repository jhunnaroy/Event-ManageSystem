import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
    Ticket,
    Plus,
    Users,
    Edit,
    Trash2,
    X,
    LoaderCircle,
    CheckCircle2,
    AlertCircle,
    Power,
    PowerOff,
    IndianRupee,
} from "lucide-react";

import toast from "react-hot-toast";
import ticketService from "../../services/ticketService.js";

const initialFormData = {
    ticketName: "",
    description: "",
    category: "general",
    quantity: "",
};

const TicketManager = ({ eventId: propEventId }) => {
    // Get eventId directly from URL
    const { eventId: urlEventId } = useParams();

    // Support both URL params and props
    const eventId = propEventId || urlEventId;

    const [tickets, setTickets] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    const [showModal, setShowModal] = useState(false);
    const [editingTicket, setEditingTicket] = useState(null);
    const [formData, setFormData] = useState(initialFormData);

    // Fetch tickets
    const fetchTickets = async () => {
        if (!eventId) {
            toast.error("Event ID is missing");
            setIsLoading(false);
            return;
        }

        try {
            setIsLoading(true);

            const response = await ticketService.getTickets(eventId);

            const ticketList =
                response?.data?.data ??
                response?.data?.tickets ??
                response?.data ??
                response?.tickets ??
                [];

            setTickets(Array.isArray(ticketList) ? ticketList : []);

        } catch (error) {
            console.error("Fetch tickets error:", error);

            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Failed to load tickets"
            );
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchTickets();
    }, [eventId]);

    // Statistics
    const totalTickets = tickets.reduce(
        (total, ticket) =>
            total + Number(ticket.quantity || 0),
        0
    );

    const soldTickets = tickets.reduce(
        (total, ticket) =>
            total + Number(ticket.sold || 0),
        0
    );

    const remainingTickets = tickets.reduce(
        (total, ticket) =>
            total + Number(
                ticket.remaining ??
                Math.max(
                    0,
                    Number(ticket.quantity || 0) -
                    Number(ticket.sold || 0)
                )
            ),
        0
    );

    // Create ticket
    const handleCreate = () => {
        setEditingTicket(null);
        setFormData(initialFormData);
        setShowModal(true);
    };

    // Edit ticket
    const handleEdit = (ticket) => {
        setEditingTicket(ticket);

        setFormData({
            ticketName: ticket.ticketName || "",
            description: ticket.description || "",
            category: ticket.category || "general",
            quantity: ticket.quantity || "",
        });

        setShowModal(true);
    };

    // Input change
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // Submit ticket
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!eventId) {
            toast.error("Event ID is missing");
            return;
        }

        const quantity = Number(formData.quantity);

        if (!formData.ticketName.trim()) {
            toast.error("Please enter ticket name");
            return;
        }

        if (!Number.isInteger(quantity) || quantity <= 0) {
            toast.error("Quantity must be a positive whole number");
            return;
        }

        if (
            editingTicket &&
            quantity < Number(editingTicket.sold || 0)
        ) {
            toast.error(
                "Quantity cannot be less than tickets already sold"
            );
            return;
        }

        const ticketData = {
            ticketName: formData.ticketName.trim(),
            description: formData.description.trim(),
            category: formData.category,
            quantity,
            price: 0,
        };

        try {
            setIsSaving(true);

            if (editingTicket) {
                await ticketService.updateTicket(
                    editingTicket._id,
                    ticketData
                );

                toast.success("Ticket updated successfully");
            } else {
                await ticketService.createTicket(
                    eventId,
                    ticketData
                );

                toast.success("Ticket created successfully");
            }

            setShowModal(false);
            setFormData(initialFormData);
            setEditingTicket(null);

            await fetchTickets();

        } catch (error) {
            console.error("Save ticket error:", error);

            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Unable to save ticket"
            );
        } finally {
            setIsSaving(false);
        }
    };

    // Delete ticket
    const handleDelete = async (ticket) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${ticket.ticketName}"?`
        );

        if (!confirmed) return;

        try {
            await ticketService.deleteTicket(ticket._id);

            toast.success("Ticket deleted successfully");

            await fetchTickets();

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Unable to delete ticket"
            );
        }
    };

    // Activate / Deactivate ticket
    const handleToggleStatus = async (ticket) => {
        try {
            if (ticket.isActive) {
                await ticketService.deactivateTicket(ticket._id);
                toast.success("Ticket deactivated");
            } else {
                await ticketService.activateTicket(ticket._id);
                toast.success("Ticket activated");
            }

            await fetchTickets();

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Unable to update ticket status"
            );
        }
    };

    // Category styling
    const getCategoryStyle = (category) => {
        const styles = {
            general: "bg-blue-50 text-blue-700",
            student: "bg-purple-50 text-purple-700",
            vip: "bg-amber-50 text-amber-700",
            other: "bg-gray-100 text-gray-700",
        };

        return styles[category] || styles.other;
    };

    // Missing event ID
    if (!eventId) {
        return (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
                <AlertCircle
                    size={35}
                    className="mx-auto text-red-500"
                />

                <h2 className="mt-4 text-lg font-bold text-red-700">
                    Event ID is missing
                </h2>

                <p className="mt-2 text-sm text-red-600">
                    Please open ticket management from your event.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-7">

            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
                        Ticket Management
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Create and manage ticket categories for your event.
                    </p>
                </div>

                <button
                    onClick={handleCreate}
                    className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700"
                >
                    <Plus size={19} />
                    Create Ticket
                </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    title="Total Tickets"
                    value={totalTickets}
                    icon={Ticket}
                    color="indigo"
                />

                <StatCard
                    title="Tickets Sold"
                    value={soldTickets}
                    icon={Users}
                    color="blue"
                />

                <StatCard
                    title="Remaining Tickets"
                    value={remainingTickets}
                    icon={CheckCircle2}
                    color="green"
                />

                <StatCard
                    title="Ticket Categories"
                    value={tickets.length}
                    icon={IndianRupee}
                    color="orange"
                />
            </div>

            {/* Ticket List */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">

                <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="font-bold text-gray-900">
                            Your Ticket Categories
                        </h2>

                        <p className="mt-1 text-xs text-gray-500">
                            Manage availability and ticket quantities.
                        </p>
                    </div>

                    <span className="w-fit rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-600">
                        {tickets.length} Categories
                    </span>
                </div>

                {isLoading ? (
                    <div className="flex justify-center py-16">
                        <LoaderCircle
                            size={35}
                            className="animate-spin text-indigo-600"
                        />
                    </div>
                ) : tickets.length === 0 ? (
                    <div className="px-5 py-16 text-center">
                        <Ticket
                            size={35}
                            className="mx-auto text-indigo-600"
                        />

                        <h3 className="mt-5 text-lg font-bold text-gray-900">
                            No tickets created yet
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            Create your first ticket category.
                        </p>

                        <button
                            onClick={handleCreate}
                            className="mt-6 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700"
                        >
                            Create First Ticket
                        </button>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                                <tr>
                                    <th className="px-6 py-4">Ticket</th>
                                    <th className="px-6 py-4">Category</th>
                                    <th className="px-6 py-4">Quantity</th>
                                    <th className="px-6 py-4">Sold</th>
                                    <th className="px-6 py-4">Remaining</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100">
                                {tickets.map((ticket) => (
                                    <tr
                                        key={ticket._id}
                                        className="hover:bg-gray-50"
                                    >
                                        <td className="px-6 py-5">
                                            <p className="font-bold text-gray-900">
                                                {ticket.ticketName}
                                            </p>

                                            <p className="mt-1 text-xs text-gray-500">
                                                {ticket.description || "No description"}
                                            </p>

                                            <span className="mt-2 inline-block text-xs font-semibold text-green-600">
                                                Free · ₹0
                                            </span>
                                        </td>

                                        <td className="px-6 py-5">
                                            <span
                                                className={`rounded-full px-3 py-1.5 text-xs font-bold capitalize ${getCategoryStyle(ticket.category)}`}
                                            >
                                                {ticket.category}
                                            </span>
                                        </td>

                                        <td className="px-6 py-5 text-sm">
                                            {ticket.quantity}
                                        </td>

                                        <td className="px-6 py-5 text-sm">
                                            {ticket.sold || 0}
                                        </td>

                                        <td className="px-6 py-5 text-sm">
                                            {ticket.remaining ??
                                                Math.max(
                                                    0,
                                                    Number(ticket.quantity || 0) -
                                                    Number(ticket.sold || 0)
                                                )}
                                        </td>

                                        <td className="px-6 py-5">
                                            <span
                                                className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                                                    ticket.isActive
                                                        ? "bg-green-50 text-green-700"
                                                        : "bg-red-50 text-red-700"
                                                }`}
                                            >
                                                {ticket.isActive
                                                    ? "Active"
                                                    : "Inactive"}
                                            </span>
                                        </td>

                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => handleEdit(ticket)}
                                                    className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                                                    title="Edit"
                                                >
                                                    <Edit size={17} />
                                                </button>

                                                <button
                                                    onClick={() => handleToggleStatus(ticket)}
                                                    className="rounded-lg p-2 text-orange-600 hover:bg-orange-50"
                                                    title="Toggle status"
                                                >
                                                    {ticket.isActive ? (
                                                        <PowerOff size={17} />
                                                    ) : (
                                                        <Power size={17} />
                                                    )}
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(ticket)}
                                                    className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                                                    title="Delete"
                                                >
                                                    <Trash2 size={17} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Create / Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-gray-950/60 p-4 backdrop-blur-sm">
                    <div className="my-auto w-full max-w-lg rounded-2xl bg-white shadow-2xl">

                        <div className="flex items-center justify-between border-b border-gray-100 p-5">
                            <div>
                                <h2 className="text-lg font-extrabold text-gray-900">
                                    {editingTicket
                                        ? "Edit Ticket"
                                        : "Create New Ticket"}
                                </h2>

                                <p className="mt-1 text-xs text-gray-500">
                                    Configure your event ticket category.
                                </p>
                            </div>

                            <button
                                onClick={() => setShowModal(false)}
                                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                            >
                                <X size={21} />
                            </button>
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5 p-5 sm:p-6"
                        >
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Ticket Name *
                                </label>

                                <input
                                    type="text"
                                    name="ticketName"
                                    required
                                    maxLength={100}
                                    value={formData.ticketName}
                                    onChange={handleChange}
                                    placeholder="e.g. General Admission"
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Ticket Category *
                                </label>

                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none"
                                >
                                    <option value="general">General</option>
                                    <option value="student">Student</option>
                                    <option value="vip">VIP</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Total Quantity *
                                </label>

                                <input
                                    type="number"
                                    name="quantity"
                                    required
                                    min={editingTicket?.sold || 1}
                                    step="1"
                                    value={formData.quantity}
                                    onChange={handleChange}
                                    placeholder="Enter ticket quantity"
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                                />

                                {editingTicket && (
                                    <p className="mt-2 text-xs text-gray-500">
                                        Already sold: {editingTicket.sold || 0}.
                                        Quantity cannot be lower than sold tickets.
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    rows="3"
                                    maxLength={500}
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Describe this ticket category..."
                                    className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                                />
                            </div>

                            <div className="flex items-start gap-3 rounded-xl bg-green-50 p-4">
                                <AlertCircle
                                    size={19}
                                    className="mt-0.5 shrink-0 text-green-600"
                                />

                                <div>
                                    <p className="text-sm font-bold text-green-800">
                                        Free Ticket
                                    </p>

                                    <p className="mt-1 text-xs text-green-700">
                                        All tickets on this platform are free.
                                        No payment gateway is required.
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="flex-1 rounded-xl border border-gray-200 px-5 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={isSaving}
                                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-60"
                                >
                                    {isSaving ? (
                                        <>
                                            <LoaderCircle
                                                size={17}
                                                className="animate-spin"
                                            />
                                            Saving...
                                        </>
                                    ) : editingTicket
                                        ? "Update Ticket"
                                        : "Create Ticket"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

// Statistics Card
const StatCard = ({ title, value, icon: Icon, color }) => {
    const colors = {
        indigo: "bg-indigo-50 text-indigo-600",
        blue: "bg-blue-50 text-blue-600",
        green: "bg-green-50 text-green-600",
        orange: "bg-orange-50 text-orange-600",
    };

    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-500">
                        {title}
                    </p>

                    <h3 className="mt-3 text-2xl font-extrabold text-gray-900">
                        {value}
                    </h3>
                </div>

                <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${colors[color]}`}
                >
                    <Icon size={23} />
                </div>
            </div>
        </div>
    );
};

export default TicketManager;