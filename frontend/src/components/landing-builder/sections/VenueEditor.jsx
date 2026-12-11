import { MapPin, Globe, Building2 } from "lucide-react";

const VenueEditor = ({ value = {}, onChange }) => {
    const defaultData = {
        name: "",
        address: "",
        city: "",
        state: "",
        country: "",
        mapUrl: "",
        description: "",
    };

    const data = { ...defaultData, ...value };

    const update = (field, newValue) => {
        onChange?.({ ...data, [field]: newValue });
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl font-bold text-gray-900">
                    Venue Information
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Add the location and directions for your event.
                </p>
            </div>

            <div className="rounded-xl bg-indigo-50 p-4">
                <div className="flex items-center gap-2 text-indigo-700">
                    <MapPin size={20} />
                    <span className="text-sm font-semibold">
                        Event Location
                    </span>
                </div>
                <p className="mt-2 text-xs leading-6 text-indigo-600">
                    Provide accurate venue details so participants can
                    easily find your event.
                </p>
            </div>

            <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Venue Name
                </label>
                <div className="relative">
                    <Building2 className="absolute left-3 top-3.5 text-gray-400" size={18} />
                    <input
                        value={data.name}
                        onChange={(e) => update("name", e.target.value)}
                        placeholder="Convention Center"
                        className="w-full rounded-xl border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
                    />
                </div>
            </div>

            <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Full Address
                </label>
                <textarea
                    rows="3"
                    value={data.address}
                    onChange={(e) => update("address", e.target.value)}
                    placeholder="Enter complete venue address..."
                    className="w-full resize-none rounded-xl border border-gray-300 p-3 text-sm outline-none focus:border-indigo-500"
                />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                    ["city", "City", "Jodhpur"],
                    ["state", "State", "Rajasthan"],
                    ["country", "Country", "India"],
                ].map(([field, label, placeholder]) => (
                    <div key={field}>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            {label}
                        </label>
                        <input
                            value={data[field]}
                            onChange={(e) => update(field, e.target.value)}
                            placeholder={placeholder}
                            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                        />
                    </div>
                ))}
            </div>

            <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                    <Globe size={17} />
                    Google Maps Link
                </label>
                <input
                    type="url"
                    value={data.mapUrl}
                    onChange={(e) => update("mapUrl", e.target.value)}
                    placeholder="https://maps.google.com/..."
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Additional Venue Information
                </label>
                <textarea
                    rows="4"
                    value={data.description}
                    onChange={(e) => update("description", e.target.value)}
                    placeholder="Parking, transport, entry instructions..."
                    className="w-full resize-none rounded-xl border border-gray-300 p-3 text-sm outline-none focus:border-indigo-500"
                />
            </div>
        </div>
    );
};

export default VenueEditor;