import { useState, useEffect } from 'react';
import { Package, ShoppingBag, DollarSign, Users, AlertTriangle, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import API from '../../services/api';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const STATUS_COLORS = { Pending: '#FFD700', Processing: '#00BFFF', Shipped: '#9B59B6', Delivered: '#39FF14', Cancelled: '#FF4757' };

const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className={`card p-5 border-l-4`} style={{ borderLeftColor: color }}>
        <div className="flex items-center justify-between">
            <div>
                <p className="text-white/50 text-sm">{label}</p>
                <p className="text-3xl font-black text-white mt-1">{value}</p>
            </div>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${color}20` }}>
                <Icon size={24} style={{ color }} />
            </div>
        </div>
    </div>
);

const AdminDashboard = () => {
    const [data, setData] = useState(null);
    const [productCount, setProductCount] = useState(0);
    const [userCount, setUserCount] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            API.get('/orders/analytics'),
            API.get('/products/admin/all'),
            API.get('/users/count'),
        ]).then(([analytics, products, users]) => {
            setData(analytics.data);
            setProductCount(products.data.length);
            setUserCount(users.data.count);
        }).finally(() => setLoading(false));
    }, []);

    const chartData = data?.monthlySales.map(s => ({
        month: MONTH_NAMES[s._id.month - 1],
        revenue: s.revenue,
        orders: s.orders,
    })) || [];

    if (loading) return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => <div key={i} className="card h-28 animate-pulse" />)}
        </div>
    );

    return (
        <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon={Package} label="Total Products" value={productCount} color="#FF69B4" />
                <StatCard icon={ShoppingBag} label="Total Orders" value={data?.totalOrders || 0} color="#FFD700" />
                <StatCard icon={DollarSign} label="Revenue" value={`₹${((data?.totalRevenue || 0) / 1000).toFixed(1)}K`} color="#39FF14" />
                <StatCard icon={Users} label="Total Users" value={userCount} color="#00BFFF" />
            </div>

            {/* Sales Chart */}
            <div className="card p-6">
                <h2 className="font-bold text-white mb-4 flex items-center gap-2"><TrendingUp size={18} className="text-pink-400" /> Monthly Sales</h2>
                {chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={250}>
                        <AreaChart data={chartData}>
                            <defs>
                                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#FF69B4" stopOpacity={0.4} />
                                    <stop offset="95%" stopColor="#FF69B4" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                            <XAxis dataKey="month" stroke="rgba(255,255,255,0.4)" tick={{ fontSize: 12 }} />
                            <YAxis stroke="rgba(255,255,255,0.4)" tick={{ fontSize: 12 }} />
                            <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }} />
                            <Area type="monotone" dataKey="revenue" stroke="#FF69B4" strokeWidth={2} fill="url(#colorRevenue)" />
                        </AreaChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="h-40 flex items-center justify-center text-white/30">No sales data yet</div>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Low Stock */}
                <div className="card p-5">
                    <h2 className="font-bold text-white mb-4 flex items-center gap-2"><AlertTriangle size={18} className="text-orange-400" /> Low Stock Alerts</h2>
                    {(!data?.lowStock || data.lowStock.length === 0) ? (
                        <p className="text-white/40 text-sm">All products are well stocked! ✅</p>
                    ) : (
                        <div className="space-y-2">
                            {data.lowStock.map(p => (
                                <div key={p._id} className="flex items-center justify-between p-3 rounded-xl bg-orange-500/10 border border-orange-500/20">
                                    <span className="text-white text-sm">{p.name}</span>
                                    <span className="text-orange-400 font-bold text-sm">{p.stock} left</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Recent Orders */}
                <div className="card p-5">
                    <h2 className="font-bold text-white mb-4">📋 Recent Orders</h2>
                    {(!data?.recentOrders || data.recentOrders.length === 0) ? (
                        <p className="text-white/40 text-sm">No orders yet</p>
                    ) : (
                        <div className="space-y-2 overflow-y-auto max-h-64">
                            {data.recentOrders.map(o => (
                                <div key={o._id} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                                    <div>
                                        <p className="text-white text-sm font-medium">{o.user?.name}</p>
                                        <p className="text-white/40 text-xs">₹{o.totalAmount.toFixed(0)}</p>
                                    </div>
                                    <span className="text-xs font-semibold px-2 py-1 rounded-full" style={{ color: STATUS_COLORS[o.status], background: `${STATUS_COLORS[o.status]}20` }}>
                                        {o.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
