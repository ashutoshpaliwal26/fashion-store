import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  FiSearch, 
  FiUser, 
  FiHeart, 
  FiShoppingBag, 
  FiMenu, 
  FiX,
  FiChevronDown
} from 'react-icons/fi';

type NavItem = {
  name: string;
  path: string;
  submenu?: NavItem[];
};

const NewHeader: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Navigation links with submenus
  const navItems: NavItem[] = [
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

  // Close menu and reset states when route changes
  useEffect(() => {
    setIsMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Add scroll effect for header shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns and menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      
      // Close search if click is outside search area
      if (searchRef.current && !searchRef.current.contains(target)) {
        setIsSearchExpanded(false);
      }
      
      // Close profile dropdown if click is outside profile area
      if (profileRef.current && !profileRef.current.contains(target)) {
        setIsProfileOpen(false);
      }
      
      // Close mobile menu if click is outside menu and menu is open
      const menuButton = document.querySelector('[aria-label="Toggle menu"]');
      const mobileMenu = document.querySelector('.mobile-menu-container');
      
      if (isMenuOpen && 
          menuButton && 
          !menuButton.contains(target) && 
          mobileMenu && 
          !mobileMenu.contains(target)) {
        setIsMenuOpen(false);
      }
    };

    // Add both mousedown and touchstart for better mobile support
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside as EventListener);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside as EventListener);
    };
  }, [isMenuOpen]);

  const toggleMenu = (e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    setIsMenuOpen(prev => !prev);
    if (!isMenuOpen) {
      setActiveDropdown(null);
    }
  };

  const toggleSearch = () => {
    setIsSearchExpanded(!isSearchExpanded);
    if (!isSearchExpanded) {
      // Focus search input after animation
      setTimeout(() => {
        const searchInput = document.querySelector('input[type="text"]') as HTMLInputElement;
        searchInput?.focus();
      }, 100);
    }
  };

  const toggleDropdown = (name: string, e: React.MouseEvent) => {
    e.preventDefault();
    setActiveDropdown(prev => (prev === name ? null : name));
  };

  const handleNavItemClick = (item: NavItem, e: React.MouseEvent) => {
    if (item.submenu) {
      toggleDropdown(item.name, e);
    } else {
      navigate(item.path);
      setIsMenuOpen(false);
      setActiveDropdown(null);
    }
  };

  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  const handleProfileNavigation = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setIsProfileOpen(false);
    navigate(path);
  };

  const isActive = (path: string): boolean => {
    return pathname === path || (path !== '/' && pathname.startsWith(`${path}/`));
  };

  // Render navigation items
  const renderNavItems = (items: NavItem[], isMobile = false) => {
    return items.map((item) => (
      <div 
        key={item.name} 
        className={`relative group ${isMobile ? 'border-b border-gray-100 last:border-0' : ''}`}
        onMouseEnter={() => !isMobile && item.submenu && setActiveDropdown(item.name)}
        onMouseLeave={() => !isMobile && setActiveDropdown(null)}
      >
        <button
          onClick={(e) => handleNavItemClick(item, e)}
          className={`flex items-center justify-between w-full px-4 py-3 text-sm font-medium transition-colors duration-200 ${
            isActive(item.path)
              ? 'text-gray-900 font-semibold'
              : 'text-gray-700 hover:text-gray-900'
          } ${isMobile ? 'text-base w-full text-left' : 'px-3 py-2 rounded-lg hover:bg-gray-50'}`}
        >
          <span className="whitespace-nowrap">{item.name}</span>
          {item.submenu && (
            <span className={`ml-2 transition-transform duration-200 ${activeDropdown === item.name ? 'rotate-180' : ''}`}>
              <FiChevronDown size={16} />
            </span>
          )}
        </button>
        
        {/* Dropdown Menu */}
        {item.submenu && (isMobile || activeDropdown === item.name) && (
          <div 
            className={`bg-white ${
              isMobile 
                ? 'pl-4 border-l-2 border-gray-100' 
                : 'absolute left-0 top-full mt-1 min-w-[200px] rounded-lg shadow-lg ring-1 ring-black/5 py-1 z-50 animate-fadeIn'
            }`}
          >
            <div className="py-1">
              {item.submenu.map((subItem) => (
                <Link
                  key={subItem.path}
                  to={subItem.path}
                  onClick={() => {
                    if (isMobile) {
                      setIsMenuOpen(false);
                      setActiveDropdown(null);
                    }
                  }}
                  className={`block px-4 py-2.5 text-sm transition-colors ${
                    isActive(subItem.path)
                      ? 'bg-primary-50 text-primary-600 font-medium'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  } ${isMobile ? 'py-2.5' : 'px-4'}`}
                >
                  {subItem.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    ));
  };

  return (
    <header 
      className={`sticky top-0 z-50 bg-white transition-all duration-300 ${
        isScrolled ? 'shadow-md' : 'shadow-sm'
      }`}
      data-testid="header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
        {/* Main Navigation Bar */}
        <div className="flex items-center justify-between h-16 md:h-20 px-2 sm:px-0">
          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden -ml-1">
            <button
              onClick={toggleMenu}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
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
            {renderNavItems(navItems.filter(item => !['New In', 'Sale'].includes(item.name)))}
          </nav>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-4">
            <div ref={searchRef} className="relative w-full">
              <input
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

          {/* Action Icons */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button
              onClick={toggleSearch}
              className="p-2 text-gray-700 hover:text-gray-900 md:hidden"
              aria-label="Search"
            >
              <FiSearch size={20} />
            </button>
            
            <div className="relative" ref={profileRef}>
              <button
                onClick={toggleProfile}
                className="hidden md:flex items-center p-2 text-gray-700 hover:text-gray-900 transition-colors duration-200"
                aria-label="My Account"
                aria-expanded={isProfileOpen}
              >
                <FiUser size={20} />
              </button>
              
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                  <button
                    onClick={(e) => handleProfileNavigation(e, '/profile')}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    My Profile
                  </button>
                  <button
                    onClick={(e) => handleProfileNavigation(e, '/orders')}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    My Orders
                  </button>
                  <button
                    onClick={(e) => handleProfileNavigation(e, '/wishlist')}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Wishlist
                  </button>
                  <div className="border-t border-gray-100 my-1"></div>
                  <button
                    onClick={(e) => handleProfileNavigation(e, '/logout')}
                    className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
            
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
          <div className="md:hidden py-3 px-4 border-t border-gray-100 -mx-4 sm:-mx-6 px-6">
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
          <div className="mobile-menu-container md:hidden bg-white -mx-4 sm:-mx-6 px-4 sm:px-6 fixed inset-x-0 top-16 z-50 shadow-lg" onClick={(e) => e.stopPropagation()}>
            <nav className="px-2 pt-2 pb-4 space-y-1" onClick={(e) => e.stopPropagation()}>
              {renderNavItems(navItems, true)}
              
              <div className="border-t border-gray-200 pt-2 mt-2">
                <Link
                  to="/profile"
                  className="flex items-center px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 rounded-md"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <FiUser className="mr-3" size={18} />
                  My Profile
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default NewHeader;
