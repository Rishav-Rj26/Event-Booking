import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { FaUser, FaEnvelope, FaLock, FaKey } from 'react-icons/fa';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [otp, setOtp] = useState('');
    const [showOTP, setShowOTP] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { register, verifyOTP } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            if (!showOTP) {
                await register(name, email, password);
                setShowOTP(true);
                setError('');
            } else {
                await verifyOTP(email, otp);
                navigate('/dashboard');
            }
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 animate-fade-in-up">
            <div className="w-full max-w-md">
                <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/15 via-fuchsia-500/10 to-purple-500/15 rounded-2xl blur-xl opacity-60"></div>
                    <div className="relative glass-strong rounded-2xl p-8 md:p-10">
                        {/* Header */}
                        <div className="text-center mb-8">
                            <h2 className="text-3xl font-extrabold text-white mb-2">Create an Account</h2>
                            <p className="text-white/40">Join EventBooker today</p>
                        </div>

                        {/* Step indicator */}
                        <div className="flex items-center justify-center gap-3 mb-8">
                            <div className={`flex items-center gap-2 ${!showOTP ? 'text-fuchsia-400' : 'text-white/25'}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${!showOTP ? 'bg-fuchsia-500/20 border border-fuchsia-500/40' : 'bg-white/[0.04] border border-white/10'}`}>1</div>
                                <span className="text-xs font-semibold hidden sm:inline">Details</span>
                            </div>
                            <div className={`w-8 h-px ${showOTP ? 'bg-fuchsia-500/50' : 'bg-white/10'}`}></div>
                            <div className={`flex items-center gap-2 ${showOTP ? 'text-fuchsia-400' : 'text-white/25'}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${showOTP ? 'bg-fuchsia-500/20 border border-fuchsia-500/40' : 'bg-white/[0.04] border border-white/10'}`}>2</div>
                                <span className="text-xs font-semibold hidden sm:inline">Verify</span>
                            </div>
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
                                        <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Full Name</label>
                                        <div className="relative">
                                            <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
                                            <input
                                                type="text"
                                                required
                                                className="input-glass pl-11"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                placeholder=""
                                            />
                                        </div>
                                    </div>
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
                                    <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-3.5 rounded-xl mb-5 text-sm text-center">
                                        An OTP code has been dispatched to <span className="font-bold text-white">{email}</span>.<br />
                                        <span className="text-xs text-emerald-400/80 mt-1 block font-medium">(Note: If not found in Inbox, please check your Spam / Junk folder!)</span>
                                    </div>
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
                                ) : (showOTP ? 'Verify & Complete' : 'Sign Up')}
                            </button>
                        </form>

                        {!showOTP && (
                            <p className="text-center mt-8 text-white/40 text-sm">
                                Already have an account?{' '}
                                <Link to="/login" className="text-fuchsia-400 font-bold hover:text-fuchsia-300 transition-colors">Sign in</Link>
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;