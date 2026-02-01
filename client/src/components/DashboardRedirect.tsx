import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const DashboardRedirect = () => {
    const { user, role, loading } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (loading) return;

        if (!user) {
            navigate('/login');
            return;
        }

        // Redirect based on role
        switch (role) {
            case 'vro':
                navigate('/vro');
                break;
            case 'mro':
                navigate('/mro');
                break;
            case 'rdo':
                navigate('/rdo');
                break;
            case 'admin':
                navigate('/admin');
                break;
            case 'citizen':
            default:
                // Stay on /dashboard (citizen dashboard)
                break;
        }
    }, [user, role, loading, navigate]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-slate-600">Loading...</div>
            </div>
        );
    }

    // Show citizen dashboard if role is citizen
    return null;
};

export default DashboardRedirect;
