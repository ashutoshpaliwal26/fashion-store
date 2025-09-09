import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiStar, FiEye } from 'react-icons/fi';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  colors: string[];
  sizes: string[];
  isNew: boolean;
  isSale: boolean;
}

interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
}

const ProductCard: React.FC<ProductCardProps> = ({ product, viewMode = 'grid' }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  const colorMap: { [key: string]: string } = {
    black: '#000000',
    white: '#FFFFFF',
    navy: '#1E3A8A',
    burgundy: '#7C2D12',
    cream: '#FEF3C7',
    gray: '#6B7280',
    camel: '#D2B48C',
    charcoal: '#374151',
    brown: '#92400E',
    tan: '#D2B48C',
    olive: '#65A30D',
    blush: '#FDF2F8',
  };

  if (viewMode === 'list') {
    return (
      <div className="card flex flex-col sm:flex-row gap-6 group">
        <div className="relative w-full sm:w-48 flex-shrink-0">
          <Link to={`/product/${product.id}`}>
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-64 sm:h-48 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
            />
          </Link>
          
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.isNew && (
              <span className="bg-accent text-white text-xs px-2 py-1 rounded-full font-medium">
                New
              </span>
            )}
            {product.isSale && (
              <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                Sale
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={() => setIsWishlisted(!isWishlisted)}
            className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-subtle hover:shadow-card transition-all duration-300"
          >
            <FiHeart
              size={16}
              className={isWishlisted ? 'text-red-500 fill-current' : 'text-secondary'}
            />
          </button>
        </div>

        <div className="flex-1 flex flex-col justify-between">
          <div>
            <Link to={`/product/${product.id}`}>
              <h3 className="font-semibold text-lg mb-2 hover:text-accent transition-colors duration-300">
                {product.name}
              </h3>
            </Link>

            <div className="flex items-center mb-3">
              <div className="flex items-center">
                <FiStar className="text-yellow-400 fill-current" size={14} />
                <span className="ml-1 text-sm text-secondary">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-secondary">Colors:</span>
                <div className="flex gap-1">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-4 h-4 rounded-full border-2 ${
                        selectedColor === color ? 'border-accent' : 'border-gray-200'
                      }`}
                      style={{ backgroundColor: colorMap[color] }}
                      title={color}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-secondary">Sizes:</span>
                <span className="text-sm">{product.sizes.join(', ')}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-accent">${product.price}</span>
              {product.originalPrice && (
                <span className="text-sm text-secondary line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <Link
                to={`/product/${product.id}`}
                className="btn-secondary flex items-center"
              >
                <FiEye size={16} className="mr-2" />
                Quick View
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card p-0 overflow-hidden group">
      <div className="relative">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.isNew && (
            <span className="bg-accent text-white text-xs px-2 py-1 rounded-full font-medium">
              New
            </span>
          )}
          {product.isSale && (
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
              Sale
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-subtle hover:shadow-card transition-all duration-300 opacity-0 group-hover:opacity-100"
        >
          <FiHeart
            size={16}
            className={isWishlisted ? 'text-red-500 fill-current' : 'text-secondary'}
          />
        </button>

        {/* Quick View Button */}
        <Link
          to={`/product/${product.id}`}
          className="absolute inset-x-3 bottom-3 btn-primary text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          Quick View
        </Link>
      </div>

      <div className="p-4">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-lg mb-2 hover:text-accent transition-colors duration-300">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center mb-3">
          <div className="flex items-center">
            <FiStar className="text-yellow-400 fill-current" size={14} />
            <span className="ml-1 text-sm text-secondary">
              {product.rating} ({product.reviews})
            </span>
          </div>
        </div>

        {/* Color Options */}
        <div className="flex items-center gap-1 mb-3">
          {product.colors.map((color) => (
            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              className={`w-4 h-4 rounded-full border-2 ${
                selectedColor === color ? 'border-accent' : 'border-gray-200'
              }`}
              style={{ backgroundColor: colorMap[color] }}
              title={color}
            />
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-accent">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-secondary line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;