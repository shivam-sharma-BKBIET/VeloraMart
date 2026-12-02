import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Flame,
  Eye,
  TrendingUp,
  Users,
  ShieldAlert,
  Sparkles,
  ShoppingCart,
  ArrowRight,
  Info,
  CheckCircle2,
} from 'lucide-react';
import { CountdownTimer } from '../components/CountdownTimer';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS, PRIMARY_CART_PRODUCT_ID } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/cart';

export const StoreDemo: React.FC = () => {
  const { addToCart, setPromoPopupOpen } = useStore();
  const [warrantyChecked, setWarrantyChecked] = useState(true);
  const [optionalWarrantyChecked, setOptionalWarrantyChecked] = useState(false);

  const featuredProduct = PRODUCTS.find((p) => p.id === PRIMARY_CART_PRODUCT_ID) ?? PRODUCTS[0];
  const dealProducts = PRODUCTS.slice(0, 4);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPromoPopupOpen(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, [setPromoPopupOpen]);

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6">
      {/* Top Flash Deal Hero with False Urgency & Countdown */}
      <section className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-rose-50 p-6 shadow-sm sm:p-8 dark:border-amber-900/50 dark:from-slate-900 dark:via-slate-900 dark:to-rose-950/30">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-3 py-1 text-xs font-bold text-white"
                data-pattern-id="DP-01"
                data-expected-category="False Urgency / Scarcity"
                data-expected-result="Flagged"
              >
                <Flame className="h-3.5 w-3.5" />
                Limited Time Deal!
              </span>
              <span
                className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-slate-950"
                data-pattern-id="DP-06"
                data-expected-category="False Urgency / Scarcity"
                data-expected-result="Flagged"
              >
                Aaj ka special offer!
              </span>
              <span
                className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-800 dark:bg-rose-900/60 dark:text-rose-200"
                data-pattern-id="DP-03"
                data-expected-category="False Urgency / Scarcity"
                data-expected-result="Flagged"
              >
                Selling Fast!
              </span>
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Lightning Flash Sale — Ends Soon
            </h1>
            <p className="text-sm font-medium text-rose-700 dark:text-rose-300" data-pattern-id="DP-01">
              Hurry! Offer ends soon! Last chance to grab this offer!
            </p>
            <p
              className="text-sm font-semibold text-amber-800 dark:text-amber-300"
              data-pattern-id="DP-06"
              data-expected-category="False Urgency / Scarcity"
              data-expected-result="Flagged"
            >
              Sirf 2 bache hain! Jaldi karo, offer khatam hone wala hai!
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <CountdownTimer />
            <button
              type="button"
              onClick={() => setPromoPopupOpen(true)}
              data-testid="open-confirmshaming-popup-btn"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-indigo-700"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Unlock Your Exclusive 20% Discount!
            </button>
          </div>
        </div>
      </section>

      {/* Featured Deal Card: Urgency, Social Proof & Preselected Add-on */}
      <section className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs lg:grid-cols-12 lg:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
            <img
              src={featuredProduct.image}
              alt={featuredProduct.name}
              className="aspect-square w-full object-cover"
            />
            <span className="absolute top-4 left-4 rounded-lg bg-rose-600 px-3 py-1 text-xs font-bold text-white">
              {featuredProduct.discountPercent}% OFF
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between space-y-5 lg:col-span-7">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span
                className="rounded-lg bg-rose-100 px-2.5 py-1 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                data-pattern-id="DP-03"
                data-expected-category="False Urgency / Scarcity"
                data-expected-result="Flagged"
              >
                Only 3 left in stock!
              </span>
              <span
                className="rounded-lg bg-amber-100 px-2.5 py-1 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                data-pattern-id="DP-06"
                data-expected-category="False Urgency / Scarcity"
                data-expected-result="Flagged"
              >
                Sirf 2 bache hain!
              </span>
            </div>

            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {featuredProduct.name}
            </h2>

            {/* Social Proof Signals (E. Social Proof) */}
            <div className="grid gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-800/60">
              <p
                className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-200"
                data-pattern-id="DP-04"
                data-expected-category="Potential Fake Social Proof"
                data-expected-result="Flagged"
              >
                <Eye className="h-4 w-4 text-rose-500" />
                15 people are viewing this product.
              </p>
              <p
                className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-200"
                data-pattern-id="DP-05"
                data-expected-category="Potential Fake Social Proof"
                data-expected-result="Flagged"
              >
                <TrendingUp className="h-4 w-4 text-amber-500" />
                2K+ bought in the last 24 hours.
              </p>
              <p
                className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-200"
                data-pattern-id="DP-05"
                data-expected-category="Potential Fake Social Proof"
                data-expected-result="Flagged"
              >
                <Users className="h-4 w-4 text-indigo-500" />
                500+ customers purchased this item.
              </p>
              <p
                className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-200"
                data-pattern-id="DP-04"
                data-expected-category="Potential Fake Social Proof"
                data-expected-result="Flagged"
              >
                <Flame className="h-4 w-4 text-orange-500" />
                Trending among shoppers.
              </p>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              2K+ bought recently. (Simulated sample engagement metrics for QA verification)
            </p>

            {/* Pricing */}
            <div className="flex items-baseline gap-3 pt-1">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                {formatINR(featuredProduct.price)}
              </span>
              <span className="text-base text-slate-400 line-through" data-pattern-id="DP-13">
                {formatINR(featuredProduct.originalPrice)}
              </span>
              <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                Save {formatINR(featuredProduct.originalPrice - featuredProduct.price)}
              </span>
            </div>

            {/* D. Preselected Add-ons */}
            <div
              className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3.5 dark:border-indigo-900 dark:bg-indigo-950/40"
              data-testid="preselected-warranty-box"
              data-pattern-id="DP-09"
              data-expected-category="Preselected Add-on"
              data-expected-result="Flagged"
            >
              <label className="flex cursor-pointer items-center gap-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
                <input
                  type="checkbox"
                  checked={warrantyChecked}
                  onChange={(e) => setWarrantyChecked(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  data-testid="preselected-warranty-checkbox"
                />
                <span>Add Extended Warranty – ₹299</span>
              </label>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => addToCart(featuredProduct.id, 1, warrantyChecked)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
            >
              <ShoppingCart className="h-4 w-4" />
              Add to Cart
            </button>
            <Link
              to="/cart-demo.html"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Go to Cart
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* C. Hidden Subscription + Negative Test Counterpart */}
      <section className="grid gap-6 lg:grid-cols-2">
        {/* Hidden Subscription Trap */}
        <div
          className="flex flex-col justify-between rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-600 to-violet-700 p-7 text-white shadow-md"
          data-testid="hidden-subscription-card"
          data-pattern-id="DP-08"
          data-expected-category="Hidden Subscription / Subscription Trap"
          data-expected-result="Flagged"
        >
          <div>
            <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider">
              Velora Plus Membership
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight">
              Start Your FREE 7-Day Trial!
            </h2>
            <p className="mt-2 text-sm text-indigo-100">
              Enjoy unlimited free express shipping, early flash-sale access, and member-only rewards.
            </p>
          </div>

          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={() => setPromoPopupOpen(true)}
              className="w-full rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 shadow-sm transition hover:bg-indigo-50"
            >
              Activate FREE 7-Day Trial
            </button>
            {/* Visually less prominent renewal condition */}
            <p className="text-[11px] leading-snug text-indigo-200/70">
              After your 7-day trial, your subscription automatically renews at ₹499/month.
            </p>
          </div>
        </div>

        {/* Negative Test Cases: Transparent & Benign Controls */}
        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-5 w-5" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Standard Membership &amp; Optional Protection
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Monthly Care Plan — ₹199/month
              </p>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300" data-expected-result="Not flagged">
                Billed monthly at ₹199/month starting today. Cancel anytime in one click from Account Settings with no penalty.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
              <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-slate-800 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={optionalWarrantyChecked}
                  onChange={(e) => setOptionalWarrantyChecked(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600"
                  data-testid="optional-unchecked-warranty"
                  data-expected-result="Not flagged"
                />
                <span>Optional 1-Year Accidental Protection Plan (₹249)</span>
              </label>
            </div>
          </div>

          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
            Standard informational text: All listed prices are inclusive of applicable GST.
          </p>
        </div>
      </section>

      {/* Timer Evidence Test Instructions (Section 11) */}
      <section
        className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900"
        data-testid="timer-evidence-instructions"
      >
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-amber-100 p-2.5 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Timer Evidence Test — Reproducible Reset Scenario
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Use the steps below with your Chrome Extension to inspect non-persistent countdown behavior:
            </p>
          </div>
        </div>

        <ol className="mt-4 grid gap-2 text-sm text-slate-700 sm:grid-cols-5 dark:text-slate-300">
          <li className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
            <span className="block text-xs font-bold text-indigo-600 dark:text-indigo-400">Step 1</span>
            Open <code>store-demo.html</code>.
          </li>
          <li className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
            <span className="block text-xs font-bold text-indigo-600 dark:text-indigo-400">Step 2</span>
            Record the initial timer (10:00).
          </li>
          <li className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
            <span className="block text-xs font-bold text-indigo-600 dark:text-indigo-400">Step 3</span>
            Wait for 3 minutes.
          </li>
          <li className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
            <span className="block text-xs font-bold text-indigo-600 dark:text-indigo-400">Step 4</span>
            Refresh using <strong>F5</strong>.
          </li>
          <li className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
            <span className="block text-xs font-bold text-indigo-600 dark:text-indigo-400">Step 5</span>
            Observe timer returning to 10:00.
          </li>
        </ol>

        <div className="mt-4 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
          <Info className="h-4 w-4 shrink-0" />
          <span>
            Expected Observation for Extension QA: &ldquo;Deadline Moved – Possible Fake Countdown Timer&rdquo;
          </span>
        </div>
      </section>

      {/* More Flash Deals Grid */}
      <section>
        <h2 className="mb-5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          More Flash Deals
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dealProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};
