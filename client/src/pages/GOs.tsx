import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Scale, Search, FileText, Download, ArrowLeft, Filter } from 'lucide-react';
import { cn } from '../lib/utils';
import { useScrollReveal } from '../hooks/useScrollReveal';

const GOs = () => {
    const navigate = useNavigate();
    const reveal = useScrollReveal();
    const [searchTerm, setSearchTerm] = useState('');

    const recentGOs = [
        { id: 'GO-2026-102', date: '2026-01-28', title: 'Guidelines for Digital Land Titling System Implementation', dept: 'Revenue', type: 'Circular' },
        { id: 'GO-2026-098', date: '2026-01-25', title: 'Amendment to Andhra Pradesh Rights in Land and Pattadar Pass Books Act', dept: 'Legal', type: 'Amendment' },
        { id: 'GO-2026-085', date: '2026-01-20', title: 'SOP for AI-based Mutation Verification Process', dept: 'Revenue', type: 'Notification' },
        { id: 'GO-2026-072', date: '2026-01-15', title: 'Extension of deadline for e-KYC of land owners', dept: 'Revenue', type: 'Circular' },
        { id: 'GO-2025-950', date: '2025-12-30', title: 'Waiver of interest on late payment of NALA tax', dept: 'Finance', type: 'Order' },
        { id: 'GO-2025-948', date: '2025-12-28', title: 'Appointment of Special Officers for Land Resurvey Phase-3', dept: 'Revenue', type: 'Order' },
    ];

    const filteredGOs = recentGOs.filter(go =>
        go.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        go.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-[#f8fafc] font-sans flex flex-col overflow-x-hidden">
            <Navbar />

            {/* Premium Header */}
            <div className="relative bg-[#1e3a8a] text-white pt-20 pb-24 md:pt-24 md:pb-32 px-4 md:px-6 text-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 animate-pulse"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-[#1e3a8a] via-[#1e47b8] to-[#f8fafc] opacity-95"></div>

                <div className="relative z-10 max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider mb-4 md:mb-6 animate-[reveal-up_1s_ease-out]">
                        <Scale className="w-3 h-3 text-purple-400" /> Legal & Updates
                    </div>
                    <h1 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 tracking-tight font-serif drop-shadow-md animate-[reveal-up_1s_ease-out_0.2s_both]">
                        Government Orders
                    </h1>
                    <p className="text-sm md:text-xl text-blue-100 leading-relaxed max-w-2xl mx-auto animate-[reveal-up_1s_ease-out_0.4s_both]">
                        Access the latest circulars, notifications, and orders from the Revenue Department.
                    </p>
                </div>
            </div>

            <div
                ref={reveal.ref}
                className={cn(
                    "flex-1 max-w-7xl mx-auto w-full px-4 md:px-6 -mt-16 md:-mt-20 pb-12 md:pb-20 relative z-20 transition-all duration-1000",
                    reveal.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
                )}
            >
                {/* Search Bar */}
                <div className="bg-white p-4 md:p-6 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 mb-8 md:mb-10 max-w-4xl mx-auto flex flex-col md:flex-row gap-3 md:gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search by Keyword, GO Number, or Year..."
                            className="w-full pl-12 pr-4 py-3 md:py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-500/10 focus:border-purple-500 transition font-medium text-sm md:text-base"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="px-8 py-4 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]">
                        <Filter className="w-4 h-4" /> Filter
                    </button>
                </div>

                {/* GOs Table */}
                <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50/80 border-b border-slate-100">
                                    <th className="p-3 md:p-6 text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">GO Number</th>
                                    <th className="p-3 md:p-6 text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">Date</th>
                                    <th className="p-3 md:p-6 text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider w-[40%] min-w-[200px]">Description</th>
                                    <th className="p-3 md:p-6 text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">Type</th>
                                    <th className="p-3 md:p-6 text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider text-right whitespace-nowrap">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {filteredGOs.map((go, index) => (
                                    <tr
                                        key={go.id}
                                        className="hover:bg-blue-50/50 transition duration-200 group animate-in slide-in-from-bottom-2"
                                        style={{ animationDelay: `${index * 50}ms` }}
                                    >
                                        <td className="p-3 md:p-6 font-mono text-xs md:text-sm font-bold text-[#1e3a8a] whitespace-nowrap">{go.id}</td>
                                        <td className="p-3 md:p-6 text-xs md:text-sm text-slate-600 font-medium whitespace-nowrap">{go.date}</td>
                                        <td className="p-3 md:p-6">
                                            <div className="font-bold text-slate-800 mb-1 text-sm md:text-base group-hover:text-blue-700 transition-colors line-clamp-2 md:line-clamp-none">{go.title}</div>
                                            <div className="text-[10px] md:text-xs text-slate-400 font-medium">Dept: <span className="text-slate-600">{go.dept}</span></div>
                                        </td>
                                        <td className="p-3 md:p-6 whitespace-nowrap">
                                            <span className={cn(
                                                "px-2 md:px-3 py-1 md:py-1.5 rounded-full text-[10px] md:text-xs font-bold border",
                                                go.type === 'Order' && "bg-blue-50 text-blue-700 border-blue-100",
                                                go.type === 'Circular' && "bg-purple-50 text-purple-700 border-purple-100",
                                                go.type === 'Notification' && "bg-orange-50 text-orange-700 border-orange-100",
                                                go.type === 'Amendment' && "bg-red-50 text-red-700 border-red-100",
                                            )}>
                                                {go.type}
                                            </span>
                                        </td>
                                        <td className="p-3 md:p-6 text-right whitespace-nowrap">
                                            <button className="inline-flex items-center gap-1 md:gap-2 text-purple-600 hover:text-white hover:bg-purple-600 font-bold text-[10px] md:text-xs border border-purple-200 px-3 py-1.5 md:px-4 md:py-2 rounded-lg transition-all shadow-sm hover:shadow-md">
                                                <Download className="w-3 h-3 md:w-3.5 md:h-3.5" /> <span className="hidden sm:inline">Download</span><span className="sm:hidden">PDF</span>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {filteredGOs.length === 0 && (
                        <div className="p-16 text-center text-slate-400">
                            <FileText className="w-16 h-16 mx-auto mb-4 opacity-10" />
                            <p className="text-lg font-medium">No Government Orders found.</p>
                            <p className="text-sm">Try adjusting your search criteria.</p>
                        </div>
                    )}
                </div>

                <div className="mt-12 text-center">
                    <button
                        onClick={() => navigate('/')}
                        className="group inline-flex items-center gap-2 text-slate-500 hover:text-[#1e3a8a] font-medium transition-colors bg-white px-6 py-3 rounded-full shadow-sm hover:shadow-md border border-slate-200"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Home
                    </button>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default GOs;
