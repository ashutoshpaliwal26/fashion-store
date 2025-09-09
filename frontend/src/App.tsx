import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import NewHeader from './components/NewHeader';
import {Toaster} from 'react-hot-toast'

// Import all pages
import HomePage from './pages/HomePage';
import ProductListingPage from './pages/ProductListingPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CheckoutPage from './pages/CheckoutPage';
import UserProfilePage from './pages/UserProfilePage';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

// Import the Footer component
import Footer from './components/Footer';

// Layout component for pages that need the header and footer
const MainLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen bg-white flex flex-col">
    <NewHeader />
    <main className="flex-grow w-full mx-auto px-4 sm:px-6 max-w-7xl py-6">
      {children}
    </main>
    <Footer />
  </div>
);

// Add viewport meta tag for mobile responsiveness
const addViewportMetaTag = () => {
  const viewportMeta = document.querySelector('meta[name="viewport"]');
  if (!viewportMeta) {
    const meta = document.createElement('meta');
    meta.name = 'viewport';
    meta.content = 'width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover';
    document.head.appendChild(meta);
  }
};

function App() {
  useEffect(() => {
    addViewportMetaTag();
  }, []);

  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID'}>
      <Toaster/>
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={
          <MainLayout>
            <HomePage />
          </MainLayout>
        } />

        {/* Products Routes */}
        <Route path="/products" element={
          <MainLayout>
            <ProductListingPage />
          </MainLayout>
        } />
        
        <Route path="/products/:category" element={
          <MainLayout>
            <ProductListingPage />
          </MainLayout>
        } />
        
        <Route path="/product/:id" element={
          <MainLayout>
            <ProductDetailPage />
          </MainLayout>
        } />

        {/* User Routes */}
        <Route path="/profile" element={
          <MainLayout>
            <UserProfilePage />
          </MainLayout>
        } />
        
        <Route path="/wishlist" element={
          <MainLayout>
            <WishlistPage />
          </MainLayout>
        } />

        {/* Checkout Flow */}
        <Route path="/cart" element={
          <MainLayout>
            <CartPage />
          </MainLayout>
        } />
        
        <Route path="/checkout" element={
          <MainLayout>
            <CheckoutPage />
          </MainLayout>
        } />

        {/* Auth Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        
        {/* 404 - Not Found */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
    </GoogleOAuthProvider>
  );
}

export default App;