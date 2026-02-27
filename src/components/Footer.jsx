import { Link } from 'react-router-dom';

const Footer = () => (
    <footer className="bg-black/50 border-t border-white/10 mt-20">
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-2xl">🎨</span>
                        <span className="font-bold text-xl bg-gradient-to-r from-pink-400 to-yellow-400 bg-clip-text text-transparent">HoliFest</span>
                    </div>
                    <p className="text-white/50 text-sm">Your one-stop destination for all Holi essentials. Celebrate with safe, eco-friendly colors!</p>
                    <div className="flex gap-3 mt-4">
                        {['📘', '📷', '🐦', '▶️'].map((icon, i) => (
                            <a key={i} href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-500/30 transition-all text-sm">{icon}</a>
                        ))}
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold text-white mb-4">Quick Links</h4>
                    <ul className="space-y-2 text-white/50 text-sm">
                        <li><Link to="/" className="hover:text-pink-400 transition-colors">Home</Link></li>
                        <li><Link to="/products" className="hover:text-pink-400 transition-colors">Products</Link></li>
                        <li><Link to="/cart" className="hover:text-pink-400 transition-colors">Cart</Link></li>
                        <li><Link to="/dashboard" className="hover:text-pink-400 transition-colors">My Orders</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold text-white mb-4">Categories</h4>
                    <ul className="space-y-2 text-white/50 text-sm">
                        {['Organic Gulal', 'Water Guns', 'Gift Hampers', 'Kids Toys', 'Water Balloons', 'Holi T-Shirts'].map(cat => (
                            <li key={cat}><Link to={`/products?s=${cat}`} className="hover:text-pink-400 transition-colors">{cat}</Link></li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold text-white mb-4">Contact</h4>
                    <ul className="space-y-2 text-white/50 text-sm">
                        <li>📧 support@holifest.com</li>
                        <li>📞 +91 98765 43210</li>
                        <li>📍 Mumbai, India</li>
                    </ul>
                    <div className="mt-4 p-3 rounded-xl bg-gradient-to-r from-pink-500/20 to-yellow-400/20 border border-pink-500/30">
                        <p className="text-xs text-white/70">Use code <span className="text-yellow-400 font-bold">HOLI20</span> for 20% off! 🎊</p>
                    </div>
                </div>
            </div>
            <div className="border-t border-white/10 mt-8 pt-6 text-center text-white/40 text-sm">
                © 2026 HoliFest. Made with 🌈 for Holi lovers.
            </div>
        </div>
    </footer>
);

export default Footer;
