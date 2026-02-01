import { MessageSquare, FileText, Map, BarChart3, Settings, LogOut } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const VRODashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const modules = [
        {
            id: 1,
            title: 'Grievance Redressal',
            description: 'Manage and process citizen grievances with AI-powered analysis and verification tools.',
            icon: MessageSquare,
            color: 'bg-orange-50',
            iconColor: 'text-orange-600',
            borderColor: 'border-orange-100'
        },
        {
            id: 2,
            title: 'Land Records',
            description: 'Access and verify land ownership records, survey details, and property documents.',
            icon: FileText,
            color: 'bg-blue-50',
            iconColor: 'text-blue-600',
            borderColor: 'border-blue-100'
        },
        {
            id: 3,
            title: 'Mutation Requests',
            description: 'View interactive survey maps, plot boundaries, and geographical land data.',
            icon: Map,
            color: 'bg-purple-50',
            iconColor: 'text-purple-600',
            borderColor: 'border-purple-100'
        },
        {
            id: 4,
            title: 'Analytics',
            description: 'Process land mutation requests, ownership transfers, and property updates.',
            icon: BarChart3,
            color: 'bg-pink-50',
            iconColor: 'text-pink-600',
            borderColor: 'border-pink-100'
        },
        {
            id: 5,
            title: 'Settings',
            description: 'Monitor performance metrics, track statistics, and generate analytical reports.',
            icon: Settings,
            color: 'bg-slate-50',
            iconColor: 'text-slate-600',
            borderColor: 'border-slate-200'
        }
    ];

    const [activeModule, setActiveModule] = useState<string | null>(null);
    const [grievances, setGrievances] = useState<any[]>([]);
    const [selectedGrievance, setSelectedGrievance] = useState<any | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    // Land Records State
    const [records, setRecords] = useState<any[]>([]);
    const [searchQuery, setSearchQuery] = useState('');

    const fetchRecords = async (query: string = '') => {
        setIsLoading(true);
        try {
            // Build query params
            const params = new URLSearchParams();
            if (query) params.append('survey_number', query);
            // In real app, restrict to VRO's village
            // params.append('village', user.village); 

            const res = await fetch(`/api/records?${params.toString()}`);
            const data = await res.json();
            setRecords(data);
        } catch (error) {
            console.error("Failed to fetch records", error);
        } finally {
            setIsLoading(false);
        }
    };

    const [isAnalyzing, setIsAnalyzing] = useState(false);

    // Fetch Grievances on Load
    useEffect(() => {
        if (activeModule === 'Grievance Redressal') {
            fetchGrievances();
        }
    }, [activeModule]);

    const fetchGrievances = async () => {
        setIsLoading(true);
        try {
            const res = await fetch('/api/grievance');
            const data = await res.json();
            setGrievances(data);
        } catch (error) {
            console.error("Failed to fetch grievances", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleFileUpload = async (e: any) => {
        const file = e.target.files[0];
        if (!file) return;

        setIsAnalyzing(true);
        const formData = new FormData();
        formData.append('image', file);

        try {
            const res = await fetch('/api/grievance/analyze', {
                method: 'POST',
                body: formData
            });
            const data = await res.json();

            if (res.ok) {
                // Create a temporary "Draft" grievance object
                const draftGrievance = {
                    _id: 'NEW_DRAFT',
                    petitioner_name: data.extracted_data.petitioner_name,
                    complaint_type: data.extracted_data.complaint_type,
                    village: data.extracted_data.village,
                    description: data.extracted_data.description,
                    ai_summary: data.extracted_data.description, // Reuse description as summary
                    status: 'DRAFT',
                    image_path: data.image_path,
                    urgency: data.extracted_data.urgency
                };
                setSelectedGrievance(draftGrievance);
            } else {
                alert("Analysis failed: " + data.message);
            }
        } catch (error: any) {
            console.error("Analysis error details:", error);
            alert("Failed to analyze document. Server might be unreachable or timed out. Check console.");
        } finally {
            setIsAnalyzing(false);
        }
    };

    const handleManualEntry = () => {
        const draftGrievance = {
            _id: 'NEW_DRAFT',
            petitioner_name: '',
            complaint_type: 'General',
            village: '',
            description: '',
            status: 'DRAFT',
            urgency: 'Medium'
        };
        setSelectedGrievance(draftGrievance);
    };

    const handleSubmitDraft = async () => {
        if (!selectedGrievance) return;
        alert("Grievance Created Successfully! (Demo)");
        setSelectedGrievance(null);
        fetchGrievances();
    };

    const handleStatusUpdate = async (status: string) => {
        if (!selectedGrievance || selectedGrievance._id === 'NEW_DRAFT') return;
        try {
            const res = await fetch(`/api/grievance/${selectedGrievance._id}/status`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });

            if (res.ok) {
                fetchGrievances();
                alert(`Grievance marked as ${status}`);
                setSelectedGrievance(null);
            }
        } catch (error) {
            console.error("Update failed", error);
        }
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
                    <h2 className="text-2xl font-bold text-slate-800">Grievance Redressal</h2>
                    <button onClick={fetchGrievances} className="text-blue-600 hover:text-blue-800 text-sm">Refresh List</button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left Column */}
                <div className="lg:col-span-4 space-y-6">
                    {/* Quick Action */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                        <h3 className="font-semibold text-slate-700 mb-4">Quick Action</h3>
                        <div className="bg-slate-50 border border-dashed border-slate-300 rounded-xl p-6 flex justify-center gap-6">
                            <input
                                type="file"
                                id="grievance-upload"
                                className="hidden"
                                accept="image/*"
                                onChange={handleFileUpload}
                            />
                            <label htmlFor="grievance-upload" className="flex flex-col items-center gap-2 group cursor-pointer">
                                <div className="w-12 h-12 bg-white rounded-full shadow-sm border border-slate-200 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                                    {isAnalyzing ? <span className="animate-spin text-xl">↻</span> : <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>}
                                </div>
                                <span className="text-xs font-medium text-slate-600">{isAnalyzing ? 'Scanning...' : 'Upload New'}</span>
                            </label>

                            <button onClick={handleManualEntry} className="flex flex-col items-center gap-2 group">
                                <div className="w-12 h-12 bg-white rounded-full shadow-sm border border-slate-200 flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                </div>
                                <span className="text-xs font-medium text-slate-600">Manual Entry</span>
                            </button>
                        </div>
                    </div>

                    {/* Recent Queue */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-0 overflow-hidden h-[600px] flex flex-col">
                        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                            <h3 className="font-semibold text-slate-700">Recent Uploads Queue</h3>
                            <span className="text-xs text-slate-500">{grievances.length} requests</span>
                        </div>
                        <div className="divide-y divide-slate-50 overflow-y-auto flex-1">
                            {isLoading ? (
                                <div className="p-8 text-center text-slate-500">Loading requests...</div>
                            ) : grievances.length === 0 ? (
                                <div className="p-8 text-center text-slate-500">No recent uploads found.</div>
                            ) : (
                                grievances.map((item) => (
                                    <div
                                        key={item._id}
                                        onClick={() => setSelectedGrievance(item)}
                                        className={`p-4 hover:bg-blue-50 transition cursor-pointer flex items-center justify-between group border-l-4 ${selectedGrievance?._id === item._id ? 'border-blue-500 bg-blue-50' : 'border-transparent'}`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-white border border-slate-100 flex items-center justify-center text-slate-400">
                                                <FileText className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-slate-800 text-sm">{item.petitioner_name || 'Anonymous'}</p>
                                                <p className="text-xs text-slate-500">ID: {item._id.substring(0, 8)}...</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase ${item.status === 'APPROVED' ? 'bg-green-100 text-green-700' : item.status === 'REJECTED' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'}`}>
                                                {item.status || 'PENDING'}
                                            </span>
                                            <p className="text-[10px] text-slate-400 mt-1">Today</p>
                                        </div>
                                    </div>
                                )))}
                        </div>
                    </div>
                </div>

                {/* Right Column - AI Form */}
                <div className="lg:col-span-8">
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 min-h-[600px] flex flex-col relative overflow-hidden">
                        {selectedGrievance ? (
                            <>
                                <div className="flex justify-between items-start mb-8">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-800">
                                            {selectedGrievance._id === 'NEW_DRAFT' ? 'New Grievance Review' : 'AI Review & Verification'}
                                        </h3>
                                        <p className="text-sm text-slate-500 mt-1">
                                            {selectedGrievance._id === 'NEW_DRAFT' ? 'Review extracted details before creating.' : `Reviewing Request #${selectedGrievance._id}`}
                                        </p>
                                    </div>
                                    {selectedGrievance.image_path && (
                                        <a href={selectedGrievance.image_path} target="_blank" rel="noreferrer" className="text-blue-600 text-sm hover:underline flex items-center gap-1">
                                            View Original Doc <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                        </a>
                                    )}
                                </div>

                                <div className="grid grid-cols-2 gap-6 mb-6">
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Subject/Petitioner</label>
                                            <input
                                                type="text"
                                                value={selectedGrievance.petitioner_name || ''}
                                                onChange={(e) => setSelectedGrievance({ ...selectedGrievance, petitioner_name: e.target.value })}
                                                className={`w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-800 font-medium focus:ring-2 focus:ring-blue-500 outline-none ${selectedGrievance._id === 'NEW_DRAFT' ? 'bg-white' : ''}`}
                                                readOnly={selectedGrievance._id !== 'NEW_DRAFT'}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Grievance Type</label>
                                            <input
                                                type="text"
                                                value={selectedGrievance.complaint_type || 'General'}
                                                onChange={(e) => setSelectedGrievance({ ...selectedGrievance, complaint_type: e.target.value })}
                                                className={`w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-800 font-medium focus:ring-2 focus:ring-blue-500 outline-none ${selectedGrievance._id === 'NEW_DRAFT' ? 'bg-white' : ''}`}
                                                readOnly={selectedGrievance._id !== 'NEW_DRAFT'}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Assigned Village</label>
                                            <input
                                                type="text"
                                                value={selectedGrievance.village || 'N/A'}
                                                onChange={(e) => setSelectedGrievance({ ...selectedGrievance, village: e.target.value })}
                                                className={`w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-800 font-medium focus:ring-2 focus:ring-blue-500 outline-none ${selectedGrievance._id === 'NEW_DRAFT' ? 'bg-white' : ''}`}
                                                readOnly={selectedGrievance._id !== 'NEW_DRAFT'}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Status</label>
                                            <input
                                                type="text"
                                                readOnly
                                                value={selectedGrievance.status || 'PENDING'}
                                                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-800 font-medium focus:ring-0 outline-none"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-8 flex-grow">
                                    <label className="block text-xs font-bold text-blue-600 uppercase tracking-wider mb-2 flex items-center gap-2">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                        AI Summary / Analysis
                                    </label>
                                    <textarea
                                        value={selectedGrievance.ai_summary || selectedGrievance.description || ""}
                                        onChange={(e) => setSelectedGrievance({ ...selectedGrievance, description: e.target.value, ai_summary: e.target.value })}
                                        readOnly={selectedGrievance._id !== 'NEW_DRAFT'}
                                        className={`w-full h-40 bg-blue-50/50 border border-blue-100 rounded-xl p-4 text-slate-700 leading-relaxed focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none ${selectedGrievance._id === 'NEW_DRAFT' ? 'bg-white' : ''}`}
                                        placeholder="No summary available. Enter description."
                                    ></textarea>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mt-auto">
                                    {selectedGrievance._id === 'NEW_DRAFT' ? (
                                        <button
                                            onClick={handleSubmitDraft}
                                            className="col-span-2 group relative w-full bg-[#1a73e8] hover:bg-blue-700 text-white font-semibold py-4 rounded-xl shadow-lg shadow-blue-500/20 transition-all active:scale-[0.98]"
                                        >
                                            <span className="flex items-center justify-center gap-2">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                                                Confirm & Create Grievance
                                            </span>
                                        </button>
                                    ) : (selectedGrievance.status === 'PENDING' || selectedGrievance.status === 'LOGGED') ? (
                                        <>
                                            <button
                                                onClick={() => handleStatusUpdate('APPROVED')}
                                                className="group relative w-full bg-[#00a651] hover:bg-[#009045] text-white font-semibold py-4 rounded-xl shadow-lg shadow-green-500/20 transition-all active:scale-[0.98] overflow-hidden"
                                            >
                                                <span className="relative z-10 flex items-center justify-center gap-2">
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                                    Verify & Forward to MRO
                                                </span>
                                            </button>
                                            <button
                                                onClick={() => handleStatusUpdate('REJECTED')}
                                                className="group relative w-full bg-white border-2 border-red-100 hover:border-red-500 text-red-600 hover:text-red-700 font-semibold py-4 rounded-xl shadow-none hover:shadow-lg hover:shadow-red-500/10 transition-all active:scale-[0.98]"
                                            >
                                                <span className="flex items-center justify-center gap-2">
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                                                    Reject/Request Clarity
                                                </span>
                                            </button>
                                        </>
                                    ) : (
                                        <div className="col-span-2 bg-slate-100 rounded-xl p-4 text-center text-slate-500 text-sm italic border border-slate-200">
                                            This grievance has been processed ({selectedGrievance.status}).
                                        </div>
                                    )}
                                </div>
                            </>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-slate-400">
                                <FileText className="w-16 h-16 mb-4 opacity-20" />
                                <p>Select a grievance from the queue to review.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );

    const renderLandRecordsModule = () => (
        <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex items-center gap-4 mb-6">
                <button
                    onClick={() => setActiveModule(null)}
                    className="p-2 hover:bg-slate-200 rounded-full transition"
                >
                    <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                </button>
                <div className="flex-1">
                    <h2 className="text-2xl font-bold text-slate-800">Land Records Registry</h2>
                    <p className="text-sm text-slate-500">Access and verify ownership data for your jurisdiction.</p>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex gap-4 mb-6">
                    <div className="flex-1 relative">
                        <input
                            type="text"
                            placeholder="Search by Survey Number (e.g., 24/1)..."
                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && fetchRecords(searchQuery)}
                        />
                        <svg className="w-5 h-5 text-slate-400 absolute left-3 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    </div>
                    <button
                        onClick={() => fetchRecords(searchQuery)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-md transition-colors flex items-center gap-2"
                    >
                        Search Records
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-600">
                        <thead className="bg-slate-50 text-slate-700 uppercase font-bold text-xs">
                            <tr>
                                <th className="px-6 py-3 rounded-l-lg">Survey No</th>
                                <th className="px-6 py-3">Owner Name</th>
                                <th className="px-6 py-3">Father's Name</th>
                                <th className="px-6 py-3">Extent (Acres)</th>
                                <th className="px-6 py-3">Classification</th>
                                <th className="px-6 py-3 rounded-r-lg">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {isLoading ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                                        Searching records...
                                    </td>
                                </tr>
                            ) : records.length > 0 ? (
                                records.map((record) => (
                                    <tr key={record._id} className="hover:bg-slate-50 transition">
                                        <td className="px-6 py-4 font-bold text-slate-800">{record.survey_number}</td>
                                        <td className="px-6 py-4">{record.owner_name}</td>
                                        <td className="px-6 py-4 text-slate-500">Not Available</td>
                                        <td className="px-6 py-4">{record.extent}</td>
                                        <td className="px-6 py-4">
                                            <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Wet Land</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <button className="text-blue-600 hover:text-blue-800 font-medium">View 1B</button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center text-slate-400 italic">
                                        No records found. Try searching for a survey number.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );

    const VROAnalytics = () => {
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
                    console.error("Failed to fetch VRO analytics", error);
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

    const renderContent = () => {
        switch (activeModule) {
            case 'Grievance Redressal':
                return renderGrievanceModule();
            case 'Land Records':
                return renderLandRecordsModule();
            case 'Analytics':
                return (
                    <div className="space-y-6 animate-in fade-in duration-300">
                        <div className="flex items-center gap-4 mb-6">
                            <button
                                onClick={() => setActiveModule(null)}
                                className="p-2 hover:bg-slate-200 rounded-full transition"
                            >
                                <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                            </button>
                            <div>
                                <h2 className="text-2xl font-bold text-slate-800">Village Analytics</h2>
                                <p className="text-sm text-slate-500">Performance and grievance statistics.</p>
                            </div>
                        </div>
                        <VROAnalytics />
                    </div>
                );
            default:
                return (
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
                                    <h3 className="text-lg font-bold text-slate-800 mb-3 group-hover:text-[#1a73e8] transition-colors">
                                        {module.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        {module.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                );
        }
    };

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header */}
            <header className="bg-[#1a73e8] text-white py-4 px-6 shadow-md sticky top-0 z-50">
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
                        <h1 className="text-xl font-semibold">Village Revenue Officer Portal</h1>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="p-2 hover:bg-white/10 rounded-lg transition">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                        </button>
                        <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2 backdrop-blur-sm">
                            <div className="text-right">
                                <div className="text-sm font-medium">{user?.displayName || 'VRO Officer'}</div>
                            </div>
                            <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center font-semibold">
                                {(user?.displayName?.[0] || 'V').toUpperCase()}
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
                {renderContent()}
            </main>
        </div>
    );
};

export default VRODashboard;
