"use client";

import { useState } from "react";
import { Bell, Search, Menu, X, User } from "lucide-react";

export default function Header({ user }) {
    const [searchQuery, setSearchQuery] = useState("");
    const [notifications, setNotifications] = useState([
        { id: 1, title: "New ticket assigned", time: "5 min ago", read: false },
        { id: 2, title: "Ticket #123 resolved", time: "1 hour ago", read: false },
        { id: 3, title: "System maintenance", time: "2 hours ago", read: true },
    ]);

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <header className="bg-white shadow-sm border-b">
            <div className="px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Left section */}
                    <div className="flex-1 flex items-center">
                        <h1 className="text-xl font-semibold text-gray-900">
                            Welcome back, {user?.name?.split(' ')[0] || 'User'}!
                        </h1>
                        <span className="ml-3 inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {user?.role === 'employee' ? 'Employee' :
                                user?.role === 'it_staff' ? 'IT Staff' :
                                    user?.role === 'it_head' ? 'IT Head' :
                                        'Administrator'}
                        </span>
                    </div>

                    {/* Right section */}
                    <div className="flex items-center space-x-4">
                        {/* Search */}
                        <div className="hidden md:block relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                placeholder="Search tickets, users..."
                                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-64"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        {/* Notifications */}
                        <div className="relative">
                            <button className="p-2 text-gray-600 hover:text-gray-900 relative">
                                <Bell className="h-6 w-6" />
                                {unreadCount > 0 && (
                                    <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
                                )}
                            </button>

                            {/* Notifications dropdown */}
                            {false && ( // Set to true to show dropdown
                                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border py-2 z-50">
                                    <div className="px-4 py-2 border-b">
                                        <h3 className="font-semibold text-gray-900">Notifications</h3>
                                    </div>
                                    {notifications.map((notification) => (
                                        <div
                                            key={notification.id}
                                            className={`px-4 py-3 hover:bg-gray-50 ${!notification.read ? 'bg-blue-50' : ''}`}
                                        >
                                            <p className="text-sm font-medium">{notification.title}</p>
                                            <p className="text-xs text-gray-500">{notification.time}</p>
                                        </div>
                                    ))}
                                    <div className="px-4 py-2 border-t">
                                        <button className="text-sm text-blue-600 hover:text-blue-800">
                                            Mark all as read
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* User profile */}
                        <div className="relative">
                            <div className="flex items-center space-x-3">
                                <div className="h-9 w-9 rounded-full bg-blue-600 flex items-center justify-center">
                                    <span className="text-white font-semibold">
                                        {user?.name?.charAt(0) || 'U'}
                                    </span>
                                </div>
                                <div className="hidden md:block">
                                    <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                                    <p className="text-xs text-gray-500">{user?.department}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}