import { Plus, Trash2, Handshake } from "lucide-react";

const SponsorsEditor = ({ value = [], onChange }) => {
    const addSponsor = () => {
        onChange?.([
            ...value,
            {
                id: crypto.randomUUID(),
                name: "",
                logo: "",
                website: "",
                category: "Gold",
            },
        ]);
    };

    const updateSponsor = (id, field, newValue) => {
        onChange?.(
            value.map((sponsor) =>
                sponsor.id === id
                    ? { ...sponsor, [field]: newValue }
                    : sponsor
            )
        );
    };

    const removeSponsor = (id) => {
        onChange?.(value.filter((sponsor) => sponsor.id !== id));
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-xl font-bold text-gray-900">
                        Event Sponsors
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Showcase the organizations supporting your event.
                    </p>
                </div>

                <button
                    onClick={addSponsor}
                    className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                    <Plus size={17} />
                    Add Sponsor
                </button>
            </div>

            <div className="space-y-4">
                {value.map((sponsor, index) => (
                    <div
                        key={sponsor.id}
                        className="rounded-xl border border-gray-200 p-4 sm:p-5"
                    >
                        <div className="mb-4 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Handshake className="text-indigo-600" size={20} />
                                <h3 className="font-semibold text-gray-800">
                                    Sponsor {index + 1}
                                </h3>
                            </div>

                            <button
                                onClick={() => removeSponsor(sponsor.id)}
                                className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>

                        <div className="mb-4 flex h-20 items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 p-3">
                            {sponsor.logo ? (
                                <img
                                    src={sponsor.logo}
                                    alt={sponsor.name || "Sponsor"}
                                    className="max-h-full max-w-full object-contain"
                                />
                            ) : (
                                <p className="text-xs text-gray-400">
                                    Sponsor logo preview
                                </p>
                            )}
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Sponsor Name
                                </label>
                                <input
                                    value={sponsor.name}
                                    onChange={(e) =>
                                        updateSponsor(
                                            sponsor.id,
                                            "name",
                                            e.target.value
                                        )
                                    }
                                    placeholder="Company name"
                                    className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-indigo-500"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Sponsor Logo URL
                                </label>
                                <input
                                    type="url"
                                    value={sponsor.logo}
                                    onChange={(e) =>
                                        updateSponsor(
                                            sponsor.id,
                                            "logo",
                                            e.target.value
                                        )
                                    }
                                    placeholder="https://example.com/logo.png"
                                    className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-indigo-500"
                                />
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">
                                        Website
                                    </label>
                                    <input
                                        type="url"
                                        value={sponsor.website}
                                        onChange={(e) =>
                                            updateSponsor(
                                                sponsor.id,
                                                "website",
                                                e.target.value
                                            )
                                        }
                                        placeholder="https://example.com"
                                        className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-indigo-500"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">
                                        Sponsor Category
                                    </label>
                                    <select
                                        value={sponsor.category}
                                        onChange={(e) =>
                                            updateSponsor(
                                                sponsor.id,
                                                "category",
                                                e.target.value
                                            )
                                        }
                                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm outline-none focus:border-indigo-500"
                                    >
                                        <option value="Platinum">Platinum</option>
                                        <option value="Gold">Gold</option>
                                        <option value="Silver">Silver</option>
                                        <option value="Bronze">Bronze</option>
                                        <option value="Partner">Partner</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {value.length === 0 && (
                    <div className="rounded-xl border border-dashed border-gray-300 py-12 text-center">
                        <Handshake className="mx-auto text-gray-400" size={35} />
                        <p className="mt-3 font-semibold text-gray-700">
                            No sponsors added
                        </p>
                        <p className="mt-1 text-sm text-gray-400">
                            Add your event sponsors here.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SponsorsEditor;