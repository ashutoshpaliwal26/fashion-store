import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiStar } from "react-icons/fi";

const HomePage: React.FC = () => {
  // Add touch-action for better mobile scrolling
  useEffect(() => {
    document.body.style.touchAction = 'manipulation';
    return () => {
      document.body.style.touchAction = '';
    };
  }, []);
  const featuredProducts = [
    {
      id: 1,
      name: "Silk Midi Dress",
      price: "$299",
      image:
        "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.8,
    },
    {
      id: 2,
      name: "Cashmere Sweater",
      price: "$189",
      image:
        "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.9,
    },
    {
      id: 3,
      name: "Tailored Blazer",
      price: "$349",
      image:
        "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.7,
    },
    {
      id: 4,
      name: "Designer Handbag",
      price: "$459",
      image:
        "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.9,
    },
  ];

  const collections = [
    {
      name: "Spring Collection",
      description: "Fresh, vibrant pieces for the new season",
      image:
        "https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800",
      link: "/products/spring",
    },
    {
      name: "Evening Wear",
      description: "Elegant pieces for special occasions",
      image:
        "https://images.pexels.com/photos/1721558/pexels-photo-1721558.jpeg?auto=compress&cs=tinysrgb&w=800",
      link: "/products/evening",
    },
  ];

  return (
    <div className="w-full overflow-x-hidden">
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url(https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=1200)",
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
            Discover Your Perfect Style
          </h1>
          <p className="text-lg md:text-xl mb-8 text-balance opacity-90">
            Curated fashion pieces that define elegance and sophistication
          </p>
          <Link
            to="/products"
            className="inline-flex items-center bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-all duration-300 hover:shadow-lg"
          >
            Shop Now
            <FiArrowRight className="ml-2" size={20} />
          </Link>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">New Arrivals</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover the latest additions to our carefully curated collection
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {featuredProducts.map((product) => (
            <Link key={product.id} to={`/product/${product.id}`} className="group">
              <div className="bg-container rounded-lg shadow-md p-0 overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="aspect-w-3 aspect-h-4 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-accent">
                      {product.price}
                    </span>
                    <div className="flex items-center">
                      <FiStar className="text-yellow-400 fill-current" size={16} />
                      <span className="ml-1 text-sm text-gray-600">
                        {product.rating}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/products" className="bg-container border border-gray-200 text-primary px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:border-accent hover:shadow-md focus:outline-none focus:ring-2 focus:ring-accent/50 inline-flex items-center">
            View All Products
            <FiArrowRight className="ml-2" size={16} />
          </Link>
        </div>
      </section>

      {/* Collections */}
      <section className="py-16 bg-background">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Trending Collections</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Explore our handpicked collections designed for the modern woman
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-8 sm:mt-12">
            {collections.map((collection, index) => (
              <Link
                key={index}
                to={collection.link}
                className="group relative overflow-hidden rounded-lg"
              >
                <div className="aspect-w-16 aspect-h-9">
                  <img
                    src={collection.image}
                    alt={collection.name}
                    className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-40 transition-all duration-300"></div>
                <div className="absolute inset-0 flex items-center justify-center text-center text-white p-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{collection.name}</h3>
                    <p className="text-lg opacity-90 mb-4">
                      {collection.description}
                    </p>
                    <span className="inline-flex items-center text-white font-semibold">
                      Shop Collection
                      <FiArrowRight className="ml-2" size={16} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Stay in Style</h2>
          <p className="text-lg mb-8 opacity-90">
            Subscribe to our newsletter for exclusive offers and style inspiration
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-primary focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors duration-300">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
    </div>
  );
};

export default HomePage;
