import { useMemo, useState } from "react";
import {
    Search,
    Building2,
    Mail,
    Phone,
    Trash2,
    CheckCircle,
    XCircle,
} from "lucide-react";

const initialOrganizations = [
    {
        id: 1,
        name: "Tech Community",
        email: "contact@techcommunity.com",
        phone: "+91 9876543210",
        events: 12,
        status: "Approved",
    },
    {
        id: 2,
        name: "Startup India",
        email: "hello@startupindia.com",
        phone: "+91 9876543211",
        events: 8,
        status: "Approved",
    },
    {
        id: 3,
        name: "AI Society",
        email: "contact@aisociety.com",
        phone: "+91 9876543212",
        events: 4,
        status: "Pending",
    },
    {
        id: 4,
        name: "Developer Network",
        email: "team@devnetwork.com",
        phone: "+91 9876543213",
        events: 6,
        status: "Approved",
    },
];

const Organizations = () => {
    const [organizations, setOrganizations] = useState(initialOrganizations);
    const [search, setSearch] = useState("");

    const filteredOrganizations = useMemo(() => {
        return organizations.filter(
            (organization) =>
                organization.name.toLowerCase().includes(search.toLowerCase()) ||
                organization.email.toLowerCase().includes(search.toLowerCase())
        );
    }, [organizations, search]);

    const updateStatus = (id, newStatus) => {
        setOrganizations((previous) =>
            previous.map((organization) =>
                organization.id === id
                    ? { ...organization, status: newStatus }
                    : organization
            )
        );
    };

    const deleteOrganization = (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to remove this organization from the list?"
        );

        if (!confirmed) return;

        setOrganizations((previous) =>
            previous.filter((organization) => organization.id !== id)
        );
    };

    return (
        <div className="space-y-6">

            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Organizations
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Manage organizations registered on your platform.
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-gray-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">
                                Total Organizations
                            </p>
                            <h2 className="mt-2 text-2xl font-bold text-gray-900">
                                {organizations.length}
                            </h2>
                        </div>

                        <Building2 className="text-indigo-600" size={25} />
                    </div>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-5">
                    <p className="text-sm text-gray-500">
                        Approved
                    </p>
                    <h2 className="mt-2 text-2xl font-bold text-green-600">
                        {organizations.filter((item) => item.status === "Approved").length}
                    </h2>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-5">
                    <p className="text-sm text-gray-500">
                        Pending Approval
                    </p>
                    <h2 className="mt-2 text-2xl font-bold text-orange-500">
                        {organizations.filter((item) => item.status === "Pending").length}
                    </h2>
                </div>
            </div>

            {/* Search */}
            <div className="rounded-2xl border border-gray-200 bg-white p-4">
                <div className="relative">
                    <Search
                        size={19}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        type="text"
                        placeholder="Search organizations..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                </div>
            </div>

            {/* Organizations Table */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <div className="border-b border-gray-100 p-5">
                    <h2 className="font-bold text-gray-900">
                        All Organizations
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                        {filteredOrganizations.length} organizations found
                    </p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left text-sm">
                        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                            <tr>
                                <th className="px-5 py-4">Organization</th>
                                <th className="px-5 py-4">Contact</th>
                                <th className="px-5 py-4">Phone</th>
                                <th className="px-5 py-4">Events</th>
                                <th className="px-5 py-4">Status</th>
                                <th className="px-5 py-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {filteredOrganizations.map((organization) => (
                                <tr key={organization.id} className="hover:bg-gray-50">
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                                                <Building2 size={20} />
                                            </div>

                                            <span className="font-semibold text-gray-800">
                                                {organization.name}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 text-gray-500">
                                        <div className="flex items-center gap-2">
                                            <Mail size={15} />
                                            {organization.email}
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 text-gray-500">
                                        <div className="flex items-center gap-2">
                                            <Phone size={15} />
                                            {organization.phone}
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 font-semibold text-gray-700">
                                        {organization.events}
                                    </td>

                                    <td className="px-5 py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                organization.status === "Approved"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-orange-100 text-orange-700"
                                            }`}
                                        >
                                            {organization.status}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            {organization.status === "Pending" ? (
                                                <button
                                                    onClick={() =>
                                                        updateStatus(organization.id, "Approved")
                                                    }
                                                    title="Approve organization"
                                                    className="text-green-600 hover:text-green-800"
                                                >
                                                    <CheckCircle size={19} />
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() =>
                                                        updateStatus(organization.id, "Pending")
                                                    }
                                                    title="Mark as pending"
                                                    className="text-orange-500 hover:text-orange-700"
                                                >
                                                    <XCircle size={19} />
                                                </button>
                                            )}

                                            <button
                                                onClick={() =>
                                                    deleteOrganization(organization.id)
                                                }
                                                title="Delete organization"
                                                className="text-red-500 hover:text-red-700"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {filteredOrganizations.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="px-5 py-12 text-center text-gray-500">
                                        No organizations found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Organizations;