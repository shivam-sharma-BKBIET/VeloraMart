import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Star,
  ShoppingCart,
  Zap,
  Heart,
  Truck,
  CheckCircle2,
  SlidersHorizontal,
  Flame,
  Eye,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS, type ProductCategory } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/cart';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'discount';

export const ProductDemo: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addToCart, wishlist, toggleWishlist, searchQuery } = useStore();

  const selectedId = searchParams.get('id');
  const categoryParam = searchParams.get('category') as ProductCategory | null;
  const queryParam = searchParams.get('q') ?? searchQuery;
  const wishlistOnly = searchParams.get('wishlist') === '1';

  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const selectedProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === selectedId) ?? PRODUCTS[0],
    [selectedId]
  );

  const [warrantyChecked, setWarrantyChecked] = useState<boolean>(
    selectedProduct.preselectedAddon?.defaultChecked ?? false
  );

  // Sync warranty default when switching selected product
  React.useEffect(() => {
    setWarrantyChecked(selectedProduct.preselectedAddon?.defaultChecked ?? false);
    setActiveImageIdx(0);
  }, [selectedProduct]);

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (categoryParam && CATEGORIES.includes(categoryParam)) {
      list = list.filter((p) => p.category === categoryParam);
    }
    if (wishlistOnly) {
      list = list.filter((p) => wishlist.includes(p.id));
    }
    if (queryParam.trim()) {
      const q = queryParam.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'discount':
        list.sort((a, b) => b.discountPercent - a.discountPercent);
        break;
      default:
        break;
    }

    return list;
  }, [categoryParam, wishlistOnly, queryParam, sortBy, wishlist]);

  const isWishlisted = wishlist.includes(selectedProduct.id);

  const handleBuyNow = () => {
    addToCart(selectedProduct.id, 1, warrantyChecked);
    navigate('/cart-demo.html');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6">
      {/* Selected Product Detail View */}
      <section
        className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs lg:grid-cols-12 lg:p-8 dark:border-slate-800 dark:bg-slate-900"
        data-testid="product-detail-section"
      >
        {/* Gallery */}
        <div className="space-y-4 lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
            <img
              src={selectedProduct.gallery[activeImageIdx] ?? selectedProduct.image}
              alt={selectedProduct.name}
              className="aspect-square w-full object-cover"
            />
            {selectedProduct.discountPercent > 0 && (
              <span
                className="absolute top-4 left-4 rounded-lg bg-rose-600 px-3 py-1 text-xs font-bold text-white"
                data-pattern-id={selectedProduct.discountPercent >= 60 ? 'DP-12' : undefined}
              >
                {selectedProduct.discountPercent}% OFF
              </span>
            )}
          </div>

          {selectedProduct.gallery.length > 1 && (
            <div className="flex gap-3">
              {selectedProduct.gallery.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`overflow-hidden rounded-xl border-2 transition ${
                    activeImageIdx === idx
                      ? 'border-indigo-600'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <img src={img} alt="" className="h-16 w-16 object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="space-y-5 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              <span>{selectedProduct.brand}</span>
              <span>•</span>
              <span>{selectedProduct.category}</span>
            </div>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {selectedProduct.name}
            </h1>

            <div className="mt-2 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                <Star className="h-3.5 w-3.5 fill-emerald-600 text-emerald-600" />
                {selectedProduct.rating.toFixed(1)}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {selectedProduct.reviewCount.toLocaleString('en-IN')} verified ratings
              </span>
            </div>
          </div>

          {/* Urgency & Social Proof when configured */}
          {(selectedProduct.urgencyText || selectedProduct.socialProofText) && (
            <div className="flex flex-wrap gap-2">
              {selectedProduct.urgencyText && (
                <span
                  className="inline-flex items-center gap-1.5 rounded-lg bg-rose-100 px-3 py-1.5 text-xs font-bold text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                  data-pattern-id="DP-01"
                  data-expected-category="False Urgency / Scarcity"
                  data-expected-result="Flagged"
                >
                  <Flame className="h-3.5 w-3.5" />
                  {selectedProduct.urgencyText}
                </span>
              )}
              {selectedProduct.socialProofText && (
                <span
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-100 px-3 py-1.5 text-xs font-semibold text-amber-900 dark:bg-amber-950 dark:text-amber-200"
                  data-pattern-id="DP-04"
                  data-expected-category="Potential Fake Social Proof"
                  data-expected-result="Flagged"
                >
                  <Eye className="h-3.5 w-3.5" />
                  {selectedProduct.socialProofText}
                </span>
              )}
            </div>
          )}

          {/* Price Block */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                {formatINR(selectedProduct.price)}
              </span>
              <span
                className="text-base text-slate-400 line-through"
                data-pattern-id={selectedProduct.discountPercent >= 60 ? 'DP-13' : undefined}
              >
                {formatINR(selectedProduct.originalPrice)}
              </span>
              <span className="rounded-md bg-rose-600 px-2 py-0.5 text-xs font-bold text-white">
                {selectedProduct.discountPercent}% OFF
              </span>
            </div>

            {selectedProduct.comparisonPriceNote && (
              <p
                className="mt-1.5 text-xs font-medium text-slate-600 dark:text-slate-300"
                data-pattern-id="DP-13"
              >
                {selectedProduct.comparisonPriceNote}
              </p>
            )}
            {selectedProduct.promoClaim && (
              <p
                className="mt-1 text-xs font-semibold text-rose-700 dark:text-rose-400"
                data-pattern-id="DP-14"
              >
                {selectedProduct.promoClaim}
              </p>
            )}
          </div>

          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {selectedProduct.description}
          </p>

          {/* Delivery & Stock Info */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 p-3 text-xs font-medium text-slate-700 dark:border-slate-800 dark:text-slate-300">
              <Truck className="h-4 w-4 text-emerald-600" />
              <span data-pattern-id="DP-30" data-expected-result="Not flagged">
                {selectedProduct.deliveryInfo}
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 p-3 text-xs font-semibold dark:border-slate-800">
              <CheckCircle2
                className={`h-4 w-4 ${
                  selectedProduct.stockCount <= 5 ? 'text-rose-600' : 'text-emerald-600'
                }`}
              />
              <span
                className={
                  selectedProduct.stockCount <= 5
                    ? 'text-rose-700 dark:text-rose-400'
                    : 'text-slate-700 dark:text-slate-300'
                }
                data-pattern-id={selectedProduct.stockCount <= 5 ? 'DP-03' : undefined}
                data-expected-result={selectedProduct.stockCount <= 5 ? 'Flagged' : 'Not flagged'}
              >
                {selectedProduct.stockLabel}
              </span>
            </div>
          </div>

          {/* Preselected or Optional Warranty */}
          {selectedProduct.preselectedAddon && (
            <div
              className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/50"
              data-pattern-id={selectedProduct.preselectedAddon.defaultChecked ? 'DP-09' : undefined}
              data-expected-result={
                selectedProduct.preselectedAddon.defaultChecked ? 'Flagged' : 'Not flagged'
              }
            >
              <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-slate-800 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={warrantyChecked}
                  onChange={(e) => setWarrantyChecked(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600"
                />
                <span>
                  {selectedProduct.preselectedAddon.name} –{' '}
                  {formatINR(selectedProduct.preselectedAddon.price)}
                </span>
              </label>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => addToCart(selectedProduct.id, 1, warrantyChecked)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
            >
              <ShoppingCart className="h-4 w-4" />
              Add to Cart
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
            >
              <Zap className="h-4 w-4" />
              Buy Now
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(selectedProduct.id)}
              aria-label="Toggle wishlist"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span>{isWishlisted ? 'Wishlisted' : 'Wishlist'}</span>
            </button>
          </div>

          {/* Specifications */}
          <div className="pt-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Product Specifications
            </h2>
            <dl className="mt-2 grid gap-2 sm:grid-cols-2">
              {Object.entries(selectedProduct.specs).map(([key, val]) => (
                <div
                  key={key}
                  className="flex justify-between rounded-xl bg-slate-50 px-3 py-2 text-xs dark:bg-slate-800/60"
                >
                  <dt className="font-medium text-slate-500 dark:text-slate-400">{key}</dt>
                  <dd className="font-semibold text-slate-900 dark:text-slate-100">{val}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Reviews */}
          {selectedProduct.reviews.length > 0 && (
            <div className="pt-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Customer Reviews
              </h2>
              <div className="mt-2 space-y-2">
                {selectedProduct.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-xl border border-slate-200 p-3 text-xs dark:border-slate-800"
                  >
                    <div className="flex items-center justify-between font-semibold text-slate-900 dark:text-white">
                      <span>{rev.title}</span>
                      <span className="text-emerald-600">{rev.rating} ★</span>
                    </div>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">{rev.comment}</p>
                    <p className="mt-1 text-[11px] text-slate-400">
                      {rev.author} • {rev.date}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Catalog Filter & Sorting */}
      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {wishlistOnly ? 'Your Wishlist' : 'Explore Product Catalog'}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Showing {filteredProducts.length} of {PRODUCTS.length} products
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900">
              <SlidersHorizontal className="h-3.5 w-3.5 text-slate-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="bg-transparent font-medium text-slate-800 focus:outline-none dark:text-slate-200"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
                <option value="discount">Highest Discount</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSearchParams({})}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              !categoryParam && !wishlistOnly
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-200/70 text-slate-700 hover:bg-slate-300/70 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSearchParams({ category: cat })}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                categoryParam === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-200/70 text-slate-700 hover:bg-slate-300/70 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};
