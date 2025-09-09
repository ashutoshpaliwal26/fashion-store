import React, { useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

interface FilterSection {
  title: string;
  isOpen: boolean;
}

const FilterModule: React.FC = () => {
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [sections, setSections] = useState<FilterSection[]>([
    { title: 'Category', isOpen: true },
    { title: 'Size', isOpen: true },
    { title: 'Color', isOpen: true },
    { title: 'Brand', isOpen: false },
    { title: 'Price', isOpen: true },
    { title: 'Rating', isOpen: false },
  ]);

  const toggleSection = (index: number) => {
    setSections(sections.map((section, i) => 
      i === index ? { ...section, isOpen: !section.isOpen } : section
    ));
  };

  const categories = [
    { name: 'Dresses', count: 45 },
    { name: 'Tops', count: 32 },
    { name: 'Bottoms', count: 28 },
    { name: 'Outerwear', count: 19 },
    { name: 'Accessories', count: 67 },
  ];

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  
  const colors = [
    { name: 'Black', value: '#000000' },
    { name: 'White', value: '#FFFFFF' },
    { name: 'Navy', value: '#1E3A8A' },
    { name: 'Gray', value: '#6B7280' },
    { name: 'Beige', value: '#F5F5DC' },
    { name: 'Brown', value: '#92400E' },
  ];

  const brands = [
    { name: 'LUXE', count: 23 },
    { name: 'Elegance', count: 18 },
    { name: 'Chic', count: 15 },
    { name: 'Modern', count: 12 },
  ];

  return (
    <div className="bg-container rounded-lg shadow-subtle p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold">Filters</h2>
        <button className="text-accent text-sm font-medium hover:underline">
          Clear All
        </button>
      </div>

      <div className="space-y-6">
        {/* Category Filter */}
        <div>
          <button
            onClick={() => toggleSection(0)}
            className="flex items-center justify-between w-full text-left font-medium mb-3"
          >
            Category
            {sections[0].isOpen ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
          </button>
          {sections[0].isOpen && (
            <div className="space-y-2">
              {categories.map((category) => (
                <label key={category.name} className="flex items-center">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 text-accent focus:ring-accent"
                  />
                  <span className="ml-2 text-sm flex-1">{category.name}</span>
                  <span className="text-xs text-secondary">({category.count})</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Size Filter */}
        <div>
          <button
            onClick={() => toggleSection(1)}
            className="flex items-center justify-between w-full text-left font-medium mb-3"
          >
            Size
            {sections[1].isOpen ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
          </button>
          {sections[1].isOpen && (
            <div className="grid grid-cols-3 gap-2">
              {sizes.map((size) => (
                <label key={size} className="flex items-center justify-center">
                  <input
                    type="checkbox"
                    className="sr-only"
                  />
                  <span className="w-full text-center py-2 border border-gray-200 rounded-lg text-sm hover:border-accent cursor-pointer transition-colors duration-300">
                    {size}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Color Filter */}
        <div>
          <button
            onClick={() => toggleSection(2)}
            className="flex items-center justify-between w-full text-left font-medium mb-3"
          >
            Color
            {sections[2].isOpen ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
          </button>
          {sections[2].isOpen && (
            <div className="grid grid-cols-6 gap-2">
              {colors.map((color) => (
                <label key={color.name} className="flex items-center justify-center">
                  <input
                    type="checkbox"
                    className="sr-only"
                  />
                  <span
                    className="w-8 h-8 rounded-full border-2 border-gray-200 hover:border-accent cursor-pointer transition-colors duration-300"
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                  />
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Brand Filter */}
        <div>
          <button
            onClick={() => toggleSection(3)}
            className="flex items-center justify-between w-full text-left font-medium mb-3"
          >
            Brand
            {sections[3].isOpen ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
          </button>
          {sections[3].isOpen && (
            <div className="space-y-2">
              {brands.map((brand) => (
                <label key={brand.name} className="flex items-center">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 text-accent focus:ring-accent"
                  />
                  <span className="ml-2 text-sm flex-1">{brand.name}</span>
                  <span className="text-xs text-secondary">({brand.count})</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Price Filter */}
        <div>
          <button
            onClick={() => toggleSection(4)}
            className="flex items-center justify-between w-full text-left font-medium mb-3"
          >
            Price
            {sections[4].isOpen ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
          </button>
          {sections[4].isOpen && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm text-secondary">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
              </div>
              <input
                type="range"
                min="0"
                max="1000"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                  className="input-field py-2 text-sm"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 1000])}
                  className="input-field py-2 text-sm"
                />
              </div>
            </div>
          )}
        </div>

        {/* Rating Filter */}
        <div>
          <button
            onClick={() => toggleSection(5)}
            className="flex items-center justify-between w-full text-left font-medium mb-3"
          >
            Rating
            {sections[5].isOpen ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
          </button>
          {sections[5].isOpen && (
            <div className="space-y-2">
              {[4, 3, 2, 1].map((rating) => (
                <label key={rating} className="flex items-center">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 text-accent focus:ring-accent"
                  />
                  <span className="ml-2 text-sm">
                    {rating}+ Stars
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Apply Filters Button */}
      <div className="mt-8 space-y-3">
        <button className="btn-primary w-full">
          Apply Filters
        </button>
        <button className="btn-secondary w-full">
          Reset Filters
        </button>
      </div>
    </div>
  );
};

export default FilterModule;