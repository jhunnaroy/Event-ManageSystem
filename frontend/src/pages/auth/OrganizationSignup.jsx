import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import {
    Building2,
    Mail,
    Phone,
    Lock,
    Eye,
    EyeOff,
    Upload,
    ArrowRight,
    CalendarDays,
    CheckCircle2,
    X,
} from "lucide-react";

import { registerOrganization } from "../../redux/slices/authSlice.js";

// Signup validation schema
const signupSchema = z
    .object({
        organizationName: z
            .string()
            .trim()
            .min(2, "Organization name must be at least 2 characters"),

        email: z
            .string()
            .trim()
            .email("Enter a valid email address"),

        phone: z
            .string()
            .trim()
            .min(10, "Enter a valid phone number"),

        password: z
            .string()
            .min(6, "Password must be at least 6 characters"),

        confirmPassword: z.string(),

        description: z
            .string()
            .max(500, "Description cannot exceed 500 characters")
            .optional(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
    });

const OrganizationSignup = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { isLoading } = useSelector((state) => state.auth);

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [logo, setLogo] = useState(null);
    const [logoPreview, setLogoPreview] = useState("");

    const [serverError, setServerError] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(signupSchema),
        defaultValues: {
            organizationName: "",
            email: "",
            phone: "",
            password: "",
            confirmPassword: "",
            description: "",
        },
    });

    // Clean up logo preview URL
    useEffect(() => {
        return () => {
            if (logoPreview) {
                URL.revokeObjectURL(logoPreview);
            }
        };
    }, [logoPreview]);

    // Handle logo selection
    const handleLogoChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        setServerError("");

        if (!file.type.startsWith("image/")) {
            setServerError("Please select a valid image.");
            e.target.value = "";
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setServerError("Logo size must be less than 2MB.");
            e.target.value = "";
            return;
        }

        setLogo(file);
        setLogoPreview(URL.createObjectURL(file));
    };

    // Remove selected logo
    const removeLogo = () => {
        setLogo(null);
        setLogoPreview("");
    };

    // Submit signup form
    const onSubmit = async (data) => {
        setServerError("");

        const formData = new FormData();

        formData.append("organizationName", data.organizationName.trim());
        formData.append("email", data.email.trim());
        formData.append("phone", data.phone.trim());
        formData.append("password", data.password);
        formData.append("description", data.description || "");

        if (logo) {
            formData.append("logo", logo);
        }

        try {
            await dispatch(registerOrganization(formData)).unwrap();

            navigate("/login", {
                replace: true,
                state: {
                    message: "Organization registered successfully. Please log in.",
                },
            });
        } catch (error) {
            console.error("Organization registration error:", error);

            setServerError(
                typeof error === "string"
                    ? error
                    : error?.message ||
                          error?.errors?.[0]?.message ||
                          "Registration failed. Please try again."
            );
        }
    };

    const inputClass =
        "w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100";

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
            <div className="grid w-full max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">

                {/* Left Section */}
                <div className="hidden flex-col justify-between bg-gradient-to-br from-indigo-700 via-indigo-800 to-purple-900 p-12 text-white lg:flex">
                    <div>
                        <Link to="/" className="flex items-center gap-3">
                            <div className="rounded-xl bg-white/15 p-3">
                                <CalendarDays size={27} />
                            </div>

                            <span className="text-2xl font-bold">
                                Eventify
                            </span>
                        </Link>

                        <div className="mt-24">
                            <h1 className="text-4xl font-bold leading-tight">
                                Manage your events.
                                <br />
                                Create experiences.
                            </h1>

                            <p className="mt-5 max-w-md leading-7 text-indigo-100">
                                Create events, manage registrations, build
                                beautiful event pages and connect with your
                                audience from one platform.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {[
                            "Create and manage unlimited events",
                            "Build custom registration forms",
                            "Track attendees and registrations",
                        ].map((item) => (
                            <div
                                key={item}
                                className="flex items-center gap-3"
                            >
                                <CheckCircle2
                                    size={20}
                                    className="text-indigo-200"
                                />

                                <span className="text-sm text-indigo-100">
                                    {item}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Signup Form */}
                <div className="p-6 sm:p-10 lg:p-12">
                    <div className="mb-8">
                        <Link
                            to="/"
                            className="flex items-center gap-2 lg:hidden"
                        >
                            <CalendarDays
                                className="text-indigo-600"
                                size={28}
                            />

                            <span className="text-xl font-bold text-gray-900">
                                Eventify
                            </span>
                        </Link>

                        <h2 className="mt-6 text-3xl font-bold text-gray-900">
                            Create organization
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Get started by creating your organization account.
                        </p>
                    </div>

                    {/* Server Error */}
                    {serverError && (
                        <div className="mb-5 flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-600">
                            <span className="flex-1">{serverError}</span>

                            <button
                                type="button"
                                onClick={() => setServerError("")}
                                aria-label="Dismiss error"
                            >
                                <X size={17} />
                            </button>
                        </div>
                    )}

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-5"
                    >
                        {/* Organization Name */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Organization Name
                            </label>

                            <div className="relative">
                                <Building2
                                    className="absolute left-4 top-3.5 text-gray-400"
                                    size={18}
                                />

                                <input
                                    {...register("organizationName")}
                                    placeholder="Enter organization name"
                                    className={inputClass}
                                />
                            </div>

                            {errors.organizationName && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.organizationName.message}
                                </p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail
                                    className="absolute left-4 top-3.5 text-gray-400"
                                    size={18}
                                />

                                <input
                                    {...register("email")}
                                    type="email"
                                    placeholder="organization@example.com"
                                    className={inputClass}
                                />
                            </div>

                            {errors.email && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Phone Number
                            </label>

                            <div className="relative">
                                <Phone
                                    className="absolute left-4 top-3.5 text-gray-400"
                                    size={18}
                                />

                                <input
                                    {...register("phone")}
                                    type="tel"
                                    placeholder="Enter phone number"
                                    className={inputClass}
                                />
                            </div>

                            {errors.phone && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.phone.message}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Password
                            </label>

                            <div className="relative">
                                <Lock
                                    className="absolute left-4 top-3.5 text-gray-400"
                                    size={18}
                                />

                                <input
                                    {...register("password")}
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Create password"
                                    className={`${inputClass} pr-12`}
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword((prev) => !prev)
                                    }
                                    className="absolute right-4 top-3.5 text-gray-400"
                                    aria-label={
                                        showPassword
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                >
                                    {showPassword ? (
                                        <EyeOff size={18} />
                                    ) : (
                                        <Eye size={18} />
                                    )}
                                </button>
                            </div>

                            {errors.password && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Confirm Password
                            </label>

                            <div className="relative">
                                <Lock
                                    className="absolute left-4 top-3.5 text-gray-400"
                                    size={18}
                                />

                                <input
                                    {...register("confirmPassword")}
                                    type={
                                        showConfirmPassword
                                            ? "text"
                                            : "password"
                                    }
                                    placeholder="Confirm password"
                                    className={`${inputClass} pr-12`}
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword((prev) => !prev)
                                    }
                                    className="absolute right-4 top-3.5 text-gray-400"
                                    aria-label={
                                        showConfirmPassword
                                            ? "Hide confirm password"
                                            : "Show confirm password"
                                    }
                                >
                                    {showConfirmPassword ? (
                                        <EyeOff size={18} />
                                    ) : (
                                        <Eye size={18} />
                                    )}
                                </button>
                            </div>

                            {errors.confirmPassword && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.confirmPassword.message}
                                </p>
                            )}
                        </div>

                        {/* Organization Logo */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Organization Logo
                            </label>

                            <div className="rounded-xl border-2 border-dashed border-gray-200 p-4 transition hover:border-indigo-400">
                                <label className="flex cursor-pointer items-center gap-4">
                                    {logoPreview ? (
                                        <img
                                            src={logoPreview}
                                            alt="Organization logo preview"
                                            className="h-14 w-14 rounded-xl object-cover"
                                        />
                                    ) : (
                                        <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                                            <Upload size={22} />
                                        </div>
                                    )}

                                    <div>
                                        <p className="text-sm font-medium text-gray-700">
                                            Upload your logo
                                        </p>

                                        <p className="mt-1 text-xs text-gray-400">
                                            PNG, JPG or WEBP (Max 2MB)
                                        </p>
                                    </div>

                                    <input
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp"
                                        onChange={handleLogoChange}
                                        className="hidden"
                                    />
                                </label>

                                {logo && (
                                    <div className="mt-3 flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2">
                                        <span className="truncate text-xs text-gray-600">
                                            {logo.name}
                                        </span>

                                        <button
                                            type="button"
                                            onClick={removeLogo}
                                            className="ml-3 text-red-500 hover:text-red-700"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Organization Description
                            </label>

                            <textarea
                                {...register("description")}
                                rows="3"
                                placeholder="Tell us about your organization..."
                                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                            />

                            {errors.description && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.description.message}
                                </p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isLoading
                                ? "Creating Account..."
                                : "Create Account"}

                            {!isLoading && <ArrowRight size={18} />}
                        </button>
                    </form>

                    {/* Login Link */}
                    <p className="mt-7 text-center text-sm text-gray-500">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="font-semibold text-indigo-600 hover:text-indigo-700"
                        >
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default OrganizationSignup;