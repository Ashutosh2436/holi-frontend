import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X, ToggleLeft, ToggleRight } from 'lucide-react';
import API from '../../services/api';
import toast from 'react-hot-toast';

const EMPTY = { code: '', discountPercentage: '', expiryDate: '', isActive: true, minOrderAmount: '0' };

const AdminCoupons = () => {
    const [coupons, setCoupons] = useState([]);
    const [modal, setModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState(EMPTY);
    const [saving, setSaving] = useState(false);

    const load = () => API.get('/coupons').then(r => setCoupons(r.data));
    useEffect(() => { load(); }, []);

    const openAdd = () => { setEditing(null); setForm(EMPTY); setModal(true); };
    const openEdit = (c) => {
        setEditing(c._id);
        setForm({ code: c.code, discountPercentage: c.discountPercentage, expiryDate: c.expiryDate?.split('T')[0], isActive: c.isActive, minOrderAmount: c.minOrderAmount });
        setModal(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (editing) await API.put(`/coupons/${editing}`, form);
            else await API.post('/coupons', form);
            toast.success('Saved!');
            setModal(false);
            load();
        } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
        finally { setSaving(false); }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete coupon?')) return;
        await API.delete(`/coupons/${id}`);
        toast.success('Deleted!');
        load();
    };

    const toggleActive = async (c) => {
        await API.put(`/coupons/${c._id}`, { isActive: !c.isActive });
        load();
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white">{coupons.length} Coupons</h2>
                <button onClick={openAdd} className="btn-primary flex items-center gap-2 py-2 px-4 text-sm"><Plus size={16} /> Add Coupon</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {coupons.map(c => (
                    <div key={c._id} className="card p-5">
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <p className="font-bold text-yellow-400 text-lg">{c.code}</p>
                                <p className="text-white/60 text-sm">{c.discountPercentage}% off</p>
                            </div>
                            <div className="flex gap-1.5">
                                <button onClick={() => toggleActive(c)}>
                                    {c.isActive ? <ToggleRight size={18} className="text-green-400" /> : <ToggleLeft size={18} className="text-white/30" />}
                                </button>
                                <button onClick={() => openEdit(c)} className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400"><Edit size={13} /></button>
                                <button onClick={() => handleDelete(c._id)} className="p-1.5 rounded-lg bg-red-500/20 text-red-400"><Trash2 size={13} /></button>
                            </div>
                        </div>
                        <div className="text-xs text-white/40 space-y-1">
                            <p>Min order: ₹{c.minOrderAmount}</p>
                            <p>Expires: {new Date(c.expiryDate).toLocaleDateString()}</p>
                            <p>Used: {c.usedCount} times</p>
                        </div>
                        <div className={`mt-3 text-xs font-semibold ${c.isActive ? 'text-green-400' : 'text-red-400'}`}>
                            ● {c.isActive ? 'Active' : 'Inactive'}
                        </div>
                    </div>
                ))}
            </div>

            {modal && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur flex items-center justify-center z-50 p-4">
                    <div className="card p-6 w-full max-w-md">
                        <div className="flex justify-between mb-4">
                            <h3 className="font-bold text-white">{editing ? 'Edit' : 'Add'} Coupon</h3>
                            <button onClick={() => setModal(false)}><X size={20} className="text-white/50" /></button>
                        </div>
                        <form onSubmit={handleSave} className="space-y-4">
                            {[
                                { label: 'Code (e.g. HOLI20)', key: 'code', type: 'text' },
                                { label: 'Discount %', key: 'discountPercentage', type: 'number' },
                                { label: 'Min Order Amount (₹)', key: 'minOrderAmount', type: 'number' },
                                { label: 'Expiry Date', key: 'expiryDate', type: 'date' },
                            ].map(f => (
                                <div key={f.key}>
                                    <label className="text-white/60 text-sm mb-1 block">{f.label}</label>
                                    <input className="input-field text-sm" type={f.type} required
                                        value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} />
                                </div>
                            ))}
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input type="checkbox" checked={form.isActive} onChange={e => setForm(p => ({ ...p, isActive: e.target.checked }))} className="w-5 h-5 accent-pink-500" />
                                <span className="text-white/70 text-sm">Active</span>
                            </label>
                            <div className="flex gap-3">
                                <button type="submit" disabled={saving} className="btn-primary flex-1 py-2">{saving ? '...' : 'Save'}</button>
                                <button type="button" onClick={() => setModal(false)} className="btn-secondary flex-1 py-2">Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminCoupons;
