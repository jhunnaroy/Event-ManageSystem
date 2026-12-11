import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";

import adminService from "../../services/adminService.js";

const AdminProtectedRoute = () => {
    const location = useLocation();

    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        let mounted = true;

        const verifyAdmin = async () => {
            try {
                await adminService.getDashboard();

                if (mounted) {
                    setIsAuthenticated(true);
                }
            } catch (error) {
                if (mounted) {
                    setIsAuthenticated(false);
                }
            } finally {
                if (mounted) {
                    setLoading(false);
                }
            }
        };

        verifyAdmin();

        return () => {
            mounted = false;
        };
    }, []);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />

                    <p className="mt-4 text-sm font-medium text-gray-600">
                        Verifying admin authentication...
                    </p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return (
            <Navigate
                to="/admin/login"
                replace
                state={{ from: location }}
            />
        );
    }

    return <Outlet />;
};

export default AdminProtectedRoute;