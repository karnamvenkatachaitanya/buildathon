import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Construction } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ComingSoon = ({ title = "Coming Soon", description = "We are working hard to bring this feature to you." }: { title?: string, description?: string }) => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#f8fafc] font-sans flex flex-col">
            <Navbar />
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6 animate-pulse">
                    <Construction className="w-12 h-12 text-blue-600" />
                </div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">{title}</h1>
                <p className="text-slate-500 max-w-md mb-8">{description}</p>
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-slate-600 hover:text-blue-600 font-medium transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" /> Go Back
                </button>
            </div>
            <Footer />
        </div>
    );
};

export default ComingSoon;
