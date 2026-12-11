import { useMemo, useState } from "react";
import {
    Search,
    Users,
    Trash2,
    Mail,
    ShieldCheck,
} from "lucide-react";

const initialUsers = [
    {
        id: 1,
        name: "Rahul Sharma",
        email: "rahul@example.com",
        role: "Participant",
        status: "Active",
    },
    {
        id: 2,
        name: "Priya Singh",
        email: "priya@example.com",
        role: "Participant",
        status: "Active",
    },
    {
        id: 3,
        name: "Amit Kumar",
        email: "amit@example.com",
        role: "Participant",
        status: "Inactive",
    },
    {
        id: 4,
        name: "Sneha Verma",
        email: "sneha@example.com",
        role: "Participant",
        status: "Active",
    },
];

const ManageUser = () => {
    const [users, setUsers] = useState(initialUsers);
    const [search, setSearch] = useState("");

    const filteredUsers = useMemo(() => {
        return users.filter(
            (user) =>
                user.name.toLowerCase().includes(search.toLowerCase()) ||
                user.email.toLowerCase().includes(search.toLowerCase())
        );
    }, [users, search]);

    const deleteUser = (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to remove this user from the list?"
        );

        if (!confirmed) return;

        setUsers((previous) =>
            previous.filter((user) => user.id !== id)
        );
    };

    const toggleStatus = (id) => {
        setUsers((previous) =>
            previous.map((user) =>
                user.id === id
                    ? {
                          ...user,
                          status: user.status === "Active" ? "Inactive" : "Active",
                      }
                    : user
            )
        );
    };

    return (
        <div className="space-y-6">

            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Manage Users
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    View and manage registered platform users.
                </p>
            </div>

            {/* User Stats */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-gray-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">
                                Total Users
                            </p>
                            <h2 className="mt-2 text-2xl font-bold text-gray-900">
                                {users.length}
                            </h2>
                        </div>

                        <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
                            <Users size={23} />
                        </div>
                    </div>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">
                                Active Users
                            </p>
                            <h2 className="mt-2 text-2xl font-bold text-gray-900">
                                {users.filter((user) => user.status === "Active").length}
                            </h2>
                        </div>

                        <div className="rounded-xl bg-green-100 p-3 text-green-600">
                            <ShieldCheck size={23} />
                        </div>
                    </div>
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
                        placeholder="Search users by name or email..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                </div>
            </div>

            {/* Users Table */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <div className="border-b border-gray-100 p-5">
                    <h2 className="font-bold text-gray-900">
                        All Users
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                        {filteredUsers.length} users found
                    </p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[650px] text-left text-sm">
                        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                            <tr>
                                <th className="px-5 py-4">User</th>
                                <th className="px-5 py-4">Email</th>
                                <th className="px-5 py-4">Role</th>
                                <th className="px-5 py-4">Status</th>
                                <th className="px-5 py-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {filteredUsers.map((user) => (
                                <tr key={user.id} className="hover:bg-gray-50">
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
                                                {user.name.charAt(0)}
                                            </div>

                                            <span className="font-semibold text-gray-800">
                                                {user.name}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 text-gray-500">
                                        <div className="flex items-center gap-2">
                                            <Mail size={15} />
                                            {user.email}
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 text-gray-600">
                                        {user.role}
                                    </td>

                                    <td className="px-5 py-4">
                                        <button
                                            onClick={() => toggleStatus(user.id)}
                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                user.status === "Active"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-gray-100 text-gray-600"
                                            }`}
                                        >
                                            {user.status}
                                        </button>
                                    </td>

                                    <td className="px-5 py-4">
                                        <button
                                            onClick={() => deleteUser(user.id)}
                                            className="text-red-500 hover:text-red-700"
                                            title="Delete user"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {filteredUsers.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-5 py-12 text-center text-gray-500">
                                        No users found.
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

export default ManageUser;