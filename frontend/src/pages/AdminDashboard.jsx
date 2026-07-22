import { useState, useEffect, useContext, useCallback } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axios';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [events, setEvents] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const [showEventForm, setShowEventForm] = useState(false);
    const [formData, setFormData] = useState({
        title: '', description: '', date: '', location: '', category: '', totalSeats: '', ticketPrice: '', image: ''
    });

    const fetchData = useCallback(async () => {
        try {
            const [eventsRes, bookingsRes] = await Promise.all([
                api.get('/events'),
                api.get('/bookings/my') // Admin gets all bookings
            ]);
            setEvents(Array.isArray(eventsRes.data) ? eventsRes.data : []);
            setBookings(Array.isArray(bookingsRes.data) ? bookingsRes.data : []);
        } catch (error) {
            console.error('Error fetching admin data', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            navigate('/login');
            return;
        }
        const loadData = async () => {
            await fetchData();
        };
        loadData();
    }, [user, navigate, fetchData]);

    const handleCreateEvent = async (e) => {
        e.preventDefault();
        try {
            await api.post('/events', formData);
            setShowEventForm(false);
            setFormData({ title: '', description: '', date: '', location: '', category: '', totalSeats: '', ticketPrice: '', image: '' });
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || 'Error creating event');
        }
    };

    const handleDeleteEvent = async (id) => {
        if (window.confirm('Are you sure you want to delete this event?')) {
            try {
                await api.delete(`/events/${id}`);
                fetchData();
            } catch (error) {
                alert(error.response?.data?.message || 'Error deleting event');
            }
        }
    };

    const handleConfirmBooking = async (id, paymentStatus) => {
        try {
            await api.put(`/bookings/${id}/confirm`, { paymentStatus });
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || 'Error confirming booking');
        }
    };

    const handleCancelBooking = async (id) => {
        if (window.confirm('Cancel this user\'s booking request?')) {
            try {
                await api.delete(`/bookings/${id}`);
                fetchData();
            } catch (error) {
                alert(error.response?.data?.message || 'Error cancelling booking');
            }
        }
    };

    if (loading) return (
        <div className="max-w-7xl mx-auto animate-fade-in">
            <div className="glass-card p-8 mb-8"><div className="h-16 shimmer rounded-lg w-1/2"></div></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {[1, 2, 3].map(i => <div key={i} className="glass-card p-6"><div className="h-16 shimmer rounded-lg"></div></div>)}
            </div>
        </div>
    );

    const totalRevenue = bookings.reduce((sum, b) => b.paymentStatus === 'paid' && b.status === 'confirmed' ? sum + b.amount : sum, 0);
    const paidClients = new Set(bookings.filter(b => b.paymentStatus === 'paid' && b.status === 'confirmed').map(b => b.userId?._id)).size;
    const pendingCount = bookings.filter(b => b.status === 'pending').length;

    return (
        <div className="max-w-7xl mx-auto animate-fade-in-up">
            {/* Admin Header */}
            <div className="relative overflow-hidden rounded-2xl p-6 sm:p-8 mb-8" style={{ background: 'linear-gradient(135deg, rgba(217, 70, 239, 0.12) 0%, rgba(168, 85, 247, 0.06) 100%)', border: '1px solid rgba(217, 70, 239, 0.12)' }}>
                <div className="absolute top-0 right-0 w-64 h-64 bg-fuchsia-500/8 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="relative flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">Admin Dashboard</h1>
                        <p className="text-white/40">Manage events and manually confirm bookings.</p>
                    </div>
                    <button
                        onClick={() => setShowEventForm(!showEventForm)}
                        className={`w-full md:w-auto font-bold py-3 px-6 rounded-xl transition-all text-sm ${showEventForm ? 'btn-glass' : 'btn-gradient'}`}
                    >
                        {showEventForm ? '✕ Cancel' : '+ Create New Event'}
                    </button>
                </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 stagger">
                {[
                    { label: 'Total Revenue', value: `₹${totalRevenue}`, color: 'from-emerald-500/15 to-emerald-500/5', border: 'border-emerald-500/12', textColor: 'text-emerald-400', icon: '₹', iconBg: 'bg-emerald-500/12 text-emerald-400' },
                    { label: 'Paid Clients', value: paidClients, color: 'from-fuchsia-500/15 to-fuchsia-500/5', border: 'border-fuchsia-500/12', textColor: 'text-fuchsia-400', icon: '👤', iconBg: 'bg-fuchsia-500/12 text-fuchsia-400' },
                    { label: 'Pending Requests', value: pendingCount, color: 'from-amber-500/15 to-amber-500/5', border: 'border-amber-500/12', textColor: 'text-amber-400', icon: '⏳', iconBg: 'bg-amber-500/12 text-amber-400' },
                ].map((stat, i) => (
                    <div key={i} className={`glass-card p-6 flex items-center justify-between bg-gradient-to-br ${stat.color} border ${stat.border} animate-fade-in-up`} style={{ transform: 'none' }}>
                        <div>
                            <p className="text-white/35 text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</p>
                            <h3 className={`text-3xl font-black ${stat.textColor}`}>{stat.value}</h3>
                        </div>
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${stat.iconBg}`}>
                            {stat.icon}
                        </div>
                    </div>
                ))}
            </div>

            {/* Event Form */}
            {showEventForm && (
                <div className="glass-card p-8 mb-8 animate-slide-down" style={{ transform: 'none' }}>
                    <h2 className="text-xl font-bold mb-6 text-white">Create New Event</h2>
                    <form onSubmit={handleCreateEvent} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <input required type="text" placeholder="Event Title (e.g., Global Tech Summit 2026)" className="input-glass" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} />
                        <input required type="text" placeholder="Category (e.g., Tech, Music, Sports, Festival)" className="input-glass" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} />
                        <input required type="date" className="input-glass" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} />
                        <input required type="text" placeholder="Location (e.g., Convention Center, NYC)" className="input-glass" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} />
                        <input required type="number" placeholder="Total Seats (e.g., 250)" className="input-glass" value={formData.totalSeats} onChange={e => setFormData({ ...formData, totalSeats: e.target.value })} />
                        <input required type="number" placeholder="Ticket Price ₹ (0 for free)" className="input-glass" value={formData.ticketPrice} onChange={e => setFormData({ ...formData, ticketPrice: e.target.value })} />
                        <div className="md:col-span-2">
                            <input type="text" placeholder="Image URL (Leave blank for auto-generated category artwork ✨)" className="input-glass" value={formData.image} onChange={e => setFormData({ ...formData, image: e.target.value })} />
                        </div>
                        <textarea required placeholder="Describe what makes this event special, schedule details, and guest speakers..." className="input-glass md:col-span-2 h-32 resize-none" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
                        <button type="submit" className="md:col-span-2 btn-gradient py-3.5 rounded-xl text-base">Publish Event</button>
                    </form>
                </div>
            )}

            {/* Two-column layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Events */}
                <div className="flex flex-col">
                    <h2 className="text-xl font-bold mb-5 text-white flex items-center gap-3">
                        All Events
                        <span className="text-sm font-medium text-white/30 bg-white/[0.05] px-3 py-1 rounded-full">{events.length}</span>
                    </h2>
                    <div className="glass-card overflow-hidden" style={{ transform: 'none' }}>
                        <ul className="divide-y divide-white/[0.04] max-h-[600px] overflow-y-auto">
                            {events.length === 0 ? (
                                <li className="p-6 text-white/30 text-center">No events created yet.</li>
                            ) : events.map(event => (
                                <li key={event._id} className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-white/[0.02] transition">
                                    <div>
                                        <h4 className="font-bold text-white text-sm mb-1 leading-tight">{event.title}</h4>
                                        <div className="flex flex-wrap items-center gap-3 text-xs text-white/35">
                                            <span className="flex items-center gap-1.5 font-medium">
                                                <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-400"></span>
                                                {new Date(event.date).toLocaleDateString()}
                                            </span>
                                            <span className="flex items-center gap-1.5 font-medium">
                                                <span className={`w-1.5 h-1.5 rounded-full ${event.availableSeats > 0 ? 'bg-emerald-400' : 'bg-red-400'}`}></span>
                                                {event.availableSeats}/{event.totalSeats} seats
                                            </span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleDeleteEvent(event._id)}
                                        className="w-full sm:w-auto text-red-400/70 hover:text-white hover:bg-red-500/80 border border-red-500/20 hover:border-red-500/50 px-4 py-2 rounded-lg text-xs font-bold transition-all shrink-0"
                                    >
                                        Delete
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bookings */}
                <div className="flex flex-col">
                    <h2 className="text-xl font-bold mb-5 text-white flex items-center gap-3">
                        Booking Requests
                        <span className="text-sm font-medium text-amber-400/70 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/15">{bookings.length}</span>
                    </h2>
                    <div className="glass-card overflow-hidden" style={{ transform: 'none' }}>
                        <ul className="divide-y divide-white/[0.04] max-h-[600px] overflow-y-auto">
                            {bookings.length === 0 ? (
                                <li className="p-6 text-white/30 text-center">No bookings yet.</li>
                            ) : bookings.map(booking => (
                                <li
                                    key={booking._id}
                                    className={`p-6 hover:bg-white/[0.02] transition`}
                                    style={{
                                        borderLeftWidth: '3px',
                                        borderLeftColor: booking.status === 'pending' ? '#fbbf24' : booking.status === 'confirmed' ? '#34d399' : '#f87171'
                                    }}
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <h4 className="font-bold text-white text-sm leading-tight">{booking.eventId?.title || 'Deleted Event'}</h4>
                                        <div className="flex flex-col gap-1.5 items-end shrink-0 ml-4">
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

                                    {/* Booking details */}
                                    <div className="glass rounded-lg p-3 mb-3 text-xs space-y-1">
                                        <p className="text-white/40 flex items-center gap-2">
                                            <span className="font-bold w-14 text-white/25 uppercase text-[10px]">User:</span>
                                            <span className="font-semibold text-white/60">{booking.userId?.name}</span>
                                            <span className="text-white/25">({booking.userId?.email})</span>
                                        </p>
                                        <p className="text-white/40 flex items-center gap-2">
                                            <span className="font-bold w-14 text-white/25 uppercase text-[10px]">Amount:</span>
                                            <span className={`font-semibold ${booking.amount === 0 ? 'text-emerald-400' : 'text-white/60'}`}>
                                                {booking.amount === 0 ? 'Free' : `₹${booking.amount}`}
                                            </span>
                                        </p>
                                        <p className="text-white/40 flex items-center gap-2">
                                            <span className="font-bold w-14 text-white/25 uppercase text-[10px]">Date:</span>
                                            <span className="text-white/50">{new Date(booking.bookedAt).toLocaleString()}</span>
                                        </p>
                                        {booking.eventId && (
                                            <p className="text-white/40 flex items-center gap-2 mt-2 pt-2 border-t border-white/[0.06]">
                                                <span className="font-bold w-14 text-white/25 uppercase text-[10px]">Seats:</span>
                                                <span className={`font-bold ${booking.eventId.availableSeats > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                                    {booking.eventId.availableSeats}
                                                </span>
                                                <span className="text-white/25">remaining of {booking.eventId.totalSeats}</span>
                                            </p>
                                        )}
                                    </div>

                                    {/* Action buttons */}
                                    {booking.status === 'pending' && (
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            <button
                                                onClick={() => handleConfirmBooking(booking._id, 'paid')}
                                                className="flex-1 min-w-[110px] bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white border border-emerald-500/20 text-xs font-bold py-2.5 px-3 rounded-lg transition-all"
                                            >
                                                ✓ Approve as Paid
                                            </button>
                                            <button
                                                onClick={() => handleConfirmBooking(booking._id, 'not_paid')}
                                                className="flex-1 min-w-[110px] bg-white/[0.04] text-white/50 hover:bg-white/[0.1] hover:text-white border border-white/[0.08] text-xs font-bold py-2.5 px-3 rounded-lg transition-all"
                                            >
                                                ✓ Approve Undecided
                                            </button>
                                            <button
                                                onClick={() => handleCancelBooking(booking._id)}
                                                className="w-[80px] bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white border border-red-500/20 text-xs font-bold py-2.5 px-3 rounded-lg transition-all"
                                            >
                                                ✕ Reject
                                            </button>
                                        </div>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;