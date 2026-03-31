import { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { SACRAMENTAL_CATEGORIES, SLIDE_IMAGES } from '../data';
import type { SacramentalCategory } from '../data';
import { ImageSlider } from '../components/PageAddons';

export const Sacramentals = () => {
    const { products, addToCart, sacCategory, setSacCategory, sliderImages } = useApp();
    const [searchSac, setSearchSac] = useState('');

    const sacramentalsProducts = products.filter(p => p.category?.toLowerCase() === 'sacramentals');

    let filteredSacramentals = sacramentalsProducts;
    if (sacCategory !== 'all') {
        filteredSacramentals = sacramentalsProducts.filter(p => p.subcategory?.toLowerCase() === sacCategory.toLowerCase());
    }

    const visibleSacramentals = filteredSacramentals.filter(p =>
        !searchSac || p.name?.toLowerCase().includes(searchSac.toLowerCase()) || p.desc?.toLowerCase().includes(searchSac.toLowerCase())
    );

    return (
        <div className="page-wrapper">
            <div className="top-search-bar">
                <input
                    type="text"
                    placeholder="Search sacramentals..."
                    value={searchSac}
                    onChange={(e) => setSearchSac(e.target.value)}
                />
            </div>

            <ImageSlider images={sliderImages.length > 0 ? sliderImages : SLIDE_IMAGES} />

            <section id="sacramentals" className="product-section fade-in">
                <div className="section-header" style={{ marginTop: '20px' }}>
                    <span className="section-tag">Devotion & Faith</span>
                    <h2>Sacramentals Collection</h2>
                </div>

                <div className="category-pills">
                    {SACRAMENTAL_CATEGORIES.map(cat => (
                        <button
                            key={cat.id}
                            className={`category-pill ${sacCategory === cat.id ? 'active' : ''}`}
                            onClick={() => setSacCategory(cat.id as SacramentalCategory)}
                        >
                            <span className="pill-icon">{cat.icon}</span>
                            <span className="pill-label">{cat.label}</span>
                        </button>
                    ))}
                </div>

                <div className="grid">
                    {visibleSacramentals.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            categoryType="sacramentals"
                            addToCart={addToCart}
                        />
                    ))}
                </div>
            </section>
        </div>
    );
};
