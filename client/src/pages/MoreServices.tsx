import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Map, Layers, FileSignature, Home, Calculator, BookOpen, ArrowLeft, MoreHorizontal, ChevronRight, ExternalLink } from 'lucide-react';
import { cn } from '../lib/utils';
import { useScrollReveal } from '../hooks/useScrollReveal';

const MoreServices = () => {
    const navigate = useNavigate();
    const reveal = useScrollReveal();

    const services = [
        { title: 'Village Map', icon: Map, desc: 'View high-resolution village revenue maps with survey numbers.', color: 'text-blue-600', bg: 'bg-blue-50' },
        { title: 'Mutation Request', icon: FileSignature, desc: 'Apply for title transfer and mutation of land records.', color: 'text-green-600', bg: 'bg-green-50' },
        { title: 'e-Crop Booking', icon: Layers, desc: 'Register your crop details for insurance and MSP benefits.', color: 'text-orange-600', bg: 'bg-orange-50' },
        { title: 'House Sites', icon: Home, desc: 'Check eligibility and status of YSR Jagananna house sites.', color: 'text-purple-600', bg: 'bg-purple-50' },
        { title: 'Land Value Calculator', icon: Calculator, desc: 'Estimate the market value and registration charges for your land.', color: 'text-teal-600', bg: 'bg-teal-50' },
        { title: 'Prohibited Lands', icon: BookOpen, desc: 'Check list of lands prohibited for registration (Sec 22A).', color: 'text-red-600', bg: 'bg-red-50' },
    ];

    return (
        <div className="min-h-screen bg-[#f8fafc] font-sans flex flex-col overflow-x-hidden">
            <Navbar />

            {/* Premium Header */}
            <div className="relative bg-[#1e3a8a] text-white pt-24 pb-32 px-6 text-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 animate-pulse"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-[#1e3a8a] via-[#1e47b8] to-[#f8fafc] opacity-95"></div>

                <div className="relative z-10 max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 animate-[reveal-up_1s_ease-out]">
                        <MoreHorizontal className="w-3 h-3 text-sky-400" /> Complete Catalog
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight font-serif drop-shadow-md animate-[reveal-up_1s_ease-out_0.2s_both]">
                        All Services
                    </h1>
                    <p className="text-lg md:text-xl text-blue-100 leading-relaxed max-w-2xl mx-auto animate-[reveal-up_1s_ease-out_0.4s_both]">
                        Explore the full range of accessible revenue and land administration services available to every citizen.
                    </p>
                </div>
            </div>

            <div
                ref={reveal.ref}
                className={cn(
                    "flex-1 max-w-7xl mx-auto w-full px-6 -mt-20 pb-20 relative z-20 transition-all duration-1000",
                    reveal.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
                )}
            >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 hover:shadow-2xl hover:border-blue-200 hover:-translate-y-2 transition-all duration-300 cursor-pointer group relative overflow-hidden"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <ExternalLink className="w-5 h-5 text-slate-400" />
                            </div>

                            <div
                                onClick={() => navigate('/coming-soon')}
                                className="absolute inset-0 z-10"
                            ></div>

                            <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm", service.bg)}>
                                <service.icon className={cn("w-8 h-8", service.color)} />
                            </div>

                            <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors">{service.title}</h3>
                            <p className="text-slate-500 leading-relaxed text-sm mb-6">
                                {service.desc}
                            </p>

                            <div className="flex items-center text-sm font-bold text-slate-400 group-hover:text-blue-600 transition-colors">
                                Access Service <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                            </div>
                        </div>
                    ))}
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
        </div>
    );
};

export default MoreServices;
