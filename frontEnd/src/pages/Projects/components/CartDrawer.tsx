import React from 'react';
import { FaTimes, FaTrash, FaShoppingCart, FaWhatsapp } from 'react-icons/fa';
import type { CartItem } from '../data';

interface CartDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    cart: CartItem[];
    cartTotal: number;
    removeFromCart: (index: number) => void;
    customerName: string;
    setCustomerName: (val: string) => void;
    customerPhone: string;
    setCustomerPhone: (val: string) => void;
    proceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
    isOpen, onClose, cart, cartTotal, removeFromCart,
    customerName, setCustomerName, customerPhone, setCustomerPhone, proceedToCheckout
}) => {
    if (!isOpen) return null;

    return (
        <>
            {/* Overlay */}
            <div
                onClick={onClose}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 animate-fadeIn"
            />

            {/* Drawer */}
            <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 flex flex-col shadow-2xl animate-slideIn">

                {/* Header */}
                <div className="flex items-center justify-between p-5 border-b">
                    <h2 className="text-lg font-semibold flex items-center gap-2 text-slate-800">
                        <FaShoppingCart className="text-indigo-600" />
                        Your Cart ({cart.length})
                    </h2>
                    <button onClick={onClose} className="text-slate-500 hover:text-red-500 text-xl">
                        <FaTimes />
                    </button>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto p-5 space-y-5">

                    {cart.length === 0 ? (
                        <div className="text-center mt-20 text-slate-500">
                            <FaShoppingCart className="mx-auto text-4xl mb-3 opacity-40" />
                            <p>Your cart is empty</p>
                            <button
                                onClick={onClose}
                                className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                            >
                                Continue Shopping
                            </button>
                        </div>
                    ) : (
                        cart.map((item, index) => (
                            <div key={index} className="flex gap-4 border-b pb-4">

                                {/* Image */}
                                {item.item.img ? (
                                    <img
                                        src={item.item.img}
                                        alt={item.item.name}
                                        className="w-20 h-20 rounded-lg object-cover"
                                    />
                                ) : (
                                    <div className="w-20 h-20 bg-slate-100 rounded-lg flex items-center justify-center text-xs text-slate-400">
                                        No image
                                    </div>
                                )}

                                {/* Info */}
                                <div className="flex-1">
                                    <h4 className="text-sm font-semibold text-slate-800">
                                        {item.item.name}
                                    </h4>

                                    <p className="text-xs text-slate-500 mt-1">
                                        {item.size && <>Size: {item.size} • </>}
                                        {item.rentalDays ? `${item.rentalDays} days rental` : 'Purchase'}
                                    </p>

                                    <div className="flex justify-between items-center mt-3">
                                        <span className="font-semibold text-indigo-600">
                                            KES {item.price}
                                        </span>

                                        <button
                                            onClick={() => removeFromCart(index)}
                                            className="flex items-center gap-1 text-red-500 text-xs hover:underline"
                                        >
                                            <FaTrash /> Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {cart.length > 0 && (
                    <div className="p-5 bg-slate-50 border-t space-y-4">

                        {/* Total */}
                        <div className="flex justify-between text-lg font-bold text-slate-800">
                            <span>Total</span>
                            <span className="text-indigo-600">KES {cartTotal}</span>
                        </div>

                        {/* Inputs */}
                        <div className="space-y-3">
                            <input
                                type="text"
                                placeholder="Your Name"
                                value={customerName}
                                onChange={(e) => setCustomerName(e.target.value)}
                                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            />

                            <input
                                type="tel"
                                placeholder="Phone Number (07XX XXX XXX)"
                                value={customerPhone}
                                onChange={(e) => setCustomerPhone(e.target.value)}
                                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            />
                        </div>

                        {/* Button */}
                        <button
                            onClick={proceedToCheckout}
                            disabled={!customerName.trim() || !customerPhone.trim()}
                            className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition disabled:opacity-50"
                        >
                            <FaWhatsapp />
                            Checkout via WhatsApp
                        </button>

                        <p className="text-xs text-center text-slate-500">
                            We will contact you shortly after your order.
                        </p>
                    </div>
                )}
            </div>
        </>
    );
};