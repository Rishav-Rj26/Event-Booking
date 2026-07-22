import { Link } from 'react-router-dom';
import { FaTimesCircle, FaArrowRight } from 'react-icons/fa';

const PaymentFailed = () => {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center p-4 animate-fade-in-up">
            <div className="relative max-w-md w-full">
                {/* Glow */}
                <div className="absolute -inset-4 bg-red-500/10 rounded-3xl blur-2xl"></div>

                <div className="relative glass-strong p-10 rounded-2xl text-center" style={{ borderTop: '3px solid', borderImage: 'linear-gradient(135deg, #ef4444, #f97316) 1' }}>
                    {/* Animated icon */}
                    <div className="relative inline-block mb-6">
                        <div className="absolute inset-0 bg-red-500/20 rounded-full blur-xl animate-pulse"></div>
                        <FaTimesCircle className="relative text-red-400 text-7xl drop-shadow-lg animate-shake" />
                    </div>

                    <h1 className="text-3xl md:text-4xl font-black text-white mb-3">Booking Failed</h1>
                    <p className="text-white/40 mb-8 text-base leading-relaxed">
                        We couldn't process your payment. Please ensure your payment details are correct and try again.
                    </p>

                    <div className="space-y-3">
                        <Link to="/" className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-400 hover:to-orange-400 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-red-500/20 hover:shadow-red-500/30 hover:-translate-y-0.5 group">
                            Return to Events
                            <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link to="/dashboard" className="block w-full btn-glass py-4 px-6 rounded-xl text-center">
                            Go to Dashboard
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentFailed;