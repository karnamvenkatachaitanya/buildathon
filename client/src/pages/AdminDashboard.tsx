import { Users, Shield, Activity, Settings, Database, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import AuditLogTable from '../components/AuditLogTable';

const AdminDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const [activeModule, setActiveModule] = useState<string | null>(null);
    const [statsData, setStatsData] = useState({
        totalUsers: 0,
        activeOfficials: 0,
        uptime: 'Loading...',
        dbSize: 'Checking...'
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await fetch('/api/admin/stats');
                const data = await res.json();
                if (res.ok) {
                    setStatsData(data);
                }
            } catch (error) {
                console.error("Failed to fetch admin stats", error);
            }
        };
        fetchStats();
    }, []);

    const stats = [
        { label: 'Total Users', value: statsData.totalUsers.toString(), icon: Users, color: 'bg-blue-50', iconColor: 'text-blue-600' },
        { label: 'Active Officials', value: statsData.activeOfficials.toString(), icon: Shield, iconColor: 'text-green-600', color: 'bg-green-50' },
        { label: 'System Uptime', value: statsData.uptime, icon: Activity, iconColor: 'text-purple-600', color: 'bg-purple-50' },
        { label: 'Database Size', value: statsData.dbSize, icon: Database, iconColor: 'text-orange-600', color: 'bg-orange-50' }
    ];

    const modules = [
        {
            id: 1,
            title: 'User Management',
            description: 'Manage user accounts, assign roles, and control access permissions across the system.',
            icon: Users,
            color: 'bg-blue-50',
            iconColor: 'text-blue-600',
            borderColor: 'border-blue-100'
        },
        {
            id: 2,
            title: 'Role Administration',
            description: 'Configure role hierarchies, permissions, and access control for VRO, MRO, and RDO officials.',
            icon: Shield,
            color: 'bg-green-50',
            iconColor: 'text-green-600',
            borderColor: 'border-green-100'
        },
        {
            id: 3,
            title: 'System Monitoring',
            description: 'Monitor system performance, track user activity, and analyze usage patterns in real-time.',
            icon: Activity,
            color: 'bg-purple-50',
            iconColor: 'text-purple-600',
            borderColor: 'border-purple-100'
        },
        {
            id: 4,
            title: 'Database Management',
            description: 'Manage database backups, optimize queries, and maintain data integrity across all modules.',
            icon: Database,
            color: 'bg-orange-50',
            iconColor: 'text-orange-600',
            borderColor: 'border-orange-100'
        },
        {
            id: 5,
            title: 'System Settings',
            description: 'Configure global settings, update system parameters, and manage application preferences.',
            icon: Settings,
            color: 'bg-slate-50',
            iconColor: 'text-slate-600',
            borderColor: 'border-slate-200'
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header */}
            <header className="bg-[#0f172a] text-white py-4 px-6 shadow-lg">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                            <Shield className="w-5 h-5" />
                        </div>
                        <h1 className="text-xl font-bold">System Administration</h1>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="p-2 hover:bg-white/10 rounded-lg transition">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                        </button>
                        <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2">
                            <div className="text-right">
                                <div className="text-sm font-medium">{user?.displayName || 'Admin User'}</div>
                                <div className="text-xs text-white/70">SYSTEM ADMINISTRATOR</div>
                            </div>
                            <div className="w-9 h-9 bg-red-600 rounded-full flex items-center justify-center font-semibold">
                                {(user?.displayName?.[0] || 'A').toUpperCase()}
                            </div>
                        </div>
                        <button onClick={handleLogout} className="p-2 hover:bg-white/10 rounded-lg transition">
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-8">
                {/* Stats Section */}
                {activeModule ? (
                    <div>
                        <button
                            onClick={() => setActiveModule(null)}
                            className="mb-6 flex items-center gap-2 text-slate-500 hover:text-slate-800 transition"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                            Back to Dashboard
                        </button>
                        {activeModule === 'System Monitoring' ? (
                            <AuditLogTable />
                        ) : (
                            <div className="bg-white rounded-xl p-8 text-center text-slate-500 italic border border-slate-200">
                                This module ({activeModule}) is under development.
                            </div>
                        )}
                    </div>
                ) : (
                    <>
                        {/* Stats Section */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            {stats.map((stat, idx) => {
                                const Icon = stat.icon;
                                return (
                                    <div key={idx} className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-slate-500 text-sm font-medium">{stat.label}</span>
                                            <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center`}>
                                                <Icon className={`w-5 h-5 ${stat.iconColor}`} />
                                            </div>
                                        </div>
                                        <div className="text-3xl font-bold text-slate-800">{stat.value}</div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Modules Section */}
                        <div>
                            <h2 className="text-2xl font-bold text-slate-800 mb-6">Administration Modules</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {modules.map((module) => {
                                    const Icon = module.icon;
                                    return (
                                        <div
                                            key={module.id}
                                            onClick={() => setActiveModule(module.title)}
                                            className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 hover:shadow-lg hover:border-slate-300 transition-all duration-200 cursor-pointer group"
                                        >
                                            <div className={`w-14 h-14 ${module.color} ${module.borderColor} border rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-200`}>
                                                <Icon className={`w-7 h-7 ${module.iconColor}`} />
                                            </div>
                                            <h3 className="text-lg font-bold text-slate-800 mb-3 group-hover:text-[#0f172a] transition-colors">
                                                {module.title}
                                            </h3>
                                            <p className="text-sm text-slate-600 leading-relaxed">
                                                {module.description}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </>
                )}
            </main>
        </div>
    );
};

export default AdminDashboard;
