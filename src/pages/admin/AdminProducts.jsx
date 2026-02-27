import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X, Search, ToggleLeft, ToggleRight } from 'lucide-react';
import API from '../../services/api';
import toast from 'react-hot-toast';

const EMPTY = { name: '', description: '', price: '', discount: '0', stock: '', category: '', ingredients: '', isActive: true };

const AdminProducts = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState(EMPTY);
    const [search, setSearch] = useState('');
    const [saving, setSaving] = useState(false);

    const load = () => {
        Promise.all([API.get('/products/admin/all'), API.get('/categories')])
            .then(([p, c]) => { setProducts(p.data); setCategories(c.data); })
            .finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const openAdd = () => { setEditing(null); setForm(EMPTY); setModal(true); };
    const openEdit = (p) => {
        setEditing(p._id);
        setForm({
            name: p.name, description: p.description, price: p.price, discount: p.discount,
            stock: p.stock, category: p.category?._id || '', ingredients: p.ingredients || '', isActive: p.isActive
        });
        setModal(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (editing) await API.put(`/products/${editing}`, form);
            else await API.post('/products', form);
            toast.success(editing ? 'Product updated!' : 'Product added!');
            setModal(false);
            load();
        } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
        finally { setSaving(false); }
    };

    const handleDelete = async (id, name) => {
        if (!confirm(`Delete "${name}"?`)) return;
        try { await API.delete(`/products/${id}`); toast.success('Deleted!'); load(); }
        catch (err) { toast.error('Delete failed'); }
    };

    const toggleActive = async (p) => {
        try { await API.put(`/products/${p._id}`, { isActive: !p.isActive }); load(); }
        catch { toast.error('Error'); }
    };

    const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">{products.length} Products</h2>
                <button onClick={openAdd} className="btn-primary flex items-center gap-2 py-2 px-4 text-sm"><Plus size={16} /> Add Product</button>
            </div>

            {/* Search */}
            <div className="relative mb-4">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                <input className="input-field pl-9 text-sm" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>

            {/* Table */}
            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="border-b border-white/10">
                            <tr className="text-white/50">
                                {['Name', 'Category', 'Price', 'Stock', 'Active', 'Actions'].map(h => (
                                    <th key={h} className="text-left p-4 font-medium">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                [...Array(5)].map((_, i) => (
                                    <tr key={i}><td colSpan={6} className="p-4"><div className="h-8 animate-pulse bg-white/5 rounded" /></td></tr>
                                ))
                            ) : filtered.map(p => (
                                <tr key={p._id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                    <td className="p-4 text-white font-medium max-w-[200px] truncate">{p.name}</td>
                                    <td className="p-4 text-white/60">{p.category?.name}</td>
                                    <td className="p-4">
                                        <span className="text-white">₹{p.price}</span>
                                        {p.discount > 0 && <span className="ml-2 text-xs text-red-400">-{p.discount}%</span>}
                                    </td>
                                    <td className="p-4">
                                        <span className={p.stock <= 5 ? 'text-orange-400 font-bold' : 'text-white/60'}>{p.stock}</span>
                                    </td>
                                    <td className="p-4">
                                        <button onClick={() => toggleActive(p)} className="flex items-center gap-1">
                                            {p.isActive ? <ToggleRight size={20} className="text-green-400" /> : <ToggleLeft size={20} className="text-white/30" />}
                                        </button>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex gap-2">
                                            <button onClick={() => openEdit(p)} className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-all"><Edit size={14} /></button>
                                            <button onClick={() => handleDelete(p._id, p.name)} className="p-1.5 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all"><Trash2 size={14} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            {modal && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur flex items-center justify-center z-50 p-4">
                    <div className="card p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-5">
                            <h3 className="font-bold text-white">{editing ? 'Edit' : 'Add'} Product</h3>
                            <button onClick={() => setModal(false)}><X size={20} className="text-white/50" /></button>
                        </div>
                        <form onSubmit={handleSave} className="space-y-4">
                            {[
                                { label: 'Name', key: 'name', type: 'text', required: true },
                                { label: 'Price (₹)', key: 'price', type: 'number', required: true },
                                { label: 'Discount (%)', key: 'discount', type: 'number' },
                                { label: 'Stock', key: 'stock', type: 'number', required: true },
                                { label: 'Ingredients (for gulal)', key: 'ingredients', type: 'text' },
                            ].map(f => (
                                <div key={f.key}>
                                    <label className="text-white/60 text-sm mb-1 block">{f.label}</label>
                                    <input className="input-field text-sm" type={f.type} required={f.required}
                                        value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} />
                                </div>
                            ))}
                            <div>
                                <label className="text-white/60 text-sm mb-1 block">Category</label>
                                <select className="input-field text-sm" required value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                                    <option value="">Select category</option>
                                    {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="text-white/60 text-sm mb-1 block">Description</label>
                                <textarea className="input-field h-20 resize-none text-sm" required
                                    value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
                            </div>
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input type="checkbox" checked={form.isActive} onChange={e => setForm(p => ({ ...p, isActive: e.target.checked }))} className="w-5 h-5 accent-pink-500" />
                                <span className="text-white/70 text-sm">Active (visible to customers)</span>
                            </label>
                            <div className="flex gap-3 pt-2">
                                <button type="submit" disabled={saving} className="btn-primary flex-1 py-2">{saving ? 'Saving...' : 'Save'}</button>
                                <button type="button" onClick={() => setModal(false)} className="btn-secondary flex-1 py-2">Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminProducts;
