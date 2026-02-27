import { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, Tag, ShoppingBag, Ticket, Users, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const NAV_ITEMS = [
    { path: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/admin/products', label: 'Products', icon: Package },
    { path: '/admin/categories', label: 'Categories', icon: Tag },
    { path: '/admin/orders', label: 'Orders', icon: ShoppingBag },
    { path: '/admin/coupons', label: 'Coupons', icon: Ticket },
    { path: '/admin/users', label: 'Users', icon: Users },
];

const AdminLayout = () => {
    const location = useLocation();
    const { logout } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleLogout = () => { logout(); navigate('/'); };

    const Sidebar = () => (
        <div className="flex flex-col h-full">
            <div className="p-6 border-b border-white/10">
                <div className="flex items-center gap-2">
                    <span className="text-2xl">🎨</span>
                    <div>
                        <p className="font-bold text-white">HoliFest</p>
                        <p className="text-xs text-yellow-400">Admin Panel</p>
                    </div>
                </div>
            </div>
            <nav className="flex-1 p-4 space-y-1">
                {NAV_ITEMS.map(item => {
                    const Icon = item.icon;
                    const active = location.pathname === item.path;
                    return (
                        <Link key={item.path} to={item.path} onClick={() => setSidebarOpen(false)}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${active ? 'bg-gradient-to-r from-pink-500/30 to-yellow-400/20 text-white border border-pink-400/30' : 'text-white/60 hover:bg-white/10 hover:text-white'}`}>
                            <Icon size={18} />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>
            <div className="p-4 border-t border-white/10">
                <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition-all w-full">
                    <LogOut size={18} /> Logout
                </button>
                <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-white/50 hover:bg-white/10 transition-all mt-1">
                    ← Back to Store
                </Link>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#0a0a1a] flex text-white">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-64 bg-black/30 border-r border-white/10 fixed h-full z-20">
                <Sidebar />
            </aside>

            {/* Mobile sidebar overlay */}
            {sidebarOpen && (
                <div className="lg:hidden fixed inset-0 z-50 flex">
                    <div className="w-64 bg-gray-950 border-r border-white/10"><Sidebar /></div>
                    <div className="flex-1 bg-black/60" onClick={() => setSidebarOpen(false)} />
                </div>
            )}

            {/* Main */}
            <div className="flex-1 lg:ml-64">
                <header className="sticky top-0 z-10 bg-black/40 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex items-center justify-between">
                    <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-xl hover:bg-white/10 transition-all">
                        <Menu size={20} />
                    </button>
                    <h1 className="font-bold text-white">{NAV_ITEMS.find(n => n.path === location.pathname)?.label || 'Admin Panel'}</h1>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-yellow-400 flex items-center justify-center text-xs font-bold">A</div>
                </header>
                <main className="p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
