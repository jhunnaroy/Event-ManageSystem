import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import {
    CalendarDays,
    Mail,
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    KeyRound,
} from "lucide-react";

import authService from "../../services/authService.js";

const forgotPasswordSchema = z.object({
    email: z.string().email("Enter a valid email address"),
});

const ForgotPassword = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [serverError, setServerError] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(forgotPasswordSchema),
    });

    const onSubmit = async (data) => {
        setIsLoading(true);
        setServerError("");
        setSuccessMessage("");

        try {
            const response = await authService.forgotPassword(data);
            setSuccessMessage(
                response.message || "Password reset instructions have been sent."
            );
        } catch (error) {
            setServerError(error.message || "Unable to process your request.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
            <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl sm:p-10">

                {/* Logo */}
                <Link to="/" className="mb-10 flex items-center justify-center gap-2">
                    <CalendarDays className="text-indigo-600" size={30} />
                    <span className="text-2xl font-bold text-gray-900">
                        Eventify
                    </span>
                </Link>

                {/* Icon */}
                <div className="mb-6 flex justify-center">
                    <div className="rounded-2xl bg-indigo-50 p-5 text-indigo-600">
                        <KeyRound size={32} />
                    </div>
                </div>

                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Forgot password?
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                        No worries! Enter your registered email address and
                        we'll send you instructions to reset your password.
                    </p>
                </div>

                {/* Success Message */}
                {successMessage && (
                    <div className="mb-5 flex gap-2 rounded-xl bg-green-50 p-4 text-sm text-green-700">
                        <CheckCircle2 size={20} className="shrink-0" />
                        <p>{successMessage}</p>
                    </div>
                )}

                {/* Error Message */}
                {serverError && (
                    <div className="mb-5 rounded-xl bg-red-50 p-3 text-sm text-red-600">
                        {serverError}
                    </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Email Address
                        </label>

                        <div className="relative">
                            <Mail
                                size={18}
                                className="absolute left-4 top-3.5 text-gray-400"
                            />

                            <input
                                {...register("email")}
                                type="email"
                                placeholder="organization@example.com"
                                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                            />
                        </div>

                        {errors.email && (
                            <p className="mt-1 text-xs text-red-500">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
                    >
                        {isLoading ? "Sending..." : "Send Reset Instructions"}
                        {!isLoading && <ArrowRight size={18} />}
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <Link
                        to="/login"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-indigo-600"
                    >
                        <ArrowLeft size={17} />
                        Back to Login
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;