import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const RegisterPage = () => {
    const { register, loading } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (form.password !== form.confirm) { toast.error('Passwords do not match'); return; }
        const result = await register(form.name, form.email, form.password);
        if (result.success) { toast.success('Account created! 🎊'); navigate('/'); }
        else toast.error(result.message);
    };

    return (
        <div className="min-h-screen bg-[#0a0a1a] flex items-center justify-center px-4">
            <div className="absolute top-20 left-10 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-blob" />
            <div className="absolute bottom-20 right-10 w-64 h-64 bg-green-400/20 rounded-full blur-3xl animate-blob" style={{ animationDelay: '3s' }} />

            <div className="card p-8 w-full max-w-md relative z-10">
                <div className="text-center mb-8">
                    <div className="text-5xl mb-3">🌈</div>
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">Create Account</h1>
                    <p className="text-white/50 text-sm mt-1">Join HoliFest and celebrate with colors!</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {[
                        { label: 'Full Name', key: 'name', type: 'text', placeholder: 'Radha Sharma' },
                        { label: 'Email', key: 'email', type: 'email', placeholder: 'radha@holi.com' },
                        { label: 'Password', key: 'password', type: 'password', placeholder: 'Min 6 characters' },
                        { label: 'Confirm Password', key: 'confirm', type: 'password', placeholder: '••••••••' },
                    ].map(f => (
                        <div key={f.key}>
                            <label className="text-white/70 text-sm mb-1 block">{f.label}</label>
                            <input className="input-field" type={f.type} placeholder={f.placeholder} required
                                value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} />
                        </div>
                    ))}
                    <button type="submit" disabled={loading} className="btn-primary w-full py-3">
                        {loading ? 'Creating...' : 'Create Account 🎨'}
                    </button>
                </form>
                <p className="text-center text-white/50 text-sm mt-6">
                    Already have an account? <Link to="/login" className="text-pink-400 hover:text-pink-300 font-semibold">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default RegisterPage;
