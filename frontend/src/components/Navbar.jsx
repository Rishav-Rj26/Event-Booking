import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaTicketAlt, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleLogout = () => {
        logout();
        setMobileOpen(false);
        navigate('/login');
    };

    const closeMenu = () => setMobileOpen(false);

    return (
        <nav className="sticky top-0 z-50 glass-strong border-b border-white/[0.06]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Brand */}
                    <Link to="/" className="flex items-center gap-2.5 group" onClick={closeMenu}>
                        <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-gradient-to-br from-fuchsia-500 to-purple-600 shadow-lg shadow-fuchsia-500/25 group-hover:shadow-fuchsia-500/40 transition-shadow">
                            <FaTicketAlt className="text-white text-sm" />
                        </div>
                        <span className="text-xl font-extrabold tracking-tight text-white">
                            Event<span className="gradient-text">Booker</span>
                        </span>
                    </Link>

                    {/* Desktop nav */}
                    <div className="hidden md:flex items-center gap-1">
                        <Link to="/" className="relative px-4 py-2 text-sm font-medium text-white/60 hover:text-white transition-colors group">
                            Events
                            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-fuchsia-400 to-purple-500 rounded-full group-hover:w-3/4 transition-all duration-300"></span>
                        </Link>
                        {user ? (
                            <>
                                <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="relative px-4 py-2 text-sm font-medium text-white/60 hover:text-white transition-colors group">
                                    Dashboard
                                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-fuchsia-400 to-purple-500 rounded-full group-hover:w-3/4 transition-all duration-300"></span>
                                </Link>
                                <div className="w-px h-6 bg-white/10 mx-2"></div>
                                <button onClick={handleLogout} className="btn-glass text-sm py-2 px-4 rounded-lg">
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="relative px-4 py-2 text-sm font-medium text-white/60 hover:text-white transition-colors group">
                                    Login
                                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-fuchsia-400 to-purple-500 rounded-full group-hover:w-3/4 transition-all duration-300"></span>
                                </Link>
                                <Link to="/register" className="btn-gradient text-sm py-2 px-5 rounded-lg ml-2">
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile toggle */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden text-white/70 hover:text-white p-2 transition-colors"
                    >
                        {mobileOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
                    </button>
                </div>

                {/* Mobile menu */}
                {mobileOpen && (
                    <div className="md:hidden pb-6 pt-2 border-t border-white/[0.06] animate-slide-down">
                        <div className="flex flex-col gap-1">
                            <Link to="/" onClick={closeMenu} className="px-4 py-3 text-white/70 hover:text-white hover:bg-white/[0.04] rounded-lg transition-colors font-medium">
                                Events
                            </Link>
                            {user ? (
                                <>
                                    <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} onClick={closeMenu} className="px-4 py-3 text-white/70 hover:text-white hover:bg-white/[0.04] rounded-lg transition-colors font-medium">
                                        Dashboard
                                    </Link>
                                    <button onClick={handleLogout} className="mt-2 mx-4 btn-glass text-sm py-2.5 rounded-lg text-center">
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" onClick={closeMenu} className="px-4 py-3 text-white/70 hover:text-white hover:bg-white/[0.04] rounded-lg transition-colors font-medium">
                                        Login
                                    </Link>
                                    <Link to="/register" onClick={closeMenu} className="mt-2 mx-4 btn-gradient text-sm py-2.5 rounded-lg text-center block">
                                        Sign Up
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;