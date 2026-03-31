import { FaStore, FaQuoteLeft } from 'react-icons/fa';

interface FooterProps {
    apiMessages: Record<string, string[]>;
    footerIndex: number;
    isFooterFading: boolean;
}

export const Footer = ({ apiMessages, footerIndex, isFooterFading }: FooterProps) => {

    const message =
        apiMessages.general && apiMessages.general.length > 0
            ? apiMessages.general[footerIndex]
            : 'Quality services.';

    return (
        <footer className="bg-slate-900 text-slate-300 mt-10">

            {/* Top Section */}
            <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-8 items-center">

                {/* Brand */}
                <div>
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <FaStore className="text-indigo-500" />
                        CSA Shop
                    </h3>
                    <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                        Dedicated strictly to quality, faith, and community service.
                    </p>
                </div>

                {/* Dynamic Message */}
                <div className="bg-slate-800 p-5 rounded-xl shadow-lg relative">
                    <FaQuoteLeft className="absolute top-3 left-3 text-slate-600 text-lg" />
                    
                    <p
                        className={`text-sm italic text-slate-200 pl-6 transition-all duration-500 ${
                            isFooterFading ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
                        }`}
                    >
                        "{message}"
                    </p>
                </div>

            </div>

            {/* Divider */}
            <div className="border-t border-slate-700" />

            {/* Bottom */}
            <div className="text-center py-4 text-xs text-slate-500">
                &copy; {new Date().getFullYear()} 
                <span className="text-indigo-400 font-medium"> CSA Shop</span>. All rights reserved.
            </div>
        </footer>
    );
};