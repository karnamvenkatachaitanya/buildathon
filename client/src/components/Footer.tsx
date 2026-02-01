const Footer = () => {
    return (
        <footer className="bg-[#1e293b] text-slate-300 py-12 px-6 mt-auto border-t border-slate-700 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
                {/* Brand Column */}
                <div className="col-span-1 md:col-span-1">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center border-2 border-[#d97706]">
                            <img
                                src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Seal_of_Andhra_Pradesh.svg/1200px-Seal_of_Andhra_Pradesh.svg.png"
                                alt="AP Seal"
                                className="w-6 h-6 object-contain"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).style.display = 'none';
                                    (e.target as HTMLImageElement).parentElement!.innerHTML = '<span class="text-[#1e3a8a] font-bold">AP</span>';
                                }}
                            />
                        </div>
                        <div>
                            <span className="block text-white font-bold text-lg font-serif">Revenue Seva</span>
                            <span className="block text-[10px] uppercase tracking-wider text-[#94a3b8] font-semibold">Government of Andhra Pradesh</span>
                        </div>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">
                        Empowering citizens with transparent, AI-driven land revenue services. Built for efficiency, trust, and accessibility.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider border-b border-slate-700 pb-2 inline-block">Quick Links</h4>
                    <ul className="space-y-3 text-sm">
                        <li><a href="/" className="hover:text-blue-400 transition-colors flex items-center gap-2">Home</a></li>
                        <li><a href="/ai-verification" className="hover:text-blue-400 transition-colors flex items-center gap-2">AI Verification</a></li>
                        <li><a href="/grievance" className="hover:text-blue-400 transition-colors flex items-center gap-2">Grievance Redressal</a></li>
                        <li><a href="/1b" className="hover:text-blue-400 transition-colors flex items-center gap-2">Form 1B (ROR)</a></li>
                    </ul>
                </div>

                {/* Legal & Help */}
                <div>
                    <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider border-b border-slate-700 pb-2 inline-block">Legal & Help</h4>
                    <ul className="space-y-3 text-sm">
                        <li><a href="/gos" className="hover:text-blue-400 transition-colors flex items-center gap-2">Government Orders</a></li>
                        <li><a href="#" className="hover:text-blue-400 transition-colors flex items-center gap-2">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-blue-400 transition-colors flex items-center gap-2">Terms of Service</a></li>
                        <li><a href="#" className="hover:text-blue-400 transition-colors flex items-center gap-2">Contact Support</a></li>
                    </ul>
                </div>

                {/* Contact/Official Info */}
                <div>
                    <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider border-b border-slate-700 pb-2 inline-block">Contact</h4>
                    <p className="text-sm text-slate-400 mb-2">
                        <strong className="text-white">Revenue Department</strong><br />
                        AP Secretariat, Velagapudi,<br />
                        Amaravati, Andhra Pradesh.
                    </p>
                    <p className="text-sm text-slate-400">
                        <span className="block mb-1">Helpline: <strong className="text-white">1902</strong></span>
                        <span className="block">Email: <a href="mailto:support@revenueseva.ap.gov.in" className="text-blue-400 hover:underline">support@revenueseva.ap.gov.in</a></span>
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-700/50 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
                <p>&copy; 2026 Revenue Department, Govt of AP. All rights reserved.</p>
                <div className="flex gap-4 mt-4 md:mt-0">
                    <span>Designed for Build-A-Thon 2026</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
