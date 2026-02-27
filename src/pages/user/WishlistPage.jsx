import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useCart } from '../../context/CartContext';
import API from '../../services/api';

const CATEGORY_EMOJIS = {
    'Organic Gulal': '🌸', 'Water Guns (Pichkari)': '🔫',
    'Holi Gift Hampers': '🎁', 'Kids Holi Toys': '🧸',
    'Water Balloons': '💧', 'White Holi T-Shirts': '👕',
};

const WishlistPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        API.get('/wishlist').then(r => setProducts(r.data)).finally(() => setLoading(false));
    }, []);

    const removeItem = async (productId) => {
        await API.delete(`/wishlist/${productId}`);
        setProducts(prev => prev.filter(p => p._id !== productId));
    };

    return (
        <div className="min-h-screen bg-[#0a0a1a] text-white">
            <Navbar />
            <div className="max-w-5xl mx-auto px-4 pt-28 pb-16">
                <h1 className="section-title text-left mb-8">❤️ My Wishlist</h1>
                {loading ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{[...Array(4)].map((_, i) => <div key={i} className="card h-60 animate-pulse" />)}</div>
                ) : products.length === 0 ? (
                    <div className="card p-16 text-center">
                        <div className="text-6xl mb-4">💔</div>
                        <p className="text-white/50">Your wishlist is empty. Explore products!</p>
                        <Link to="/products" className="btn-primary mt-4 inline-block">Browse Products</Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {products.map(product => {
                            const salePrice = product.price - (product.price * product.discount) / 100;
                            return (
                                <div key={product._id} className="card p-4">
                                    <div className="h-36 rounded-xl bg-gradient-to-br from-pink-500/20 to-yellow-400/20 flex items-center justify-center text-5xl mb-3">
                                        {CATEGORY_EMOJIS[product.category?.name] || '🎨'}
                                    </div>
                                    <p className="font-semibold text-white text-sm mb-1 line-clamp-2">{product.name}</p>
                                    <p className="text-pink-400 font-bold mb-3">₹{salePrice.toFixed(0)}</p>
                                    <div className="flex gap-2">
                                        <button onClick={() => addToCart(product)}
                                            className="flex-1 flex items-center justify-center gap-1 bg-gradient-to-r from-pink-500 to-yellow-400 text-white text-xs font-semibold py-2 rounded-lg hover:opacity-90 transition-all">
                                            <ShoppingBag size={12} /> Add to Cart
                                        </button>
                                        <button onClick={() => removeItem(product._id)}
                                            className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all">
                                            <Heart size={14} className="fill-red-400" />
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default WishlistPage;
