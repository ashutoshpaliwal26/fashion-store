import React, { useState } from 'react';
import { FiChevronDown, FiChevronUp, FiLock, FiCreditCard, FiTruck } from 'react-icons/fi';

const CheckoutPage: React.FC = () => {
  const [expandedSections, setExpandedSections] = useState({
    shipping: true,
    payment: false,
    review: false,
  });

  const [isGuestCheckout, setIsGuestCheckout] = useState(true);

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Mock cart data
  const cartItems = [
    {
      id: 1,
      name: 'Silk Midi Dress',
      price: 299,
      quantity: 1,
      size: 'M',
      color: 'Black',
      image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      id: 2,
      name: 'Cashmere Sweater',
      price: 189,
      quantity: 1,
      size: 'S',
      color: 'Cream',
      image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 200 ? 0 : 15;
  const tax = Math.round(subtotal * 0.08);
  const total = subtotal + shipping + tax;

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Guest Checkout Option */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Account</h2>
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="checkout-type"
                      checked={isGuestCheckout}
                      onChange={() => setIsGuestCheckout(true)}
                      className="text-accent focus:ring-accent"
                    />
                    <span className="ml-2">Guest Checkout</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="checkout-type"
                      checked={!isGuestCheckout}
                      onChange={() => setIsGuestCheckout(false)}
                      className="text-accent focus:ring-accent"
                    />
                    <span className="ml-2">Create Account</span>
                  </label>
                </div>
                <input
                  type="email"
                  placeholder="Email address"
                  className="input-field"
                />
              </div>
            </div>

            {/* Shipping Information */}
            <div className="card">
              <button
                onClick={() => toggleSection('shipping')}
                className="flex items-center justify-between w-full text-left mb-4"
              >
                <div className="flex items-center">
                  <FiTruck className="mr-3 text-accent" size={20} />
                  <h2 className="text-xl font-semibold">Shipping Information</h2>
                </div>
                {expandedSections.shipping ? <FiChevronUp size={20} /> : <FiChevronDown size={20} />}
              </button>

              {expandedSections.shipping && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="First Name"
                      className="input-field"
                    />
                    <input
                      type="text"
                      placeholder="Last Name"
                      className="input-field"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Address"
                    className="input-field"
                  />
                  <input
                    type="text"
                    placeholder="Apartment, suite, etc. (optional)"
                    className="input-field"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <input
                      type="text"
                      placeholder="City"
                      className="input-field"
                    />
                    <select className="input-field">
                      <option>State</option>
                      <option>California</option>
                      <option>New York</option>
                      <option>Texas</option>
                    </select>
                    <input
                      type="text"
                      placeholder="ZIP Code"
                      className="input-field"
                    />
                  </div>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="input-field"
                  />
                </div>
              )}
            </div>

            {/* Payment Information */}
            <div className="card">
              <button
                onClick={() => toggleSection('payment')}
                className="flex items-center justify-between w-full text-left mb-4"
              >
                <div className="flex items-center">
                  <FiCreditCard className="mr-3 text-accent" size={20} />
                  <h2 className="text-xl font-semibold">Payment Information</h2>
                </div>
                {expandedSections.payment ? <FiChevronUp size={20} /> : <FiChevronDown size={20} />}
              </button>

              {expandedSections.payment && (
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Card Number"
                    className="input-field"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="input-field"
                    />
                    <input
                      type="text"
                      placeholder="CVV"
                      className="input-field"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Name on Card"
                    className="input-field"
                  />
                  
                  {/* Trust Badges */}
                  <div className="flex items-center justify-center space-x-4 pt-4 border-t border-gray-200">
                    <div className="flex items-center text-sm text-secondary">
                      <FiLock size={16} className="mr-1" />
                      Secure Payment
                    </div>
                    <div className="text-sm text-secondary">SSL Encrypted</div>
                  </div>
                </div>
              )}
            </div>

            {/* Order Review */}
            <div className="card">
              <button
                onClick={() => toggleSection('review')}
                className="flex items-center justify-between w-full text-left mb-4"
              >
                <h2 className="text-xl font-semibold">Review Order</h2>
                {expandedSections.review ? <FiChevronUp size={20} /> : <FiChevronDown size={20} />}
              </button>

              {expandedSections.review && (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center space-x-4 py-4 border-b border-gray-200 last:border-b-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium">{item.name}</h3>
                        <p className="text-sm text-secondary">
                          Size: {item.size}, Color: {item.color}
                        </p>
                        <p className="text-sm text-secondary">Qty: {item.quantity}</p>
                      </div>
                      <span className="font-semibold">${item.price}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card sticky top-8">
              <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center space-x-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-sm">{item.name}</h3>
                      <p className="text-xs text-secondary">
                        {item.size} • {item.color} • Qty: {item.quantity}
                      </p>
                    </div>
                    <span className="font-semibold text-sm">${item.price}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 py-4 border-t border-gray-200">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping}`}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>${tax}</span>
                </div>
                <div className="flex justify-between font-semibold text-lg pt-3 border-t border-gray-200">
                  <span>Total</span>
                  <span>${total}</span>
                </div>
              </div>

              <button className="btn-primary w-full mt-6">
                Complete Order
              </button>

              <p className="text-xs text-secondary text-center mt-4">
                By placing your order, you agree to our Terms of Service and Privacy Policy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;