import { useState, useEffect } from 'react';
import { Package, User, Edit3, Save } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useAuth } from '../../context/AuthContext';
import API from '../../services/api';
import toast from 'react-hot-toast';

const STATUS_COLORS = { Pending: 'text-yellow-400', Processing: 'text-blue-400', Shipped: 'text-purple-400', Delivered: 'text-green-400', Cancelled: 'text-red-400' };

const DashboardPage = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState('orders');
    const [profile, setProfile] = useState({ name: user?.name || '', phone: '', address: '', password: '' });
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        API.get('/orders/my').then(r => setOrders(r.data)).finally(() => setLoading(false));
    }, []);

    const handleSaveProfile = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await API.put('/auth/profile', profile);
            toast.success('Profile updated!');
        } catch (err) { toast.error('Update failed'); }
        finally { setSaving(false); }
    };

    return (
        <div className="min-h-screen bg-[#0a0a1a] text-white">
            <Navbar />
            <div className="max-w-5xl mx-auto px-4 pt-28 pb-16">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-pink-500 to-yellow-400 flex items-center justify-center text-2xl font-black">
                        {user?.name?.charAt(0)}
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-white">Hey, {user?.name}! 👋</h1>
                        <p className="text-white/50 text-sm">{user?.email}</p>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 mb-8">
                    {[{ id: 'orders', label: '📦 My Orders', icon: Package }, { id: 'profile', label: '👤 Profile', icon: User }].map(t => (
                        <button key={t.id} onClick={() => setTab(t.id)}
                            className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all ${tab === t.id ? 'bg-gradient-to-r from-pink-500 to-yellow-400 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}>
                            {t.label}
                        </button>
                    ))}
                </div>

                {tab === 'orders' && (
                    <div>
                        {loading ? (
                            <div className="space-y-4">{[...Array(3)].map((_, i) => <div key={i} className="card h-20 animate-pulse" />)}</div>
                        ) : orders.length === 0 ? (
                            <div className="card p-12 text-center">
                                <div className="text-6xl mb-4">📦</div>
                                <p className="text-white/50">No orders yet! Start shopping 🎨</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {orders.map(order => (
                                    <div key={order._id} className="card p-5">
                                        <div className="flex items-start justify-between mb-3">
                                            <div>
                                                <p className="text-white/40 text-xs">Order #{order._id.slice(-8).toUpperCase()}</p>
                                                <p className="text-white font-semibold mt-0.5">{order.items.length} item(s) · ₹{order.totalAmount.toFixed(0)}</p>
                                            </div>
                                            <span className={`text-sm font-bold px-3 py-1 rounded-full bg-white/5 ${STATUS_COLORS[order.status]}`}>
                                                {order.status}
                                            </span>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {order.items.map((item, i) => (
                                                <span key={i} className="text-xs bg-white/10 rounded-lg px-2 py-1 text-white/60">{item.name} × {item.quantity}</span>
                                            ))}
                                        </div>
                                        <div className="flex justify-between items-center mt-3 pt-3 border-t border-white/10">
                                            <span className="text-white/40 text-xs">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                                            <span className="text-white/40 text-xs">{order.paymentMethod}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {tab === 'profile' && (
                    <div className="card p-6 max-w-lg">
                        <h2 className="font-bold text-white mb-5 flex items-center gap-2"><Edit3 size={16} /> Edit Profile</h2>
                        <form onSubmit={handleSaveProfile} className="space-y-4">
                            {[
                                { label: 'Full Name', key: 'name', type: 'text' },
                                { label: 'Phone', key: 'phone', type: 'tel' },
                                { label: 'Address', key: 'address', type: 'text' },
                                { label: 'New Password (optional)', key: 'password', type: 'password' },
                            ].map(f => (
                                <div key={f.key}>
                                    <label className="text-white/60 text-sm mb-1 block">{f.label}</label>
                                    <input className="input-field" type={f.type}
                                        value={profile[f.key]} onChange={e => setProfile(p => ({ ...p, [f.key]: e.target.value }))} />
                                </div>
                            ))}
                            <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2">
                                <Save size={16} /> {saving ? 'Saving...' : 'Save Changes'}
                            </button>
                        </form>
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default DashboardPage;
