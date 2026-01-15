"use client";

import { Activity, User, Ticket, Settings, Bell, CheckCircle } from "lucide-react";

export default function RecentActivity({ activities, loading }) {
    const getActivityIcon = (type) => {
        switch (type) {
            case 'user':
                return User;
            case 'ticket':
                return Ticket;
            case 'system':
                return Settings;
            case 'assignment':
                return Bell;
            case 'resolution':
                return CheckCircle;
            default:
                return Activity;
        }
    };

    const getActivityColor = (type) => {
        switch (type) {
            case 'user':
                return 'bg-blue-100 text-blue-600';
            case 'ticket':
                return 'bg-green-100 text-green-600';
            case 'system':
                return 'bg-purple-100 text-purple-600';
            case 'assignment':
                return 'bg-yellow-100 text-yellow-600';
            case 'resolution':
                return 'bg-teal-100 text-teal-600';
            default:
                return 'bg-gray-100 text-gray-600';
        }
    };

    if (loading) {
        return (
            <div className="bg-white rounded-xl shadow p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
                <div className="space-y-4">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="animate-pulse">
                            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                            <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-4">
                {activities.map((activity) => {
                    const Icon = getActivityIcon(activity.type);
                    return (
                        <div key={activity.id} className="flex items-start">
                            <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${getActivityColor(activity.type)}`}>
                                <Icon className="h-4 w-4" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                                <div className="flex items-center mt-1">
                                    <span className="text-xs text-gray-500">{activity.user}</span>
                                    <span className="mx-2 text-gray-300">•</span>
                                    <span className="text-xs text-gray-500">{activity.time}</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
            <button className="mt-6 w-full text-center text-sm text-blue-600 hover:text-blue-800 font-medium">
                View All Activity →
            </button>
        </div>
    );
}