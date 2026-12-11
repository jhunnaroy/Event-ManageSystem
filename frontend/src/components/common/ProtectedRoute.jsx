import { useEffect } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { getOrganizationProfile } from "../../redux/slices/authSlice.js";

const ProtectedRoute = () => {
    const dispatch = useDispatch();
    const location = useLocation();

    const {
        isAuthenticated,
        authInitialized,
    } = useSelector((state) => state.auth);

    useEffect(() => {
        if (!authInitialized) {
            dispatch(getOrganizationProfile());
        }
    }, [dispatch, authInitialized]);

    // Wait until authentication check completes
    if (!authInitialized) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />

                    <p className="mt-4 text-sm font-medium text-gray-600">
                        Checking authentication...
                    </p>
                </div>
            </div>
        );
    }

    // Redirect unauthenticated users
    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location }}
            />
        );
    }

    return <Outlet />;
};

export default ProtectedRoute;