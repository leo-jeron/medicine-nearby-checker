import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import SearchResults from './pages/SearchResults';
import MedicineDetails from './pages/MedicineDetails';
import PharmacyDashboard from './pages/PharmacyDashboard';
import Login from './pages/Login';
import PharmacyLogin from './pages/PharmacyLogin';
import Cart from './pages/Cart';
import OrderSuccess from './pages/OrderSuccess';
import PublicHistory from './pages/PublicHistory';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<SearchResults />} />
              <Route path="/medicine/:id" element={<MedicineDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/order-success" element={<OrderSuccess />} />
              <Route path="/login" element={<Login />} />
              <Route path="/pharmacy-login" element={<PharmacyLogin />} />
              <Route path="/public-history" element={<PublicHistory />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute requirePharmacyOwner={true}>
                    <PharmacyDashboard />
                  </ProtectedRoute>
                }
              />
            </Routes>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
