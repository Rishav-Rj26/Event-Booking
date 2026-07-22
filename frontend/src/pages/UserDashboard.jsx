import { useState, useEffect, useContext, useCallback } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axios';
import { Link, useNavigate } from 'react-router-dom';
import { FaTicketAlt, FaTimesCircle, FaArrowRight } from 'react-icons/fa';

const UserDashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchBookings = useCallback(async () => {
        try {
            const { data } = await api.get('/bookings/my');
            setBookings(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching bookings', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        const loadBookings = async () => {
            await fetchBookings();
        };
        loadBookings();
    }, [user, navigate, fetchBookings]);

    const cancelBooking = async (id) => {
        if (window.confirm('Are you sure you want to cancel this booking request?')) {
            try {
                await api.delete(`/bookings/${id}`);
                fetchBookings();
            } catch (error) {
                alert(error.response?.data?.message || 'Error cancelling booking');
            }
        }
    };

    if (loading) return (
        <div className="max-w-6xl mx-auto animate-fade-in">
            <div className="glass-card p-8 mb-8"><div className="h-16 shimmer rounded-lg w-1/2"></div></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map(i => <div key={i} className="glass-card p-6"><div className="space-y-3"><div className="h-5 shimmer rounded w-3/4"></div><div className="h-4 shimmer rounded w-1/2"></div><div className="h-4 shimmer rounded w-full"></div></div></div>)}
            </div>
        </div>
    );

    return (
        <div className="max-w-6xl mx-auto animate-fade-in-up">
            {/* Header */}
            <div className="glass-card p-6 sm:p-8 mb-8 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 sm:gap-6" style={{ transform: 'none' }}>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-white bg-gradient-to-br from-fuchsia-500 to-purple-600 shadow-lg shadow-fuchsia-500/25 shrink-0 uppercase">
                    {user?.name.charAt(0)}
                </div>
                <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-1">Welcome, {user?.name}!</h1>
                    <p className="text-white/40 flex items-center justify-center sm:justify-start gap-2 text-sm">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> User Dashboard
                    </p>
                </div>
            </div>

            {/* Section header */}
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3">
                    <FaTicketAlt className="text-fuchsia-400" />
                    My Bookings
                    <span className="text-sm font-medium text-white/30 bg-white/[0.05] px-3 py-1 rounded-full">{bookings.length}</span>
                </h2>
            </div>

            {bookings.length === 0 ? (
                <div className="glass-card p-12 text-center animate-fade-in" style={{ transform: 'none' }}>
                    <div className="w-20 h-20 rounded-2xl glass flex items-center justify-center mx-auto mb-6">
                        <FaTicketAlt className="text-white/15 text-3xl" />
                    </div>
                    <p className="text-xl text-white/40 mb-6 font-medium">You haven't booked any events yet.</p>
                    <Link to="/" className="btn-gradient inline-block py-3 px-8 rounded-xl text-sm">
                        Browse Events
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger">
                    {bookings.map((booking) => (
                        <div key={booking._id} className="glass-card overflow-hidden flex flex-col animate-fade-in-up">
                            <div className="p-6 flex-grow">
                                {booking.eventId ? (
                                    <>
                                        <div className="flex justify-between items-start mb-4">
                                            <h3 className="text-base font-bold text-white leading-tight pr-2">{booking.eventId.title}</h3>
                                            <div className="flex flex-col gap-1.5 items-end shrink-0">
                                                <span className={`badge ${
                                                    booking.status === 'confirmed' ? 'badge-confirmed' :
                                                    booking.status === 'cancelled' ? 'badge-cancelled' : 'badge-pending'
                                                }`}>
                                                    {booking.status}
                                                </span>
                                                {booking.status !== 'cancelled' && (
                                                    <span className={`badge ${booking.paymentStatus === 'paid' ? 'badge-paid' : 'badge-unpaid'}`}>
                                                        {booking.paymentStatus.replace('_', ' ')}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="text-sm text-white/35 space-y-1.5">
                                            <p><span className="text-white/50 font-medium">Date:</span> {new Date(booking.eventId.date).toLocaleDateString()}</p>
                                            <p><span className="text-white/50 font-medium">Amount:</span> {booking.amount === 0 ? <span className="text-emerald-400">Free</span> : `₹${booking.amount}`}</p>
                                            <p><span className="text-white/50 font-medium">Requested:</span> {new Date(booking.bookedAt).toLocaleDateString()}</p>
                                        </div>
                                    </>
                                ) : (
                                    <p className="text-red-400/70 italic text-sm">Event details unavailable (might have been deleted)</p>
                                )}
                            </div>

                            <div className="px-6 py-4 border-t border-white/[0.04] flex justify-between items-center">
                                {booking.eventId && booking.status !== 'cancelled' ? (
                                    <>
                                        <Link to={`/events/${booking.eventId._id}`} className="text-fuchsia-400 font-semibold text-sm hover:text-fuchsia-300 transition-colors flex items-center gap-1 group">
                                            View Event <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
                                        </Link>
                                        <button
                                            onClick={() => cancelBooking(booking._id)}
                                            className="text-red-400/70 font-semibold text-sm hover:text-red-400 transition-colors flex items-center gap-1"
                                        >
                                            <FaTimesCircle className="text-xs" /> Cancel
                                        </button>
                                    </>
                                ) : (
                                    <div className="w-full text-center text-sm text-white/20 italic">Booking Cancelled</div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UserDashboard;