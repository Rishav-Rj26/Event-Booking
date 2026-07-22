import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/axios';
import { AuthContext } from '../context/AuthContext';
import { FaCalendarAlt, FaMapMarkerAlt, FaChair, FaMoneyBillWave, FaArrowLeft, FaKey } from 'react-icons/fa';
import { getCategoryArtwork, handleImageError } from '../utils/categoryArtwork';

const EventDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingLoading, setBookingLoading] = useState(false);
    const [otp, setOtp] = useState('');
    const [showOTP, setShowOTP] = useState(false);
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const { data } = await api.get(`/events/${id}`);
                setEvent(data);
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to load event details.');
            } finally {
                setLoading(false);
            }
        };
        fetchEvent();
    }, [id]);

    const handleBooking = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        setBookingLoading(true);
        setError('');
        setSuccessMsg('');

        try {
            if (!showOTP) {
                await api.post('/bookings/send-otp');
                setShowOTP(true);
                setSuccessMsg(`OTP sent to ${user?.email}. (Please check Spam/Junk folder if not in Inbox!)`);
            } else {
                await api.post('/bookings', { eventId: event._id, otp });
                setSuccessMsg('Booking requested! Awaiting admin confirmation.');
                setShowOTP(false);
                setEvent({ ...event, availableSeats: event.availableSeats - 1 });
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Booking failed');
        } finally {
            setBookingLoading(false);
        }
    };

    if (loading) return (
        <div className="max-w-4xl mx-auto mt-8 animate-fade-in">
            <div className="glass-card overflow-hidden">
                <div className="h-72 shimmer"></div>
                <div className="p-10 space-y-4">
                    <div className="h-4 shimmer w-1/4 rounded"></div>
                    <div className="h-8 shimmer w-2/3 rounded"></div>
                    <div className="h-4 shimmer w-full rounded"></div>
                    <div className="h-4 shimmer w-3/4 rounded"></div>
                </div>
            </div>
        </div>
    );

    if (error && !event) return (
        <div className="text-center py-20 animate-fade-in">
            <p className="text-xl text-red-400">{error || 'Event not found'}</p>
        </div>
    );

    const isSoldOut = event.availableSeats <= 0;
    const seatsPercent = (event.availableSeats / event.totalSeats) * 100;

    return (
        <div className="max-w-4xl mx-auto mt-4 animate-fade-in-up">
            {/* Back button */}
            <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-white/40 hover:text-white text-sm font-medium mb-6 transition-colors group">
                <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
                Back to events
            </button>

            <div className="glass-card overflow-hidden" style={{ transform: 'none' }}>
                {/* Hero image */}
                <div className="relative h-72 md:h-80 overflow-hidden bg-surface-800">
                    <img 
                        src={event.image || getCategoryArtwork(event.category)} 
                        alt={event.title} 
                        onError={(e) => handleImageError(e, event.category)}
                        className="w-full h-full object-cover" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141418] via-transparent to-transparent"></div>
                </div>

                <div className="p-8 md:p-10">
                    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                        {/* Left: Event info */}
                        <div className="flex-1">
                            <span className="inline-block text-[10px] font-bold text-fuchsia-400 uppercase tracking-widest mb-3 bg-fuchsia-500/10 px-3 py-1 rounded-full border border-fuchsia-500/20">
                                {event.category}
                            </span>
                            <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight">{event.title}</h1>
                            <p className="text-white/40 text-base leading-relaxed">{event.description}</p>
                        </div>

                        {/* Right: Booking card */}
                        <div className="lg:w-[340px] shrink-0">
                            <div className="glass rounded-2xl p-6 border border-white/[0.06]">
                                <h3 className="text-lg font-bold text-white mb-6">Booking Details</h3>

                                <div className="space-y-4 mb-6">
                                    {[
                                        { icon: <FaMoneyBillWave />, label: 'Ticket Price', value: event.ticketPrice === 0 ? <span className="text-emerald-400">Free</span> : `₹${event.ticketPrice}` },
                                        { icon: <FaChair />, label: 'Availability', value: <span className={event.availableSeats < 10 ? 'text-amber-400' : ''}>{event.availableSeats} / {event.totalSeats}</span> },
                                        { icon: <FaCalendarAlt />, label: 'Date', value: new Date(event.date).toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' }) },
                                        { icon: <FaMapMarkerAlt />, label: 'Location', value: event.location },
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fuchsia-500/20 to-purple-500/10 flex items-center justify-center text-fuchsia-400 text-sm shrink-0 border border-fuchsia-500/10">
                                                {item.icon}
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-bold text-white/30 uppercase tracking-wider">{item.label}</p>
                                                <p className="text-white font-semibold text-sm">{item.value}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Seats bar */}
                                <div className="mb-6">
                                    <div className="w-full bg-white/[0.06] rounded-full h-2 overflow-hidden">
                                        <div
                                            className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 to-purple-500 transition-all duration-700"
                                            style={{ width: `${seatsPercent}%` }}
                                        ></div>
                                    </div>
                                    <p className="text-[11px] text-white/25 mt-1.5">{Math.round(seatsPercent)}% available</p>
                                </div>

                                {/* OTP input */}
                                {showOTP && (
                                    <div className="mb-4 animate-fade-in-up">
                                        <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Enter OTP to Confirm</label>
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

                                {/* Book button */}
                                <button
                                    onClick={handleBooking}
                                    disabled={isSoldOut || bookingLoading || (showOTP && !otp)}
                                    className={`w-full py-3.5 px-6 rounded-xl font-bold text-base transition-all ${
                                        isSoldOut || (successMsg && !showOTP)
                                            ? 'bg-white/[0.06] text-white/25 cursor-not-allowed'
                                            : 'btn-gradient animate-glow-pulse'
                                    }`}
                                >
                                    {bookingLoading ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                                            Processing...
                                        </span>
                                    ) : (showOTP ? 'Verify OTP & Confirm' : (successMsg && !showOTP ? 'Request Sent ✓' : (isSoldOut ? 'Sold Out' : 'Confirm Registration')))}
                                </button>

                                {error && <p className="text-red-400 mt-4 text-center text-sm bg-red-500/10 p-3 rounded-xl border border-red-500/20 animate-shake">{error}</p>}
                                {successMsg && <p className="text-emerald-400 mt-4 text-center text-sm bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20 animate-fade-in">{successMsg}</p>}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetail;