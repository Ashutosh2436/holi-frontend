import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X } from 'lucide-react';
import API from '../../services/api';
import toast from 'react-hot-toast';

const EMOJIS = { 'Organic Gulal': '🌸', 'Water Guns (Pichkari)': '🔫', 'Holi Gift Hampers': '🎁', 'Kids Holi Toys': '🧸', 'Water Balloons': '💧', 'White Holi T-Shirts': '👕' };

const AdminCategories = () => {
    const [categories, setCategories] = useState([]);
    const [modal, setModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({ name: '', description: '' });
    const [saving, setSaving] = useState(false);

    const load = () => API.get('/categories').then(r => setCategories(r.data));
    useEffect(() => { load(); }, []);

    const openEdit = (c) => { setEditing(c._id); setForm({ name: c.name, description: c.description || '' }); setModal(true); };
    const openAdd = () => { setEditing(null); setForm({ name: '', description: '' }); setModal(true); };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (editing) await API.put(`/categories/${editing}`, form);
            else await API.post('/categories', form);
            toast.success('Saved!');
            setModal(false);
            load();
        } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
        finally { setSaving(false); }
    };

    const handleDelete = async (id, name) => {
        if (!confirm(`Delete "${name}"?`)) return;
        try { await API.delete(`/categories/${id}`); toast.success('Deleted!'); load(); }
        catch { toast.error('Error'); }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white">{categories.length} Categories</h2>
                <button onClick={openAdd} className="btn-primary flex items-center gap-2 py-2 px-4 text-sm"><Plus size={16} /> Add Category</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {categories.map(cat => (
                    <div key={cat._id} className="card p-5 flex items-center gap-4">
                        <div className="text-4xl">{EMOJIS[cat.name] || '🎨'}</div>
                        <div className="flex-1">
                            <p className="font-semibold text-white">{cat.name}</p>
                            <p className="text-white/40 text-sm truncate">{cat.description}</p>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => openEdit(cat)} className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400"><Edit size={14} /></button>
                            <button onClick={() => handleDelete(cat._id, cat.name)} className="p-1.5 rounded-lg bg-red-500/20 text-red-400"><Trash2 size={14} /></button>
                        </div>
                    </div>
                ))}
            </div>
            {modal && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur flex items-center justify-center z-50 p-4">
                    <div className="card p-6 w-full max-w-md">
                        <div className="flex justify-between mb-4">
                            <h3 className="font-bold text-white">{editing ? 'Edit' : 'Add'} Category</h3>
                            <button onClick={() => setModal(false)}><X size={20} className="text-white/50" /></button>
                        </div>
                        <form onSubmit={handleSave} className="space-y-4">
                            <div><label className="text-white/60 text-sm mb-1 block">Name</label>
                                <input className="input-field" required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                            </div>
                            <div><label className="text-white/60 text-sm mb-1 block">Description</label>
                                <input className="input-field" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
                            </div>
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

export default AdminCategories;
