import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ShoppingCart,
  Heart,
  Search,
  Sun,
  Moon,
  Menu,
  X,
  ShoppingBag,
  MapPin,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/cart';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/store-demo.html', label: 'Flash Deals' },
  { to: '/product-demo.html', label: 'All Products' },
  { to: '/offers-demo.html', label: 'Offers & Scenarios' },
  { to: '/cart-demo.html', label: 'Cart' },
  { to: '/checkout-demo.html', label: 'Checkout' },
  { to: '/about-demo.html', label: 'About Demo' },
];

export const Navbar: React.FC = () => {
  const { cartCount, cartSubtotal, wishlist, theme, toggleTheme, searchQuery, setSearchQuery } =
    useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/product-demo.html?q=${encodeURIComponent(searchQuery.trim())}`);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
      {/* Main Header Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <Link
            to="/"
            className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white"
            data-testid="nav-brand-logo"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
              <ShoppingBag className="h-5 w-5" />
            </span>
            <span>
              Velora<span className="text-indigo-600 dark:text-indigo-400">Mart</span>
            </span>
          </Link>

          <div className="hidden items-center gap-1.5 pl-3 text-xs text-slate-500 xl:flex dark:text-slate-400">
            <MapPin className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <div>
              <p className="leading-none">Deliver to</p>
              <p className="font-semibold text-slate-800 dark:text-slate-200">Bengaluru 560001</p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="hidden max-w-xl flex-1 md:flex">
          <div className="relative flex w-full">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for earbuds, smartwatches, sneakers, appliances..."
              aria-label="Search products"
              className="w-full rounded-l-xl border border-r-0 border-slate-300 bg-slate-50 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:bg-slate-800"
            />
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-r-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              <Search className="h-4 w-4" />
              <span>Search</span>
            </button>
          </div>
        </form>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light and dark theme"
            className="rounded-xl border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <Link
            to="/product-demo.html?wishlist=1"
            className="relative flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label="Wishlist"
          >
            <Heart className="h-4 w-4 text-rose-500" />
            <span className="hidden sm:inline">Wishlist</span>
            <span className="rounded-full bg-rose-100 px-1.5 py-0.5 text-xs font-bold text-rose-700 dark:bg-rose-900/40 dark:text-rose-300">
              {wishlist.length}
            </span>
          </Link>

          <Link
            to="/cart-demo.html"
            className="relative flex items-center gap-2 rounded-xl bg-slate-900 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
            data-testid="nav-cart-link"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Cart ({cartCount})</span>
            <span className="hidden rounded bg-white/15 px-1.5 py-0.5 text-xs sm:inline">
              {formatINR(cartSubtotal)}
            </span>
          </Link>
        </div>
      </div>

      {/* Secondary Navigation Row */}
      <nav
        aria-label="Main navigation"
        className="hidden border-t border-slate-100 bg-slate-50/80 lg:block dark:border-slate-800 dark:bg-slate-900/60"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            Delivery Charges: FREE on orders above ₹499
          </span>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden dark:border-slate-800 dark:bg-slate-900">
          <form onSubmit={handleSearch} className="mb-3 flex">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full rounded-l-lg border border-r-0 border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
            <button
              type="submit"
              className="rounded-r-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>
          <ul className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-2 text-sm font-medium ${
                      isActive
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};
