import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, Tag, ShoppingBag } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useCart } from '../../context/CartContext';
import API from '../../services/api';
import toast from 'react-hot-toast';

const CartPage = () => {
    const { cart, removeFromCart, updateQty, coupon, setCoupon, subtotal, discount, total, itemCount } = useCart();
    const [couponInput, setCouponInput] = useState('');
    const [applying, setApplying] = useState(false);
    const navigate = useNavigate();

    const handleApplyCoupon = async () => {
        if (!couponInput.trim()) return;
        setApplying(true);
        try {
            const { data } = await API.post('/coupons/apply', { code: couponInput, orderAmount: subtotal });
            setCoupon(data);
            toast.success(`🎊 Coupon applied! ${data.discountPercentage}% off`);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Invalid coupon');
        } finally { setApplying(false); }
    };

    if (cart.length === 0) return (
        <div className="min-h-screen bg-[#0a0a1a] text-white">
            <Navbar />
            <div className="flex flex-col items-center justify-center min-h-screen gap-4">
                <div className="text-8xl">🛒</div>
                <h2 className="text-2xl font-bold text-white">Your cart is empty!</h2>
                <p className="text-white/50">Add some Holi colors and fun products!</p>
                <Link to="/products" className="btn-primary mt-2">Shop Now 🎨</Link>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#0a0a1a] text-white">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 pt-28 pb-16">
                <h1 className="section-title text-left mb-8">Your Cart ({itemCount} items)</h1>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {cart.map(item => (
                            <div key={item._id} className="card p-4 flex items-center gap-4">
                                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-pink-500/20 to-yellow-400/20 flex items-center justify-center text-3xl flex-shrink-0">
                                    🎨
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="font-semibold text-white truncate">{item.name}</p>
                                    <p className="text-pink-400 text-sm">₹{item.salePrice?.toFixed(0)}</p>
                                </div>
                                <div className="flex items-center bg-white/10 rounded-xl">
                                    <button onClick={() => updateQty(item._id, item.qty - 1)} className="p-2 hover:bg-white/10 rounded-l-xl transition-colors"><Minus size={14} /></button>
                                    <span className="px-3 font-bold text-sm min-w-[2rem] text-center">{item.qty}</span>
                                    <button onClick={() => updateQty(item._id, item.qty + 1)} className="p-2 hover:bg-white/10 rounded-r-xl transition-colors"><Plus size={14} /></button>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-white">₹{(item.salePrice * item.qty).toFixed(0)}</p>
                                </div>
                                <button onClick={() => removeFromCart(item._id)} className="text-white/30 hover:text-red-400 transition-colors p-2">
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Summary */}
                    <div className="space-y-4">
                        {/* Coupon */}
                        <div className="card p-5">
                            <h3 className="font-semibold text-white mb-3 flex items-center gap-2"><Tag size={16} /> Apply Coupon</h3>
                            <div className="flex gap-2">
                                <input className="input-field text-sm flex-1" placeholder="HOLI20" value={couponInput}
                                    onChange={e => setCouponInput(e.target.value.toUpperCase())} />
                                <button onClick={handleApplyCoupon} disabled={applying}
                                    className="bg-gradient-to-r from-pink-500 to-yellow-400 text-white font-semibold px-4 py-2 rounded-xl hover:opacity-90 transition-all text-sm whitespace-nowrap">
                                    {applying ? '...' : 'Apply'}
                                </button>
                            </div>
                            {coupon && (
                                <div className="mt-3 p-3 rounded-xl bg-green-500/20 border border-green-500/30 text-green-400 text-sm flex items-center justify-between">
                                    <span>🎉 {coupon.code} — {coupon.discountPercentage}% off</span>
                                    <button onClick={() => { setCoupon(null); setCouponInput(''); }} className="text-red-400 text-xs">Remove</button>
                                </div>
                            )}
                        </div>

                        {/* Price breakdown */}
                        <div className="card p-5">
                            <h3 className="font-semibold text-white mb-4 flex items-center gap-2"><ShoppingBag size={16} /> Order Summary</h3>
                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between text-white/70"><span>Subtotal</span><span>₹{subtotal.toFixed(0)}</span></div>
                                <div className="flex justify-between text-white/70"><span>Delivery</span><span className="text-green-400">{subtotal >= 499 ? 'FREE' : '₹49'}</span></div>
                                {discount > 0 && <div className="flex justify-between text-green-400"><span>Coupon Discount</span><span>-₹{discount.toFixed(0)}</span></div>}
                                <div className="border-t border-white/10 pt-3 flex justify-between font-bold text-white text-lg">
                                    <span>Total</span>
                                    <span className="text-yellow-400">₹{(total + (subtotal < 499 ? 49 : 0)).toFixed(0)}</span>
                                </div>
                            </div>
                            <button onClick={() => navigate('/checkout')} className="btn-primary w-full mt-4 flex items-center justify-center gap-2 py-3">
                                Proceed to Checkout →
                            </button>
                            <Link to="/products" className="btn-secondary w-full mt-2 flex items-center justify-center text-sm py-2 text-center">
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default CartPage;
