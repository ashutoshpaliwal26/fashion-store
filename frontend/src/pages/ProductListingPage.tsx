import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import FilterModule from '../components/FilterModule';
import { FiGrid, FiList, FiFilter } from 'react-icons/fi';

const ProductListingPage: React.FC = () => {
  const { category } = useParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Mock product data
  const products = [
    {
      id: 1,
      name: 'Silk Midi Dress',
      price: 299,
      originalPrice: 399,
      image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.8,
      reviews: 124,
      colors: ['black', 'navy', 'burgundy'],
      sizes: ['XS', 'S', 'M', 'L'],
      isNew: true,
      isSale: true,
    },
    {
      id: 2,
      name: 'Cashmere Sweater',
      price: 189,
      image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
      reviews: 89,
      colors: ['cream', 'gray', 'camel'],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      isNew: false,
      isSale: false,
    },
    {
      id: 3,
      name: 'Tailored Blazer',
      price: 349,
      image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.7,
      reviews: 156,
      colors: ['black', 'navy', 'charcoal'],
      sizes: ['XS', 'S', 'M', 'L'],
      isNew: true,
      isSale: false,
    },
    {
      id: 4,
      name: 'Designer Handbag',
      price: 459,
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
      reviews: 203,
      colors: ['black', 'brown', 'tan'],
      sizes: ['One Size'],
      isNew: false,
      isSale: false,
    },
    {
      id: 5,
      name: 'Pleated Midi Skirt',
      price: 129,
      originalPrice: 179,
      image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.6,
      reviews: 78,
      colors: ['black', 'navy', 'olive'],
      sizes: ['XS', 'S', 'M', 'L'],
      isNew: false,
      isSale: true,
    },
    {
      id: 6,
      name: 'Silk Blouse',
      price: 159,
      image: 'https://images.pexels.com/photos/1721558/pexels-photo-1721558.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.8,
      reviews: 92,
      colors: ['white', 'cream', 'blush'],
      sizes: ['XS', 'S', 'M', 'L'],
      isNew: true,
      isSale: false,
    },
  ];

  const getCategoryTitle = () => {
    if (!category) return 'All Products';
    return category.charAt(0).toUpperCase() + category.slice(1);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">{getCategoryTitle()}</h1>
            <p className="text-secondary">
              Showing {products.length} products
            </p>
          </div>

          <div className="flex items-center space-x-4 mt-4 lg:mt-0">
            {/* View Mode Toggle */}
            <div className="hidden sm:flex items-center bg-container rounded-lg p-1 shadow-subtle">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md transition-colors duration-300 ${
                  viewMode === 'grid' 
                    ? 'bg-accent text-white' 
                    : 'text-secondary hover:text-primary'
                }`}
              >
                <FiGrid size={18} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-md transition-colors duration-300 ${
                  viewMode === 'list' 
                    ? 'bg-accent text-white' 
                    : 'text-secondary hover:text-primary'
                }`}
              >
                <FiList size={18} />
              </button>
            </div>

            {/* Sort Dropdown */}
            <select className="input-field py-2 pr-8">
              <option>Sort by: Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest First</option>
              <option>Best Rating</option>
            </select>

            {/* Mobile Filter Button */}
            <button
              onClick={() => setIsFilterOpen(true)}
              className="lg:hidden btn-secondary flex items-center"
            >
              <FiFilter size={16} className="mr-2" />
              Filter
            </button>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Filter Sidebar */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <FilterModule />
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' 
                : 'grid-cols-1'
            }`}>
              {products.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  viewMode={viewMode}
                />
              ))}
            </div>

            {/* Load More Button */}
            <div className="text-center mt-12">
              <button className="btn-secondary">
                Load More Products
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Filter Modal */}
        {isFilterOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-black bg-opacity-50">
            <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-container">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold">Filters</h2>
                  <button
                    onClick={() => setIsFilterOpen(false)}
                    className="p-2 hover:bg-light rounded-lg transition-colors duration-300"
                  >
                    ×
                  </button>
                </div>
                <FilterModule />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductListingPage;