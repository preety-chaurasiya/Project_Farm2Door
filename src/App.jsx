import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProductProvider } from './context/ProductContext';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import CategoryList from './pages/CategoryList';
import Wishlist from './pages/Wishlist';
import Account from './pages/Account';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';
import Cart from './pages/Cart';
import OrderHistory from './pages/OrderHistory';
import ProductDetail from './pages/ProductDetail'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ProductProvider>
          <div className="app-root">
            <Header />
            <main className="app-main">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/category/:category" element={<CategoryList />} />
                <Route path="/category" element={<CategoryList />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/account" element={<Account />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/orders" element={<OrderHistory />} />
                <Route path="/login" element={<Login />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                {/* Profile drawer is mounted once (not a separate page) */}
              </Routes>
            </main>
            {/* Mount Profile so the drawer is always available in the app (opened via events) */}
            <Profile />
            <BottomNav />
          </div>
        </ProductProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
