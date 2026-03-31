import { useState } from 'react';
import { FaProjectDiagram, FaSearch } from 'react-icons/fa';
import { useApp } from '../../../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { CategoryHero, TrustBar, ProcessGuide } from '../components/PageAddons';

export const OtherProjects = () => {
  const { products, addToCart } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  const otherProducts = products.filter(
    (p) => p.category?.toLowerCase() === 'other'
  );

  const visibleProducts = otherProducts.filter(
    (p) =>
      !searchQuery ||
      p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.desc?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="page-wrapper bg-gray-50 min-h-screen">
      {/* Search Bar */}
      <div className="top-search-bar flex justify-center my-6">
        <div className="relative w-full max-w-md">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search other projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm transition duration-200"
          />
        </div>
      </div>

      {/* Hero & Trust Sections */}
      <CategoryHero category="other" />
      <TrustBar category="other" />
      <ProcessGuide />

      {/* Projects Section */}
      <section className="product-section fade-in px-6 md:px-12 py-10">
        <div className="section-header flex items-center gap-3 mb-8">
          <FaProjectDiagram className="text-indigo-600 text-2xl" />
          <div>
            <span className="section-tag text-indigo-600 font-semibold uppercase tracking-wide text-sm">
              Expansion & Community
            </span>
            <h2 className="text-3xl font-bold text-gray-800 mt-1">
              Other Projects
            </h2>
          </div>
        </div>

        {/* Products Grid */}
        {visibleProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryType="other"
                addToCart={addToCart}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state text-center p-16 bg-white rounded-xl shadow-md">
            <p className="text-gray-500 text-lg">
              New initiatives coming soon! Stay tuned for more CSA projects.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};