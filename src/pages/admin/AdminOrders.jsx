import { useState, useEffect } from 'react';
import { Filter } from 'lucide-react';
import API from '../../services/api';
import toast from 'react-hot-toast';

const STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
const STATUS_COLORS = { Pending: 'text-yellow-400', Processing: 'text-blue-400', Shipped: 'text-purple-400', Delivered: 'text-green-400', Cancelled: 'text-red-400' };

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState('');

    const load = () => {
        setLoading(true);
        const params = filterStatus ? `?status=${filterStatus}` : '';
        API.get(`/orders${params}`).then(r => { setOrders(r.data.orders); setTotal(r.data.total); }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, [filterStatus]);

    const updateStatus = async (id, status) => {
        try { await API.patch(`/orders/${id}/status`, { status }); toast.success('Status updated!'); load(); }
        catch { toast.error('Error'); }
    };

    return (
        <div>
            <div className="flex items-center gap-4 mb-6">
                <h2 className="text-xl font-bold text-white flex-1">{total} Orders</h2>
                <div className="flex items-center gap-2">
                    <Filter size={16} className="text-white/50" />
                    <select className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-pink-400"
                        value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
                        <option value="">All Status</option>
                        {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>
            </div>
            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="border-b border-white/10">
                            <tr className="text-white/50">
                                {['Order ID', 'Customer', 'Items', 'Amount', 'Payment', 'Status', 'Update'].map(h => (
                                    <th key={h} className="text-left p-4 font-medium">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                [...Array(5)].map((_, i) => <tr key={i}><td colSpan={7} className="p-4"><div className="h-8 animate-pulse bg-white/5 rounded" /></td></tr>)
                            ) : orders.map(order => (
                                <tr key={order._id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                    <td className="p-4 text-white/50 text-xs font-mono">#{order._id.slice(-8).toUpperCase()}</td>
                                    <td className="p-4">
                                        <p className="text-white">{order.user?.name}</p>
                                        <p className="text-white/40 text-xs">{order.user?.email}</p>
                                    </td>
                                    <td className="p-4 text-white/60">{order.items.length} items</td>
                                    <td className="p-4 text-white font-semibold">₹{order.totalAmount.toFixed(0)}</td>
                                    <td className="p-4 text-white/60">{order.paymentMethod}</td>
                                    <td className="p-4"><span className={`font-semibold ${STATUS_COLORS[order.status]}`}>{order.status}</span></td>
                                    <td className="p-4">
                                        <select className="bg-white/5 border border-white/10 rounded-lg px-2 py-1.5 text-xs text-white focus:outline-none focus:border-pink-400"
                                            value={order.status} onChange={e => updateStatus(order._id, e.target.value)}>
                                            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminOrders;
