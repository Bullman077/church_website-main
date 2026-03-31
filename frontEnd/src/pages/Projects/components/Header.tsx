import { NavLink } from 'react-router-dom';
import { FaShoppingCart, FaMoon, FaSun, FaUserShield } from 'react-icons/fa';

interface HeaderProps {
    cartCount: number;
    setIsCartOpen: (open: boolean) => void;
    isDarkMode?: boolean;
    toggleDarkMode?: () => void;
}

export const Header = ({
    cartCount,
    setIsCartOpen,
    isDarkMode,
    toggleDarkMode
}: HeaderProps) => {

    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        `px-3 py-2 text-sm font-medium transition ${
            isActive
                ? 'text-indigo-600 border-b-2 border-indigo-600'
                : 'text-slate-600 hover:text-indigo-600'
        }`;

    return (
        <>
            {/* Top Header */}
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b shadow-sm">
                <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

                    {/* Logo */}
                    <NavLink to="/" className="text-xl font-bold text-slate-800">
                        CSA <span className="text-indigo-600">Shop</span>
                    </NavLink>

                    {/* Actions */}
                    <div className="flex items-center gap-4">

                        {/* Admin */}
                        <NavLink
                            to="/admin"
                            className="flex items-center gap-2 text-xs font-semibold border px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-100 transition"
                        >
                            <FaUserShield />
                            ADMIN
                        </NavLink>

                        {/* Dark Mode */}
                        <button
                            onClick={toggleDarkMode}
                            className="p-2 rounded-full hover:bg-slate-100 text-slate-600 transition"
                        >
                            {isDarkMode ? <FaSun /> : <FaMoon />}
                        </button>

                        {/* Cart */}
                        <button
                            onClick={() => setIsCartOpen(true)}
                            className="relative p-2 rounded-full hover:bg-slate-100 text-slate-700 transition"
                        >
                            <FaShoppingCart size={18} />

                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </header>

            {/* Navigation */}
            <nav className="bg-white border-b">
                <div className="max-w-7xl mx-auto px-6 flex gap-6 overflow-x-auto">

                    <NavLink to="/sacramentals" className={navLinkClass}>
                        Sacramentals
                    </NavLink>

                    <NavLink to="/t-shirts" className={navLinkClass}>
                        T-shirts
                    </NavLink>

                    <NavLink to="/chairs" className={navLinkClass}>
                        Chairs
                    </NavLink>

                    <NavLink to="/instruments" className={navLinkClass}>
                        Instruments
                    </NavLink>

                    <NavLink to="/other-projects" className={navLinkClass}>
                        Other Projects
                    </NavLink>

                </div>
            </nav>
        </>
    );
};