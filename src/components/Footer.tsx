import React from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { resetTestScenario } = useStore();

  return (
    <footer className="mt-16 border-t border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              to="/"
              className="flex items-center gap-2 text-lg font-extrabold text-slate-900 dark:text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <ShoppingBag className="h-4 w-4" />
              </span>
              VeloraMart
            </Link>
            <p className="mt-3 text-sm leading-relaxed">
              Modern online shopping destination for electronics, fashion, home appliances, beauty, and everyday essentials.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Shop</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/store-demo.html" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Flash Deals
                </Link>
              </li>
              <li>
                <Link to="/product-demo.html" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/offers-demo.html" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Offers &amp; Test Scenarios
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Orders &amp; Info</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/cart-demo.html" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/checkout-demo.html" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Checkout
                </Link>
              </li>
              <li>
                <Link to="/about-demo.html" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  About Testing Environment
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Testing Controls</h3>
            <p className="mt-3 text-xs leading-relaxed">
              Restore the default ₹1,199 cart item, initial price snapshot, and default demo state at any time.
            </p>
            <button
              type="button"
              onClick={resetTestScenario}
              data-testid="footer-reset-demo-btn"
              className="mt-3 inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Demo
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800 dark:text-slate-500">
          <p>© {new Date().getFullYear()} VeloraMart. Simulated e-commerce testing environment for Chrome Extension QA.</p>
          <p>No real transactions, payments, or backend data are processed.</p>
        </div>
      </div>
    </footer>
  );
};
