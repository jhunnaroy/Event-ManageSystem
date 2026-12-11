import { Info, Plus, Trash2 } from "lucide-react";

const AboutEditor = ({ value = {}, onChange }) => {
    const defaultData = {
        title: "",
        description: "",
        highlights: [],
    };

    const data = { ...defaultData, ...value };

    const update = (field, newValue) => {
        onChange?.({ ...data, [field]: newValue });
    };

    const addHighlight = () => {
        update("highlights", [
            ...data.highlights,
            { id: crypto.randomUUID(), text: "" },
        ]);
    };

    const updateHighlight = (id, text) => {
        update(
            "highlights",
            data.highlights.map((item) =>
                item.id === id ? { ...item, text } : item
            )
        );
    };

    const removeHighlight = (id) => {
        update(
            "highlights",
            data.highlights.filter((item) => item.id !== id)
        );
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl font-bold text-gray-900">About Event</h2>
                <p className="mt-1 text-sm text-gray-500">
                    Tell visitors what your event is about.
                </p>
            </div>

            <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Section Heading
                </label>
                <input
                    value={data.title}
                    onChange={(e) => update("title", e.target.value)}
                    placeholder="About Our Event"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Event Description
                </label>
                <textarea
                    rows="7"
                    value={data.description}
                    onChange={(e) => update("description", e.target.value)}
                    placeholder="Describe your event, its purpose, audience and benefits..."
                    className="w-full resize-none rounded-xl border border-gray-300 p-4 text-sm outline-none focus:border-indigo-500"
                />
                <p className="mt-1 text-right text-xs text-gray-400">
                    {data.description.length} characters
                </p>
            </div>

            {/* Highlights */}
            <div className="rounded-xl border border-gray-200 p-4">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <div>
                        <h3 className="font-semibold text-gray-900">
                            Event Highlights
                        </h3>
                        <p className="text-xs text-gray-500">
                            Add important benefits or features.
                        </p>
                    </div>

                    <button
                        onClick={addHighlight}
                        className="flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                    >
                        <Plus size={15} />
                        Add Highlight
                    </button>
                </div>

                <div className="space-y-3">
                    {data.highlights.map((item, index) => (
                        <div key={item.id} className="flex gap-2">
                            <input
                                value={item.text}
                                onChange={(e) =>
                                    updateHighlight(item.id, e.target.value)
                                }
                                placeholder={`Highlight ${index + 1}`}
                                className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                            />

                            <button
                                onClick={() => removeHighlight(item.id)}
                                className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}

                    {data.highlights.length === 0 && (
                        <p className="py-5 text-center text-sm text-gray-400">
                            No highlights added yet.
                        </p>
                    )}
                </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-blue-50 p-4">
                <Info className="shrink-0 text-blue-600" size={20} />
                <p className="text-xs leading-6 text-blue-700">
                    Explain why people should attend your event. Keep the
                    description clear and engaging.
                </p>
            </div>
        </div>
    );
};

export default AboutEditor;