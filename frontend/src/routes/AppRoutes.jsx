


import { Routes, Route } from "react-router-dom";

// Authentication Pages
import OrganizationSignup from "../pages/auth/OrganizationSignup.jsx";
import OrganizationLogin from "../pages/auth/OrganizationLogin.jsx";
import ForgotPassword from "../pages/auth/ForgotPassword.jsx";

// Common Components
import ProtectedRoute from "../components/common/ProtectedRoute.jsx";
import AdminProtectedRoute from "../components/common/AdminProtectedRoute.jsx";

// Layout
import DashboardLayout from "../layouts/DashboardLayout.jsx";

// Organization Pages
import Dashboard from "../pages/organization/Dashboard.jsx";
import MyEvents from "../pages/organization/MyEvents.jsx";
import CreateEvent from "../pages/organization/CreateEvent.jsx";
import EditEvent from "../pages/organization/EditEvent.jsx";
import Registrations from "../pages/organization/Registrations.jsx";
import Attendees from "../pages/organization/Attendees.jsx";
import Analytics from "../pages/organization/Analytics.jsx";
import OrganizationProfile from "../pages/organization/OrganizationProfile.jsx";
import LandingPageBuilder from "../pages/organization/LandingPageBuilder.jsx";

// Ticket Management
import TicketManager from "../components/events/TicketManager.jsx";

// Public Pages
import Home from "../pages/public/Home.jsx";
import ExploreEvent from "../pages/public/ExploreEvent.jsx";
import EventDetails from "../pages/public/EventDetails.jsx";
import RegistrationSuccess from "../pages/public/RegistrationSuccess.jsx";
import About from "../pages/public/About.jsx";
import Contact from "../pages/public/Contact.jsx";

// Admin Pages
import AdminLogin from "../pages/admin/AdminLogin.jsx";
import AdminDashboard from "../pages/admin/AdminDashboard.jsx";
import ManageEvents from "../pages/admin/ManageEvents.jsx";
import ManageUser from "../pages/admin/ManageUser.jsx";
import Organizations from "../pages/admin/Organizations.jsx";
import AdminRegistrations from "../pages/admin/AdminRegistrations.jsx";

const AppRoutes = () => {
    return (
        <Routes>

            {/* PUBLIC ROUTES */}

            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/events" element={<ExploreEvent />} />
            <Route path="/events/:slug" element={<EventDetails />} />

            <Route
                path="/registration-success/:registrationId"
                element={<RegistrationSuccess />}
            />


            {/* ORGANIZATION AUTH ROUTES */}

            <Route path="/signup" element={<OrganizationSignup />} />
            <Route path="/login" element={<OrganizationLogin />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />


            {/* ORGANIZATION PROTECTED ROUTES */}

            <Route element={<ProtectedRoute />}>
                <Route element={<DashboardLayout />}>

                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/my-events" element={<MyEvents />} />
                    <Route path="/create-event" element={<CreateEvent />} />
                    <Route path="/edit-event/:eventId" element={<EditEvent />} />
                    <Route path="/registrations" element={<Registrations />} />
                    <Route path="/attendees" element={<Attendees />} />
                    <Route path="/analytics" element={<Analytics />} />

                    <Route
                        path="/organization-profile"
                        element={<OrganizationProfile />}
                    />

                    <Route
                        path="/tickets/:eventId"
                        element={<TicketManager />}
                    />

                </Route>

                <Route
                    path="/landing-builder/:eventId"
                    element={<LandingPageBuilder />}
                />
            </Route>


            {/* ADMIN LOGIN */}

            <Route
                path="/admin/login"
                element={<AdminLogin />}
            />


            {/* ADMIN PROTECTED ROUTES */}

            <Route element={<AdminProtectedRoute />}> 

            <Route
    path="/admin/registrations"
    element={<AdminRegistrations />}
/>
            

                <Route
                    path="/admin/dashboard"
                    element={<AdminDashboard />}
                />

                <Route
                    path="/admin/events"
                    element={<ManageEvents />}
                />

                <Route
                    path="/admin/users"
                    element={<ManageUser />}
                />

                <Route
                    path="/admin/organizations"
                    element={<Organizations />}
                />

            </Route>


            {/* 404 PAGE */}

            <Route
                path="*"
                element={
                    <div className="flex min-h-screen items-center justify-center bg-gray-50">
                        <div className="text-center">
                            <h1 className="text-6xl font-bold text-indigo-600">
                                404
                            </h1>

                            <p className="mt-3 text-lg text-gray-600">
                                Page not found
                            </p>
                        </div>
                    </div>
                }
            />

        </Routes>
    );
};

export default AppRoutes;