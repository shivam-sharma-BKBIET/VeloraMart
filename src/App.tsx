import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PromoPopup } from './components/PromoPopup';
import { ToastContainer } from './components/ToastContainer';
import { Home } from './pages/Home';
import { StoreDemo } from './pages/StoreDemo';
import { ProductDemo } from './pages/ProductDemo';
import { CartDemo } from './pages/CartDemo';
import { CheckoutDemo } from './pages/CheckoutDemo';
import { OffersDemo } from './pages/OffersDemo';
import { AboutDemo } from './pages/AboutDemo';

export const App: React.FC = () => {
  return (
    <StoreProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/index.html" element={<Home />} />
              <Route path="/store-demo.html" element={<StoreDemo />} />
              <Route path="/store-demo" element={<StoreDemo />} />
              <Route path="/product-demo.html" element={<ProductDemo />} />
              <Route path="/product-demo" element={<ProductDemo />} />
              <Route path="/cart-demo.html" element={<CartDemo />} />
              <Route path="/cart-demo" element={<CartDemo />} />
              <Route path="/checkout-demo.html" element={<CheckoutDemo />} />
              <Route path="/checkout-demo" element={<CheckoutDemo />} />
              <Route path="/offers-demo.html" element={<OffersDemo />} />
              <Route path="/offers-demo" element={<OffersDemo />} />
              <Route path="/about-demo.html" element={<AboutDemo />} />
              <Route path="/about-demo" element={<AboutDemo />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
          <PromoPopup />
          <ToastContainer />
        </div>
      </BrowserRouter>
    </StoreProvider>
  );
};

export default App;
