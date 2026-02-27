import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const LoginPage = () => {
    const { login, loading } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: '', password: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await login(form.email, form.password);
        if (result.success) {
            toast.success('Welcome back! 🎨');
            navigate('/');
        } else {
            toast.error(result.message);
        }
    };

    return (
        <div className="min-h-screen bg-[#0a0a1a] flex items-center justify-center px-4">
            {/* Background blobs */}
            <div className="absolute top-20 left-10 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl animate-blob" />
            <div className="absolute bottom-20 right-10 w-64 h-64 bg-yellow-400/20 rounded-full blur-3xl animate-blob" style={{ animationDelay: '2s' }} />

            <div className="card p-8 w-full max-w-md relative z-10">
                <div className="text-center mb-8">
                    <div className="text-5xl mb-3">🎨</div>
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-yellow-400 bg-clip-text text-transparent">Welcome Back!</h1>
                    <p className="text-white/50 text-sm mt-1">Login to your HoliFest account</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="text-white/70 text-sm mb-1 block">Email</label>
                        <input className="input-field" type="email" placeholder="radha@holi.com" required
                            value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                    </div>
                    <div>
                        <label className="text-white/70 text-sm mb-1 block">Password</label>
                        <input className="input-field" type="password" placeholder="••••••••" required
                            value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
                    </div>
                    <button type="submit" disabled={loading} className="btn-primary w-full py-3">
                        {loading ? 'Logging in...' : 'Login 🌈'}
                    </button>
                </form>

                <p className="text-center text-white/50 text-sm mt-6">
                    Don't have an account?{' '}
                    <Link to="/register" className="text-pink-400 hover:text-pink-300 font-semibold">Register</Link>
                </p>

                <div className="mt-4 p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white/40 text-center">
                    Demo: <span className="text-yellow-300">admin@holi.com</span> / admin123 (Admin)<br />
                    or <span className="text-pink-300">user@holi.com</span> / user123 (User)
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
