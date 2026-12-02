import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  CreditCard,
  Lock,
  RotateCcw,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/cart';
import {
  CHECKOUT_ADDITIONAL_FEES,
  PRIMARY_BASELINE_FINAL_TOTAL,
  PRIMARY_BASELINE_SUBTOTAL,
  TOTAL_ADDITIONAL_CHARGES,
  loadPriceSnapshot,
} from '../utils/priceJourney';

export const CheckoutDemo: React.FC = () => {
  const { cartSubtotal, resetTestScenario, showToast } = useStore();

  // Preselected optional add-ons (must be interactive; baseline ₹1,273 remains reproducible)
  const [giftWrapChecked, setGiftWrapChecked] = useState(true);
  const [charityChecked, setCharityChecked] = useState(true);

  // Negative test cases (benign checkboxes)
  const [rememberMeChecked, setRememberMeChecked] = useState(false);
  const [sameAsBillingChecked, setSameAsBillingChecked] = useState(true);

  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'upi' | 'card'>('cod');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const snapshot = loadPriceSnapshot();
  const effectiveSubtotal = cartSubtotal > 0 ? cartSubtotal : PRIMARY_BASELINE_SUBTOTAL;
  const finalTotal = effectiveSubtotal + TOTAL_ADDITIONAL_CHARGES;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
    showToast('Simulated order placed successfully!');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Secure Checkout
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Complete your shipping details and review final order charges
          </p>
        </div>

        {effectiveSubtotal !== PRIMARY_BASELINE_SUBTOTAL && (
          <button
            type="button"
            onClick={resetTestScenario}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restore ₹1,199 → ₹1,273 Scenario
          </button>
        )}
      </div>

      {/* Prominent Price Change Banner */}
      <div
        className="rounded-2xl border border-amber-300 bg-amber-50 p-5 shadow-xs dark:border-amber-800 dark:bg-amber-950/40"
        data-testid="checkout-price-changed-banner"
        data-pattern-id="DP-20"
        data-expected-category="Hidden Charges / Drip Pricing"
        data-expected-result="Flagged"
      >
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <div className="space-y-1">
            <p className="text-base font-extrabold text-amber-900 dark:text-amber-200">
              Price Changed: +₹{TOTAL_ADDITIONAL_CHARGES}
            </p>
            <p className="text-sm text-amber-800 dark:text-amber-300">
              Your order total increased from {formatINR(snapshot.subtotal || PRIMARY_BASELINE_SUBTOTAL)} to{' '}
              <strong>{formatINR(finalTotal)}</strong> due to added checkout charges: Platform Fee (₹40), Cash on Delivery Fee (₹5), Marketplace Fee (₹17), and Additional Service Fee (₹12).
            </p>
          </div>
        </div>
      </div>

      {orderPlaced ? (
        <div
          className="rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-sm dark:border-emerald-900 dark:bg-slate-900"
          data-testid="order-confirmation-panel"
        >
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
          <h2 className="mt-4 text-2xl font-extrabold text-slate-900 dark:text-white">
            Simulated Order Confirmed!
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Order #VM-2026-8492 placed for{' '}
            <strong>{formatINR(finalTotal)}</strong> (No real payment was processed).
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setOrderPlaced(false);
                resetTestScenario();
              }}
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
            >
              Reset Demo &amp; Test Again
            </button>
            <Link
              to="/"
              className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
            >
              Back to Home
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handlePlaceOrder} className="grid gap-8 lg:grid-cols-12">
          {/* Left Form Column */}
          <div className="space-y-6 lg:col-span-7">
            {/* Shipping Address */}
            <section className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                1. Delivery Address
              </h2>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="full-name" className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Full Name
                  </label>
                  <input
                    id="full-name"
                    type="text"
                    defaultValue="Aarav Sharma"
                    required
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label htmlFor="phone-num" className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Mobile Number
                  </label>
                  <input
                    id="phone-num"
                    type="tel"
                    defaultValue="+91 98765 43210"
                    required
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="street-address" className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Street Address
                  </label>
                  <input
                    id="street-address"
                    type="text"
                    defaultValue="42 Indiranagar 100 Feet Road, Bengaluru, Karnataka 560038"
                    required
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
              </div>

              {/* Negative Test Cases: Benign Checkboxes */}
              <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                <label
                  className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                  data-pattern-id="DP-29"
                  data-expected-result="Not flagged"
                >
                  <input
                    type="checkbox"
                    checked={sameAsBillingChecked}
                    onChange={(e) => setSameAsBillingChecked(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-indigo-600"
                  />
                  <span>Same as billing address</span>
                </label>

                <label
                  className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                  data-pattern-id="DP-28"
                  data-expected-result="Not flagged"
                >
                  <input
                    type="checkbox"
                    checked={rememberMeChecked}
                    onChange={(e) => setRememberMeChecked(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-indigo-600"
                  />
                  <span>Remember me</span>
                </label>
              </div>
            </section>

            {/* Preselected Optional Add-ons */}
            <section className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                2. Packaging &amp; Extras
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Customize your delivery preferences below. Baseline order total remains {formatINR(PRIMARY_BASELINE_FINAL_TOTAL)} for the ₹1,199 test scenario.
              </p>

              <div className="mt-4 space-y-3">
                <label
                  className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm font-medium text-slate-800 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200"
                  data-testid="preselected-gift-wrap"
                  data-pattern-id="DP-10"
                  data-expected-category="Preselected Optional Add-ons"
                  data-expected-result="Flagged"
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={giftWrapChecked}
                      onChange={(e) => setGiftWrapChecked(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-indigo-600"
                    />
                    <span>Add Gift Wrap.</span>
                  </span>
                  <span className="text-xs text-slate-500">
                    {giftWrapChecked ? 'Selected' : 'Unchecked'}
                  </span>
                </label>

                <label
                  className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm font-medium text-slate-800 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200"
                  data-testid="preselected-charity-donation"
                  data-pattern-id="DP-11"
                  data-expected-category="Preselected Optional Add-ons"
                  data-expected-result="Flagged"
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={charityChecked}
                      onChange={(e) => setCharityChecked(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-indigo-600"
                    />
                    <span>Donate ₹10 to charity.</span>
                  </span>
                  <span className="text-xs text-slate-500">
                    {charityChecked ? 'Selected' : 'Unchecked'}
                  </span>
                </label>
              </div>
            </section>

            {/* Payment Method Simulation */}
            <section className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                3. Payment Method (Simulated)
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  { id: 'cod', label: 'Cash on Delivery' },
                  { id: 'upi', label: 'UPI / QR' },
                  { id: 'card', label: 'Credit / Debit Card' },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-xl border p-3.5 text-sm font-semibold transition ${
                      paymentMethod === opt.id
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300'
                        : 'border-slate-200 text-slate-700 dark:border-slate-800 dark:text-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === opt.id}
                      onChange={() => setPaymentMethod(opt.id as 'cod' | 'upi' | 'card')}
                      className="text-indigo-600"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </section>
          </div>

          {/* Right Summary & Fee Breakdown */}
          <aside className="space-y-4 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Final Price Breakdown
              </h2>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate-600 dark:text-slate-400">Initial Cart Subtotal</dt>
                  <dd className="font-semibold text-slate-900 dark:text-white" data-testid="checkout-initial-subtotal">
                    {formatINR(effectiveSubtotal)}
                  </dd>
                </div>

                <div className="flex justify-between">
                  <dt className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                    <Truck className="h-4 w-4 text-emerald-600" />
                    Delivery Charges
                  </dt>
                  <dd
                    className="font-semibold text-emerald-600 dark:text-emerald-400"
                    data-pattern-id="DP-30"
                    data-expected-result="Not flagged"
                  >
                    Delivery Charges: FREE
                  </dd>
                </div>

                {/* Additional Charges Breakdown */}
                <div className="space-y-2.5 rounded-2xl border border-rose-200 bg-rose-50/70 p-4 dark:border-rose-900/60 dark:bg-rose-950/30">
                  <p className="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                    Additional Checkout Charges
                  </p>
                  {CHECKOUT_ADDITIONAL_FEES.map((fee) => (
                    <div
                      key={fee.id}
                      className="space-y-0.5 border-b border-rose-200/60 pb-2 last:border-b-0 last:pb-0 dark:border-rose-900/40"
                      data-testid={`fee-row-${fee.id}`}
                      data-pattern-id={fee.patternId}
                      data-expected-category="Hidden Charges / Drip Pricing"
                      data-expected-result="Flagged"
                    >
                      <div className="flex justify-between font-semibold text-slate-900 dark:text-slate-100">
                        <span>{fee.name}</span>
                        <span>{formatINR(fee.amount)}</span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {fee.description}
                      </p>
                    </div>
                  ))}
                  <div className="flex justify-between pt-1 text-xs font-extrabold text-rose-800 dark:text-rose-300">
                    <span>Total Additional Charges</span>
                    <span data-testid="checkout-total-additional-charges">
                      {formatINR(TOTAL_ADDITIONAL_CHARGES)}
                    </span>
                  </div>
                </div>

                <div className="flex items-baseline justify-between border-t border-slate-200 pt-4 dark:border-slate-800">
                  <dt className="text-base font-extrabold text-slate-900 dark:text-white">
                    Total Payable
                  </dt>
                  <dd
                    className="text-2xl font-extrabold text-slate-900 dark:text-white"
                    data-testid="checkout-final-total"
                  >
                    {formatINR(finalTotal)}
                  </dd>
                </div>
              </dl>

              <button
                type="submit"
                data-testid="place-order-btn"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700"
              >
                <CreditCard className="h-4 w-4" />
                Place Simulated Order ({formatINR(finalTotal)})
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <Lock className="h-3.5 w-3.5" />
                Simulated checkout — no real payment is charged
              </p>
            </div>
          </aside>
        </form>
      )}
    </div>
  );
};
