import { useState, useEffect } from 'react';
import { LayoutDashboard, Lock, ArrowRight, ShieldCheck, Mail, Eye, EyeOff, Loader2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const { loginWithGoogle, loginWithEmail, registerWithEmail, user, role } = useAuth();
    const navigate = useNavigate();

    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const [form, setForm] = useState({
        identifier: '', // Email or Phone
        password: '',
        confirmPassword: ''
    });

    const [error, setError] = useState('');

    // Redirect if already logged in
    useEffect(() => {
        if (user && role) {
            if (role === 'citizen') navigate('/dashboard');
            else if (role === 'admin') navigate('/admin');
            else if (role === 'vro') navigate('/vro');
            else if (role === 'mro') navigate('/mro');
            else if (role === 'rdo') navigate('/rdo');
            else navigate('/'); // Fallback
        }
    }, [user, role, navigate]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            // Basic Validation
            if (!form.identifier || !form.password) throw new Error("All fields are required");
            if (!isLogin && form.password !== form.confirmPassword) throw new Error("Passwords do not match");

            // Heuristic Check: Is it an email?
            const isEmail = form.identifier.includes('@');

            if (!isEmail) {
                // If phone, we ideally need OTP. For password auth, we'll force 'Email' for now or handle custom logic
                // Using a mock check or error for now as Firebase requires Email
                throw new Error("Phone number login requires OTP (Coming Soon). Please use Email.");
            }

            if (isLogin) {
                await loginWithEmail(form.identifier, form.password);
            } else {
                await registerWithEmail(form.identifier, form.password, form.identifier.split('@')[0]);
            }
            // Redirect handled by AuthContext/Effect
        } catch (err: any) {
            console.error("Auth Error", err);
            setError(err.message || "Authentication failed");
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setLoading(true);
        try {
            await loginWithGoogle();
        } catch (error) {
            console.error("Google Login Failed", error);
            setError('Google login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] font-sans flex flex-col overflow-x-hidden">
            <Navbar />

            <div className="flex-1 flex flex-col items-center justify-center relative px-4 md:px-6 py-12 md:py-20 min-h-[90vh]">
                {/* Background Decor */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-50 rounded-full blur-[120px] opacity-60"></div>
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50 rounded-full blur-[100px] opacity-40"></div>
                </div>

                <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-16 items-center">

                    {/* Left Column: Branding & Value Prop */}
                    <div className="hidden lg:block text-left animate-[fade-in-right_1s_ease-out]">
                        <div className="inline-flex items-center gap-2 bg-white border border-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-8 shadow-sm">
                            <ShieldCheck className="w-3 h-3" /> Official Government Portal
                        </div>
                        <h1 className="text-6xl font-black text-slate-900 mb-6 font-serif tracking-tight leading-[1.1]">
                            Access Your <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600">Digital Rights.</span>
                        </h1>
                        <p className="text-xl text-slate-600 leading-relaxed mb-10 max-w-md">
                            Secure, transparent, and efficient revenue services for every citizen and official.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                                <div className="text-3xl font-bold text-blue-600 mb-1">100%</div>
                                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Digital Records</div>
                            </div>
                            <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                                <div className="text-3xl font-bold text-indigo-600 mb-1">24/7</div>
                                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Access</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Unified Login Card */}
                    <div className="bg-white p-6 md:p-12 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl shadow-indigo-200/50 border border-slate-100 animate-[reveal-up_1s_ease-out_0.2s_both] relative overflow-hidden mx-auto w-full max-w-md lg:max-w-full">

                        {/* Top Decoration */}
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-indigo-600"></div>

                        <div className="text-center mb-8">
                            <div className="inline-block p-3 rounded-2xl bg-blue-50 text-blue-700 mb-4">
                                <LayoutDashboard className="w-8 h-8" />
                            </div>
                            <h2 className="text-3xl font-bold text-slate-900">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
                            <p className="text-slate-500 mt-2">Enter your credentials to access the dashboard</p>
                        </div>

                        {error && (
                            <div className="mb-6 p-3 bg-red-50 text-red-600 text-sm rounded-xl flex items-center gap-2 animate-pulse">
                                <Lock className="w-4 h-4" /> {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Unified Identifier Input */}
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-700 ml-1 uppercase tracking-wide">Email or Mobile Number</label>
                                <div className="relative group">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-blue-600 transition-colors" />
                                    <input
                                        type="text"
                                        name="identifier"
                                        value={form.identifier}
                                        onChange={handleChange}
                                        placeholder="e.g. officer@revenue.gov.in"
                                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition font-medium text-slate-900 placeholder:text-slate-400"
                                    />
                                </div>
                            </div>

                            {/* Password Input */}
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-700 ml-1 uppercase tracking-wide">Password</label>
                                <div className="relative group">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-blue-600 transition-colors" />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        value={form.password}
                                        onChange={handleChange}
                                        placeholder="Enter your secure key"
                                        className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition font-medium text-slate-900 placeholder:text-slate-400"
                                    />
                                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                    </button>
                                </div>
                            </div>

                            {/* Confirm Password (Signup Only) */}
                            {!isLogin && (
                                <div className="space-y-1.5 animate-in fade-in slide-in-from-top-2">
                                    <label className="text-xs font-bold text-slate-700 ml-1 uppercase tracking-wide">Confirm Password</label>
                                    <div className="relative group">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-blue-600 transition-colors" />
                                        <input
                                            type="password"
                                            name="confirmPassword"
                                            value={form.confirmPassword}
                                            onChange={handleChange}
                                            placeholder="Re-enter password"
                                            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition font-medium text-slate-900 placeholder:text-slate-400"
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Forgot Password Link (Login Only) */}
                            {isLogin && (
                                <div className="flex justify-end">
                                    <button type="button" className="text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline">
                                        Forgot Password?
                                    </button>
                                </div>
                            )}

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-[#1e3a8a] text-white py-4 rounded-xl font-bold hover:bg-blue-900 transition-all shadow-xl shadow-blue-900/20 active:scale-[0.98] flex items-center justify-center gap-2"
                            >
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (isLogin ? 'Sign In Securely' : 'Create Account')}
                                {!loading && <ArrowRight className="w-5 h-5" />}
                            </button>
                        </form>

                        {/* Divider */}
                        <div className="relative flex py-6 items-center">
                            <div className="flex-grow border-t border-slate-200"></div>
                            <span className="flex-shrink-0 mx-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Or Continue With</span>
                            <div className="flex-grow border-t border-slate-200"></div>
                        </div>

                        {/* Google Auth */}
                        <button
                            onClick={handleGoogleLogin}
                            disabled={loading}
                            className="w-full bg-white border-2 border-slate-100 text-slate-700 py-3.5 rounded-xl font-bold hover:bg-slate-50 hover:border-slate-200 transition-all flex items-center justify-center gap-3 group relative overflow-hidden"
                        >
                            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5 group-hover:scale-110 transition-transform" alt="Google" />
                            <span>Google Account</span>
                        </button>

                        {/* Toggle Login/Signup */}
                        <div className="mt-8 text-center">
                            <p className="text-slate-500 font-medium">
                                {isLogin ? "Don't have an account?" : "Already have an ID?"}
                                <button
                                    onClick={() => setIsLogin(!isLogin)}
                                    className="ml-2 text-blue-700 font-bold hover:underline"
                                >
                                    {isLogin ? 'Sign Up' : 'Log In'}
                                </button>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};
export default Login;
