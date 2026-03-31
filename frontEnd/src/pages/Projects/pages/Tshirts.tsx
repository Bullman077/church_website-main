import { useState } from 'react';
import { FaSearch, FaTshirt } from 'react-icons/fa';
import { useApp } from '../../../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { CategoryHero, TrustBar, ProcessGuide } from '../components/PageAddons';

export const Tshirts = () => {
  const { products, addToCart } = useApp();
  const [searchTshirts, setSearchTshirts] = useState('');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});

  const tshirtsProducts = products.filter(
    (p) => p.category?.toLowerCase() === 'tshirts'
  );

  const visibleTshirts = tshirtsProducts.filter(
    (p) =>
      !searchTshirts ||
      p.name?.toLowerCase().includes(searchTshirts.toLowerCase()) ||
      p.desc?.toLowerCase().includes(searchTshirts.toLowerCase())
  );

  return (
    <div className="page-wrapper bg-gray-50 min-h-screen">
      {/* Search Bar */}
      <div className="top-search-bar flex justify-center my-6">
        <div className="relative w-full max-w-md">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search t-shirts..."
            value={searchTshirts}
            onChange={(e) => setSearchTshirts(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm transition duration-200"
          />
        </div>
      </div>

      {/* Hero, Trust, Process */}
      <CategoryHero category="tshirts" />
      <TrustBar category="tshirts" />
      <ProcessGuide />

      {/* T-Shirts Section */}
      <section id="tshirts" className="product-section fade-in px-6 md:px-12 py-10">
        <div className="section-header flex items-center gap-3 mb-6">
          <FaTshirt className="text-indigo-600 text-2xl" />
          <div>
            <span className="section-tag text-indigo-600 font-semibold uppercase tracking-wide text-sm">
              Fashion
            </span>
            <h2 className="text-3xl font-bold text-gray-800 mt-1">
              Premium T-Shirts
            </h2>
          </div>
        </div>

        {/* Spotlight Featured Item */}
        {visibleTshirts.length === 1 && !searchTshirts ? (
          <div className="product-spotlight flex flex-col md:flex-row gap-6 bg-white rounded-xl shadow-md p-6">
            <div className="spotlight-image-container flex-1">
              <img
                src={visibleTshirts[0].img}
                alt={visibleTshirts[0].name}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <div className="spotlight-info flex-1 flex flex-col gap-4 justify-center">
              <span className="spotlight-tag text-indigo-600 font-semibold uppercase text-sm">
                Featured Item
              </span>
              <h2 className="text-2xl font-bold text-gray-800">{visibleTshirts[0].name}</h2>
              <p className="text-gray-600">{visibleTshirts[0].desc}</p>
              <ProductCard
                product={visibleTshirts[0]}
                categoryType="tshirts"
                selectedSize={selectedSizes[visibleTshirts[0].id]}
                setSelectedSize={(sz) =>
                  setSelectedSizes((prev) => ({ ...prev, [visibleTshirts[0].id]: sz }))
                }
                addToCart={addToCart}
              />
            </div>
          </div>
        ) : (
          // Grid of products
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {visibleTshirts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryType="tshirts"
                selectedSize={selectedSizes[product.id]}
                setSelectedSize={(sz) =>
                  setSelectedSizes((prev) => ({ ...prev, [product.id]: sz }))
                }
                addToCart={addToCart}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};