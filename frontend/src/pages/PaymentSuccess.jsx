import { Link } from 'react-router-dom';
import { FaCheckCircle, FaArrowRight } from 'react-icons/fa';

const PaymentSuccess = () => {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center p-4 animate-fade-in-up">
            <div className="relative max-w-md w-full">
                {/* Glow */}
                <div className="absolute -inset-4 bg-emerald-500/10 rounded-3xl blur-2xl"></div>

                <div className="relative glass-strong p-10 rounded-2xl text-center" style={{ borderTop: '3px solid', borderImage: 'linear-gradient(135deg, #10b981, #34d399) 1' }}>
                    {/* Animated icon */}
                    <div className="relative inline-block mb-6">
                        <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-xl animate-pulse"></div>
                        <FaCheckCircle className="relative text-emerald-400 text-7xl drop-shadow-lg animate-scale-in" />
                    </div>

                    <h1 className="text-3xl md:text-4xl font-black text-white mb-3">Booking Successful!</h1>
                    <p className="text-white/40 mb-8 text-base leading-relaxed">
                        Your booking has been processed successfully. You can view your ticket details in your dashboard.
                    </p>

                    <div className="space-y-3">
                        <Link to="/dashboard" className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 hover:-translate-y-0.5 group">
                            View My Bookings
                            <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link to="/" className="block w-full btn-glass py-4 px-6 rounded-xl text-center">
                            Explore More Events
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentSuccess;