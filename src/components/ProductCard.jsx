import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import toast from 'react-hot-toast';

const CATEGORY_EMOJIS = {
    'Organic Gulal': '🌸',
    'Water Guns (Pichkari)': '🔫',
    'Holi Gift Hampers': '🎁',
    'Kids Holi Toys': '🧸',
    'Water Balloons': '💧',
    'White Holi T-Shirts': '👕',
};

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const { user } = useAuth();

    const salePrice = product.price - (product.price * product.discount) / 100;
    const catName = product.category?.name || '';
    const emoji = CATEGORY_EMOJIS[catName] || '🎨';

    const handleWishlist = async (e) => {
        e.preventDefault();
        if (!user) { toast.error('Please login first'); return; }
        try {
            await API.post('/wishlist', { productId: product._id });
            toast.success('Added to wishlist ❤️');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Error');
        }
    };

    return (
        <div className="card group relative overflow-hidden hover:shadow-2xl hover:shadow-pink-500/10 hover:-translate-y-1 transition-all duration-300">
            {/* Discount Badge */}
            {product.discount > 0 && (
                <div className="absolute top-3 left-3 z-10">
                    <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                        -{product.discount}%
                    </span>
                </div>
            )}

            {/* Wishlist */}
            <button onClick={handleWishlist}
                className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/40 backdrop-blur flex items-center justify-center hover:bg-pink-500/40 transition-all group/heart">
                <Heart size={14} className="text-white group-hover/heart:text-pink-400 transition-colors" />
            </button>

            {/* Image */}
            <Link to={`/products/${product._id}`}>
                <div className="h-48 bg-gradient-to-br from-pink-500/20 via-yellow-400/10 to-blue-500/20 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
                    {emoji}
                </div>
            </Link>

            {/* Content */}
            <div className="p-4">
                <span className="text-xs text-pink-400 font-medium">{catName}</span>
                <Link to={`/products/${product._id}`}>
                    <h3 className="font-semibold text-white mt-1 mb-2 line-clamp-2 hover:text-pink-300 transition-colors">{product.name}</h3>
                </Link>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} className={i < Math.round(product.rating || 0) ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'} />
                    ))}
                    <span className="text-xs text-white/40 ml-1">({product.numReviews || 0})</span>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between mb-3">
                    <div>
                        <span className="text-xl font-bold text-white">₹{salePrice.toFixed(0)}</span>
                        {product.discount > 0 && (
                            <span className="text-sm text-white/40 line-through ml-2">₹{product.price}</span>
                        )}
                    </div>
                    {product.stock <= 5 && product.stock > 0 && (
                        <span className="text-xs text-orange-400 font-medium">Only {product.stock} left!</span>
                    )}
                    {product.stock === 0 && <span className="text-xs text-red-400 font-medium">Out of Stock</span>}
                </div>

                <button
                    onClick={() => addToCart(product)}
                    disabled={product.stock === 0}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-yellow-400 text-white font-semibold py-2.5 rounded-xl hover:opacity-90 transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                    <ShoppingCart size={16} />
                    {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
