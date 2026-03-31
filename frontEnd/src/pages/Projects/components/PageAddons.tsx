
import { useEffect, useState } from 'react';
import {RENTAL_PROCESS_STEPS, SECTION_BANNERS , TRUST_BADGES , } from '../data';


export const CategoryHero: React.FC<{ category: 'sacramentals' | 'tshirts' | 'chairs' | 'instruments' | 'other' }> = ({ category }) => {
    const banner = SECTION_BANNERS[category];
    if (!banner) return null;

    return (
        <div
            className="relative h-[300px] md:h-[380px] rounded-2xl overflow-hidden mb-6"
            style={{ backgroundImage: `url(${banner.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4 text-white">
                
                <div className="text-4xl mb-3 text-indigo-400">
                    {banner.icon && banner.icon}
                </div>

                <h1 className="text-2xl md:text-4xl font-bold">
                    {banner.title}
                </h1>

                <p className="mt-2 text-sm md:text-lg text-slate-200 max-w-xl">
                    {banner.subtitle}
                </p>
            </div>
        </div>
    );
};




export const TrustBar: React.FC<{ category: 'sacramentals' | 'tshirts' | 'chairs' | 'instruments' | 'other' }> = ({ category }) => {
    const badges = TRUST_BADGES[category];
    if (!badges) return null;

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {badges.map((badge, i) => (
                <div
                    key={i}
                    className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition group"
                >
                    <div className="text-indigo-600 text-xl">
                        {badge && badge.icon}
                    </div>
                    <span className="text-sm text-slate-700 font-medium">
                        {badge.text}
                    </span>
                </div>
            ))}
        </div>
    );
};


export const ProcessGuide: React.FC = () => {
    return (
        <div className="bg-white rounded-2xl shadow-sm p-6 md:p-10 mb-10">

            {/* Header */}
            <div className="text-center mb-10">
                <span className="text-indigo-600 text-sm font-semibold">
                    Easy Process
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mt-2">
                    How it Works
                </h2>
            </div>

            {/* Steps */}
            <div className="grid md:grid-cols-3 gap-8">
                {RENTAL_PROCESS_STEPS.map((step) => (
                    <div
                        key={step.step}
                        className="text-center group"
                    >
                        {/* Icon */}
                        <div className="relative inline-flex items-center justify-center mb-4">
                            <div className="w-14 h-14 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-xl group-hover:scale-110 transition">
                                {step.icon}
                            </div>

                            {/* Step number */}
                            <div className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">
                                {step.step}
                            </div>
                        </div>

                        <h3 className="font-semibold text-slate-800">
                            {step.title}
                        </h3>

                        <p className="text-sm text-slate-500 mt-2">
                            {step.desc}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export interface SliderImage {
    url: string;       // URL of the image
    message: string;   // Optional message displayed on the slider
}

export const ImageSlider: React.FC<{ images: (string | SliderImage)[] }> = ({ images }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [images.length]);

    if (!images || images.length === 0) return null;

    return (
        <div className="relative h-[250px] md:h-[350px] rounded-2xl overflow-hidden mb-8">

            {images.map((img, i) => {
                const url = typeof img === 'string' ? img : img.url;
                const message = typeof img === 'string' ? '' : img.message;

                return (
                    <div
                        key={i}
                        className={`absolute inset-0 transition-opacity duration-700 ${
                            i === currentIndex ? 'opacity-100' : 'opacity-0'
                        }`}
                        style={{
                            backgroundImage: `url(${url})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                        }}
                    >
                        <div className="absolute inset-0 bg-black/40" />

                        {message && (
                            <div className="absolute inset-0 flex items-center justify-center text-center px-4">
                                <p className="text-white text-lg md:text-2xl font-semibold animate-fadeInUp">
                                    {message}
                                </p>
                            </div>
                        )}
                    </div>
                );
            })}

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                {images.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrentIndex(i)}
                        className={`w-3 h-3 rounded-full transition ${
                            i === currentIndex ? 'bg-white' : 'bg-white/50'
                        }`}
                    />
                ))}
            </div>
        </div>
    );
};

