import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Zap,
  ShieldCheck,
  Truck,
  RefreshCw,
  Headphones,
  Watch,
  Shirt,
  Home as HomeIcon,
  Sparkles,
  Backpack,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS, type ProductCategory } from '../data/products';
import { ProductCard } from '../components/ProductCard';

const CATEGORY_ICONS: Record<ProductCategory, React.ReactNode> = {
  Electronics: <Headphones className="h-6 w-6" />,
  Fashion: <Shirt className="h-6 w-6" />,
  'Home Appliances': <HomeIcon className="h-6 w-6" />,
  Beauty: <Sparkles className="h-6 w-6" />,
  Accessories: <Backpack className="h-6 w-6" />,
  Gadgets: <Watch className="h-6 w-6" />,
};

export const Home: React.FC = () => {
  const featuredProducts = PRODUCTS.slice(0, 8);

  return (
    <div className="space-y-14 pb-10">
      {/* Hero Banner */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 text-white shadow-xl">
          <img
            src="/images/hero-bg.svg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-90"
          />
          <div className="relative z-10 grid items-center gap-8 px-6 py-12 sm:px-12 lg:grid-cols-2 lg:py-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-200 ring-1 ring-indigo-400/30">
                <Zap className="h-3.5 w-3.5 text-amber-400" />
                Season Finale Tech &amp; Lifestyle Sale
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
                Smart Gear, Curated Fashion &amp; Everyday Essentials.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Explore top-rated audio, smart wearables, home appliances, and lifestyle picks with transparent delivery and instant cart checkout.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/store-demo.html"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-indigo-500"
                >
                  Shop Flash Deals
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/product-demo.html"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
                >
                  Browse All 13 Products
                </Link>
              </div>
            </motion.div>

            <div className="hidden justify-end lg:flex">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                  <img
                    src="/products/earbuds.jpg"
                    alt="Velora Acoustic ANC Wireless Earbuds Pro"
                    className="h-32 w-32 rounded-xl object-cover"
                  />
                  <p className="mt-2 text-xs font-semibold text-white">Velora Earbuds Pro</p>
                  <p className="text-sm font-bold text-emerald-300">₹1,199</p>
                </div>
                <div className="mt-6 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                  <img
                    src="/products/smartwatch.jpg"
                    alt="PulseFit S4 AMOLED Smartwatch"
                    className="h-32 w-32 rounded-xl object-cover"
                  />
                  <p className="mt-2 text-xs font-semibold text-white">PulseFit S4 Watch</p>
                  <p className="text-sm font-bold text-emerald-300">₹2,499</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Propositions (Normal benign info) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="rounded-xl bg-emerald-100 p-2.5 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white" data-pattern-id="DP-30" data-expected-result="Not flagged">
                Delivery Charges: FREE
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Fast doorstep delivery across India
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="rounded-xl bg-indigo-100 p-2.5 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-400">
              <RefreshCw className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                10-Day Easy Returns
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Hassle-free replacement on eligible items
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="rounded-xl bg-sky-100 p-2.5 text-sky-700 dark:bg-sky-950 dark:text-sky-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                100% Genuine Brands
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Verified seller listings &amp; warranty support
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Shop by Category
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Explore curated collections across 6 departments
            </p>
          </div>
          <Link
            to="/product-demo.html"
            className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((category) => (
            <Link
              key={category}
              to={`/product-demo.html?category=${encodeURIComponent(category)}`}
              className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-center transition hover:border-indigo-400 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500"
            >
              <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
                {CATEGORY_ICONS[category]}
              </div>
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {category}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Trending &amp; Top Rated
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Handpicked bestsellers across electronics, fashion, and home
            </p>
          </div>
          <Link
            to="/store-demo.html"
            className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Explore Flash Deals →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};
