import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { FiHeart, FiStar, FiMinus, FiPlus, FiShoppingBag, FiShare2, FiChevronDown, FiChevronUp } from 'react-icons/fi';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('black');
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    description: true,
    sizeGuide: false,
    reviews: false,
    shipping: false,
  });

  // Mock product data
  const product = {
    id: 1,
    name: 'Silk Midi Dress',
    price: 299,
    originalPrice: 399,
    rating: 4.8,
    reviews: 124,
    description: 'Crafted from luxurious silk, this midi dress features a timeless silhouette that flatters every figure. The elegant drape and sophisticated cut make it perfect for both day and evening occasions.',
    features: [
      '100% Pure Silk',
      'Midi Length',
      'Side Zip Closure',
      'Fully Lined',
      'Dry Clean Only',
    ],
    images: [
      'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1721558/pexels-photo-1721558.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    colors: [
      { name: 'Black', value: '#000000' },
      { name: 'Navy', value: '#1E3A8A' },
      { name: 'Burgundy', value: '#7C2D12' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    inStock: true,
    stockCount: 12,
  };

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product.stockCount) {
      setQuantity(newQuantity);
    }
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-w-3 aspect-h-4 bg-container rounded-lg overflow-hidden">
              <img
                src={product.images[activeImageIndex]}
                alt={product.name}
                className="w-full h-96 lg:h-[600px] object-cover"
              />
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-3 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImageIndex(index)}
                  className={`aspect-w-3 aspect-h-4 bg-container rounded-lg overflow-hidden border-2 transition-colors duration-300 ${
                    activeImageIndex === index ? 'border-accent' : 'border-transparent'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-24 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Information */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      size={16}
                      className={i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <span className="ml-2 text-sm text-secondary">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl font-bold text-accent">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-xl text-secondary line-through">
                    ${product.originalPrice}
                  </span>
                )}
                {product.originalPrice && (
                  <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-sm font-medium">
                    Save ${product.originalPrice - product.price}
                  </span>
                )}
              </div>
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="font-medium mb-3">Color: {selectedColor}</h3>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name.toLowerCase())}
                    className={`w-10 h-10 rounded-full border-2 transition-colors duration-300 ${
                      selectedColor === color.name.toLowerCase() ? 'border-accent' : 'border-gray-200'
                    }`}
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="font-medium mb-3">Size: {selectedSize}</h3>
              <div className="grid grid-cols-5 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 text-center border rounded-lg transition-colors duration-300 ${
                      selectedSize === size
                        ? 'border-accent bg-accent text-white'
                        : 'border-gray-200 hover:border-accent'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <button className="text-accent text-sm mt-2 hover:underline">
                Size Guide
              </button>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="font-medium mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-200 rounded-lg">
                  <button
                    onClick={() => handleQuantityChange(-1)}
                    className="p-3 hover:bg-light transition-colors duration-300"
                    disabled={quantity <= 1}
                  >
                    <FiMinus size={16} />
                  </button>
                  <span className="px-4 py-3 font-medium">{quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(1)}
                    className="p-3 hover:bg-light transition-colors duration-300"
                    disabled={quantity >= product.stockCount}
                  >
                    <FiPlus size={16} />
                  </button>
                </div>
                <span className="text-sm text-secondary">
                  {product.stockCount} items left
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <button className="btn-primary w-full flex items-center justify-center">
                <FiShoppingBag size={20} className="mr-2" />
                Add to Cart
              </button>
              
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={`btn-secondary flex items-center justify-center ${
                    isWishlisted ? 'text-red-500' : ''
                  }`}
                >
                  <FiHeart 
                    size={16} 
                    className={`mr-2 ${isWishlisted ? 'fill-current' : ''}`} 
                  />
                  {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
                </button>
                
                <button className="btn-secondary flex items-center justify-center">
                  <FiShare2 size={16} className="mr-2" />
                  Share
                </button>
              </div>
            </div>

            {/* Product Details Accordions */}
            <div className="space-y-4 pt-8 border-t border-gray-200">
              {/* Description */}
              <div>
                <button
                  onClick={() => toggleSection('description')}
                  className="flex items-center justify-between w-full text-left font-medium py-3"
                >
                  Description
                  {expandedSections.description ? <FiChevronUp size={20} /> : <FiChevronDown size={20} />}
                </button>
                {expandedSections.description && (
                  <div className="pb-4">
                    <p className="text-secondary mb-4">{product.description}</p>
                    <ul className="space-y-1">
                      {product.features.map((feature, index) => (
                        <li key={index} className="text-sm text-secondary flex items-center">
                          <span className="w-1 h-1 bg-accent rounded-full mr-3"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Size Guide */}
              <div>
                <button
                  onClick={() => toggleSection('sizeGuide')}
                  className="flex items-center justify-between w-full text-left font-medium py-3 border-t border-gray-200"
                >
                  Size Guide
                  {expandedSections.sizeGuide ? <FiChevronUp size={20} /> : <FiChevronDown size={20} />}
                </button>
                {expandedSections.sizeGuide && (
                  <div className="pb-4">
                    <p className="text-secondary mb-4">Find your perfect fit with our size guide.</p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-2">Size</th>
                            <th className="text-left py-2">Bust</th>
                            <th className="text-left py-2">Waist</th>
                            <th className="text-left py-2">Hips</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b">
                            <td className="py-2">XS</td>
                            <td className="py-2">32"</td>
                            <td className="py-2">24"</td>
                            <td className="py-2">34"</td>
                          </tr>
                          <tr className="border-b">
                            <td className="py-2">S</td>
                            <td className="py-2">34"</td>
                            <td className="py-2">26"</td>
                            <td className="py-2">36"</td>
                          </tr>
                          <tr className="border-b">
                            <td className="py-2">M</td>
                            <td className="py-2">36"</td>
                            <td className="py-2">28"</td>
                            <td className="py-2">38"</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>

              {/* Reviews */}
              <div>
                <button
                  onClick={() => toggleSection('reviews')}
                  className="flex items-center justify-between w-full text-left font-medium py-3 border-t border-gray-200"
                >
                  Customer Reviews ({product.reviews})
                  {expandedSections.reviews ? <FiChevronUp size={20} /> : <FiChevronDown size={20} />}
                </button>
                {expandedSections.reviews && (
                  <div className="pb-4">
                    <p className="text-secondary">Customer reviews will be displayed here.</p>
                  </div>
                )}
              </div>

              {/* Shipping */}
              <div>
                <button
                  onClick={() => toggleSection('shipping')}
                  className="flex items-center justify-between w-full text-left font-medium py-3 border-t border-gray-200"
                >
                  Shipping & Returns
                  {expandedSections.shipping ? <FiChevronUp size={20} /> : <FiChevronDown size={20} />}
                </button>
                {expandedSections.shipping && (
                  <div className="pb-4">
                    <div className="space-y-2 text-sm text-secondary">
                      <p>• Free shipping on orders over $200</p>
                      <p>• Standard delivery: 3-5 business days</p>
                      <p>• Express delivery: 1-2 business days</p>
                      <p>• 30-day return policy</p>
                      <p>• Free returns and exchanges</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;