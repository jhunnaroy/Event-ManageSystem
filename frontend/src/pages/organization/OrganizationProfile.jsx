import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
    Camera,
    Save,
    Building2,
    Mail,
    Phone,
    FileText,
    CheckCircle2,
    AlertCircle,
    Loader2,
    ShieldCheck,
    Sparkles,
    Upload,
    ImagePlus,
} from "lucide-react";

import authService from "../../services/authService.js";
import { getOrganizationProfile } from "../../redux/slices/authSlice.js";

const MAX_LOGO_SIZE = 2 * 1024 * 1024;

const OrganizationProfile = () => {
    const dispatch = useDispatch();

    const { organization } = useSelector((state) => state.auth);

    const [loading, setLoading] = useState(false);
    const [profileLoading, setProfileLoading] = useState(false);

    const [logo, setLogo] = useState(null);
    const [preview, setPreview] = useState("");

    const [notification, setNotification] = useState({
        type: "",
        message: "",
    });

    const [form, setForm] = useState({
        organizationName: "",
        email: "",
        phone: "",
        description: "",
    });

    // Load organization details into form.
    useEffect(() => {
        if (!organization) return;

        setForm({
            organizationName:
                organization.organizationName ||
                organization.name ||
                "",
            email: organization.email || "",
            phone: organization.phone || "",
            description: organization.description || "",
        });

        setPreview(
            organization.logo?.url ||
            organization.logo ||
            ""
        );
    }, [organization]);

    // Fetch organization profile.
    useEffect(() => {
        if (organization) return;

        const loadProfile = async () => {
            try {
                setProfileLoading(true);
                await dispatch(getOrganizationProfile()).unwrap();
            } catch (error) {
                setNotification({
                    type: "error",
                    message: error?.message || "Unable to load organization profile.",
                });
            } finally {
                setProfileLoading(false);
            }
        };

        loadProfile();
    }, [dispatch, organization]);

    // Automatically clear notifications.
    useEffect(() => {
        if (!notification.message) return;

        const timer = setTimeout(() => {
            setNotification({
                type: "",
                message: "",
            });
        }, 4000);

        return () => clearTimeout(timer);
    }, [notification]);

    // Clean up temporary image preview URL.
    useEffect(() => {
        return () => {
            if (preview?.startsWith("blob:")) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleLogoChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setNotification({
                type: "error",
                message: "Please select a valid image file.",
            });

            e.target.value = "";
            return;
        }

        if (file.size > MAX_LOGO_SIZE) {
            setNotification({
                type: "error",
                message: "Logo size must be less than 2 MB.",
            });

            e.target.value = "";
            return;
        }

        const imageURL = URL.createObjectURL(file);

        setLogo(file);
        setPreview(imageURL);

        setNotification({
            type: "success",
            message: "Logo selected. Save changes to upload it.",
        });
    };

    const completedFields = useMemo(() => {
        return [
            form.organizationName,
            form.email,
            form.phone,
            form.description,
            preview,
        ].filter((value) => String(value || "").trim()).length;
    }, [form, preview]);

    const completionPercentage = Math.round(
        (completedFields / 5) * 100
    );

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.organizationName.trim()) {
            setNotification({
                type: "error",
                message: "Organization name is required.",
            });
            return;
        }

        setLoading(true);

        try {
            const formData = new FormData();

            Object.entries(form).forEach(([key, value]) => {
                formData.append(key, value.trim());
            });

            if (logo) {
                formData.append("logo", logo);
            }

            await authService.updateProfile(formData);

            await dispatch(getOrganizationProfile()).unwrap();

            setLogo(null);

            setNotification({
                type: "success",
                message: "Your organization profile has been updated successfully!",
            });
        } catch (error) {
            setNotification({
                type: "error",
                message: error?.message || "Unable to update organization profile.",
            });
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full rounded-xl border border-gray-200 bg-gray-50/70 py-3 pl-11 pr-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10";

    const labelClass =
        "mb-2 block text-sm font-semibold text-gray-700";

    if (profileLoading && !organization) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <div className="text-center">
                    <Loader2
                        size={38}
                        className="mx-auto animate-spin text-indigo-600"
                    />
                    <p className="mt-4 text-sm font-medium text-gray-500">
                        Loading organization profile...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-6xl space-y-7 pb-10">

            {/* Header */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-600 p-6 text-white shadow-lg sm:p-8">
                <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
                <div className="absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-violet-300/20 blur-3xl" />

                <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-indigo-50">
                            <Sparkles size={14} />
                            Organization Settings
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                            Organization Profile
                        </h1>

                        <p className="mt-2 max-w-lg text-sm leading-6 text-indigo-100 sm:text-base">
                            Manage your organization identity and keep your information up to date.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
                        <div className="rounded-xl bg-white/15 p-3">
                            <ShieldCheck size={25} />
                        </div>

                        <div>
                            <p className="text-sm font-semibold">
                                Organization Account
                            </p>
                            <p className="mt-1 text-xs text-indigo-100">
                                Profile settings
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Notification */}
            {notification.message && (
                <div
                    className={`flex items-start gap-3 rounded-2xl border p-4 ${
                        notification.type === "error"
                            ? "border-red-100 bg-red-50 text-red-700"
                            : "border-emerald-100 bg-emerald-50 text-emerald-700"
                    }`}
                >
                    {notification.type === "error" ? (
                        <AlertCircle size={20} className="mt-0.5 shrink-0" />
                    ) : (
                        <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
                    )}

                    <p className="text-sm font-medium">
                        {notification.message}
                    </p>
                </div>
            )}

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">

                {/* Main Form */}
                <div className="space-y-6 lg:col-span-2">

                    <form
                        onSubmit={handleSubmit}
                        className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm"
                    >
                        {/* Form Header */}
                        <div className="border-b border-gray-100 px-5 py-5 sm:px-7">
                            <div className="flex items-center gap-3">
                                <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
                                    <Building2 size={21} />
                                </div>

                                <div>
                                    <h2 className="font-bold text-gray-900">
                                        Basic Information
                                    </h2>

                                    <p className="mt-1 text-xs text-gray-500">
                                        Your organization details and contact information.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-7 p-5 sm:p-7">

                            {/* Logo Upload */}
                            <div>
                                <label className={labelClass}>
                                    Organization Logo
                                </label>

                                <div className="flex flex-col gap-5 rounded-2xl border border-dashed border-indigo-200 bg-indigo-50/40 p-5 sm:flex-row sm:items-center">
                                    <div className="relative mx-auto sm:mx-0">
                                        <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                                            {preview ? (
                                                <img
                                                    src={preview}
                                                    alt="Organization logo"
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <Building2
                                                    size={42}
                                                    className="text-indigo-300"
                                                />
                                            )}
                                        </div>

                                        <div className="absolute -bottom-2 -right-2 rounded-full border-4 border-white bg-indigo-600 p-2 text-white shadow-md">
                                            <Camera size={15} />
                                        </div>
                                    </div>

                                    <div className="flex-1 text-center sm:text-left">
                                        <h3 className="font-bold text-gray-800">
                                            Upload your brand logo
                                        </h3>

                                        <p className="mt-1 text-xs leading-5 text-gray-500">
                                            Choose a clear image to represent your organization across the platform.
                                        </p>

                                        <label className="mt-4 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700">
                                            <Upload size={16} />
                                            Choose Image

                                            <input
                                                type="file"
                                                accept="image/png,image/jpeg,image/webp"
                                                onChange={handleLogoChange}
                                                className="hidden"
                                            />
                                        </label>

                                        <p className="mt-2 text-[11px] text-gray-400">
                                            PNG, JPG or WEBP · Maximum 2 MB
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Divider */}
                            <div className="border-t border-gray-100" />

                            {/* Organization Name */}
                            <div>
                                <label className={labelClass}>
                                    Organization Name
                                    <span className="ml-1 text-red-500">*</span>
                                </label>

                                <div className="relative">
                                    <Building2
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <input
                                        required
                                        name="organizationName"
                                        value={form.organizationName}
                                        onChange={handleChange}
                                        className={inputClass}
                                        placeholder="Enter organization name"
                                    />
                                </div>
                            </div>

                            {/* Email and Phone */}
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <div>
                                    <label className={labelClass}>
                                        Email Address
                                    </label>

                                    <div className="relative">
                                        <Mail
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                        />

                                        <input
                                            type="email"
                                            name="email"
                                            value={form.email}
                                            onChange={handleChange}
                                            className={inputClass}
                                            placeholder="organization@example.com"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        Phone Number
                                    </label>

                                    <div className="relative">
                                        <Phone
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                        />

                                        <input
                                            type="tel"
                                            name="phone"
                                            value={form.phone}
                                            onChange={handleChange}
                                            className={inputClass}
                                            placeholder="Enter phone number"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Description */}
                            <div>
                                <div className="mb-2 flex items-center justify-between gap-3">
                                    <label className="text-sm font-semibold text-gray-700">
                                        Organization Description
                                    </label>

                                    <span className="text-xs text-gray-400">
                                        {form.description.length}/500
                                    </span>
                                </div>

                                <div className="relative">
                                    <FileText
                                        size={18}
                                        className="absolute left-4 top-4 text-gray-400"
                                    />

                                    <textarea
                                        rows={5}
                                        maxLength={500}
                                        name="description"
                                        value={form.description}
                                        onChange={handleChange}
                                        placeholder="Tell participants about your organization, your mission, and the events you organize..."
                                        className={`${inputClass} resize-none pl-11`}
                                    />
                                </div>

                                <p className="mt-2 text-xs text-gray-400">
                                    A good description helps participants understand your organization.
                                </p>
                            </div>

                            {/* Save Button */}
                            <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-xs text-gray-400">
                                    Fields marked with * are required.
                                </p>

                                <button
                                    disabled={loading}
                                    type="submit"
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2
                                                size={18}
                                                className="animate-spin"
                                            />
                                            Saving Changes...
                                        </>
                                    ) : (
                                        <>
                                            <Save size={18} />
                                            Save Changes
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">

                    {/* Profile Completion */}
                    <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <h3 className="font-bold text-gray-900">
                                Profile Completion
                            </h3>

                            <Sparkles size={19} className="text-indigo-500" />
                        </div>

                        <div className="mt-6 flex items-center justify-center">
                            <div
                                className="relative flex h-36 w-36 items-center justify-center rounded-full"
                                style={{
                                    background: `conic-gradient(#4F46E5 ${completionPercentage * 3.6}deg, #E5E7EB 0deg)`,
                                }}
                            >
                                <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white">
                                    <span className="text-3xl font-bold text-gray-900">
                                        {completionPercentage}%
                                    </span>

                                    <span className="text-xs text-gray-400">
                                        Completed
                                    </span>
                                </div>
                            </div>
                        </div>

                        <p className="mt-5 text-center text-sm leading-6 text-gray-500">
                            {completionPercentage === 100
                                ? "Great! Your organization profile is complete."
                                : "Complete your organization information to build a stronger profile."}
                        </p>

                        <div className="mt-5 space-y-3">
                            {[
                                ["Organization name", form.organizationName],
                                ["Email address", form.email],
                                ["Phone number", form.phone],
                                ["Description", form.description],
                                ["Organization logo", preview],
                            ].map(([label, value]) => (
                                <div
                                    key={label}
                                    className="flex items-center justify-between gap-3"
                                >
                                    <span className="text-xs text-gray-500">
                                        {label}
                                    </span>

                                    {value ? (
                                        <CheckCircle2
                                            size={16}
                                            className="shrink-0 text-emerald-500"
                                        />
                                    ) : (
                                        <span className="text-[11px] font-medium text-orange-500">
                                            Pending
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Preview Card */}
                    <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
                        <div className="border-b border-gray-100 p-5">
                            <div className="flex items-center gap-2">
                                <ImagePlus
                                    size={19}
                                    className="text-indigo-600"
                                />

                                <h3 className="font-bold text-gray-900">
                                    Profile Preview
                                </h3>
                            </div>

                            <p className="mt-1 text-xs text-gray-500">
                                How your organization identity looks.
                            </p>
                        </div>

                        <div className="p-5">
                            <div className="flex items-center gap-3">
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-indigo-50">
                                    {preview ? (
                                        <img
                                            src={preview}
                                            alt="Organization"
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <Building2
                                            size={25}
                                            className="text-indigo-500"
                                        />
                                    )}
                                </div>

                                <div className="min-w-0">
                                    <h4 className="truncate font-bold text-gray-900">
                                        {form.organizationName || "Your Organization"}
                                    </h4>

                                    <p className="mt-1 truncate text-xs text-gray-500">
                                        {form.email || "No email added"}
                                    </p>
                                </div>
                            </div>

                            <p className="mt-4 line-clamp-4 break-words text-sm leading-6 text-gray-500">
                                {form.description ||
                                    "Your organization description will appear here."}
                            </p>
                        </div>
                    </div>

                    {/* Help Card */}
                    <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-5">
                        <div className="flex items-center gap-2 text-indigo-700">
                            <ShieldCheck size={19} />

                            <h3 className="text-sm font-bold">
                                Keep Your Profile Updated
                            </h3>
                        </div>

                        <p className="mt-2 text-xs leading-6 text-indigo-600/80">
                            Make sure your organization details, contact information, and logo are accurate so participants can recognize and contact you.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrganizationProfile;