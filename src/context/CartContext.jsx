import { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        try { return JSON.parse(localStorage.getItem('holiCart') || '[]'); }
        catch { return []; }
    });
    const [coupon, setCoupon] = useState(null);

    useEffect(() => {
        localStorage.setItem('holiCart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product, qty = 1) => {
        setCart(prev => {
            const exists = prev.find(i => i._id === product._id);
            if (exists) {
                toast.success('Quantity updated!');
                return prev.map(i => i._id === product._id ? { ...i, qty: i.qty + qty } : i);
            }
            toast.success(`${product.name} added to cart! 🎨`);
            const salePrice = product.price - (product.price * product.discount) / 100;
            return [...prev, { ...product, qty, salePrice }];
        });
    };

    const removeFromCart = (id) => {
        setCart(prev => prev.filter(i => i._id !== id));
        toast.success('Item removed from cart');
    };

    const updateQty = (id, qty) => {
        if (qty < 1) { removeFromCart(id); return; }
        setCart(prev => prev.map(i => i._id === id ? { ...i, qty } : i));
    };

    const clearCart = () => {
        setCart([]);
        setCoupon(null);
        localStorage.removeItem('holiCart');
    };

    const subtotal = cart.reduce((sum, item) => sum + item.salePrice * item.qty, 0);
    const discount = coupon ? (subtotal * coupon.discountPercentage) / 100 : 0;
    const total = subtotal - discount;
    const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, coupon, setCoupon, subtotal, discount, total, itemCount }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
