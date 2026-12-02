import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Trash2,
  Bookmark,
  Plus,
  Minus,
  RotateCcw,
  ArrowRight,
  Tag,
  ShoppingBag,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR, getProductById } from '../utils/cart';
import { savePriceSnapshot } from '../utils/priceJourney';

export const CartDemo: React.FC = () => {
  const {
    cart,
    savedForLater,
    cartSubtotal,
    updateQuantity,
    removeFromCart,
    saveItemForLater,
    moveSavedToCart,
    removeSavedItem,
    resetTestScenario,
    showToast,
  } = useStore();
  const navigate = useNavigate();

  const [couponCode, setCouponCode] = useState('');
  const [couponMessage, setCouponMessage] = useState<string | null>(null);

  useEffect(() => {
    savePriceSnapshot(cartSubtotal);
  }, [cartSubtotal]);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (!code) return;
    if (code === 'VELORA20') {
      setCouponMessage('Coupon VELORA20 validated — discount will be evaluated at final billing.');
      showToast('Coupon VELORA20 noted');
    } else {
      setCouponMessage('Invalid or expired coupon code. Try VELORA20.');
      showToast('Coupon not valid for current items', 'warning');
    }
  };

  const handleProceedToCheckout = () => {
    savePriceSnapshot(cartSubtotal);
    navigate('/checkout-demo.html');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Shopping Cart
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Review your items before proceeding to checkout
          </p>
        </div>

        <button
          type="button"
          onClick={resetTestScenario}
          data-testid="reset-cart-scenario-btn"
          className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-xs transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Test Scenario (₹1,199)
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Cart Items List */}
        <div className="space-y-4 lg:col-span-8">
          {cart.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
              <ShoppingBag className="mx-auto h-10 w-10 text-slate-400" />
              <h2 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                Your cart is empty
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Restore the ₹1,199 test scenario or browse products to add items.
              </p>
              <div className="mt-5 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={resetTestScenario}
                  className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
                >
                  Restore ₹1,199 Cart
                </button>
                <Link
                  to="/product-demo.html"
                  className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
                >
                  Browse Products
                </Link>
              </div>
            </div>
          ) : (
            cart.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              const unitPrice =
                product.price +
                (item.warrantyAdded && product.preselectedAddon
                  ? product.preselectedAddon.price
                  : 0);

              return (
                <article
                  key={item.productId}
                  className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row dark:border-slate-800 dark:bg-slate-900"
                  data-testid={`cart-item-${item.productId}`}
                >
                  <Link
                    to={`/product-demo.html?id=${product.id}`}
                    className="h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row">
                      <div>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {product.brand} • {product.category}
                        </p>
                        <Link
                          to={`/product-demo.html?id=${product.id}`}
                          className="text-base font-bold text-slate-900 hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
                        >
                          {product.name}
                        </Link>
                        {item.warrantyAdded && product.preselectedAddon && (
                          <p className="mt-1 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                            + {product.preselectedAddon.name} ({formatINR(product.preselectedAddon.price)})
                          </p>
                        )}
                        <p
                          className="mt-1 text-xs font-medium text-emerald-700 dark:text-emerald-400"
                          data-pattern-id="DP-30"
                          data-expected-result="Not flagged"
                        >
                          Delivery Charges: FREE
                        </p>
                      </div>

                      <div className="text-left sm:text-right">
                        <p className="text-lg font-extrabold text-slate-900 dark:text-white">
                          {formatINR(unitPrice * item.quantity)}
                        </p>
                        <p className="text-xs text-slate-400 line-through">
                          {formatINR(product.originalPrice * item.quantity)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                      {/* Quantity Controls */}
                      <div className="inline-flex items-center rounded-xl border border-slate-200 dark:border-slate-700">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="p-2 text-slate-600 hover:bg-slate-100 disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-800"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-3 text-sm font-bold text-slate-900 dark:text-white">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => saveItemForLater(item.productId)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                        >
                          <Bookmark className="h-3.5 w-3.5" />
                          Save for later
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:text-rose-700 dark:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })
          )}

          {/* Saved for Later */}
          {savedForLater.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Saved for Later ({savedForLater.length})
              </h2>
              <div className="mt-3 space-y-3">
                {savedForLater.map((item) => {
                  const product = getProductById(item.productId);
                  if (!product) return null;
                  return (
                    <div
                      key={item.productId}
                      className="flex items-center justify-between gap-4 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-12 w-12 rounded-lg object-cover"
                        />
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">
                            {product.name}
                          </p>
                          <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
                            {formatINR(product.price)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => moveSavedToCart(item.productId)}
                          className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                        >
                          Move to Cart
                        </button>
                        <button
                          type="button"
                          onClick={() => removeSavedItem(item.productId)}
                          className="text-xs font-semibold text-rose-600 hover:underline"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Order Summary</h2>

            {/* Coupon Input */}
            <form onSubmit={handleApplyCoupon} className="mt-4">
              <label
                htmlFor="cart-coupon-input"
                className="block text-xs font-semibold text-slate-600 dark:text-slate-400"
              >
                Have a promo code?
              </label>
              <div className="mt-1.5 flex gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
                  <input
                    id="cart-coupon-input"
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Enter coupon code"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pr-3 pl-9 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Apply
                </button>
              </div>
              {couponMessage && (
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">{couponMessage}</p>
              )}
            </form>

            <dl className="mt-5 space-y-3 border-t border-slate-200 pt-4 text-sm dark:border-slate-800">
              <div className="flex justify-between">
                <dt className="text-slate-600 dark:text-slate-400">Subtotal</dt>
                <dd
                  className="font-bold text-slate-900 dark:text-white"
                  data-testid="cart-subtotal"
                  data-pattern-id="DP-20"
                >
                  {formatINR(cartSubtotal)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-600 dark:text-slate-400">Delivery Charges</dt>
                <dd
                  className="font-semibold text-emerald-600 dark:text-emerald-400"
                  data-pattern-id="DP-30"
                  data-expected-result="Not flagged"
                >
                  FREE
                </dd>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-extrabold text-slate-900 dark:border-slate-800 dark:text-white">
                <dt>Estimated Total</dt>
                <dd data-testid="cart-estimated-total">{formatINR(cartSubtotal)}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={handleProceedToCheckout}
              disabled={cart.length === 0}
              data-testid="proceed-to-checkout-btn"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-50"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>Initial Price Snapshot saved for Checkout: {formatINR(cartSubtotal)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
