"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Home,
    Ticket,
    Users,
    BarChart3,
    Settings,
    FileText,
    HelpCircle,
    LogOut,
    ChevronLeft,
    ChevronRight,
    Shield,
    Wrench,
    User,
    Bell,
    Calendar,
    Folder,
    MessageSquare,
    Clock,
} from "lucide-react";

export default function Sidebar({ user, onLogout }) {
    const [collapsed, setCollapsed] = useState(false);
    const pathname = usePathname();
    const userRole = user?.role?.toLowerCase();

    // Define navigation items based on role
    const getNavItems = () => {
        const baseItems = [
            {
                name: "Dashboard",
                href: getDashboardPath(),
                icon: Home,
                exact: true
            },
            {
                name: "My Tickets",
                href: `${getDashboardPath()}/tickets`,
                icon: Ticket
            },
        ];

        const employeeItems = [
            ...baseItems,
            {
                name: "New Request",
                href: `${getDashboardPath()}/new`,
                icon: FileText
            },
            {
                name: "History",
                href: `${getDashboardPath()}/history`,
                icon: Clock
            },
        ];

        const itStaffItems = [
            ...baseItems,
            {
                name: "All Tickets",
                href: `${getDashboardPath()}/all-tickets`,
                icon: Folder
            },
            {
                name: "Assigned",
                href: `${getDashboardPath()}/assigned`,
                icon: User
            },
            {
                name: "Analytics",
                href: `${getDashboardPath()}/analytics`,
                icon: BarChart3
            },
        ];

        const adminItems = [
            ...baseItems,
            {
                name: "User Management",
                href: `${getDashboardPath()}/users`,
                icon: Users
            },
            {
                name: "Reports",
                href: `${getDashboardPath()}/reports`,
                icon: BarChart3
            },
            {
                name: "System Settings",
                href: `${getDashboardPath()}/settings`,
                icon: Settings
            },
            {
                name: "Audit Logs",
                href: `${getDashboardPath()}/logs`,
                icon: Shield
            },
        ];

        switch (userRole) {
            case 'admin':
            case 'it_head':
                return adminItems;
            case 'it_staff':
                return itStaffItems;
            case 'employee':
                return employeeItems;
            default:
                return baseItems;
        }
    };

    const getDashboardPath = () => {
        switch (userRole) {
            case 'admin':
            case 'it_head':
                return "/dashboard/admin";
            case 'it_staff':
                return "/dashboard/it";
            case 'employee':
                return "/dashboard/employee";
            default:
                return "/dashboard";
        }
    };

    const navItems = getNavItems();

    return (
        <>
            {/* Mobile sidebar backdrop */}
            <div className={`lg:hidden fixed inset-0 bg-gray-600 bg-opacity-75 z-20 ${collapsed ? 'hidden' : ''}`} />

            {/* Sidebar */}
            <div className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-gradient-to-b from-blue-900 to-blue-800 
        shadow-xl transform lg:translate-x-0 transition-transform duration-300 ease-in-out
        ${collapsed ? '-translate-x-full' : 'translate-x-0'}
      `}>
                {/* Sidebar Header */}
                <div className="flex items-center justify-between h-16 px-4 border-b border-blue-700">
                    <div className="flex items-center">
                        <div className="p-2 bg-blue-600 rounded-lg">
                            <Shield className="h-6 w-6 text-white" />
                        </div>
                        <div className="ml-3">
                            <h1 className="text-lg font-semibold text-white">DOLE IT System</h1>
                            <p className="text-xs text-blue-200">
                                {userRole === 'admin' ? 'Administrator' :
                                    userRole === 'it_head' ? 'IT Head' :
                                        userRole === 'it_staff' ? 'IT Staff' :
                                            'Employee'} Panel
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={() => setCollapsed(true)}
                        className="lg:hidden text-blue-200 hover:text-white"
                    >
                        <ChevronLeft size={20} />
                    </button>
                </div>

                {/* User Info */}
                <div className="px-4 py-6 border-b border-blue-700">
                    <div className="flex items-center">
                        <div className="h-12 w-12 rounded-full bg-blue-600 flex items-center justify-center">
                            <span className="text-white font-semibold text-lg">
                                {user?.name?.charAt(0) || 'U'}
                            </span>
                        </div>
                        <div className="ml-3">
                            <h2 className="text-sm font-medium text-white">{user?.name || 'User'}</h2>
                            <p className="text-xs text-blue-200 truncate">{user?.email || 'user@dole.gov.ph'}</p>
                            <div className="mt-1">
                                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-600 text-blue-100">
                                    {user?.employee_id || 'EMP-000'}
                                </span>
                                <span className="ml-1 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-600 text-green-100">
                                    {user?.department || 'Department'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="mt-6 px-2 space-y-1">
                    {navItems.map((item) => {
                        const isActive = item.exact
                            ? pathname === item.href
                            : pathname.startsWith(item.href);

                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`
                  group flex items-center px-3 py-3 text-sm font-medium rounded-md
                  ${isActive
                                        ? 'bg-blue-700 text-white'
                                        : 'text-blue-100 hover:bg-blue-700 hover:text-white'
                                    }
                `}
                            >
                                <item.icon className={`
                  mr-3 h-5 w-5 flex-shrink-0
                  ${isActive ? 'text-white' : 'text-blue-300'}
                `} />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom Section */}
                <div className="absolute bottom-0 w-full border-t border-blue-700">
                    <div className="px-2 py-4 space-y-1">
                        <Link
                            href={`${getDashboardPath()}/help`}
                            className="group flex items-center px-3 py-2 text-sm font-medium rounded-md text-blue-100 hover:bg-blue-700 hover:text-white"
                        >
                            <HelpCircle className="mr-3 h-5 w-5 text-blue-300" />
                            Help & Support
                        </Link>
                        <button
                            onClick={onLogout}
                            className="group flex items-center w-full px-3 py-2 text-sm font-medium rounded-md text-blue-100 hover:bg-red-600 hover:text-white transition-colors"
                        >
                            <LogOut className="mr-3 h-5 w-5 text-blue-300 group-hover:text-white" />
                            Logout
                        </button>
                    </div>

                    {/* Version Info */}
                    <div className="px-4 py-3 border-t border-blue-700">
                        <p className="text-xs text-blue-300 text-center">
                            DOLE IT System v2.1.0
                        </p>
                        <p className="text-xs text-blue-400 text-center mt-1">
                            DOLE Compliance Certified
                        </p>
                    </div>
                </div>
            </div>

            {/* Mobile sidebar toggle */}
            <button
                onClick={() => setCollapsed(false)}
                className={`
          lg:hidden fixed top-4 left-4 z-10 p-2 rounded-md bg-blue-600 text-white
          ${collapsed ? 'block' : 'hidden'}
        `}
            >
                <ChevronRight size={20} />
            </button>
        </>
    );
}