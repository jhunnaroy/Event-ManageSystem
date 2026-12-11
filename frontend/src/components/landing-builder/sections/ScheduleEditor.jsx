import { Plus, Trash2, Clock, CalendarDays } from "lucide-react";

const ScheduleEditor = ({ value = [], onChange }) => {
    const addItem = () => {
        onChange?.([
            ...value,
            {
                id: crypto.randomUUID(),
                time: "",
                title: "",
                description: "",
                speaker: "",
            },
        ]);
    };

    const updateItem = (id, field, newValue) => {
        onChange?.(
            value.map((item) =>
                item.id === id ? { ...item, [field]: newValue } : item
            )
        );
    };

    const removeItem = (id) => {
        onChange?.(value.filter((item) => item.id !== id));
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-xl font-bold text-gray-900">
                        Event Schedule
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Create your event agenda and sessions.
                    </p>
                </div>

                <button
                    onClick={addItem}
                    className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                    <Plus size={17} />
                    Add Session
                </button>
            </div>

            <div className="space-y-4">
                {value.map((item, index) => (
                    <div
                        key={item.id}
                        className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5"
                    >
                        <div className="mb-4 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                                    <CalendarDays size={18} />
                                </div>
                                <h3 className="font-semibold text-gray-800">
                                    Session {index + 1}
                                </h3>
                            </div>

                            <button
                                onClick={() => removeItem(item.id)}
                                className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Session Title
                                </label>
                                <input
                                    value={item.title}
                                    onChange={(e) =>
                                        updateItem(item.id, "title", e.target.value)
                                    }
                                    placeholder="Opening Ceremony"
                                    className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-indigo-500"
                                />
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                                        <Clock size={16} />
                                        Session Time
                                    </label>
                                    <input
                                        type="time"
                                        value={item.time}
                                        onChange={(e) =>
                                            updateItem(item.id, "time", e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-indigo-500"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">
                                        Speaker / Host
                                    </label>
                                    <input
                                        value={item.speaker}
                                        onChange={(e) =>
                                            updateItem(item.id, "speaker", e.target.value)
                                        }
                                        placeholder="Speaker name"
                                        className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-indigo-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Description
                                </label>
                                <textarea
                                    rows="3"
                                    value={item.description}
                                    onChange={(e) =>
                                        updateItem(
                                            item.id,
                                            "description",
                                            e.target.value
                                        )
                                    }
                                    placeholder="Describe this session..."
                                    className="w-full resize-none rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-indigo-500"
                                />
                            </div>
                        </div>
                    </div>
                ))}

                {value.length === 0 && (
                    <div className="rounded-xl border border-dashed border-gray-300 py-12 text-center">
                        <CalendarDays className="mx-auto text-gray-400" size={35} />
                        <p className="mt-3 font-semibold text-gray-700">
                            No schedule sessions
                        </p>
                        <p className="mt-1 text-sm text-gray-400">
                            Add your first session to get started.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ScheduleEditor;