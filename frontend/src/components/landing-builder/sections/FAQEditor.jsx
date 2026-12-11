import { Plus, Trash2, HelpCircle } from "lucide-react";

const FAQEditor = ({ value = [], onChange }) => {
    const addFAQ = () => {
        onChange?.([
            ...value,
            {
                id: crypto.randomUUID(),
                question: "",
                answer: "",
            },
        ]);
    };

    const updateFAQ = (id, field, newValue) => {
        onChange?.(
            value.map((faq) =>
                faq.id === id ? { ...faq, [field]: newValue } : faq
            )
        );
    };

    const removeFAQ = (id) => {
        onChange?.(value.filter((faq) => faq.id !== id));
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-xl font-bold text-gray-900">
                        Frequently Asked Questions
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Answer common questions from participants.
                    </p>
                </div>

                <button
                    onClick={addFAQ}
                    className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                    <Plus size={17} />
                    Add FAQ
                </button>
            </div>

            <div className="space-y-4">
                {value.map((faq, index) => (
                    <div
                        key={faq.id}
                        className="rounded-xl border border-gray-200 p-4 sm:p-5"
                    >
                        <div className="mb-4 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <HelpCircle className="text-indigo-600" size={20} />
                                <h3 className="font-semibold text-gray-800">
                                    Question {index + 1}
                                </h3>
                            </div>

                            <button
                                onClick={() => removeFAQ(faq.id)}
                                className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Question
                                </label>
                                <input
                                    value={faq.question}
                                    onChange={(e) =>
                                        updateFAQ(
                                            faq.id,
                                            "question",
                                            e.target.value
                                        )
                                    }
                                    placeholder="Is registration free?"
                                    className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-indigo-500"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Answer
                                </label>
                                <textarea
                                    rows="3"
                                    value={faq.answer}
                                    onChange={(e) =>
                                        updateFAQ(
                                            faq.id,
                                            "answer",
                                            e.target.value
                                        )
                                    }
                                    placeholder="Write your answer..."
                                    className="w-full resize-none rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-indigo-500"
                                />
                            </div>
                        </div>
                    </div>
                ))}

                {value.length === 0 && (
                    <div className="rounded-xl border border-dashed border-gray-300 py-12 text-center">
                        <HelpCircle className="mx-auto text-gray-400" size={35} />
                        <p className="mt-3 font-semibold text-gray-700">
                            No FAQs added
                        </p>
                        <p className="mt-1 text-sm text-gray-400">
                            Add questions that participants might ask.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default FAQEditor;