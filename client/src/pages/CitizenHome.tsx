import { useState, useEffect, useRef } from 'react';
import { Upload, FileText, CheckCircle, Search, AlertTriangle, Scale, X, Loader, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Hook for scroll animation
const useScrollReveal = () => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (ref.current) observer.observe(ref.current);

        return () => observer.disconnect();
    }, []);

    return { ref, isVisible };
};

const CitizenHome = () => {
    const navigate = useNavigate();
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [grievanceId, setGrievanceId] = useState<string>('');
    const [isUploadOpen, setIsUploadOpen] = useState(false);
    const [formData, setFormData] = useState({
        petitioner_name: '',
        mobile: '',
        category: 'General',
        description: ''
    });
    const [stats, setStats] = useState({
        recordsVerified: '10M+',
        avgResolution: '24h',
        digitalAccess: '100%'
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await axios.get('/api/public/stats');
                setStats(res.data);
            } catch (err) {
                console.error("Failed to fetch public stats", err);
            }
        };
        fetchStats();
    }, []);
    const featuresReveal = useScrollReveal();
    // Stats Section Reveal
    const statsReveal = useScrollReveal();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) setFile(e.target.files[0]);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file) return;

        setLoading(true);
        const submissionData = new FormData();
        submissionData.append('image', file);
        submissionData.append('petitioner_name', formData.petitioner_name);
        submissionData.append('mobile', formData.mobile);
        submissionData.append('category', formData.category);
        submissionData.append('description', formData.description);

        try {
            const res = await axios.post('/api/grievance', submissionData, {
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
        <div className="min-h-screen bg-[#f8fafc] font-sans flex flex-col overflow-x-hidden">
            <Navbar />

            {/* Premium Hero Section */}
            <section className="relative bg-[#1e3a8a] text-white pt-20 pb-32 md:pt-24 md:pb-48 px-4 md:px-6 text-center overflow-hidden perspective-1000">
                {/* Background Pattern & Gradients */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 animate-pulse"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-[#1e3a8a] via-[#1e47b8] to-[#f8fafc] opacity-95"></div>

                {/* Animated Floating Blobs */}
                <div className="absolute top-[-20%] left-[-10%] w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-blue-400/30 rounded-full mix-blend-screen filter blur-[100px] animate-[float_8s_ease-in-out_infinite]"></div>
                <div className="absolute top-[10%] right-[-10%] w-[250px] h-[250px] md:w-[400px] md:h-[400px] bg-purple-500/30 rounded-full mix-blend-screen filter blur-[100px] animate-[float_10s_ease-in-out_infinite_reverse]"></div>

                <div className="relative z-10 max-w-5xl mx-auto">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 md:px-5 md:py-2 rounded-full text-[10px] md:text-sm font-medium text-blue-50 mb-6 md:mb-8 animate-[reveal-up_1s_ease-out]">
                        <span className="relative flex h-2 w-2 md:h-2.5 md:w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 md:h-2.5 md:w-2.5 bg-green-500"></span>
                        </span>
                        Official Revenue Portal of Andhra Pradesh
                    </div>

                    <h2 className="text-3xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 md:mb-8 drop-shadow-xl font-serif animate-[reveal-up_1s_ease-out_0.2s_both]">
                        Public Services <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-200 via-white to-blue-200 animate-gradient">Reimagined by AI</span>
                    </h2>

                    <p className="text-sm md:text-xl text-blue-100 mb-8 md:mb-12 max-w-3xl mx-auto leading-relaxed font-light animate-[reveal-up_1s_ease-out_0.4s_both]">
                        Seamlessly verify land records, file grievances, and access government orders with next-generation transparency and speed.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center animate-[reveal-up_1s_ease-out_0.6s_both]">
                        <button
                            onClick={() => navigate('/ai-verification')}
                            className="relative overflow-hidden group bg-white text-[#1e3a8a] px-6 py-3 md:px-8 md:py-4 rounded-xl font-bold text-base md:text-lg hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-2"
                        >
                            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-100/50 to-transparent translate-x-[-100%] group-hover:animate-[shimmer_1.5s_infinite]"></span>
                            <Search className="w-4 h-4 md:w-5 md:h-5 text-[#1e3a8a]" />
                            Start AI Search
                        </button>
                        <button
                            onClick={() => navigate('/login')}
                            className="group border-2 border-white/30 text-white px-6 py-3 md:px-8 md:py-4 rounded-xl font-bold text-base md:text-lg hover:bg-white/10 transition-all backdrop-blur-sm hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-2"
                        >
                            Official Login
                            <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </section>

            {/* Feature Cards Section - Negative Margin for overlap */}
            <section
                ref={featuresReveal.ref}
                className={cn(
                    "relative z-20 px-4 md:px-6 -mt-24 md:-mt-32 mb-12 md:mb-20 transition-all duration-1000",
                    featuresReveal.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
                )}
            >
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                    {/* Card 1: AI Verification */}
                    <FeatureCard
                        icon={<Search className="w-6 h-6 md:w-8 md:h-8 text-white" />}
                        iconBg="bg-gradient-to-br from-blue-500 to-blue-700"
                        title="AI Verification"
                        desc="Instant land record verification using advanced AI analysis."
                        badge="NEW"
                        badgeColor="bg-blue-100 text-blue-700 border-blue-200"
                        delay={0}
                        onClick={() => navigate('/ai-verification')}
                    />

                    {/* Card 2: Grievance (Special Action) */}
                    <div
                        className="group bg-white p-6 md:p-8 rounded-3xl shadow-2xl shadow-slate-300/50 border border-slate-100 hover:border-orange-300 transition-all cursor-pointer relative overflow-hidden hover:-translate-y-3 duration-500 hover:shadow-orange-500/20"
                        onClick={() => navigate('/grievance')}
                        style={{ transitionDelay: '100ms' }}
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <AlertTriangle className="w-24 h-24 md:w-32 md:h-32 text-orange-500" />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-br from-orange-50/0 via-orange-50/0 to-orange-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-4 md:mb-6">
                                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                                    <AlertTriangle className="w-6 h-6 md:w-8 md:h-8 text-white" />
                                </div>
                                <div className="flex items-center gap-1.5 bg-red-50 text-red-600 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider border border-red-100 shadow-sm animate-pulse">
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span> LIVE
                                </div>
                            </div>
                            <h3 className="text-lg md:text-xl font-bold text-slate-800 mb-2 md:mb-3 group-hover:text-orange-600 transition-colors">Grievance Redressal</h3>
                            <p className="text-slate-500 text-sm leading-relaxed">File complaints directly to MRO/RDO and track real-time status.</p>
                        </div>
                    </div>

                    {/* Card 3: 1B & Adangal */}
                    <FeatureCard
                        icon={<FileText className="w-6 h-6 md:w-8 md:h-8 text-white" />}
                        iconBg="bg-gradient-to-br from-emerald-500 to-emerald-700"
                        title="Form 1B & Adangal"
                        desc="Download official digitally signed ROR copies instantly."
                        badge="OFFICIAL"
                        badgeColor="bg-emerald-100 text-emerald-700 border-emerald-200"
                        delay={200}
                        onClick={() => navigate('/1b')}
                    />

                    {/* Card 4: Govt Orders */}
                    <FeatureCard
                        icon={<Scale className="w-6 h-6 md:w-8 md:h-8 text-white" />}
                        iconBg="bg-gradient-to-br from-purple-500 to-purple-700"
                        title="Government Orders"
                        desc="Access the latest circulars, GOs, and legal notifications."
                        badge="UPDATES"
                        badgeColor="bg-purple-100 text-purple-700 border-purple-200"
                        delay={300}
                        onClick={() => navigate('/gos')}
                    />
                </div>
            </section>

            {/* Stats / Trust Section */}
            <section className="px-4 md:px-6 pb-12 md:pb-24">
                <div
                    ref={statsReveal.ref}
                    className={cn(
                        "max-w-7xl mx-auto bg-white rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-12 shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden relative transition-all duration-1000",
                        statsReveal.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
                    )}
                >
                    {/* Decor */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-50 to-slate-50 rounded-full -mr-32 -mt-32 mix-blend-multiply opacity-50 z-0"></div>

                    <div className="relative z-10">
                        <div className="text-center md:text-left max-w-4xl mx-auto">
                            <h4 className="text-blue-600 font-bold uppercase tracking-widest text-xs md:text-sm mb-2 md:mb-3">Why Revenue Seva?</h4>
                            <h2 className="text-2xl md:text-5xl font-bold text-slate-900 mb-4 md:mb-6 font-serif leading-tight">Bridging the gap between <br className="hidden md:block" /> government and citizens.</h2>
                            <p className="text-slate-600 leading-relaxed mb-8 md:mb-10 text-sm md:text-lg">
                                We are committed to providing transparent, efficient, and accessible services. Our platform ensures your data is secure and your requests are processed with top priority.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 border-t border-slate-100 pt-6 md:pt-8">
                                <StatItem value={stats.recordsVerified} label="Records Verified" delay={0} isVisible={statsReveal.isVisible} />
                                <StatItem value={stats.avgResolution} label="Avg. Resolution" delay={200} isVisible={statsReveal.isVisible} />
                                <StatItem value={stats.digitalAccess} label="Digital Access" delay={400} isVisible={statsReveal.isVisible} />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />

            {/* Grievance Upload Modal (Refined) */}
            {isUploadOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0f172a]/80 backdrop-blur-md p-4 animate-in fade-in duration-300">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-200 scale-100 animate-in zoom-in-95 duration-300">
                        <div className="bg-[#f8fafc] p-6 border-b border-slate-100 flex justify-between items-center">
                            <div>
                                <h3 className="text-xl font-bold text-slate-900">File a Grievance</h3>
                                <p className="text-xs text-slate-500 mt-1">Submit your petition directly to the department</p>
                            </div>
                            <button onClick={() => { setIsUploadOpen(false); setStatus('idle'); setFile(null); }} className="text-slate-400 hover:text-red-500 transition-colors bg-white p-2 rounded-full shadow-sm border border-slate-200 hover:rotate-90 duration-300">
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
                                    <p className="text-slate-500 mb-8 max-w-xs mx-auto">Your grievance ID is <span className="font-mono font-bold text-[#1e3a8a] bg-blue-50 px-2 py-1 rounded">{grievanceId}</span>. You can track this in the Grievance portal.</p>
                                    <button onClick={() => { setIsUploadOpen(false); setStatus('idle'); setFile(null); }} className="bg-[#1e3a8a] text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-900 transition-all shadow-lg shadow-blue-900/20 w-full hover:scale-[1.02] active:scale-[0.98]">Close</button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <input
                                            type="text"
                                            placeholder="Petitioner Name"
                                            required
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                                            value={formData.petitioner_name}
                                            onChange={(e) => setFormData({ ...formData, petitioner_name: e.target.value })}
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <input
                                            type="tel"
                                            placeholder="Mobile Number"
                                            required
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                                            value={formData.mobile}
                                            onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                                        />
                                        <select
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                                            value={formData.category}
                                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        >
                                            <option value="General">General</option>
                                            <option value="Land Dispute">Land Dispute</option>
                                            <option value="Correction">Correction</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                    <div>
                                        <textarea
                                            placeholder="Description of Grievance"
                                            required
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 resize-none h-24"
                                            value={formData.description}
                                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        ></textarea>
                                    </div>

                                    <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 hover:bg-blue-50/50 hover:border-blue-400 transition-all text-center relative group cursor-pointer duration-300">
                                        <input
                                            type="file"
                                            onChange={handleFileChange}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                                            accept="image/*"
                                            required
                                        />
                                        <div className="flex flex-col items-center gap-2 relative z-10">
                                            <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-500">
                                                <Upload className="w-5 h-5" />
                                            </div>
                                            <span className="font-medium text-slate-600 text-sm">{file ? file.name : "Upload Supporting Document"}</span>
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
            )}
        </div>
    );
};

// Reusable Components with Animation Support
const FeatureCard = ({ icon, iconBg, title, desc, badge, badgeColor, onClick, delay = 0 }: { icon: any, iconBg: string, title: string, desc: string, badge?: string, badgeColor?: string, onClick?: () => void, delay?: number }) => (
    <div
        onClick={onClick}
        style={{ transitionDelay: `${delay}ms` }}
        className="group bg-white p-6 md:p-8 rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-100 hover:border-blue-300 transition-all cursor-pointer relative overflow-hidden hover:-translate-y-3 duration-500 hover:shadow-blue-500/10"
    >
        <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
            <div className="w-40 h-40 bg-gradient-to-bl from-blue-50 to-transparent rounded-full -mr-20 -mt-20 blur-2xl"></div>
        </div>

        <div className="relative z-10">
            <div className="flex justify-between items-start mb-4 md:mb-6">
                <div className={cn("w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3", iconBg)}>
                    {icon}
                </div>
                {badge && (
                    <span className={cn("px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider border shadow-sm", badgeColor)}>
                        {badge}
                    </span>
                )}
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-700 transition-colors">{title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
        </div>
    </div>
);

const StatItem = ({ value, label, delay, isVisible }: { value: string, label: string, delay: number, isVisible: boolean }) => (
    <div
        className={cn("transition-all duration-700 transform", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10")}
        style={{ transitionDelay: `${delay}ms` }}
    >
        <h3 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-1">{value}</h3>
        <p className="text-slate-500 text-sm font-medium uppercase tracking-wide">{label}</p>
    </div>
);

export default CitizenHome;
