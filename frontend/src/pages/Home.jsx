import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/axios';
import { FaCalendarAlt, FaMapMarkerAlt, FaSearch, FaRegClock, FaTicketAlt, FaShieldAlt, FaArrowRight } from 'react-icons/fa';
import { getCategoryArtwork, handleImageError } from '../utils/categoryArtwork';

const Home = () => {
    const [events, setEvents] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchEvents = useCallback(async () => {
        try {
            const { data } = await api.get(`/events?search=${search}`);
            setEvents(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching events:', error);
        } finally {
            setLoading(false);
        }
    }, [search]);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            fetchEvents();
        }, 400);
        return () => clearTimeout(timeoutId);
    }, [fetchEvents]);

    return (
        <div className="flex flex-col min-h-screen -mt-8">
            {/* ===== HERO SECTION ===== */}
            <div className="relative rounded-3xl overflow-hidden mb-16 animate-fade-in-up" style={{ marginTop: '0.5rem' }}>
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-950/80 via-[#0d0d0f] to-purple-950/50"></div>
                <div className="absolute inset-0 opacity-25 bg-[url('https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=3000&auto=format&fit=crop')] bg-cover bg-center mix-blend-luminosity"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0f] via-transparent to-transparent"></div>

                {/* Floating orbs */}
                <div className="absolute top-20 left-[10%] w-72 h-72 bg-fuchsia-500/15 rounded-full blur-3xl animate-float"></div>
                <div className="absolute bottom-10 right-[15%] w-56 h-56 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

                <div className="relative p-10 md:p-20 text-center flex flex-col items-center z-10">
                    <span className="inline-flex items-center gap-2 glass px-5 py-2 rounded-full text-xs font-bold tracking-widest uppercase mb-8 text-white/70">
                        <span className="w-2 h-2 rounded-full bg-fuchsia-400 animate-pulse"></span>
                        Welcome to EventBooker
                    </span>

                    <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight text-white">
                        Find Your Next <br />
                        <span className="gradient-text">Unforgettable</span> Experience
                    </h1>

                    <p className="text-white/40 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                        Discover the best tech conferences, late-night music festivals, and hands-on workshops happening directly in your area.
                    </p>

                    {/* Search */}
                    <div className="w-full max-w-2xl mx-auto relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-fuchsia-500/20 via-purple-500/15 to-fuchsia-500/20 rounded-2xl blur-lg opacity-0 group-focus-within:opacity-100 transition-opacity duration-500"></div>
                        <div className="relative flex items-center">
                            <FaSearch className="absolute left-5 text-white/30 text-lg group-focus-within:text-fuchsia-400 transition-colors" />
                            <input
                                type="text"
                                placeholder="Search concerts, tech conferences, sports, festivals..."
                                className="w-full pl-14 pr-6 py-5 rounded-xl text-lg glass-strong text-white placeholder-white/40 focus:outline-none focus:border-fuchsia-500/50 transition-all font-medium border border-white/[0.08]"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* ===== FEATURES ROW ===== */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 stagger">
                {[
                    { icon: <FaRegClock />, title: 'Fast Booking', desc: 'Secure your tickets instantly with our streamlined booking infrastructure built for speed.' },
                    { icon: <FaTicketAlt />, title: 'Seamless Access', desc: 'Download tickets instantly or manage them right from your personal dashboard with ease.' },
                    { icon: <FaShieldAlt />, title: 'Secure Platform', desc: 'All transactions and registrations are protected by cutting-edge security and 2FA OTP tech.' },
                ].map((feat, i) => (
                    <div key={i} className="glass-card p-8 flex flex-col items-center text-center animate-fade-in-up">
                        <div className="w-14 h-14 rounded-xl flex items-center justify-center text-xl mb-5 bg-gradient-to-br from-fuchsia-500 to-purple-600 text-white shadow-lg shadow-fuchsia-500/20">
                            {feat.icon}
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2">{feat.title}</h3>
                        <p className="text-white/40 text-sm leading-relaxed">{feat.desc}</p>
                    </div>
                ))}
            </div>

            {/* ===== EVENTS HEADER ===== */}
            <div className="flex items-center justify-between mb-8 px-1">
                <h2 className="text-2xl md:text-3xl font-extrabold text-white flex items-center gap-3">
                    Upcoming Events
                    <span className="text-sm font-medium text-white/30 bg-white/[0.05] px-3 py-1 rounded-full">{events.length}</span>
                </h2>
            </div>

            {/* ===== EVENTS GRID ===== */}
            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="glass-card overflow-hidden">
                            <div className="h-48 shimmer"></div>
                            <div className="p-6 space-y-3">
                                <div className="h-4 shimmer w-1/3 rounded"></div>
                                <div className="h-6 shimmer w-3/4 rounded"></div>
                                <div className="h-4 shimmer w-1/2 rounded"></div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : events.length === 0 ? (
                <div className="text-center py-20 animate-fade-in">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full glass flex items-center justify-center">
                        <FaTicketAlt className="text-white/20 text-3xl" />
                    </div>
                    <p className="text-xl text-white/40 font-medium">No events found matching your search.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger">
                    {events.map(event => (
                        <div key={event._id} className="glass-card overflow-hidden flex flex-col animate-fade-in-up group">
                            {/* Image */}
                            <div className="h-48 overflow-hidden relative bg-surface-800">
                                <img 
                                    src={event.image || getCategoryArtwork(event.category)} 
                                    alt={event.title} 
                                    onError={(e) => handleImageError(e, event.category)}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0f] via-transparent to-transparent opacity-60"></div>
                                {/* Price badge */}
                                <div className="absolute top-4 right-4 glass px-3 py-1.5 rounded-full text-xs font-bold">
                                    {event.ticketPrice === 0 ? <span className="text-emerald-400">FREE</span> : <span className="text-white">₹{event.ticketPrice}</span>}
                                </div>
                            </div>

                            <div className="p-6 flex-grow flex flex-col">
                                <div className="text-[10px] font-bold text-fuchsia-400 uppercase tracking-widest mb-2">{event.category}</div>
                                <h2 className="text-lg font-bold text-white mb-3 leading-snug">{event.title}</h2>
                                <div className="flex flex-col gap-2 mb-4 text-sm">
                                    <div className="flex items-center gap-2 text-white/40">
                                        <FaCalendarAlt className="text-fuchsia-400/50 text-xs" />
                                        <span>{new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-white/40">
                                        <FaMapMarkerAlt className="text-fuchsia-400/50 text-xs" />
                                        <span>{event.location}</span>
                                    </div>
                                </div>

                                <div className="mt-auto">
                                    {/* Seats bar */}
                                    <div className="w-full bg-white/[0.06] rounded-full h-1.5 mb-2 overflow-hidden">
                                        <div
                                            className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 to-purple-500 transition-all duration-700"
                                            style={{ width: `${(event.availableSeats / event.totalSeats) * 100}%` }}
                                        ></div>
                                    </div>
                                    <p className="text-[11px] text-white/30 mb-4">{event.availableSeats} of {event.totalSeats} seats remaining</p>

                                    <Link to={`/events/${event._id}`} className="flex items-center justify-center gap-2 w-full text-center glass hover:bg-white/[0.08] text-white/70 hover:text-white font-semibold py-2.5 rounded-lg transition-all text-sm group/btn">
                                        View Details
                                        <FaArrowRight className="text-xs opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* ===== FOOTER ===== */}
            <footer className="mt-auto pt-20 pb-10 text-center animate-fade-in">
                <div className="flex justify-center items-center gap-2.5 mb-4">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-gradient-to-br from-fuchsia-500 to-purple-600 shadow-lg shadow-fuchsia-500/20">
                        <FaTicketAlt className="text-white text-sm" />
                    </div>
                    <span className="text-xl font-extrabold text-white tracking-tight">
                        Event<span className="gradient-text">Booker</span>
                    </span>
                </div>
                <p className="text-white/25 text-sm mb-6 max-w-md mx-auto leading-relaxed">
                    The simplest, most dynamic way to manage, discover, and host world-class events in your local city.
                </p>
                <div className="text-[11px] text-white/15 font-medium uppercase tracking-widest">
                    &copy; {new Date().getFullYear()} EventBooker Platform. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default Home;