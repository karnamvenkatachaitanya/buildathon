import { useEffect, useState } from 'react';
import { Play, Check, X } from 'lucide-react';

interface Grievance {
    _id: string;
    petitioner_name: string;
    description: string;
    image_url: string;
    ai_summary?: string;
    ocr_text?: string;
    audio_url?: string;
    status: string;
    is_verified: boolean;
}

const OfficialDashboard = () => {
    const [grievances, setGrievances] = useState<Grievance[]>([]);
    const [selected, setSelected] = useState<Grievance | null>(null);

    // Suppress unused warnings for demo
    useEffect(() => {
        console.log(grievances, setGrievances, selected, setSelected);
    }, [grievances, selected]);

    // Mock fetch for now, or real if API running
    useEffect(() => {
        // fetch list
    }, []);

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Sidebar */}
            <div className="w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800">
                <div className="p-4 border-b border-slate-800 font-bold text-white tracking-widest">AGENT SEVA</div>
                <div className="flex-1 overflow-y-auto">
                    {/* List Items */}
                    <div className="p-4 text-sm text-center text-slate-500">No new inbox items</div>
                </div>
            </div>

            {/* Main Area */}
            <div className="flex-1 bg-slate-50 flex flex-col">
                <header className="h-16 bg-white border-b border-slate-200 flex items-center px-6 justify-between">
                    <h2 className="font-semibold text-slate-800">Review Console</h2>
                    <div className="flex gap-2">
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">VRO Verified</span>
                    </div>
                </header>

                <div className="flex-1 flex overflow-hidden">
                    {/* Left: Original Document */}
                    <div className="w-1/2 p-4 border-r border-slate-200 bg-slate-100 flex flex-col">
                        <h3 className="text-xs font-bold uppercase text-slate-500 mb-2">Original 1B / Grievance</h3>
                        <div className="flex-1 bg-white rounded-lg border border-slate-300 flex items-center justify-center text-slate-400">
                            Select an item to view
                        </div>
                    </div>

                    {/* Right: AI Analysis */}
                    <div className="w-1/2 p-6 overflow-y-auto">
                        <h3 className="text-xl font-bold text-slate-900 mb-4">AI Analysis</h3>

                        <div className="space-y-6">
                            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                                <label className="text-xs font-bold text-slate-400 uppercase block mb-1">Executive Summary</label>
                                <p className="text-slate-700 leading-relaxed italic">
                                    "Waiting for selection..."
                                </p>
                            </div>

                            <div className="flex gap-4">
                                <button className="flex-1 bg-blue-50 text-blue-700 py-3 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-blue-100">
                                    <Play className="w-4 h-4" /> Play Audio Brief
                                </button>
                            </div>

                            <hr className="border-slate-100" />

                            <div className="flex gap-3">
                                <button className="flex-1 bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 flex items-center justify-center gap-2">
                                    <Check className="w-4 h-4" /> Approve
                                </button>
                                <button className="flex-1 bg-red-50 text-red-600 py-3 rounded-lg font-medium hover:bg-red-100 flex items-center justify-center gap-2">
                                    <X className="w-4 h-4" /> Reject
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OfficialDashboard;
