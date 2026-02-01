import { useNavigate, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Menu, Shield, X, ChevronRight, Home, FileText, Scale, MoreHorizontal, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Track scroll for glass effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location.pathname]);

    // Helper to check if a path is active
    const isActive = (path: string) => location.pathname === path;

    const navItems = [
        { name: 'Home', path: '/', icon: Home },
        { name: 'AI Verification', path: '/ai-verification', icon: Sparkles },
        { name: 'Grievance', path: '/grievance', icon: Scale },
        { name: '1B (ROR)', path: '/1b', icon: FileText },
        { name: "GO's", path: '/gos', icon: FileText },
        { name: 'Services', path: '/more', icon: MoreHorizontal }
    ];

    return (
        <nav
            className={cn(
                "sticky top-0 z-50 transition-all duration-300 border-b",
                scrolled
                    ? "bg-[#1e3a8a]/95 backdrop-blur-xl shadow-xl border-blue-400/20 py-0"
                    : "bg-[#1e3a8a] border-transparent py-2"
            )}
        >
            <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between">
                {/* Logo Section */}
                <div className="flex items-center gap-3 md:gap-4 cursor-pointer group flex-shrink-0" onClick={() => navigate('/')}>
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-[#d97706] group-hover:scale-105 transition-transform duration-300 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-tr from-orange-100 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Seal_of_Andhra_Pradesh.svg/1200px-Seal_of_Andhra_Pradesh.svg.png"
                            alt="AP Seal"
                            className="w-6 h-6 md:w-8 md:h-8 object-contain relative z-10"
                            onError={(e) => {
                                (e.target as HTMLImageElement).style.display = 'none';
                                (e.target as HTMLImageElement).parentElement!.innerHTML = '<span class="text-[#1e3a8a] font-bold text-lg md:text-xl">AP</span>';
                            }}
                        />
                    </div>
                    <div className="leading-tight">
                        <h1 className="text-lg md:text-2xl font-bold font-serif tracking-wide text-white drop-shadow-sm group-hover:text-blue-100 transition-colors">Revenue Seva</h1>
                        <p className="text-[8px] md:text-[10px] tracking-[0.15em] md:tracking-[0.2em] uppercase text-[#fbbf24] font-semibold">Government of Andhra Pradesh</p>
                    </div>
                </div>

                {/* Navigation Links - Desktop */}
                <div className={cn(
                    "hidden md:flex items-center rounded-full px-2 py-1.5 transition-all duration-300",
                    scrolled ? "bg-[#1e293b]/50 border border-[#60a5fa]/30 backdrop-blur-sm" : "bg-white/10 border border-white/10"
                )}>
                    {navItems.map((item) => (
                        <button
                            key={item.name}
                            onClick={() => navigate(item.path)}
                            className={cn(
                                "px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 relative overflow-hidden group",
                                isActive(item.path)
                                    ? "bg-white text-[#1e3a8a] shadow-md font-semibold"
                                    : "text-blue-100 hover:text-white"
                            )}
                        >
                            <span className="relative z-10">{item.name}</span>
                            {!isActive(item.path) && (
                                <span className="absolute inset-0 bg-white/10 w-0 group-hover:w-full transition-all duration-300 ease-out"></span>
                            )}
                        </button>
                    ))}
                </div>

                {/* Login & Mobile Menu Toggle */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate('/login')}
                        className="hidden md:flex items-center gap-2 bg-gradient-to-r from-[#d97706] to-[#b45309] hover:from-[#f59e0b] hover:to-[#d97706] text-white px-6 py-2.5 rounded-full font-bold text-sm transition-all shadow-lg hover:shadow-orange-500/30 border border-orange-400/20 active:scale-95 hover:-translate-y-0.5"
                    >
                        <Shield className="w-4 h-4" /> Official Login
                    </button>
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden text-white p-2 hover:bg-white/10 rounded-full transition-colors"
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-[#1e3a8a] border-t border-blue-400/20 shadow-2xl animate-in slide-in-from-top-4 duration-200">
                    <div className="p-3 space-y-1.5">
                        {navItems.map((item) => (
                            <button
                                key={item.name}
                                onClick={() => navigate(item.path)}
                                className={cn(
                                    "w-full flex items-center justify-between p-3 rounded-xl text-left transition-all text-sm",
                                    isActive(item.path)
                                        ? "bg-white text-[#1e3a8a] font-bold shadow-md"
                                        : "text-blue-100 hover:bg-white/5 hover:text-white"
                                )}
                            >
                                <div className="flex items-center gap-3">
                                    <item.icon className={cn("w-4 h-4", isActive(item.path) ? "text-[#1e3a8a]" : "text-blue-300")} />
                                    <span>{item.name}</span>
                                </div>
                                <ChevronRight className={cn("w-4 h-4", isActive(item.path) ? "opacity-100" : "opacity-30")} />
                            </button>
                        ))}
                        <div className="pt-3 border-t border-white/10 mt-1.5">
                            <button
                                onClick={() => navigate('/login')}
                                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#d97706] to-[#b45309] text-white p-3 rounded-xl font-bold shadow-lg text-sm"
                            >
                                <Shield className="w-4 h-4" /> Official Login
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
