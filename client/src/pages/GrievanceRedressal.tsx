import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Search, FileText, CheckCircle, ArrowRight, ArrowLeft, AlertTriangle, Loader, X, Upload as UploadIcon, ShieldCheck } from 'lucide-react';
import { cn } from '../lib/utils';
import axios from 'axios';
import { useScrollReveal } from '../hooks/useScrollReveal';

const GrievanceRedressal = () => {
    const navigate = useNavigate();
    const reveal = useScrollReveal();
    const [grievanceIdInput, setGrievanceIdInput] = useState('');
    const [statusResult, setStatusResult] = useState<any>(null);
    const [loadingStatus, setLoadingStatus] = useState(false);
    const [isUploadOpen, setIsUploadOpen] = useState(false);

    const handleCheckStatus = async () => {
        if (!grievanceIdInput) return;
        setLoadingStatus(true);
        try {
            const res = await axios.get(`/api/grievance/${grievanceIdInput}`);
            setStatusResult(res.data);
        } catch (err) {
            setStatusResult({ error: 'Grievance not found' });
        } finally {
            setLoadingStatus(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] font-sans flex flex-col overflow-x-hidden">
            <Navbar />

            {/* Premium Header */}
            <div className="relative bg-[#1e3a8a] text-white pt-24 pb-32 px-6 text-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 animate-pulse"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-[#1e3a8a] via-[#1e47b8] to-[#f8fafc] opacity-95"></div>

                <div className="relative z-10 max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 animate-[reveal-up_1s_ease-out]">
                        <ShieldCheck className="w-3 h-3 text-green-400" /> Official Redressal Portal
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight font-serif drop-shadow-md animate-[reveal-up_1s_ease-out_0.2s_both]">
                        Grievance Redressal
                    </h1>
                    <p className="text-lg md:text-xl text-blue-100 leading-relaxed max-w-2xl mx-auto animate-[reveal-up_1s_ease-out_0.4s_both]">
                        Transparent and efficient issue resolution. File a new complaint or track the real-time status of your existing application.
                    </p>
                </div>
            </div>

            <div
                ref={reveal.ref}
                className={cn(
                    "flex-1 max-w-6xl mx-auto w-full px-6 -mt-20 pb-20 relative z-20 transition-all duration-1000",
                    reveal.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
                )}
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Track Application */}
                    <div className="bg-white p-10 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 hover:shadow-2xl transition-all duration-300">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center shadow-inner">
                                <Search className="w-7 h-7 text-blue-600" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-slate-900">Track Application</h2>
                                <p className="text-sm text-slate-500 font-medium">Check real-time status</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Enter Grievance ID (e.g., 679d...)"
                                    className="w-full p-5 pl-12 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-mono text-slate-700"
                                    value={grievanceIdInput}
                                    onChange={(e) => setGrievanceIdInput(e.target.value)}
                                />
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            </div>
                            <button
                                onClick={handleCheckStatus}
                                disabled={loadingStatus}
                                className="w-full bg-[#1e3a8a] text-white py-4 rounded-xl font-bold hover:bg-blue-900 transition-all shadow-lg shadow-blue-900/20 disabled:opacity-70 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
                            >
                                {loadingStatus ? <Loader className="w-5 h-5 animate-spin" /> : 'Check Status'}
                            </button>
                        </div>

                        {statusResult && (
                            <div className={cn("mt-8 p-6 rounded-2xl border animate-in slide-in-from-top-4", statusResult.error ? "bg-red-50 text-red-700 border-red-100" : "bg-green-50 text-green-700 border-green-100")}>
                                {statusResult.error ? (
                                    <div className="flex items-center gap-3">
                                        <AlertTriangle className="w-5 h-5 shrink-0" />
                                        <p className="font-medium">{statusResult.error}</p>
                                    </div>
                                ) : (
                                    <div className="text-center">
                                        <div className="inline-flex items-center gap-2 bg-white/60 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 shadow-sm border border-green-200">
                                            Status
                                        </div>
                                        <div className="font-bold text-2xl mb-2">{statusResult.status}</div>
                                        <div className="text-sm opacity-80 mb-4">Last updated: {new Date(statusResult.updatedAt || Date.now()).toLocaleDateString()}</div>
                                        {statusResult.ai_summary && (
                                            <div className="text-sm bg-white/60 p-4 rounded-xl text-left border border-green-200/50 shadow-sm leading-relaxed">
                                                <span className="font-bold block mb-1 text-xs uppercase opacity-70">AI Summary</span>
                                                "{statusResult.ai_summary.substring(0, 100)}..."
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* File New Grievance */}
                    <div className="bg-white p-10 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden group hover:border-orange-200 transition-colors">
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                            <FileText className="w-48 h-48 text-orange-500 -mr-12 -mt-12" />
                        </div>

                        <div className="flex items-center gap-4 mb-8 relative z-10">
                            <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center shadow-inner">
                                <FileText className="w-7 h-7 text-orange-600" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-slate-900">File New Grievance</h2>
                                <p className="text-sm text-slate-500 font-medium">Submit directly to MRO/RDO</p>
                            </div>
                        </div>

                        <div className="bg-orange-50/50 p-8 rounded-3xl mb-10 space-y-4 relative z-10 border border-orange-100">
                            <BenefitItem text="Fast-track processing for critical issues" />
                            <BenefitItem text="Real-time SMS notifications" />
                            <BenefitItem text="Direct escalation to MRO/RDO" />
                        </div>

                        <button
                            onClick={() => setIsUploadOpen(true)}
                            className="w-full bg-[#fa5a2a] text-white py-4 rounded-xl font-bold hover:bg-[#e04515] transition-all shadow-lg shadow-orange-500/30 flex items-center justify-center gap-2 relative z-10 hover:scale-[1.02] active:scale-[0.98]"
                        >
                            File Grievance Now <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <div className="mt-16 text-center">
                    <button
                        onClick={() => navigate('/')}
                        className="group inline-flex items-center gap-2 text-slate-500 hover:text-[#1e3a8a] font-medium transition-colors bg-white px-6 py-3 rounded-full shadow-sm hover:shadow-md border border-slate-200"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Home
                    </button>
                </div>
            </div>
            <Footer />

            <UploadModal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} />
        </div>
    );
};

const BenefitItem = ({ text }: { text: string }) => (
    <div className="flex items-center gap-3 text-sm text-slate-700 font-medium">
        <div className="w-5 h-5 rounded-full bg-orange-200 flex items-center justify-center shrink-0">
            <CheckCircle className="w-3.5 h-3.5 text-orange-700" />
        </div>
        {text}
    </div>
);

const UploadModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [grievanceId, setGrievanceId] = useState('');

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file) return;
        setLoading(true);
        const formData = new FormData();
        formData.append('image', file);
        formData.append('petitioner_name', 'Citizen Test');
        formData.append('mobile', '9999999999');
        formData.append('category', 'Correction');
        formData.append('description', 'User uploaded petition.');

        try {
            const res = await axios.post('/api/grievance', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setGrievanceId(res.data.grievanceId);
            setStatus('success');
        } catch (err) {
            console.error(err);
            setStatus('error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0f172a]/80 backdrop-blur-md p-4 animate-in fade-in duration-300">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-200 scale-100 animate-in zoom-in-95 duration-300">
                <div className="bg-[#f8fafc] p-6 border-b border-slate-100 flex justify-between items-center">
                    <div>
                        <h3 className="text-xl font-bold text-slate-900">File a Grievance</h3>
                        <p className="text-xs text-slate-500 mt-1">Submit your petition directly to the department</p>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-red-500 transition-colors bg-white p-2 rounded-full shadow-sm border border-slate-200 hover:rotate-90 duration-300">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-8">
                    {status === 'success' ? (
                        <div className="text-center py-6">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-green-500/20 shadow-lg animate-[float_4s_ease-in-out_infinite]">
                                <CheckCircle className="w-10 h-10 text-green-600" />
                            </div>
                            <h4 className="text-2xl font-bold text-slate-900 mb-2">Submission Successful!</h4>
                            <p className="text-slate-500 mb-8 max-w-xs mx-auto">Your grievance ID is <span className="font-mono font-bold text-[#1e3a8a] bg-blue-50 px-2 py-1 rounded">{grievanceId}</span>. Agent Seva is processing it.</p>
                            <button onClick={onClose} className="bg-[#1e3a8a] text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-900 transition-all shadow-lg shadow-blue-900/20 w-full hover:scale-[1.02] active:scale-[0.98]">Close</button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="border-2 border-dashed border-slate-300 rounded-2xl p-10 hover:bg-blue-50/50 hover:border-blue-400 transition-all text-center relative group cursor-pointer duration-300">
                                <input
                                    type="file"
                                    onChange={(e) => e.target.files && setFile(e.target.files[0])}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                    accept="image/*"
                                />
                                <div className="flex flex-col items-center gap-3 relative z-0 transition-transform group-hover:-translate-y-2 duration-300">
                                    <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-500 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors shadow-sm group-hover:shadow-md">
                                        <UploadIcon className="w-8 h-8" />
                                    </div>
                                    <span className="font-bold text-slate-700 text-lg">{file ? file.name : "Tap to upload petition"}</span>
                                    <span className="text-xs text-slate-400 font-medium bg-slate-100 px-3 py-1 rounded-full">Supports JPG, PNG</span>
                                </div>
                            </div>

                            <button
                                disabled={!file || loading}
                                className="w-full bg-[#1e3a8a] text-white py-4 rounded-xl font-bold hover:bg-blue-900 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-xl shadow-blue-900/10 hover:shadow-blue-900/20 transition-all hover:scale-[1.01] active:scale-[0.99]"
                            >
                                {loading && <Loader className="w-5 h-5 animate-spin" />}
                                {loading ? "Processing..." : "Submit to Agent Seva"}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default GrievanceRedressal;
