import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import {
    CalendarDays,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    Building2,
    CheckCircle2,
} from "lucide-react";

import { loginOrganization } from "../../redux/slices/authSlice.js";

const loginSchema = z.object({
    email: z.string().email("Enter a valid email address"),
    password: z.string().min(1, "Password is required"),
});

const OrganizationLogin = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { isLoading } = useSelector((state) => state.auth);

    const [showPassword, setShowPassword] = useState(false);
    const [serverError, setServerError] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data) => {
        setServerError("");

        try {
            await dispatch(loginOrganization(data)).unwrap();
            navigate("/dashboard");
        } catch (error) {
            setServerError(
                typeof error === "string" ? error : "Invalid email or password"
            );
        }
    };

    const inputClass =
        "w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100";

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
            <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">

                {/* Left Section */}
                <div className="hidden flex-col justify-between bg-gradient-to-br from-indigo-700 to-purple-900 p-12 text-white lg:flex">
                    <Link to="/" className="flex items-center gap-3">
                        <div className="rounded-xl bg-white/15 p-3">
                            <CalendarDays size={27} />
                        </div>
                        <span className="text-2xl font-bold">Eventify</span>
                    </Link>

                    <div>
                        <h1 className="text-4xl font-bold leading-tight">
                            Welcome back!
                            <br />
                            Your events await.
                        </h1>

                        <p className="mt-5 max-w-md leading-7 text-indigo-100">
                            Sign in to manage your events, track registrations
                            and create memorable experiences.
                        </p>

                        <div className="mt-10 space-y-5">
                            {[
                                "Manage all your events",
                                "Track registrations in real time",
                                "Connect with your audience",
                            ].map((item) => (
                                <div key={item} className="flex items-center gap-3">
                                    <CheckCircle2 size={20} className="text-indigo-200" />
                                    <span className="text-sm text-indigo-100">
                                        {item}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <p className="text-sm text-indigo-200">
                        Your event management journey starts here.
                    </p>
                </div>

                {/* Login Form */}
                <div className="flex flex-col justify-center p-6 sm:p-12">
                    <Link to="/" className="flex items-center gap-2 lg:hidden">
                        <CalendarDays className="text-indigo-600" size={28} />
                        <span className="text-xl font-bold text-gray-900">
                            Eventify
                        </span>
                    </Link>

                    <div className="mb-9 mt-8 lg:mt-0">
                        <div className="mb-5 inline-flex rounded-2xl bg-indigo-50 p-4 text-indigo-600">
                            <Building2 size={28} />
                        </div>

                        <h2 className="text-3xl font-bold text-gray-900">
                            Sign in to your account
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Enter your organization credentials to continue.
                        </p>
                    </div>

                    {serverError && (
                        <div className="mb-5 rounded-xl bg-red-50 p-3 text-sm text-red-600">
                            {serverError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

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

                        {/* Password */}
                        <div>
                            <div className="mb-2 flex items-center justify-between">
                                <label className="text-sm font-medium text-gray-700">
                                    Password
                                </label>

                                <Link
                                    to="/forgot-password"
                                    className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
                                >
                                    Forgot password?
                                </Link>
                            </div>

                            <div className="relative">
                                <Lock
                                    className="absolute left-4 top-3.5 text-gray-400"
                                    size={18}
                                />

                                <input
                                    {...register("password")}
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    className={`${inputClass} pr-12`}
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-3.5 text-gray-400"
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

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isLoading ? "Signing in..." : "Sign In"}
                            {!isLoading && <ArrowRight size={18} />}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-sm text-gray-500">
                        Don't have an account?{" "}
                        <Link
                            to="/signup"
                            className="font-semibold text-indigo-600 hover:text-indigo-700"
                        >
                            Create account
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default OrganizationLogin;