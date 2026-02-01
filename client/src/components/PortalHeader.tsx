import { LayoutGrid, Bell, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

interface PortalHeaderProps {
    title: string;
}

const PortalHeader = ({ title }: PortalHeaderProps) => {
    const { logout, user, role } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    // Format role for display (e.g., 'vro' -> 'Village Revenue Officer')
    const getRoleLabel = (r: string | null) => {
        if (!r) return 'User';
        switch (r.toLowerCase()) {
            case 'vro': return 'Village Revenue Officer';
            case 'mro': return 'Mandal Revenue Officer';
            case 'rdo': return 'Revenue Divisional Officer';
            case 'admin': return 'System Administrator';
            case 'citizen': return 'Citizen';
            default: return r.toUpperCase();
        }
    };

    const roleLabel = getRoleLabel(role);

    return (
        <header className="bg-[#1a73e8] text-white shadow-md sticky top-0 z-50 font-sans">
            <div className="max-w-[1920px] mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
                {/* Left: Logo/Title */}
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm shadow-inner border border-white/10">
                        <LayoutGrid className="w-5 h-5 text-white" />
                    </div>
                    <h1 className="font-bold text-lg md:text-xl tracking-tight text-white">{title}</h1>
                </div>

                {/* Right: Actions & Profile */}
                <div className="flex items-center gap-4 md:gap-6">
                    {/* Notification Bell */}
                    <button className="relative p-2 hover:bg-white/10 rounded-full transition-colors group">
                        <Bell className="w-5 h-5 opacity-90 group-hover:opacity-100" />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-400 rounded-full border-2 border-[#1a73e8]"></span>
                    </button>

                    {/* Divider */}
                    <div className="h-8 w-px bg-white/20 hidden md:block"></div>

                    {/* Profile Section */}
                    <div className="flex items-center gap-3">
                        <div className="hidden md:flex flex-col items-end">
                            <span className="text-sm font-bold leading-tight">{user?.displayName || "User"}</span>
                            <span className="text-[10px] text-blue-100 uppercase tracking-widest font-semibold opacity-80">{roleLabel}</span>
                        </div>

                        <div className="h-9 w-9 bg-white/20 rounded-full flex items-center justify-center border border-white/30 text-sm font-bold shadow-sm backdrop-blur-sm">
                            {user?.displayName?.[0]?.toUpperCase() || "U"}
                        </div>

                        <button
                            onClick={handleLogout}
                            className="ml-2 p-2 hover:bg-white/10 rounded-full transition-all text-blue-100 hover:text-white hover:rotate-[-90deg]"
                            title="Logout"
                        >
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default PortalHeader;
