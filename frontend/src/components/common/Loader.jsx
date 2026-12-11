import { LoaderCircle } from "lucide-react";

const Loader = ({
    message = "Loading...",
    fullScreen = false,
    size = "medium",
}) => {
    const sizes = {
        small: "h-5 w-5",
        medium: "h-10 w-10",
        large: "h-14 w-14",
    };

    return (
        <div
            className={`flex flex-col items-center justify-center gap-4 ${
                fullScreen ? "min-h-screen bg-gray-50" : "py-10"
            }`}
        >
            <LoaderCircle
                className={`${sizes[size] || sizes.medium} animate-spin text-indigo-600`}
                strokeWidth={2.5}
            />

            {message && (
                <p className="text-sm font-medium text-gray-500">
                    {message}
                </p>
            )}
        </div>
    );
};

export default Loader;