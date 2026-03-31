import { useState } from 'react';
import { FaChair, FaSearch } from 'react-icons/fa';
import { useApp } from '../../../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { CategoryHero, TrustBar, ProcessGuide } from '../components/PageAddons';

export const Chairs = () => {
  const { products, addToCart } = useApp();
  const [searchChairs, setSearchChairs] = useState('');

  const chairsProducts = products.filter(
    (p) => p.category?.toLowerCase() === 'chairs'
  );

  const visibleChairs = chairsProducts.filter(
    (p) =>
      !searchChairs ||
      p.name?.toLowerCase().includes(searchChairs.toLowerCase()) ||
      p.desc?.toLowerCase().includes(searchChairs.toLowerCase())
  );

  return (
    <div className="page-wrapper bg-gray-50 min-h-screen">
      {/* Search Bar */}
      <div className="top-search-bar flex justify-center my-6">
        <div className="relative w-full max-w-md">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search chairs..."
            value={searchChairs}
            onChange={(e) => setSearchChairs(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm transition duration-200"
          />
        </div>
      </div>

      {/* Hero and Trust Section */}
      <CategoryHero category="chairs" />
      <TrustBar category="chairs" />
      <ProcessGuide />

      {/* Chairs Section */}
      <section id="chairs" className="product-section fade-in px-6 md:px-12 py-10">
        <div className="section-header flex items-center gap-3 mb-8">
          <FaChair className="text-indigo-600 text-2xl" />
          <div>
            <span className="section-tag text-indigo-600 font-semibold uppercase tracking-wide text-sm">
              Rental Services
            </span>
            <h2 className="text-3xl font-bold text-gray-800 mt-1">
              Event Chairs
            </h2>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {visibleChairs.length > 0 ? (
            visibleChairs.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryType="chairs"
                addToCart={addToCart}
                isRental={true}
              />
            ))
          ) : (
            <p className="col-span-full text-gray-500 text-center mt-10">
              No chairs found matching your search.
            </p>
          )}
        </div>
      </section>
    </div>
  );
};