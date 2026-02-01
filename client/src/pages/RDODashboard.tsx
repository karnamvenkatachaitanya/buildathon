import { Bell, AlertTriangle, BarChart3, MessageSquare, Map, FileCheck, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import AuditLogTable from '../components/AuditLogTable';

const RDODashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const [activeModule, setActiveModule] = useState<string | null>(null);

    const [stats, setStats] = useState([
        { label: 'Total Grievances', value: '...', trend: 'Loading...', color: 'border-blue-500', icon: '📄' },
        { label: 'Resolution Rate', value: '...', trend: 'Loading...', color: 'border-green-500', icon: '✅' },
        { label: 'Avg. Resolution Time', value: '...', trend: 'Loading...', color: 'border-orange-500', icon: '⏱️' },
        { label: 'Critical Pendency', value: '...', trend: 'Loading...', color: 'border-red-500', icon: '⚠️' }
    ]);
    const [alerts, setAlerts] = useState<any[]>([]);
    const [topMandals, setTopMandals] = useState<any[]>([]);

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const fetchAnalytics = async () => {
        try {
            const res = await fetch('/api/official/analytics');
            const data = await res.json();

            if (res.ok) {
                setStats([
                    { label: 'Total Grievances', value: data.stats.total || '0', trend: 'Updated just now', color: 'border-blue-500', icon: '📄' },
                    { label: 'Resolution Rate', value: (data.stats.resolutionRate || '0') + '%', trend: 'Based on closed cases', color: 'border-green-500', icon: '✅' },
                    { label: 'Avg. Resolution Time', value: (data.stats.avgTime || '0') + ' Days', trend: 'Since inception', color: 'border-orange-500', icon: '⏱️' },
                    { label: 'Critical Pendency', value: data.stats.critical || '0', trend: 'High Priority', color: 'border-red-500', icon: '⚠️' }
                ]);
                setAlerts(data.criticalAlerts || []);
                setTopMandals(data.mandalPerformance || []);
            }
        } catch (error) {
            console.error("Failed to fetch analytics", error);
        }
    };

    const modules = [
        { title: 'Division Analytics', icon: BarChart3, color: 'bg-purple-100', iconColor: 'text-purple-600' },
        { title: 'Grievance Oversight', icon: MessageSquare, color: 'bg-orange-100', iconColor: 'text-orange-600' },
        { title: 'Mandal Performance', icon: Map, color: 'bg-blue-100', iconColor: 'text-blue-600' },
        { title: 'System Audit Logs', icon: FileCheck, color: 'bg-cyan-100', iconColor: 'text-cyan-600' },
        { title: 'System Settings', icon: Settings, color: 'bg-slate-100', iconColor: 'text-slate-600' }
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header */}
            <header className="bg-[#1e293b] text-white py-4 px-6 shadow-lg">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect width="7" height="7" x="3" y="3" rx="1" />
                                <rect width="7" height="7" x="14" y="3" rx="1" />
                                <rect width="7" height="7" x="14" y="14" rx="1" />
                                <rect width="7" height="7" x="3" y="14" rx="1" />
                            </svg>
                        </div>
                        <h1 className="text-xl font-bold">Revenue Divisional Office (RDO)</h1>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="p-2 hover:bg-white/10 rounded-lg transition">
                            <Bell className="w-5 h-5" />
                        </button>
                        <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2">
                            <div className="text-right">
                                <div className="text-sm font-medium">{user?.displayName || 'V. Anjali IAS'}</div>
                                <div className="text-xs text-white/70">DIVISIONAL MAGISTRATE</div>
                            </div>
                            <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center font-semibold">
                                {(user?.displayName?.[0] || 'V').toUpperCase()}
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
                {activeModule === 'System Audit Logs' ? (
                    <div>
                        <button
                            onClick={() => setActiveModule(null)}
                            className="mb-6 flex items-center gap-2 text-slate-500 hover:text-slate-800 transition"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                            Back to Dashboard
                        </button>
                        <AuditLogTable />
                    </div>
                ) : (
                    <>
                        {/* Overview Section */}
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold text-slate-800 mb-2">Overview</h2>
                            <p className="text-slate-500 text-sm mb-6">Divisional performance metrics and oversight.</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                {stats.map((stat, idx) => (
                                    <div key={idx} className={`bg-white rounded-xl p-6 border-l-4 ${stat.color} shadow-sm`}>
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-slate-500 text-sm font-medium">{stat.label}</span>
                                            <span className="text-2xl">{stat.icon}</span>
                                        </div>
                                        <div className="text-3xl font-bold text-slate-800 mb-1">{stat.value}</div>
                                        <div className="text-xs text-slate-500">{stat.trend}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Two Column Section */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                            {/* Critical Attention */}
                            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="font-bold text-slate-800 flex items-center gap-2">
                                        <AlertTriangle className="w-5 h-5 text-red-500" />
                                        Critical Attention Needed
                                    </h3>
                                    <button className="text-blue-600 text-sm font-medium hover:underline">View All Alerts</button>
                                </div>
                                <div className="space-y-3">
                                    {alerts.map((alert, idx) => (
                                        <div key={idx} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-2 h-2 rounded-full ${alert.type === 'critical' ? 'bg-red-500' : 'bg-orange-500'}`} />
                                                <div>
                                                    <div className="font-medium text-slate-800 text-sm">{alert.title}</div>
                                                    <div className="text-xs text-blue-600">Location: {alert.location} • {alert.time}</div>
                                                </div>
                                            </div>
                                            <button className="px-3 py-1 text-sm border border-slate-300 rounded-lg hover:bg-slate-100 transition">Review</button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Top Performing Mandals */}
                            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                                <h3 className="font-bold text-slate-800 mb-6">Top Performing Mandals</h3>
                                <div className="space-y-4">
                                    {topMandals.map((mandal, idx) => (
                                        <div key={idx} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold text-sm">
                                                    {mandal.initial}
                                                </div>
                                                <div>
                                                    <div className="font-medium text-slate-800">{mandal.name}</div>
                                                    <div className="text-xs text-slate-500">{mandal.resolved} Resolved</div>
                                                </div>
                                            </div>
                                            <div className="text-green-600 font-bold">{mandal.rate}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Administration Modules */}
                        <div>
                            <h3 className="text-xl font-bold text-slate-800 mb-6">Administration Modules</h3>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                                {modules.map((module, idx) => {
                                    const Icon = module.icon;
                                    return (
                                        <div
                                            key={idx}
                                            onClick={() => setActiveModule(module.title)}
                                            className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition cursor-pointer group"
                                        >
                                            <div className={`w-12 h-12 ${module.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition`}>
                                                <Icon className={`w-6 h-6 ${module.iconColor}`} />
                                            </div>
                                            <div className="text-sm font-medium text-slate-800 text-center">{module.title}</div>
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

export default RDODashboard;
