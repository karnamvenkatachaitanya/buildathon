import { FileText, Search, MessageSquare, Clock, Award, Settings, LogOut, LayoutGrid } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const UserDashboard = () => {
    const { user, role, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    // Redirect based on role
    useEffect(() => {
        if (role === 'vro') navigate('/vro');
        else if (role === 'mro') navigate('/mro');
        else if (role === 'rdo') navigate('/rdo');
        else if (role === 'admin') navigate('/admin');
    }, [role, navigate]);

    const [stats, setStats] = useState({
        applications: '0',
        pending: '0',
        approved: '0'
    });
    const [applications, setApplications] = useState<any[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            if (!user) return;
            try {
                // Fetch User Stats (can be consolidated or separate)
                // For now, calculating from applications list or separate endpoint
                const res = await fetch(`/api/grievance?mobile=${user.phoneNumber || '9999999999'}`); // Assuming mobile linkage or user ID
                const data = await res.json();

                if (res.ok && Array.isArray(data)) {
                    setApplications(data);
                    setStats({
                        applications: data.length.toString(),
                        pending: data.filter((g: any) => g.status === 'PENDING' || g.status === 'LOGGED').length.toString(),
                        approved: data.filter((g: any) => g.status === 'MRO_APPROVED').length.toString()
                    });
                }
            } catch (error) {
                console.error("Failed to fetch user data", error);
            }
        };
        fetchData();
    }, [user]);

    const quickStats = [
        { label: 'Applications', value: stats.applications, icon: FileText, color: 'bg-blue-50', iconColor: 'text-blue-600' },
        { label: 'Pending', value: stats.pending, icon: Clock, iconColor: 'text-orange-600', color: 'bg-orange-50' },
        { label: 'Approved', value: stats.approved, icon: Award, iconColor: 'text-green-600', color: 'bg-green-50' },
    ];

    const services = [
        {
            id: 1,
            title: '1B & Adangal',
            description: 'Access land records, verify ownership details, and view property survey information.',
            icon: FileText,
            color: 'bg-blue-50',
            iconColor: 'text-blue-600',
            borderColor: 'border-blue-100',
            link: '/1b'
        },
        {
            id: 2,
            title: 'AI Land Verification',
            description: 'Verify land documents using AI-powered analysis for authenticity and accuracy.',
            icon: Search,
            color: 'bg-purple-50',
            iconColor: 'text-purple-600',
            borderColor: 'border-purple-100',
            link: '/ai-verification'
        },
        {
            id: 3,
            title: 'Submit Grievance',
            description: 'File new grievances, track existing complaints, and receive resolution updates.',
            icon: MessageSquare,
            color: 'bg-orange-50',
            iconColor: 'text-orange-600',
            borderColor: 'border-orange-100',
            link: '/grievance'
        },
        {
            id: 4,
            title: 'Application Status',
            description: 'Check the status of your applications and track their progress in real-time.',
            icon: Clock,
            color: 'bg-green-50',
            iconColor: 'text-green-600',
            borderColor: 'border-green-100',
            link: '/status'
        },
        {
            id: 5,
            title: 'Profile & Settings',
            description: 'Manage your profile, update contact information, and configure preferences.',
            icon: Settings,
            color: 'bg-slate-50',
            iconColor: 'text-slate-600',
            borderColor: 'border-slate-200',
            link: '/settings'
        }
    ];

    const recentApplications = applications.slice(0, 5).map(app => ({
        id: app._id,
        type: app.complaint_type,
        status: app.status,
        date: new Date(app.created_at || Date.now()).toLocaleDateString(),
        statusColor: app.status === 'APPROVED' || app.status === 'MRO_APPROVED' ? 'text-green-600 bg-green-50' : app.status === 'REJECTED' ? 'text-red-600 bg-red-50' : 'text-orange-600 bg-orange-50'
    }));

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header */}
            <header className="bg-[#1a73e8] text-white py-4 px-6 shadow-md">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/20 backdrop-blur-sm rounded-xl">
                            <LayoutGrid className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-white">Citizen Service Portal</h1>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="p-2 hover:bg-white/10 rounded-lg transition">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                        </button>
                        <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2 backdrop-blur-sm">
                            <div className="text-right">
                                <div className="text-sm font-medium">{user?.displayName || 'Citizen User'}</div>
                            </div>
                            <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center font-semibold">
                                {(user?.displayName?.[0] || 'C').toUpperCase()}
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
                {/* Welcome Section */}
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-slate-800 mb-2">My Dashboard</h2>
                    <p className="text-slate-600">Welcome back, {user?.displayName || 'Citizen'}! Track your applications and access government services.</p>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    {quickStats.map((stat, idx) => {
                        const Icon = stat.icon;
                        return (
                            <div key={idx} className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                                <div className="flex items-center justify-between mb-2">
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

                {/* Services Grid */}
                <div className="mb-8">
                    <h3 className="text-xl font-bold text-slate-800 mb-6">Available Services</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((service) => {
                            const Icon = service.icon;
                            return (
                                <div
                                    key={service.id}
                                    onClick={() => navigate(service.link)}
                                    className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 hover:shadow-lg hover:border-slate-300 transition-all duration-200 cursor-pointer group"
                                >
                                    <div className={`w-14 h-14 ${service.color} ${service.borderColor} border rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-200`}>
                                        <Icon className={`w-7 h-7 ${service.iconColor}`} />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-800 mb-3 group-hover:text-[#1a73e8] transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Recent Applications */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold text-slate-800">Recent Applications</h3>
                        <button className="text-blue-600 text-sm font-medium hover:underline">View All</button>
                    </div>
                    <div className="space-y-3">
                        {recentApplications.map((app) => (
                            <div key={app.id} className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-lg transition border border-slate-100">
                                <div className="flex-1">
                                    <div className="font-medium text-slate-800">{app.id}</div>
                                    <div className="text-sm text-slate-500">{app.type}</div>
                                </div>
                                <div className="text-sm text-slate-500 mx-4">{app.date}</div>
                                <div className={`px-3 py-1 rounded-full text-sm font-medium ${app.statusColor}`}>
                                    {app.status}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default UserDashboard;
