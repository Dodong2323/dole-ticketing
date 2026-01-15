"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { Toaster } from "sonner";

export default function DashboardLayout({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        // Check authentication
        const checkAuth = async () => {
            try {
                const userData = localStorage.getItem("user");

                if (!userData) {
                    router.replace("/login");
                    return;
                }

                const parsedUser = JSON.parse(userData);
                setUser(parsedUser);

                // Verify role access to current route
                const currentRole = parsedUser.role?.toLowerCase();
                const pathRole = pathname.split('/')[2]; // Get role from path

                if (pathRole && !pathname.includes(pathRole) && currentRole !== pathRole) {
                    // Redirect to correct dashboard based on role
                    switch (currentRole) {
                        case 'admin':
                        case 'it_head':
                            router.replace("/dashboard/admin");
                            break;
                        case 'it_staff':
                            router.replace("/dashboard/it");
                            break;
                        case 'employee':
                            router.replace("/dashboard/employee");
                            break;
                        default:
                            router.replace("/dashboard");
                    }
                }
            } catch (error) {
                console.error("Auth error:", error);
                router.replace("/login");
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, [router, pathname]);

    const handleLogout = async () => {
        try {
            // Clear localStorage
            localStorage.removeItem("user");
            localStorage.removeItem("token");

            // Clear cookies by setting expired date
            document.cookie = 'auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
            document.cookie = 'isAuthenticated=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';

            // Call logout API
            const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost/backend/api";
            await fetch(`${API_BASE}/login.php?action=logout`, {
                method: 'POST',
                credentials: 'include'
            });

            router.replace("/login");
        } catch (error) {
            console.error("Logout error:", error);
            router.replace("/login");
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading dashboard...</p>
                </div>
            </div>
        );
    }

    if (!user) {
        return null; // Will redirect in useEffect
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Toaster position="top-right" />

            {/* Sidebar */}
            <Sidebar user={user} onLogout={handleLogout} />

            {/* Main Content */}
            <div className="lg:pl-64">
                {/* Header */}
                <Header user={user} />

                {/* Page Content */}
                <main className="py-6 px-4 sm:px-6 lg:px-8">
                    {children}
                </main>
            </div>
        </div>
    );
}