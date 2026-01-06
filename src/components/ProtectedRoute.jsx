import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, requirePharmacyOwner = false }) => {
    const { isAuthenticated, isPharmacyOwner, loading } = useAuth();

    // Show loading while checking authentication
    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[80vh]">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    <p className="mt-4 text-slate-600">Loading...</p>
                </div>
            </div>
        );
    }

    // Check if user is authenticated
    if (!isAuthenticated()) {
        const loginPath = requirePharmacyOwner ? "/pharmacy-login" : "/login";
        return <Navigate to={loginPath} replace />;
    }

    // Check if pharmacy owner role is required
    if (requirePharmacyOwner && !isPharmacyOwner()) {
        return (
            <div className="container mx-auto px-4 py-20">
                <div className="max-w-2xl mx-auto text-center bg-white rounded-xl shadow-md p-8 border border-slate-100">
                    <div className="text-6xl mb-6">🔒</div>
                    <h2 className="text-3xl font-bold text-slate-800 mb-4">Access Denied</h2>
                    <p className="text-slate-600 mb-8">
                        This page is only accessible to pharmacy owners.
                    </p>
                    <button
                        onClick={() => window.location.href = '/'}
                        className="bg-primary hover:bg-sky-600 text-white px-8 py-3 rounded-xl font-semibold transition shadow-md"
                    >
                        Return to Home
                    </button>
                </div>
            </div>
        );
    }

    return children;
};

export default ProtectedRoute;
