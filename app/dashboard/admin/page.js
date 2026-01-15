"use client";

import { useEffect, useState } from "react";
import StatsCard from "@/components/StatsCard";
import TicketTable from "@/components/TicketTable";
import RecentActivity from "@/components/RecentActivity";
import QuickActions from "@/components/QuickActions";
import {
    Ticket,
    Users,
    Clock,
    CheckCircle,
    AlertCircle,
    BarChart3,
    Shield,
    Wrench
} from "lucide-react";

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        totalTickets: 0,
        openTickets: 0,
        resolvedTickets: 0,
        activeUsers: 0,
        avgResponseTime: 0,
        satisfactionRate: 0
    });
    const [loading, setLoading] = useState(true);
    const [recentTickets, setRecentTickets] = useState([]);
    const [activities, setActivities] = useState([]);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            // Simulate API call
            setTimeout(() => {
                setStats({
                    totalTickets: 156,
                    openTickets: 24,
                    resolvedTickets: 128,
                    activeUsers: 42,
                    avgResponseTime: 2.5,
                    satisfactionRate: 94.5
                });

                setRecentTickets([
                    { id: 101, title: "Server down - urgent", user: "Juan Cruz", department: "HR", priority: "high", status: "open", created: "10 min ago" },
                    { id: 102, title: "Software license renewal", user: "Maria Santos", department: "Finance", priority: "medium", status: "in_progress", created: "25 min ago" },
                    { id: 103, title: "New employee setup", user: "Pedro Reyes", department: "IT", priority: "high", status: "pending", created: "1 hour ago" },
                    { id: 104, title: "Network printer issue", user: "Anna Lim", department: "Admin", priority: "low", status: "resolved", created: "2 hours ago" },
                    { id: 105, title: "VPN access request", user: "Robert Tan", department: "Legal", priority: "medium", status: "open", created: "3 hours ago" },
                ]);

                setActivities([
                    { id: 1, action: "New user registered", user: "John Doe", time: "5 min ago", type: "user" },
                    { id: 2, action: "Ticket #101 escalated", user: "System", time: "15 min ago", type: "ticket" },
                    { id: 3, action: "System backup completed", user: "Auto System", time: "1 hour ago", type: "system" },
                    { id: 4, action: "Monthly report generated", user: "Maria Santos", time: "2 hours ago", type: "report" },
                    { id: 5, action: "Password reset requested", user: "Juan Cruz", time: "3 hours ago", type: "security" },
                ]);

                setLoading(false);
            }, 1000);
        } catch (error) {
            console.error("Failed to fetch dashboard data:", error);
            setLoading(false);
        }
    };

    const handleQuickAction = (action) => {
        console.log("Quick action:", action);
        // Implement quick actions
    };

    return (
        <div className="space-y-6">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl shadow-lg p-6 text-white">
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-2xl font-bold mb-2">Admin Dashboard</h1>
                        <p className="text-blue-100">
                            Department of Labor and Employment - IT Management System
                        </p>
                        <p className="text-sm text-blue-200 mt-2">
                            Monitor system performance, manage users, and oversee IT operations
                        </p>
                    </div>
                    <div className="hidden md:block">
                        <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                            <Shield className="h-8 w-8" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Total Tickets"
                    value={stats.totalTickets}
                    change={12}
                    icon={Ticket}
                    color="bg-blue-500"
                    loading={loading}
                />
                <StatsCard
                    title="Open Tickets"
                    value={stats.openTickets}
                    change={-5}
                    icon={AlertCircle}
                    color="bg-red-500"
                    loading={loading}
                />
                <StatsCard
                    title="Resolved This Month"
                    value={stats.resolvedTickets}
                    change={18}
                    icon={CheckCircle}
                    color="bg-green-500"
                    loading={loading}
                />
                <StatsCard
                    title="Active Users"
                    value={stats.activeUsers}
                    change={8}
                    icon={Users}
                    color="bg-purple-500"
                    loading={loading}
                />
            </div>

            {/* Second Row Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <StatsCard
                    title="Avg Response Time"
                    value={`${stats.avgResponseTime}h`}
                    change={-15}
                    icon={Clock}
                    color="bg-orange-500"
                    loading={loading}
                />
                <StatsCard
                    title="Satisfaction Rate"
                    value={`${stats.satisfactionRate}%`}
                    change={2.5}
                    icon={BarChart3}
                    color="bg-teal-500"
                    loading={loading}
                />
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Tickets */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-xl shadow p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-lg font-semibold text-gray-900">Recent Tickets</h2>
                            <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                                View All →
                            </button>
                        </div>
                        <TicketTable tickets={recentTickets} loading={loading} />
                    </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                    {/* Quick Actions */}
                    <QuickActions
                        role="admin"
                        onAction={handleQuickAction}
                    />

                    {/* Recent Activity */}
                    <RecentActivity activities={activities} loading={loading} />
                </div>
            </div>

            {/* System Status */}
            <div className="bg-white rounded-xl shadow p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">System Status</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 border rounded-lg">
                        <div className="flex items-center">
                            <div className="h-3 w-3 rounded-full bg-green-500 mr-3"></div>
                            <span className="font-medium">All Systems Operational</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-2">All services running normally</p>
                    </div>
                    <div className="p-4 border rounded-lg">
                        <div className="flex items-center">
                            <div className="h-3 w-3 rounded-full bg-green-500 mr-3"></div>
                            <span className="font-medium">Database</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-2">Healthy - 98% uptime</p>
                    </div>
                    <div className="p-4 border rounded-lg">
                        <div className="flex items-center">
                            <Wrench className="h-5 w-5 text-blue-500 mr-3" />
                            <span className="font-medium">Maintenance</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-2">Scheduled: Saturday 2AM-4AM</p>
                    </div>
                </div>
            </div>
        </div>
    );
}