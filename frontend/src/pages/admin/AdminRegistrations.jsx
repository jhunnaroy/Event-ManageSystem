import { useEffect, useState } from "react";
import { Users, RefreshCw } from "lucide-react";
import adminService from "../../services/adminService.js";

const AdminRegistrations = () => {
    const [registrations, setRegistrations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchRegistrations = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await adminService.getRegistrations();

            setRegistrations(
                response?.registrations ||
                response?.data?.registrations ||
                []
            );
        } catch (err) {
            setError(err.message || "Failed to load registrations.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRegistrations();
    }, []);

    return (
        <div className="p-6">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold">Manage Registrations</h1>
                    <p className="text-gray-500">
                        View all event registrations.
                    </p>
                </div>

                <button
                    onClick={fetchRegistrations}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white"
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </div>

            {loading ? (
                <p>Loading registrations...</p>
            ) : error ? (
                <p className="text-red-500">{error}</p>
            ) : registrations.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-xl border">
                    <Users className="mx-auto mb-3 text-gray-400" size={40} />
                    <p className="text-gray-600">No registrations found.</p>
                </div>
            ) : (
                <div className="overflow-x-auto bg-white rounded-xl border">
                    <table className="w-full text-left">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-4">Participant</th>
                                <th className="p-4">Event</th>
                                <th className="p-4">Ticket</th>
                                <th className="p-4">Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {registrations.map((registration) => (
                                <tr key={registration._id} className="border-t">
                                    <td className="p-4">
                                        {registration.name ||
                                            registration.participantName ||
                                            registration.email ||
                                            "N/A"}
                                    </td>

                                    <td className="p-4">
                                        {registration.event?.name || "N/A"}
                                    </td>

                                    <td className="p-4">
                                        {registration.ticket?.name || "N/A"}
                                    </td>

                                    <td className="p-4">
                                        {registration.status || "N/A"}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default AdminRegistrations;