import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { FaEnvelope, FaLock, FaKey } from 'react-icons/fa';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [otp, setOtp] = useState('');
    const [showOTP, setShowOTP] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login, verifyOTP } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            if (!showOTP) {
                const data = await login(email, password);
                if (data.role === 'admin') navigate('/admin');
                else navigate('/dashboard');
            } else {
                const data = await verifyOTP(email, otp);
                if (data.role === 'admin') navigate('/admin');
                else navigate('/dashboard');
            }
        } catch (err) {
            if (err.needsVerification) {
                setShowOTP(true);
                setError('Account not verified. A new OTP has been sent to your email (Local Dev: use 123456).');
            } else {
                setError(err.message || err);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 animate-fade-in-up">
            <div className="w-full max-w-md">
                {/* Glowing card */}
                <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-fuchsia-500/15 via-purple-500/10 to-fuchsia-500/15 rounded-2xl blur-xl opacity-60"></div>
                    <div className="relative glass-strong rounded-2xl p-8 md:p-10">
                        {/* Header */}
                        <div className="text-center mb-8">
                            <h2 className="text-3xl font-extrabold text-white mb-2">Welcome Back</h2>
                            <p className="text-white/40">Sign in to your EventBooker account</p>
                        </div>

                        {/* Error */}
                        {error && (
                            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3.5 rounded-xl mb-6 text-center text-sm animate-shake">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {!showOTP ? (
                                <>
                                    <div>
                                        <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Email Address</label>
                                        <div className="relative">
                                            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
                                            <input
                                                type="email"
                                                required
                                                className="input-glass pl-11"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder=""
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Password</label>
                                        <div className="relative">
                                            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
                                            <input
                                                type="password"
                                                required
                                                className="input-glass pl-11"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                placeholder=""
                                            />
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div className="animate-fade-in-up">
                                    <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Verification Code (OTP)</label>
                                    <div className="relative">
                                        <FaKey className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
                                        <input
                                            type="text"
                                            required
                                            placeholder=""
                                            className="input-glass pl-11 text-center text-lg font-bold tracking-[0.3em]"
                                            value={otp}
                                            onChange={(e) => setOtp(e.target.value)}
                                            maxLength="6"
                                        />
                                    </div>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="btn-gradient w-full py-3.5 text-base rounded-xl mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                                        Processing...
                                    </span>
                                ) : (showOTP ? 'Verify OTP & Log In' : 'Sign In')}
                            </button>
                        </form>

                        <p className="text-center mt-8 text-white/40 text-sm">
                            Don't have an account?{' '}
                            <Link to="/register" className="text-fuchsia-400 font-bold hover:text-fuchsia-300 transition-colors">Sign up</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;