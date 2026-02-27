import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, User, Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { itemCount } = useCart();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    const handleLogout = () => { logout(); navigate('/'); setProfileOpen(false); };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-xl border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <span className="text-2xl">🎨</span>
                    <span className="font-bold text-xl bg-gradient-to-r from-pink-400 via-yellow-400 to-blue-400 bg-clip-text text-transparent">
                        HoliFest
                    </span>
                </Link>

                {/* Desktop nav links */}
                <div className="hidden md:flex items-center gap-6 text-white/80 text-sm font-medium">
                    <Link to="/" className="hover:text-pink-400 transition-colors">Home</Link>
                    <Link to="/products" className="hover:text-pink-400 transition-colors">Products</Link>
                    {user?.role === 'ADMIN' && (
                        <Link to="/admin" className="hover:text-yellow-400 text-yellow-300 transition-colors">Admin Panel</Link>
                    )}
                </div>

                {/* Icons */}
                <div className="flex items-center gap-3">
                    <Link to="/wishlist" className="p-2 rounded-xl hover:bg-white/10 text-white/70 hover:text-pink-400 transition-all hidden md:block">
                        <Heart size={20} />
                    </Link>
                    <Link to="/cart" className="relative p-2 rounded-xl hover:bg-white/10 text-white/70 hover:text-yellow-400 transition-all">
                        <ShoppingCart size={20} />
                        {itemCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-gradient-to-r from-pink-500 to-yellow-400 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                                {itemCount}
                            </span>
                        )}
                    </Link>

                    {user ? (
                        <div className="relative">
                            <button onClick={() => setProfileOpen(!profileOpen)}
                                className="flex items-center gap-2 p-2 rounded-xl hover:bg-white/10 text-white/70 hover:text-white transition-all">
                                <div className="w-7 h-7 rounded-full bg-gradient-to-r from-pink-500 to-yellow-400 flex items-center justify-center text-xs font-bold text-white">
                                    {user.name?.charAt(0).toUpperCase()}
                                </div>
                                <span className="hidden md:block text-sm">{user.name}</span>
                            </button>
                            {profileOpen && (
                                <div className="absolute right-0 mt-2 w-48 bg-gray-900 rounded-2xl border border-white/10 shadow-2xl py-2 z-50">
                                    <Link to="/dashboard" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-4 py-2 hover:bg-white/10 text-sm transition-colors">
                                        <LayoutDashboard size={16} /> Dashboard
                                    </Link>
                                    {user.role === 'ADMIN' && (
                                        <Link to="/admin" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-4 py-2 hover:bg-white/10 text-sm text-yellow-400 transition-colors">
                                            <LayoutDashboard size={16} /> Admin Panel
                                        </Link>
                                    )}
                                    <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2 hover:bg-white/10 text-sm text-red-400 transition-colors">
                                        <LogOut size={16} /> Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <Link to="/login" className="btn-primary text-sm py-2 px-4 hidden md:block">
                            Login
                        </Link>
                    )}

                    <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 rounded-xl hover:bg-white/10 text-white/70">
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {menuOpen && (
                <div className="md:hidden border-t border-white/10 bg-black/60 backdrop-blur-xl px-4 py-4 space-y-3">
                    <Link to="/" onClick={() => setMenuOpen(false)} className="block text-white/80 hover:text-pink-400 py-2">Home</Link>
                    <Link to="/products" onClick={() => setMenuOpen(false)} className="block text-white/80 hover:text-pink-400 py-2">Products</Link>
                    <Link to="/wishlist" onClick={() => setMenuOpen(false)} className="block text-white/80 hover:text-pink-400 py-2">Wishlist</Link>
                    {!user && <Link to="/login" onClick={() => setMenuOpen(false)} className="btn-primary inline-block text-sm">Login</Link>}
                    {user && <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="block text-white/80 hover:text-pink-400 py-2">Dashboard</Link>}
                    {user && <button onClick={handleLogout} className="text-red-400 py-2">Logout</button>}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
