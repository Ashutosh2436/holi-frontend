import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, CreditCard, CheckCircle } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import API from '../../services/api';
import toast from 'react-hot-toast';

const CheckoutPage = () => {
    const { cart, coupon, subtotal, discount, total, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [placing, setPlacing] = useState(false);
    const [ordered, setOrdered] = useState(false);

    const [form, setForm] = useState({
        name: user?.name || '', phone: '', address: '',
        city: '', pincode: '', state: '',
    });
    const [paymentMethod, setPaymentMethod] = useState('COD');

    const setField = (key, val) => setForm(f => ({ ...f, [key]: val }));

    const handleOrder = async (e) => {
        e.preventDefault();
        if (cart.length === 0) { toast.error('Cart is empty'); return; }
        setPlacing(true);
        try {
            const items = cart.map(item => ({ product: item._id, quantity: item.qty }));
            await API.post('/orders', {
                items, shippingAddress: form, paymentMethod,
                couponCode: coupon?.code,
            });
            setOrdered(true);
            clearCart();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Order failed');
        } finally { setPlacing(false); }
    };

    if (ordered) return (
        <div className="min-h-screen bg-[#0a0a1a] flex flex-col items-center justify-center text-white gap-6">
            <div className="text-8xl animate-bounce">🎉</div>
            <CheckCircle size={64} className="text-green-400" />
            <h2 className="text-3xl font-bold text-white">Order Placed!</h2>
            <p className="text-white/60 text-center max-w-sm">Your Holi order is confirmed. We'll ship it soon. Happy Holi! 🌈</p>
            <button onClick={() => navigate('/dashboard')} className="btn-primary">View My Orders</button>
        </div>
    );

    const delivery = subtotal >= 499 ? 0 : 49;

    return (
        <div className="min-h-screen bg-[#0a0a1a] text-white">
            <Navbar />
            <div className="max-w-6xl mx-auto px-4 pt-28 pb-16">
                <h1 className="section-title text-left mb-8">Checkout</h1>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Form */}
                    <form onSubmit={handleOrder} className="lg:col-span-2 space-y-6">
                        {/* Shipping */}
                        <div className="card p-6">
                            <h2 className="font-bold text-white mb-5 flex items-center gap-2"><MapPin size={18} /> Shipping Details</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {[
                                    { label: 'Full Name', key: 'name', placeholder: 'Radha Sharma' },
                                    { label: 'Phone', key: 'phone', placeholder: '9876543210' },
                                ].map(f => (
                                    <div key={f.key}>
                                        <label className="text-white/60 text-sm mb-1 block">{f.label}</label>
                                        <input className="input-field" placeholder={f.placeholder} required
                                            value={form[f.key]} onChange={e => setField(f.key, e.target.value)} />
                                    </div>
                                ))}
                                <div className="sm:col-span-2">
                                    <label className="text-white/60 text-sm mb-1 block">Address</label>
                                    <textarea className="input-field h-20 resize-none" placeholder="House no, Street, Area..." required
                                        value={form.address} onChange={e => setField('address', e.target.value)} />
                                </div>
                                {[
                                    { label: 'City', key: 'city', placeholder: 'Mumbai' },
                                    { label: 'State', key: 'state', placeholder: 'Maharashtra' },
                                    { label: 'Pincode', key: 'pincode', placeholder: '400001' },
                                ].map(f => (
                                    <div key={f.key}>
                                        <label className="text-white/60 text-sm mb-1 block">{f.label}</label>
                                        <input className="input-field" placeholder={f.placeholder} required
                                            value={form[f.key]} onChange={e => setField(f.key, e.target.value)} />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Payment */}
                        <div className="card p-6">
                            <h2 className="font-bold text-white mb-4 flex items-center gap-2"><CreditCard size={18} /> Payment Method</h2>
                            <div className="grid grid-cols-2 gap-3">
                                {[{ id: 'COD', label: '💵 Cash on Delivery', desc: 'Pay when delivered' },
                                { id: 'UPI', label: '📱 UPI Payment', desc: 'PhonePe, GPay, Paytm' }].map(p => (
                                    <label key={p.id}
                                        className={`card p-4 cursor-pointer transition-all ${paymentMethod === p.id ? 'border-pink-400 bg-pink-500/10' : ''}`}>
                                        <input type="radio" name="payment" value={p.id} checked={paymentMethod === p.id}
                                            onChange={() => setPaymentMethod(p.id)} className="hidden" />
                                        <div className="font-semibold text-white text-sm mb-1">{p.label}</div>
                                        <div className="text-white/40 text-xs">{p.desc}</div>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <button type="submit" disabled={placing} className="btn-primary w-full py-4 text-lg">
                            {placing ? '⏳ Placing Order...' : '🎊 Place Order'}
                        </button>
                    </form>

                    {/* Summary */}
                    <div className="card p-5 h-fit sticky top-28">
                        <h3 className="font-bold text-white mb-4">Order Summary</h3>
                        <div className="space-y-3 mb-4">
                            {cart.map(item => (
                                <div key={item._id} className="flex justify-between text-sm">
                                    <span className="text-white/60 truncate max-w-[160px]">{item.name} × {item.qty}</span>
                                    <span className="text-white">₹{(item.salePrice * item.qty).toFixed(0)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-white/10 pt-3 space-y-2 text-sm">
                            <div className="flex justify-between text-white/60"><span>Subtotal</span><span>₹{subtotal.toFixed(0)}</span></div>
                            {discount > 0 && <div className="flex justify-between text-green-400"><span>Coupon</span><span>-₹{discount.toFixed(0)}</span></div>}
                            <div className="flex justify-between text-white/60"><span>Delivery</span><span className={delivery === 0 ? 'text-green-400' : ''}>{delivery === 0 ? 'FREE' : `₹${delivery}`}</span></div>
                            <div className="border-t border-white/10 pt-2 flex justify-between font-bold text-white text-lg">
                                <span>Total</span><span className="text-yellow-400">₹{(total + delivery).toFixed(0)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default CheckoutPage;
