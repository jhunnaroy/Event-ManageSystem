import { Plus, Trash2, Users } from "lucide-react";

const SpeakersEditor = ({ value = [], onChange }) => {
    const addSpeaker = () => {
        onChange?.([
            ...value,
            {
                id: crypto.randomUUID(),
                name: "",
                designation: "",
                company: "",
                image: "",
                bio: "",
                linkedin: "",
            },
        ]);
    };

    const updateSpeaker = (id, field, newValue) => {
        onChange?.(
            value.map((speaker) =>
                speaker.id === id
                    ? { ...speaker, [field]: newValue }
                    : speaker
            )
        );
    };

    const removeSpeaker = (id) => {
        onChange?.(value.filter((speaker) => speaker.id !== id));
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-xl font-bold text-gray-900">
                        Speakers
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Introduce your event speakers and guests.
                    </p>
                </div>

                <button
                    onClick={addSpeaker}
                    className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                    <Plus size={17} />
                    Add Speaker
                </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {value.map((speaker, index) => (
                    <div
                        key={speaker.id}
                        className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5"
                    >
                        <div className="mb-4 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Users className="text-indigo-600" size={20} />
                                <h3 className="font-semibold text-gray-800">
                                    Speaker {index + 1}
                                </h3>
                            </div>

                            <button
                                onClick={() => removeSpeaker(speaker.id)}
                                className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>

                        <div className="mb-4 flex flex-col gap-4 sm:flex-row">
                            <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100">
                                {speaker.image ? (
                                    <img
                                        src={speaker.image}
                                        alt={speaker.name || "Speaker"}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <Users size={30} className="text-gray-400" />
                                )}
                            </div>

                            <div className="min-w-0 flex-1">
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Profile Image URL
                                </label>
                                <input
                                    type="url"
                                    value={speaker.image}
                                    onChange={(e) =>
                                        updateSpeaker(
                                            speaker.id,
                                            "image",
                                            e.target.value
                                        )
                                    }
                                    placeholder="https://example.com/photo.jpg"
                                    className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-indigo-500"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {[
                                ["name", "Full Name", "John Smith"],
                                ["designation", "Designation", "CEO"],
                                ["company", "Company", "ABC Technologies"],
                                ["linkedin", "LinkedIn URL", "https://linkedin.com/in/..."],
                            ].map(([field, label, placeholder]) => (
                                <div key={field}>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">
                                        {label}
                                    </label>
                                    <input
                                        value={speaker[field]}
                                        onChange={(e) =>
                                            updateSpeaker(
                                                speaker.id,
                                                field,
                                                e.target.value
                                            )
                                        }
                                        placeholder={placeholder}
                                        className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-indigo-500"
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="mt-4">
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Speaker Bio
                            </label>
                            <textarea
                                rows="3"
                                value={speaker.bio}
                                onChange={(e) =>
                                    updateSpeaker(
                                        speaker.id,
                                        "bio",
                                        e.target.value
                                    )
                                }
                                placeholder="Write a short biography..."
                                className="w-full resize-none rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-indigo-500"
                            />
                        </div>
                    </div>
                ))}

                {value.length === 0 && (
                    <div className="rounded-xl border border-dashed border-gray-300 py-12 text-center">
                        <Users className="mx-auto text-gray-400" size={35} />
                        <p className="mt-3 font-semibold text-gray-700">
                            No speakers added
                        </p>
                        <p className="mt-1 text-sm text-gray-400">
                            Add speakers to introduce them to your audience.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SpeakersEditor;