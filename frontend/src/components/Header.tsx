import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  FiSearch, 
  FiUser, 
  FiHeart, 
  FiShoppingBag, 
  FiMenu, 
  FiX,
  FiChevronDown,
  FiChevronUp
} from 'react-icons/fi';

type NavItem = {
  name: string;
  path: string;
  submenu?: NavItem[];
};

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
    setActiveDropdown(null);
  }, [location]);

  // Handle scroll effect for header shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchExpanded(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navigationLinks: NavItem[] = [
    { 
      name: 'Women', 
      path: '/women',
      submenu: [
        { name: 'New Arrivals', path: '/women/new-arrivals' },
        { name: 'Dresses', path: '/women/dresses' },
        { name: 'Tops', path: '/women/tops' },
        { name: 'Bottoms', path: '/women/bottoms' },
      ]
    },
    { 
      name: 'Men', 
      path: '/men',
      submenu: [
        { name: 'New Arrivals', path: '/men/new-arrivals' },
        { name: 'Shirts', path: '/men/shirts' },
        { name: 'Pants', path: '/men/pants' },
        { name: 'Accessories', path: '/men/accessories' },
      ]
    },
    { 
      name: 'Accessories', 
      path: '/accessories',
      submenu: [
        { name: 'Bags', path: '/accessories/bags' },
        { name: 'Jewelry', path: '/accessories/jewelry' },
        { name: 'Watches', path: '/accessories/watches' },
        { name: 'Sunglasses', path: '/accessories/sunglasses' },
      ]
    },
    { name: 'New In', path: '/new-arrivals' },
    { name: 'Sale', path: '/sale' }
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      setActiveDropdown(null);
    }
  };

  const toggleSearch = () => {
    setIsSearchExpanded(!isSearchExpanded);
    if (!isSearchExpanded) {
      setTimeout(() => {
        const searchInput = document.querySelector('input[type="text"]') as HTMLInputElement;
        searchInput?.focus();
      }, 100);
    }
  };

  const toggleDropdown = (name: string) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
  };

  const isActive = (path: string): boolean => {
    return location.pathname === path || 
           (path !== '/' && location.pathname.startsWith(`${path}/`));
  };

  return (
    <header 
      className={`sticky top-0 z-50 bg-white transition-all duration-300 ${
        isScrolled ? 'shadow-md' : 'shadow-sm'
      }`}
      data-testid="header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
        {/* Top Bar */}
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={toggleMenu}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>

          {/* Logo */}
          <Link 
            to="/" 
            className="text-2xl font-bold text-gray-900 hover:text-gray-700 transition-colors duration-200"
          >
            LUXE
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigationLinks.map((link) => (
              <div key={link.name} className="relative group">
                <button
                  onClick={() => link.submenu ? toggleDropdown(link.name) : navigate(link.path)}
                  className={`flex items-center px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive(link.path) 
                      ? 'text-gray-900 font-semibold' 
                      : 'text-gray-700 hover:text-gray-900'
                  }`}
                >
                  {link.name}
                  {link.submenu && (
                    <FiChevronDown className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
                  )}
                </button>
                
                {/* Desktop Dropdown */}
                {link.submenu && (
                  <div className="absolute left-0 mt-1 w-56 origin-top-left bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                    <div className="py-1">
                      {link.submenu.map((subItem) => (
                        <Link
                          key={subItem.name}
                          to={subItem.path}
                          className={`block px-4 py-2 text-sm ${
                            isActive(subItem.path)
                              ? 'bg-gray-100 text-gray-900 font-medium'
                              : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                          }`}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-4">
            <div ref={searchRef} className="relative w-full">
              <input
                id="search-input"
                type="text"
                placeholder="Search for products..."
                className={`w-full px-4 py-2 pl-10 text-sm border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 ${
                  isSearchExpanded ? 'pr-10' : ''
                }`}
              />
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              {isSearchExpanded && (
                <button 
                  onClick={toggleSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <FiX size={18} />
                </button>
              )}
            </div>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button
              onClick={toggleSearch}
              className="p-2 text-gray-700 hover:text-gray-900 md:hidden"
              aria-label="Search"
            >
              <FiSearch size={20} />
            </button>
            
            <Link 
              to="/account" 
              className="hidden md:block p-2 text-gray-700 hover:text-gray-900 transition-colors duration-200"
              aria-label="My Account"
            >
              <FiUser size={20} />
            </Link>
            
            <Link 
              to="/wishlist" 
              className="p-2 text-gray-700 hover:text-gray-900 transition-colors duration-200 relative"
              aria-label="Wishlist"
            >
              <FiHeart size={20} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                3
              </span>
            </Link>
            
            <Link 
              to="/cart" 
              className="p-2 text-gray-700 hover:text-gray-900 transition-colors duration-200 relative"
              aria-label="Shopping Cart"
            >
              <FiShoppingBag size={20} />
              <span className="absolute -top-1 -right-1 bg-gray-900 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                2
              </span>
            </Link>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {isSearchExpanded && (
          <div className="md:hidden py-3 px-4 border-t border-gray-100">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for products..."
                className="w-full px-4 py-2 pl-10 text-sm border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                autoFocus
              />
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
          </div>
        )}

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white">
            <nav className="px-2 pt-2 pb-4 space-y-1">
              {navigationLinks.map((link) => (
                <div key={link.name} className="relative">
                  <button
                    onClick={() => link.submenu ? toggleDropdown(link.name) : navigate(link.path)}
                    className={`w-full flex items-center justify-between px-3 py-2 text-base font-medium rounded-md ${
                      isActive(link.path)
                        ? 'bg-gray-100 text-gray-900'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <span>{link.name}</span>
                    {link.submenu && (
                      activeDropdown === link.name ? <FiChevronUp /> : <FiChevronDown />
                    )}
                  </button>
                  
                  {/* Mobile Dropdown */}
                  {link.submenu && activeDropdown === link.name && (
                    <div className="pl-4 mt-1 space-y-1">
                      {link.submenu.map((subItem) => (
                        <Link
                          key={subItem.name}
                          to={subItem.path}
                          className={`block px-3 py-2 text-sm font-medium rounded-md ${
                            isActive(subItem.path)
                              ? 'bg-gray-100 text-gray-900 font-semibold'
                              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                          }`}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              
              <div className="border-t border-gray-200 pt-2 mt-2">
                <Link
                  to="/account"
                  className="flex items-center px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 rounded-md"
                >
                  <FiUser className="mr-3" size={18} />
                  My Account
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;