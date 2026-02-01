import { MessageSquare, FileText, FileCheck, Map, BarChart3, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import AuditLogTable from '../components/AuditLogTable';

const MRODashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const [activeModule, setActiveModule] = useState<string | null>(null);
    const [grievances, setGrievances] = useState<any[]>([]);
    const [selectedGrievance, setSelectedGrievance] = useState<any | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const modules = [
        {
            id: 1,
            title: 'Grievance Redressal',
            description: 'Review and approve VRO-verified grievances with comprehensive oversight and decision-making authority.',
            icon: MessageSquare,
            color: 'bg-orange-50',
            iconColor: 'text-orange-600',
            borderColor: 'border-orange-100'
        },
        {
            id: 2,
            title: 'Land Records',
            description: 'Monitor all system activities, track changes, and maintain complete audit trails for compliance.',
            icon: FileText,
            color: 'bg-blue-50',
            iconColor: 'text-blue-600',
            borderColor: 'border-blue-100'
        },
        {
            id: 3,
            title: 'Audit Logs',
            description: 'Access mandal-wide land records, verify ownership details, and manage property documentation.',
            icon: FileCheck,
            color: 'bg-cyan-50',
            iconColor: 'text-cyan-600',
            borderColor: 'border-cyan-100'
        },
        {
            id: 4,
            title: 'Mutation Requests',
            description: 'Approve mutation requests, oversee ownership transfers, and validate property updates.',
            icon: Map,
            color: 'bg-purple-50',
            iconColor: 'text-purple-600',
            borderColor: 'border-purple-100'
        },
        {
            id: 5,
            title: 'Analytics',
            description: 'Analyze mandal performance, review VRO statistics, and generate comprehensive reports.',
            icon: BarChart3,
            color: 'bg-pink-50',
            iconColor: 'text-pink-600',
            borderColor: 'border-pink-100'
        },
        {
            id: 6,
            title: 'Settings',
            description: 'Configure your profile, manage staff settings, and customize system preferences.',
            icon: Settings,
            color: 'bg-slate-50',
            iconColor: 'text-slate-600',
            borderColor: 'border-slate-200'
        }
    ];

    useEffect(() => {
        if (activeModule === 'Grievance Redressal') {
            fetchGrievances();
        }
    }, [activeModule]);

    const fetchGrievances = async () => {
        setIsLoading(true);
        try {
            // For MRO, we ideally fetch only those forwarded by VRO (status='APPROVED')
            // Or all for oversight. Let's fetch all and filter in UI or backend.
            // Backend should handle filtering based on MRO's mandal if auth is strict.
            // Current mock auth sets MRO location.
            const res = await fetch('/api/grievance?role=mro&status=APPROVED');
            const data = await res.json();
            setGrievances(data);
        } catch (error) {
            console.error("Failed to fetch MRO grievances", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleStatusUpdate = async (status: string) => {
        if (!selectedGrievance) return;
        try {
            const res = await fetch(`/api/grievance/${selectedGrievance._id}/status`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });

            if (res.ok) {
                fetchGrievances();
                alert(`Grievance updated to ${status}`);
                setSelectedGrievance(null);
            }
        } catch (error) {
            console.error("Update failed", error);
        }
    };

    const MROAnalytics = () => {
        const [stats, setStats] = useState({
            total: 0,
            pending: 0,
            resolved: 0,
            avgTime: '0'
        });

        useEffect(() => {
            const fetchStats = async () => {
                try {
                    const res = await fetch('/api/official/analytics');
                    const data = await res.json();
                    if (res.ok) {
                        setStats({
                            total: data.stats.total || 0,
                            pending: data.stats.pending || 0,
                            resolved: data.stats.resolved || 0,
                            avgTime: data.stats.avgTime || '0'
                        });
                    }
                } catch (error) {
                    console.error("Failed to fetch MRO analytics", error);
                }
            };
            fetchStats();
        }, []);

        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-blue-500">
                    <p className="text-slate-500 text-sm font-medium">Total Requests</p>
                    <p className="text-3xl font-bold text-slate-800">{stats.total}</p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-yellow-500">
                    <p className="text-slate-500 text-sm font-medium">Pending Action</p>
                    <p className="text-3xl font-bold text-slate-800">{stats.pending}</p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-green-500">
                    <p className="text-slate-500 text-sm font-medium">Resolved</p>
                    <p className="text-3xl font-bold text-slate-800">{stats.resolved}</p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-purple-500">
                    <p className="text-slate-500 text-sm font-medium">Avg. Time</p>
                    <p className="text-3xl font-bold text-slate-800">{stats.avgTime}</p>
                </div>
            </div>
        );
    };

    const renderGrievanceModule = () => (
        <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex items-center gap-4 mb-6">
                <button
                    onClick={() => setActiveModule(null)}
                    className="p-2 hover:bg-slate-200 rounded-full transition"
                >
                    <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                </button>
                <div className="flex-1 flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-slate-800">Mandal Grievance Oversight</h2>
                    <button onClick={fetchGrievances} className="text-[#6366f1] hover:text-indigo-800 text-sm">Refresh List</button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left Column queue */}
                <div className="lg:col-span-4 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden h-[600px] flex flex-col">
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                        <h3 className="font-semibold text-slate-700">Pending Approval</h3>
                        <span className="text-xs text-slate-500">{grievances.length} requests</span>
                    </div>
                    <div className="divide-y divide-slate-50 overflow-y-auto flex-1">
                        {isLoading ? (
                            <div className="p-8 text-center text-slate-500">Loading requests...</div>
                        ) : grievances.length === 0 ? (
                            <div className="p-8 text-center text-slate-500">No pending approvals found.</div>
                        ) : (
                            grievances.map((item) => (
                                <div
                                    key={item._id}
                                    onClick={() => setSelectedGrievance(item)}
                                    className={`p-4 hover:bg-indigo-50 transition cursor-pointer flex items-center justify-between group border-l-4 ${selectedGrievance?._id === item._id ? 'border-[#6366f1] bg-indigo-50' : 'border-transparent'}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-white border border-slate-100 flex items-center justify-center text-slate-400">
                                            <FileText className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-800 text-sm">{item.petitioner_name}</p>
                                            <p className="text-xs text-slate-500">{item.village} • {item.complaint_type}</p>
                                        </div>
                                    </div>
                                    <span className="text-[10px] px-2 py-1 rounded-full bg-green-100 text-green-700 font-bold uppercase">
                                        {item.status}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Right Column Details */}
                <div className="lg:col-span-8 bg-white rounded-xl shadow-sm border border-slate-200 p-8 min-h-[600px] flex flex-col">
                    {selectedGrievance ? (
                        <>
                            <div className="flex justify-between items-start mb-8">
                                <div>
                                    <h3 className="text-xl font-bold text-slate-800">Request Review</h3>
                                    <p className="text-sm text-slate-500 mt-1">ID: {selectedGrievance._id}</p>
                                </div>
                                {selectedGrievance.image_path && (
                                    <a href={selectedGrievance.image_path} target="_blank" rel="noreferrer" className="text-blue-600 text-sm hover:underline flex items-center gap-1">
                                        View Document <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                    </a>
                                )}
                            </div>

                            <div className="grid grid-cols-2 gap-6 mb-6">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-400 uppercase">Petitioner</label>
                                    <p className="font-medium text-slate-800">{selectedGrievance.petitioner_name}</p>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-400 uppercase">Village</label>
                                    <p className="font-medium text-slate-800">{selectedGrievance.village}</p>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-400 uppercase">Type</label>
                                    <p className="font-medium text-slate-800">{selectedGrievance.complaint_type}</p>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-400 uppercase">VRO Status</label>
                                    <p className="font-medium text-green-600">{selectedGrievance.status}</p>
                                </div>
                            </div>

                            <div className="bg-slate-50 rounded-xl p-4 mb-8 border border-slate-100">
                                <h4 className="text-sm font-bold text-slate-700 mb-2">Description / VRO Remarks</h4>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    {selectedGrievance.description || "No description provided."}
                                </p>
                            </div>

                            <div className="bg-indigo-50 rounded-xl p-4 mb-8 flex items-start gap-3 border border-indigo-100">
                                <svg className="w-5 h-5 text-indigo-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                <div>
                                    <h4 className="text-sm font-bold text-indigo-700">Pre-Verified by VRO</h4>
                                    <p className="text-xs text-indigo-600 mt-1">This request has been field-verified by the Village Revenue Officer.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mt-auto">
                                <button
                                    onClick={() => handleStatusUpdate('MRO_APPROVED')}
                                    className="w-full bg-[#6366f1] hover:bg-indigo-700 text-white font-semibold py-4 rounded-xl shadow-lg shadow-indigo-500/20 transition-all flex items-center justify-center gap-2"
                                >
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                    Final Approval
                                </button>
                                <button
                                    onClick={() => handleStatusUpdate('REJECTED')}
                                    className="w-full bg-white border-2 border-red-100 hover:border-red-500 text-red-600 font-semibold py-4 rounded-xl transition-all flex items-center justify-center gap-2"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                                    Reject
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-slate-400">
                            <FileText className="w-16 h-16 mb-4 opacity-20" />
                            <p>Select a verified request to take action.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header */}
            <header className="bg-[#6366f1] text-white py-4 px-6 shadow-md sticky top-0 z-50">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect width="7" height="7" x="3" y="3" rx="1" />
                                <rect width="7" height="7" x="14" y="3" rx="1" />
                                <rect width="7" height="7" x="14" y="14" rx="1" />
                                <rect width="7" height="7" x="3" y="14" rx="1" />
                            </svg>
                        </div>
                        <h1 className="text-xl font-semibold">Mandal Revenue Officer (MRO) Portal</h1>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="p-2 hover:bg-white/10 rounded-lg transition">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                        </button>
                        <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2 backdrop-blur-sm">
                            <div className="text-right">
                                <div className="text-sm font-medium">{user?.displayName || 'P. Suresh Reddy'}</div>
                            </div>
                            <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center font-semibold">
                                {(user?.displayName?.[0] || 'P').toUpperCase()}
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="p-2 hover:bg-white/10 rounded-lg transition flex items-center gap-2"
                            title="Logout"
                        >
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-8">
                {activeModule === 'Grievance Redressal' ? (
                    renderGrievanceModule()
                ) : activeModule === 'Audit Logs' ? (
                    <div className="space-y-6 animate-in fade-in duration-300">
                        <div className="flex items-center gap-4 mb-6">
                            <button
                                onClick={() => setActiveModule(null)}
                                className="p-2 hover:bg-slate-200 rounded-full transition"
                            >
                                <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                            </button>
                            <div>
                                <h2 className="text-2xl font-bold text-slate-800">Audit Logs</h2>
                                <p className="text-sm text-slate-500">System surveillance and tracking.</p>
                            </div>
                        </div>
                        <AuditLogTable />
                    </div>
                ) : activeModule === 'Analytics' ? (
                    <div className="space-y-6 animate-in fade-in duration-300">
                        <div className="flex items-center gap-4 mb-6">
                            <button
                                onClick={() => setActiveModule(null)}
                                className="p-2 hover:bg-slate-200 rounded-full transition"
                            >
                                <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                            </button>
                            <div>
                                <h2 className="text-2xl font-bold text-slate-800">Mandal Analytics</h2>
                                <p className="text-sm text-slate-500">Performance and grievance statistics.</p>
                            </div>
                        </div>
                        <MROAnalytics />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {modules.map((module) => {
                            const Icon = module.icon;
                            return (
                                <div
                                    key={module.id}
                                    onClick={() => setActiveModule(module.title)}
                                    className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 hover:shadow-lg hover:border-slate-300 transition-all duration-200 cursor-pointer group"
                                >
                                    {/* Icon */}
                                    <div className={`w-14 h-14 ${module.color} ${module.borderColor} border rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-200`}>
                                        <Icon className={`w-7 h-7 ${module.iconColor}`} />
                                    </div>

                                    {/* Content */}
                                    <h3 className="text-lg font-bold text-slate-800 mb-3 group-hover:text-[#6366f1] transition-colors">
                                        {module.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        {module.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                )}
            </main>
        </div>
    );
};

export default MRODashboard;
