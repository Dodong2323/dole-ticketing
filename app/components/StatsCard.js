"use client";

import { TrendingUp, TrendingDown, Users, Ticket, Clock, CheckCircle, AlertCircle } from "lucide-react";

export default function StatsCard({ title, value, change, icon, color, loading = false }) {
    const Icon = icon;

    if (loading) {
        return (
            <div className="bg-white rounded-xl shadow p-6">
                <div className="animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-1/3 mb-4"></div>
                    <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${color}`}>
                    <Icon className="h-6 w-6 text-white" />
                </div>
                <div className="text-right">
                    {change && (
                        <div className={`flex items-center ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {change > 0 ? <TrendingUp className="h-4 w-4 mr-1" /> : <TrendingDown className="h-4 w-4 mr-1" />}
                            <span className="text-sm font-medium">{Math.abs(change)}%</span>
                        </div>
                    )}
                </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
            <p className="text-sm text-gray-600">{title}</p>
        </div>
    );
}