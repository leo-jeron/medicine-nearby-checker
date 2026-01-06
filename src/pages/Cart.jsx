import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
    const { cartItems, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();
    const navigate = useNavigate();

    const handleCheckout = () => {
        if (cartItems.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        // Navigate to Order Success page with items
        // Note: we don't clearCart() here, we let the Success page do it or handle it there
        // to ensure we have data to display.
        navigate('/order-success', {
            state: {
                orderItems: cartItems,
                total: getCartTotal()
            }
        });
    };

    if (cartItems.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20">
                <div className="max-w-2xl mx-auto text-center">
                    <div className="text-6xl mb-6">🛒</div>
                    <h2 className="text-3xl font-bold text-slate-800 mb-4">Your Cart is Empty</h2>
                    <p className="text-slate-600 mb-8">Add some medicines to your cart to get started!</p>
                    <button
                        onClick={() => navigate('/')}
                        className="bg-primary hover:bg-sky-600 text-white px-8 py-3 rounded-xl font-semibold transition shadow-md"
                    >
                        Browse Medicines
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold text-slate-800 mb-8">Your Cart</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                    {cartItems.map((item) => (
                        <div key={item.id} className="bg-white rounded-xl shadow-sm p-6 border border-slate-100">
                            <div className="flex gap-6">
                                {/* Medicine Image */}
                                <div className="bg-gradient-to-br from-blue-50 to-sky-50 rounded-lg w-24 h-24 flex items-center justify-center flex-shrink-0">
                                    {item.image ? (
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-20 h-20 object-contain"
                                            onError={(e) => {
                                                e.target.style.display = 'none';
                                                e.target.nextElementSibling.style.display = 'block';
                                            }}
                                        />
                                    ) : null}
                                    <div className="text-4xl" style={{ display: item.image ? 'none' : 'block' }}>💊</div>
                                </div>

                                {/* Medicine Details */}
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-slate-800 mb-1">{item.name}</h3>
                                    <p className="text-sm text-slate-500 mb-2">{item.brand} • {item.type}</p>

                                    <div className="flex items-center gap-4">
                                        {/* Quantity Controls */}
                                        <div className="flex items-center gap-2 bg-slate-50 rounded-lg p-1">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="w-8 h-8 flex items-center justify-center bg-white rounded hover:bg-slate-100 transition font-bold text-slate-600"
                                            >
                                                −
                                            </button>
                                            <span className="w-12 text-center font-semibold">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="w-8 h-8 flex items-center justify-center bg-white rounded hover:bg-slate-100 transition font-bold text-slate-600"
                                            >
                                                +
                                            </button>
                                        </div>

                                        {/* Price */}
                                        <div className="text-xl font-bold text-slate-900">
                                            {item.price} × {item.quantity} = ₹{(() => {
                                                let p = item.price;
                                                if (typeof p === 'string') p = parseFloat(p.replace('₹', '').replace(',', ''));
                                                return (p * item.quantity).toFixed(2);
                                            })()}
                                        </div>

                                        {/* Remove Button */}
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="ml-auto text-red-500 hover:text-red-700 font-semibold text-sm"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-100 sticky top-24">
                        <h2 className="text-2xl font-bold text-slate-800 mb-6">Order Summary</h2>

                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between text-slate-600">
                                <span>Items ({cartItems.length})</span>
                                <span>₹{getCartTotal().toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-slate-600">
                                <span>Delivery Fee</span>
                                <span className="text-green-600 font-semibold">FREE</span>
                            </div>
                            <div className="border-t border-slate-200 pt-3 mt-3">
                                <div className="flex justify-between text-lg font-bold text-slate-900">
                                    <span>Total</span>
                                    <span className="text-primary">₹{getCartTotal().toFixed(2)}</span>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handleCheckout}
                            className="w-full bg-primary hover:bg-sky-600 text-white py-4 rounded-xl font-bold text-lg transition shadow-md hover:shadow-lg"
                        >
                            Place Order
                        </button>

                        <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                            <div className="flex items-start gap-2">
                                <span className="text-green-600 text-lg">✓</span>
                                <div className="text-sm text-green-800">
                                    <p className="font-semibold mb-1">Safe & Secure</p>
                                    <p className="text-green-700">100% authentic medicines with genuine packaging</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
