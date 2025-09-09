import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {  FiHeart, FiShoppingBag, FiTrash2, FiStar } from 'react-icons/fi';

const WishlistPage: React.FC = () => {
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      name: 'Designer Handbag',
      price: 459,
      originalPrice: 599,
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
      reviews: 203,
      inStock: true,
    },
    {
      id: 2,
      name: 'Pleated Midi Skirt',
      price: 129,
      image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.6,
      reviews: 78,
      inStock: true,
    },
    {
      id: 3,
      name: 'Silk Blouse',
      price: 159,
      image: 'https://images.pexels.com/photos/1721558/pexels-photo-1721558.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.8,
      reviews: 92,
      inStock: false,
    },
  ]);

  const removeFromWishlist = (id: number) => {
    setWishlistItems(items => items.filter(item => item.id !== id));
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="card max-w-md mx-auto">
            <FiHeart size={48} className="mx-auto text-secondary mb-4" />
            <h1 className="text-2xl font-bold mb-2">Your wishlist is empty</h1>
            <p className="text-secondary mb-6">Save items you love to your wishlist and shop them later.</p>
            <Link to="/products" className="btn-primary">
              Discover Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">My Wishlist ({wishlistItems.length} items)</h1>
          <Link to="/products" className="btn-secondary">
            Continue Shopping
          </Link>
        </div>

        {/* Wishlist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistItems.map((item) => (
            <div key={item.id} className="card p-0 overflow-hidden group relative">
              {/* Remove Button */}
              <button
                onClick={() => removeFromWishlist(item.id)}
                className="absolute top-3 right-3 z-10 p-2 bg-white rounded-full shadow-subtle hover:shadow-card transition-all duration-300 opacity-0 group-hover:opacity-100"
                aria-label="Remove from wishlist"
              >
                <FiTrash2 size={16} className="text-red-500" />
              </button>

              {/* Product Image */}
              <Link to={`/product/${item.id}`} className="block relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {!item.inStock && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <span className="bg-white text-primary px-3 py-1 rounded-full text-sm font-medium">
                      Out of Stock
                    </span>
                  </div>
                )}
              </Link>

              {/* Product Info */}
              <div className="p-4">
                <Link
                  to={`/product/${item.id}`}
                  className="font-semibold hover:text-accent transition-colors duration-300 block mb-2"
                >
                  {item.name}
                </Link>

                {/* Rating */}
                <div className="flex items-center mb-2">
                  <FiStar className="text-yellow-400 fill-current" size={14} />
                  <span className="ml-1 text-sm text-secondary">
                    {item.rating} ({item.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-lg font-bold text-accent">${item.price}</span>
                  {item.originalPrice && (
                    <span className="text-sm text-secondary line-through">
                      ${item.originalPrice}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="space-y-2">
                  {item.inStock ? (
                    <button className="btn-primary w-full text-sm flex items-center justify-center">
                      <FiShoppingBag size={16} className="mr-2" />
                      Add to Cart
                    </button>
                  ) : (
                    <button className="btn-secondary w-full text-sm" disabled>
                      Notify When Available
                    </button>
                  )}
                  <Link
                    to={`/product/${item.id}`}
                    className="btn-secondary w-full text-sm text-center block"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Continue Shopping */}
        <div className="text-center mt-12">
          <Link to="/products" className="btn-secondary">
            Discover More Products
          </Link>
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;