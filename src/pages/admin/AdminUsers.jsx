import { useState, useEffect } from 'react';
import { UserX, UserCheck } from 'lucide-react';
import API from '../../services/api';
import toast from 'react-hot-toast';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const load = () => API.get('/users').then(r => setUsers(r.data)).finally(() => setLoading(false));
    useEffect(() => { load(); }, []);

    const toggleBlock = async (user) => {
        try {
            await API.patch(`/users/${user._id}/toggle-block`);
            toast.success(`User ${user.isBlocked ? 'unblocked' : 'blocked'}!`);
            load();
        } catch { toast.error('Error'); }
    };

    return (
        <div>
            <div className="mb-6"><h2 className="text-xl font-bold text-white">{users.length} Users</h2></div>
            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="border-b border-white/10">
                            <tr className="text-white/50">
                                {['Name', 'Email', 'Joined', 'Status', 'Action'].map(h => (
                                    <th key={h} className="text-left p-4 font-medium">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                [...Array(5)].map((_, i) => <tr key={i}><td colSpan={5} className="p-4"><div className="h-8 animate-pulse bg-white/5 rounded" /></td></tr>)
                            ) : users.map(user => (
                                <tr key={user._id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-yellow-400 flex items-center justify-center text-xs font-bold text-white">
                                                {user.name?.charAt(0).toUpperCase()}
                                            </div>
                                            <span className="text-white font-medium">{user.name}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-white/60">{user.email}</td>
                                    <td className="p-4 text-white/40 text-xs">{new Date(user.createdAt).toLocaleDateString()}</td>
                                    <td className="p-4">
                                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${user.isBlocked ? 'text-red-400 bg-red-500/10' : 'text-green-400 bg-green-500/10'}`}>
                                            {user.isBlocked ? 'Blocked' : 'Active'}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <button onClick={() => toggleBlock(user)}
                                            className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all ${user.isBlocked ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30' : 'bg-red-500/20 text-red-400 hover:bg-red-500/30'}`}>
                                            {user.isBlocked ? <><UserCheck size={13} /> Unblock</> : <><UserX size={13} /> Block</>}
                                        </button>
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

export default AdminUsers;
