import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star, Flame } from 'lucide-react';
import type { Product } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/cart';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <article
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
      data-testid={`product-card-${product.id}`}
    >
      <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
        <Link to={`/product-demo.html?id=${product.id}`} className="block h-full w-full">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Discount Badge */}
        {product.discountPercent > 0 && (
          <span
            className="absolute top-3 left-3 rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-bold text-white shadow-xs"
            data-pattern-id={product.discountPercent >= 60 ? 'DP-12' : undefined}
            data-expected-category={
              product.discountPercent >= 60 ? 'Misleading Pricing / Fake Discount' : undefined
            }
          >
            {product.discountPercent}% OFF
          </span>
        )}

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-3 right-3 rounded-full bg-white/90 p-2 text-slate-600 shadow-xs transition hover:scale-105 dark:bg-slate-900/90 dark:text-slate-300"
        >
          <Heart
            className={`h-4 w-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`}
          />
        </button>

        {/* Urgency Strip if present */}
        {product.urgencyText && (
          <div
            className="absolute inset-x-0 bottom-0 flex items-center gap-1.5 bg-amber-600/95 px-3 py-1.5 text-xs font-semibold text-white"
            data-pattern-id="DP-03"
            data-expected-category="False Urgency / Scarcity"
            data-expected-result="Flagged"
          >
            <Flame className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{product.stockLabel}</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span className="font-medium uppercase tracking-wide">{product.category}</span>
          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-1.5 py-0.5 font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
            <Star className="h-3 w-3 fill-emerald-600 text-emerald-600 dark:fill-emerald-400 dark:text-emerald-400" />
            {product.rating.toFixed(1)} ({product.reviewCount.toLocaleString('en-IN')})
          </span>
        </div>

        <Link
          to={`/product-demo.html?id=${product.id}`}
          className="line-clamp-2 text-sm font-semibold text-slate-900 hover:text-indigo-600 dark:text-slate-100 dark:hover:text-indigo-400"
        >
          {product.name}
        </Link>

        {product.socialProofText && (
          <p
            className="mt-1.5 text-xs font-medium text-amber-700 dark:text-amber-400"
            data-pattern-id="DP-04"
            data-expected-category="Potential Fake Social Proof"
            data-expected-result="Flagged"
          >
            {product.socialProofText}
          </p>
        )}

        <div className="mt-auto pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-slate-900 dark:text-white">
              {formatINR(product.price)}
            </span>
            <span
              className="text-xs text-slate-400 line-through"
              data-pattern-id={product.discountPercent >= 60 ? 'DP-13' : undefined}
            >
              {formatINR(product.originalPrice)}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {product.deliveryInfo}
          </p>

          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => addToCart(product.id, 1, false)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              Add to Cart
            </button>
            <Link
              to={`/product-demo.html?id=${product.id}`}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              View
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};
