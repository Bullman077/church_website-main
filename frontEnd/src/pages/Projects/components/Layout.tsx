import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { CartDrawer } from './CartDrawer';
import { ToastContainer } from './ToastContainer';
import { useApp } from '../../../context/AppContext';
import { useState, useEffect } from 'react';
import { SELLER_NUMBERS } from '../data';
import { FaPhoneAlt } from 'react-icons/fa';

export const Layout = () => {
    const {
        cart, isCartOpen, setIsCartOpen, removeFromCart,
        customerName, setCustomerName, customerPhone, setCustomerPhone,
        cartTotal, proceedToCheckout, toasts, isDarkMode, toggleDarkMode,
        apiMessages
    } = useApp();

    const [footerIndex, setFooterIndex] = useState(0);
    const [isFooterFading, setIsFooterFading] = useState(false);

    const generalMessages = apiMessages?.general || [];

    useEffect(() => {
        if (generalMessages.length <= 1) return;

        const interval = setInterval(() => {
            setIsFooterFading(true);

            setTimeout(() => {
                setFooterIndex(prev => (prev + 1) % generalMessages.length);
                setIsFooterFading(false);
            }, 500);

        }, 5000);

        return () => clearInterval(interval);
    }, [generalMessages]);

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">

            {/* Header */}
            <Header
                cartCount={cart.length}
                setIsCartOpen={setIsCartOpen}
                isDarkMode={isDarkMode}
                toggleDarkMode={toggleDarkMode}
            />

            {/* Toasts */}
            <ToastContainer toasts={toasts} />

            {/* Cart Drawer */}
            <CartDrawer
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                cart={cart}
                cartTotal={cartTotal}
                removeFromCart={removeFromCart}
                customerName={customerName}
                setCustomerName={setCustomerName}
                customerPhone={customerPhone}
                setCustomerPhone={setCustomerPhone}
                proceedToCheckout={proceedToCheckout}
            />

            {/* Page Content */}
            <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6">
                <Outlet />
            </main>

            {/* Floating Call Button */}
            <div className="fixed bottom-6 right-6 z-50">
                <a
                    href={`tel:${SELLER_NUMBERS.sacramentals}`}
                    className="group flex items-center justify-center w-14 h-14 rounded-full bg-green-500 text-white shadow-lg hover:bg-green-600 transition transform hover:scale-110"
                >
                    <FaPhoneAlt className="text-lg" />
                </a>
            </div>

            {/* Footer */}
            <Footer
                apiMessages={apiMessages}
                footerIndex={footerIndex}
                isFooterFading={isFooterFading}
            />
        </div>
    );
};