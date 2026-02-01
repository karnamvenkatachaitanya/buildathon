import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FileText, Search, ArrowLeft } from 'lucide-react';
import { cn } from '../lib/utils';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { generateDigiLockerPDF } from '../utils/pdfGenerator';

const OneB = () => {
    const navigate = useNavigate();
    const reveal = useScrollReveal();

    // Mock Data for Dropdowns
    const districts = ["Krishna", "Guntur", "Visakhapatnam"];
    const mandals = ["Kankipadu", "Penamaluru", "Vijayawada Rural"];
    const villages = ["Kankipadu", "Gosala", "Penamaluru", "Poranki"];
    const pattadars = ["Ravi Kumar", "Siva Rao", "Lakshmi Devi", "Venkatesh", "Krishna Mohan"];

    const [loading, setLoading] = useState(false);
    const [searchResult, setSearchResult] = useState<any>(null);
    const [error, setError] = useState('');

    // Form States
    const [district, setDistrict] = useState('Krishna'); // Default from seed
    const [mandal, setMandal] = useState('');
    const [village, setVillage] = useState('');
    const [pattadar, setPattadar] = useState('');

    const handleSearch = async () => {
        setLoading(true);
        setError('');
        setSearchResult(null);
        try {
            const response = await axios.get('/api/records', {
                params: { district, mandal, village, owner_name: pattadar }
            });

            if (response.data && response.data.length > 0) {
                setSearchResult(response.data[0]); // Show first match
            } else {
                setError('No records found for the selected criteria.');
            }
        } catch (err) {
            console.error(err);
            setError('Failed to fetch records. Please try again.');
        } finally {
            setLoading(false);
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
                        <FileText className="w-3 h-3 text-emerald-400" /> Digital Land Records
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight font-serif drop-shadow-md animate-[reveal-up_1s_ease-out_0.2s_both]">
                        Form 1B (ROR)
                    </h1>
                    <p className="text-lg md:text-xl text-blue-100 leading-relaxed max-w-2xl mx-auto animate-[reveal-up_1s_ease-out_0.4s_both]">
                        Search and Download your official digitally signed Record of Rights (1B) instantly.
                    </p>
                </div>
            </div>

            <div
                ref={reveal.ref}
                className={cn(
                    "flex-1 flex flex-col items-center px-6 -mt-20 pb-20 relative z-20 transition-all duration-1000",
                    reveal.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
                )}
            >
                <div className="w-full max-w-2xl bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden relative group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-3xl -mr-32 -mt-32 opacity-50 pointer-events-none"></div>

                    <div className="bg-slate-50/80 p-6 border-b border-slate-100 flex items-center gap-4">
                        <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center shadow-inner">
                            <FileText className="w-6 h-6 text-emerald-600" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-900">Search Criteria</h2>
                            <p className="text-xs text-slate-500 font-medium">Select details to fetch record</p>
                        </div>
                    </div>

                    <div className="p-8 space-y-6 relative z-10 min-h-[400px]">
                        {/* District */}
                        <div className="space-y-2.5 animate-[fade-in_0.5s]">
                            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                District Name / జిల్లా పేరు
                            </label>
                            <select
                                value={district}
                                onChange={(e) => {
                                    setDistrict(e.target.value);
                                    setMandal(''); setVillage(''); setPattadar(''); setSearchResult(null); // Reset downstream
                                }}
                                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition text-slate-700 cursor-pointer hover:bg-white font-medium">
                                <option value="">-- Select District --</option>
                                {districts.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>
                        </div>

                        {/* Mandal - Only show if District is selected */}
                        {district && (
                            <div className="space-y-2.5 animate-[fade-in_0.5s]">
                                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                    Mandal Name / మండల పేరు
                                </label>
                                <select
                                    value={mandal}
                                    onChange={(e) => {
                                        setMandal(e.target.value);
                                        setVillage(''); setPattadar(''); setSearchResult(null); // Reset downstream
                                    }}
                                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition text-slate-700 cursor-pointer hover:bg-white font-medium">
                                    <option value="">-- Select Mandal --</option>
                                    {mandals.map(m => <option key={m} value={m}>{m}</option>)}
                                </select>
                            </div>
                        )}

                        {/* Village - Only show if Mandal is selected */}
                        {mandal && (
                            <div className="space-y-2.5 animate-[fade-in_0.5s]">
                                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                    Village Name / గ్రామ పేరు
                                </label>
                                <select
                                    value={village}
                                    onChange={(e) => {
                                        setVillage(e.target.value);
                                        setPattadar(''); setSearchResult(null); // Reset downstream
                                    }}
                                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition text-slate-700 cursor-pointer hover:bg-white font-medium">
                                    <option value="">-- Select Village --</option>
                                    {villages.map(v => <option key={v} value={v}>{v}</option>)}
                                </select>
                            </div>
                        )}

                        {/* Pattadar - Only show if Village is selected */}
                        {village && (
                            <div className="space-y-2.5 animate-[fade-in_0.5s]">
                                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                    Pattadar Name / పట్టాదారు పేరు
                                </label>
                                <select
                                    value={pattadar}
                                    onChange={(e) => {
                                        setPattadar(e.target.value);
                                        setSearchResult(null);
                                    }}
                                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition text-slate-700 cursor-pointer hover:bg-white font-medium">
                                    <option value="">-- Select Pattadar --</option>
                                    {pattadars.map(p => <option key={p} value={p}>{p}</option>)}
                                </select>
                            </div>
                        )}

                        {error && <div className="text-red-500 text-sm font-bold text-center animate-pulse">{error}</div>}

                        {searchResult && (
                            <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl animate-[zoom-in_0.3s]">
                                <h3 className="text-emerald-800 font-bold text-lg mb-2">Record Found!</h3>
                                <div className="text-sm text-emerald-700 space-y-1">
                                    <p><strong>Owner:</strong> {searchResult.owner_name}</p>
                                    <p><strong>Survey No:</strong> {searchResult.survey_number}</p>
                                    <p><strong>Extent:</strong> {searchResult.extent_acres} Acres</p>
                                    <p><strong>Status:</strong> {searchResult.status}</p>
                                </div>
                                <button
                                    onClick={() => generateDigiLockerPDF(searchResult)}
                                    className="mt-3 w-full bg-emerald-600 text-white py-2 rounded-lg text-sm font-bold shadow hover:bg-emerald-700 transition flex items-center justify-center gap-2"
                                >
                                    <FileText className="w-4 h-4" /> Download Digital 1B (PDF)
                                </button>
                            </div>
                        )}

                        {/* Search Button - Only show if ALL fields selected AND no result yet */}
                        {pattadar && !searchResult && (
                            <button
                                onClick={handleSearch}
                                disabled={loading}
                                className="w-full bg-[#10b981] text-white py-4 rounded-xl font-bold hover:bg-[#059669] transition-all shadow-lg shadow-emerald-500/20 text-lg flex items-center justify-center gap-2 mt-4 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed animate-[slide-up_0.3s]">
                                {loading ? <span className="animate-spin">⌛</span> : <Search className="w-5 h-5" />}
                                {loading ? 'Searching...' : 'Show 1B Record'}
                            </button>
                        )}
                    </div>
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

export default OneB;
