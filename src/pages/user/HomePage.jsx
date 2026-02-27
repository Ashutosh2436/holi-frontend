import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Gift, Shield } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ProductCard from '../../components/ProductCard';
import API from '../../services/api';

const COLORS = ['#FF69B4', '#FFD700', '#00BFFF', '#39FF14', '#FF6B35', '#9B59B6'];
const CATEGORY_EMOJIS = {
    'Organic Gulal': '🌸', 'Water Guns (Pichkari)': '🔫',
    'Holi Gift Hampers': '🎁', 'Kids Holi Toys': '🧸',
    'Water Balloons': '💧', 'White Holi T-Shirts': '👕',
};

const ColorBlob = ({ color, style }) => (
    <div className="absolute rounded-full opacity-20 blur-3xl animate-blob" style={{ background: color, ...style }} />
);

const HomePage = () => {
    const [featured, setFeatured] = useState([]);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        API.get('/products?limit=8').then(r => setFeatured(r.data.products));
        API.get('/categories').then(r => setCategories(r.data));
    }, []);

    return (
        <div className="min-h-screen bg-[#0a0a1a] text-white">
            <Navbar />

            {/* Hero */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
                <ColorBlob color="#FF69B4" style={{ width: 400, height: 400, top: '10%', left: '10%', animationDelay: '0s' }} />
                <ColorBlob color="#FFD700" style={{ width: 350, height: 350, top: '20%', right: '15%', animationDelay: '2s' }} />
                <ColorBlob color="#00BFFF" style={{ width: 300, height: 300, bottom: '15%', left: '30%', animationDelay: '4s' }} />
                <ColorBlob color="#39FF14" style={{ width: 250, height: 250, bottom: '10%', right: '10%', animationDelay: '1s' }} />

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 rounded-full px-4 py-2 mb-6 text-sm">
                        <Sparkles size={14} className="text-yellow-400" />
                        <span className="text-white/80">Holi 2026 Special Sale is Live! 🎊</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-black mb-6 leading-none">
                        <span className="bg-gradient-to-r from-pink-400 via-yellow-400 to-blue-400 bg-clip-text text-transparent animate-float inline-block">
                            Celebrate
                        </span>
                        <br />
                        <span className="text-white">Holi 2026 with</span>
                        <br />
                        <span className="bg-gradient-to-r from-green-400 via-yellow-400 to-orange-400 bg-clip-text text-transparent">
                            Colors & Joy! 🌈
                        </span>
                    </h1>

                    <p className="text-white/60 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
                        Shop premium organic Holi colors, pichkaris, gift hampers, and more. Safe, vibrant, and eco-friendly!
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/products" className="btn-primary flex items-center gap-2 justify-center text-lg px-8 py-4">
                            Shop Now <ArrowRight size={20} />
                        </Link>
                        <Link to="/products?category=Holi Gift Hampers" className="btn-secondary flex items-center gap-2 justify-center text-lg px-8 py-4">
                            <Gift size={20} /> Gift Hampers
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="flex flex-wrap justify-center gap-8 mt-12 text-center">
                        {[['500+', 'Products'], ['50K+', 'Happy Customers'], ['100%', 'Organic'], ['Free', 'Shipping above ₹499']].map(([num, label]) => (
                            <div key={label}>
                                <div className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-yellow-400 bg-clip-text text-transparent">{num}</div>
                                <div className="text-white/50 text-sm">{label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Floating color dots */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {COLORS.map((color, i) => (
                        <div key={i} className="absolute rounded-full animate-float"
                            style={{
                                background: color, width: 12 + (i % 3) * 8, height: 12 + (i % 3) * 8,
                                left: `${10 + i * 15}%`, top: `${20 + (i % 3) * 20}%`,
                                animationDelay: `${i * 0.5}s`, opacity: 0.6
                            }} />
                    ))}
                </div>
            </section>

            {/* Offer Banner */}
            <section className="py-8 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 p-8 md:p-12 text-center">
                        <div className="absolute inset-0 opacity-10">
                            {[...Array(12)].map((_, i) => (
                                <span key={i} className="absolute text-4xl" style={{ left: `${i * 9}%`, top: `${(i % 3) * 30}%`, transform: 'rotate(-20deg)' }}>🎨</span>
                            ))}
                        </div>
                        <div className="relative z-10">
                            <div className="text-5xl mb-3">🎊</div>
                            <h2 className="text-3xl md:text-5xl font-black text-white mb-2">FLAT 20% OFF</h2>
                            <p className="text-white/80 text-lg mb-4">on all Gulal Packs! Use code <span className="font-bold text-yellow-300">HOLI20</span></p>
                            <Link to="/products" className="inline-flex items-center gap-2 bg-white text-pink-600 font-bold px-6 py-3 rounded-xl hover:bg-yellow-300 transition-colors">
                                Shop Gulal <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="section-title">Shop by Category</h2>
                    <p className="text-white/50 text-center mb-10">Everything you need for the perfect Holi celebration</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                        {categories.map((cat, i) => (
                            <Link to={`/products?category=${cat._id}`} key={cat._id}
                                className="card p-4 text-center hover:-translate-y-2 cursor-pointer group">
                                <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">
                                    {CATEGORY_EMOJIS[cat.name] || '🎨'}
                                </div>
                                <p className="text-white/80 text-xs font-medium">{cat.name}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="section-title">🔥 Featured Products</h2>
                    <p className="text-white/50 text-center mb-10">Bestsellers handpicked for Holi 2026</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {featured.map(p => <ProductCard key={p._id} product={p} />)}
                    </div>
                    <div className="text-center mt-10">
                        <Link to="/products" className="btn-primary inline-flex items-center gap-2">
                            View All Products <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-16 px-4">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { icon: '🌿', title: '100% Organic', desc: 'Safe, natural, eco-friendly colors and products' },
                        { icon: '🚀', title: 'Fast Delivery', desc: 'Guaranteed delivery before Holi 2026' },
                        { icon: '🔒', title: 'Secure Payment', desc: 'COD, UPI — your data is always safe' },
                    ].map(f => (
                        <div key={f.title} className="card p-6 text-center hover:-translate-y-1 transition-transform">
                            <div className="text-4xl mb-3">{f.icon}</div>
                            <h3 className="font-bold text-white mb-2">{f.title}</h3>
                            <p className="text-white/50 text-sm">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default HomePage;
