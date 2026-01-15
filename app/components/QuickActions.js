"use client";

import {
    PlusCircle,
    Download,
    Upload,
    Settings,
    MessageSquare,
    Calendar,
    FileText,
    Users,
    Bell,
    RefreshCw
} from "lucide-react";

export default function QuickActions({ role, onAction }) {
    const getActions = () => {
        switch (role) {
            case 'admin':
                return [
                    { id: 1, name: "Add User", icon: Users, color: "bg-blue-500" },
                    { id: 2, name: "Generate Report", icon: FileText, color: "bg-green-500" },
                    { id: 3, name: "System Settings", icon: Settings, color: "bg-purple-500" },
                    { id: 4, name: "Send Announcement", icon: Bell, color: "bg-yellow-500" },
                ];
            case 'it_staff':
                return [
                    { id: 1, name: "New Ticket", icon: PlusCircle, color: "bg-blue-500" },
                    { id: 2, name: "Assign Ticket", icon: Users, color: "bg-green-500" },
                    { id: 3, name: "Export Data", icon: Download, color: "bg-purple-500" },
                    { id: 4, name: "Chat Support", icon: MessageSquare, color: "bg-teal-500" },
                ];
            case 'employee':
                return [
                    { id: 1, name: "New Request", icon: PlusCircle, color: "bg-blue-500" },
                    { id: 2, name: "Check Status", icon: RefreshCw, color: "bg-green-500" },
                    { id: 3, name: "Upload File", icon: Upload, color: "bg-purple-500" },
                    { id: 4, name: "Schedule Call", icon: Calendar, color: "bg-yellow-500" },
                ];
            default:
                return [];
        }
    };

    const actions = getActions();

    return (
        <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3">
                {actions.map((action) => (
                    <button
                        key={action.id}
                        onClick={() => onAction(action.name)}
                        className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors group"
                    >
                        <div className={`p-3 rounded-lg ${action.color} mb-3`}>
                            <action.icon className="h-6 w-6 text-white" />
                        </div>
                        <span className="text-sm font-medium text-gray-900 group-hover:text-blue-600">
                            {action.name}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
}