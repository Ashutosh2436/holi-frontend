import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Heart, Star, ChevronLeft, Package } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import API from '../../services/api';
import toast from 'react-hot-toast';

const CATEGORY_EMOJIS = {
    'Organic Gulal': '🌸', 'Water Guns (Pichkari)': '🔫',
    'Holi Gift Hampers': '🎁', 'Kids Holi Toys': '🧸',
    'Water Balloons': '💧', 'White Holi T-Shirts': '👕',
};

const ProductDetailPage = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [qty, setQty] = useState(1);
    const [review, setReview] = useState({ rating: 5, comment: '' });
    const [submitting, setSubmitting] = useState(false);
    const { addToCart } = useCart();
    const { user } = useAuth();

    useEffect(() => {
        setLoading(true);
        API.get(`/products/${id}`).then(r => setProduct(r.data)).finally(() => setLoading(false));
    }, [id]);

    const handleAddToCart = () => { for (let i = 0; i < qty; i++) addToCart(product); };

    const handleWishlist = async () => {
        if (!user) { toast.error('Please login first'); return; }
        await API.post('/wishlist', { productId: id });
        toast.success('Added to wishlist ❤️');
    };

    const handleReview = async (e) => {
        e.preventDefault();
        if (!user) { toast.error('Login to leave a review'); return; }
        setSubmitting(true);
        try {
            await API.post(`/products/${id}/reviews`, review);
            toast.success('Review submitted! 🌟');
            const updated = await API.get(`/products/${id}`);
            setProduct(updated.data);
            setReview({ rating: 5, comment: '' });
        } catch (err) {
            toast.error(err.response?.data?.message || 'Error submitting review');
        } finally { setSubmitting(false); }
    };

    if (loading) return (
        <div className="min-h-screen bg-[#0a0a1a] flex items-center justify-center">
            <div className="w-16 h-16 border-4 border-pink-500 border-t-transparent rounded-full animate-spin" />
        </div>
    );

    if (!product) return <div className="min-h-screen bg-[#0a0a1a] flex items-center justify-center text-white">Product not found</div>;

    const salePrice = product.price - (product.price * product.discount) / 100;
    const emoji = CATEGORY_EMOJIS[product.category?.name] || '🎨';

    return (
        <div className="min-h-screen bg-[#0a0a1a] text-white">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 pt-28 pb-16">
                <Link to="/products" className="flex items-center gap-2 text-white/50 hover:text-white mb-8 transition-colors text-sm">
                    <ChevronLeft size={16} /> Back to Products
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                    {/* Image */}
                    <div className="card aspect-square flex items-center justify-center text-9xl bg-gradient-to-br from-pink-500/20 via-yellow-400/10 to-blue-500/20 rounded-3xl">
                        {emoji}
                    </div>

                    {/* Info */}
                    <div>
                        <span className="text-pink-400 text-sm font-medium">{product.category?.name}</span>
                        <h1 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-4">{product.name}</h1>

                        {/* Rating */}
                        <div className="flex items-center gap-2 mb-4">
                            <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} className={i < Math.round(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'} />
                                ))}
                            </div>
                            <span className="text-white/50 text-sm">({product.numReviews} reviews)</span>
                        </div>

                        {/* Price */}
                        <div className="flex items-baseline gap-4 mb-6">
                            <span className="text-4xl font-black text-white">₹{salePrice.toFixed(0)}</span>
                            {product.discount > 0 && <>
                                <span className="text-xl text-white/40 line-through">₹{product.price}</span>
                                <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                                    {product.discount}% OFF
                                </span>
                            </>}
                        </div>

                        {/* Stock */}
                        <div className="flex items-center gap-2 mb-6">
                            <Package size={16} className={product.stock > 0 ? 'text-green-400' : 'text-red-400'} />
                            <span className={`text-sm font-medium ${product.stock > 0 ? 'text-green-400' : 'text-red-400'}`}>
                                {product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}
                            </span>
                        </div>

                        <p className="text-white/60 mb-6 leading-relaxed">{product.description}</p>

                        {product.ingredients && (
                            <div className="card p-4 mb-6">
                                <p className="text-sm font-semibold text-white/80 mb-1">🌿 Ingredients</p>
                                <p className="text-white/50 text-sm">{product.ingredients}</p>
                            </div>
                        )}

                        {/* Qty + Cart */}
                        {product.stock > 0 && (
                            <div className="flex items-center gap-4 mb-4">
                                <div className="flex items-center bg-white/10 rounded-xl overflow-hidden">
                                    <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-4 py-3 hover:bg-white/10 transition-colors font-bold text-lg">-</button>
                                    <span className="px-4 py-3 font-bold">{qty}</span>
                                    <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="px-4 py-3 hover:bg-white/10 transition-colors font-bold text-lg">+</button>
                                </div>
                                <button onClick={handleAddToCart} className="flex-1 btn-primary flex items-center justify-center gap-2">
                                    <ShoppingCart size={18} /> Add to Cart
                                </button>
                            </div>
                        )}
                        <button onClick={handleWishlist} className="w-full btn-secondary flex items-center justify-center gap-2">
                            <Heart size={18} /> Add to Wishlist
                        </button>
                    </div>
                </div>

                {/* Reviews */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-6">⭐ Customer Reviews</h2>
                        {product.reviews.length === 0 ? (
                            <div className="card p-8 text-center text-white/40">No reviews yet. Be the first!</div>
                        ) : (
                            <div className="space-y-4">
                                {product.reviews.map((r, i) => (
                                    <div key={i} className="card p-4">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-semibold text-white">{r.name}</span>
                                            <div className="flex">
                                                {[...Array(5)].map((_, j) => (
                                                    <Star key={j} size={12} className={j < r.rating ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'} />
                                                ))}
                                            </div>
                                        </div>
                                        <p className="text-white/60 text-sm">{r.comment}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Review Form */}
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-6">Write a Review</h2>
                        <form onSubmit={handleReview} className="card p-6 space-y-4">
                            <div>
                                <label className="text-white/70 text-sm mb-2 block">Your Rating</label>
                                <div className="flex gap-2">
                                    {[1, 2, 3, 4, 5].map(star => (
                                        <button key={star} type="button" onClick={() => setReview(r => ({ ...r, rating: star }))}>
                                            <Star size={24} className={star <= review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'} />
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label className="text-white/70 text-sm mb-2 block">Your Review</label>
                                <textarea className="input-field h-24 resize-none" placeholder="Share your experience..."
                                    value={review.comment} onChange={e => setReview(r => ({ ...r, comment: e.target.value }))} required />
                            </div>
                            <button type="submit" disabled={submitting} className="btn-primary w-full">
                                {submitting ? 'Submitting...' : 'Submit Review 🌟'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default ProductDetailPage;
