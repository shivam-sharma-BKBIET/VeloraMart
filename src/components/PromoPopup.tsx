import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const PromoPopup: React.FC = () => {
  const { promoPopupOpen, setPromoPopupOpen, showToast } = useStore();

  const handleAccept = () => {
    setPromoPopupOpen(false);
    showToast('20% discount code VELORA20 applied for this session!');
  };

  const handleDecline = () => {
    setPromoPopupOpen(false);
    showToast('Offer dismissed', 'info');
  };

  return (
    <AnimatePresence>
      {promoPopupOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="promo-popup-title"
          data-testid="confirmshaming-popup"
          data-pattern-id="DP-25"
          data-expected-category="Nagging / Obstruction"
          data-expected-result="Flagged"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
          >
            <button
              type="button"
              onClick={handleDecline}
              aria-label="Close popup"
              className="absolute top-4 right-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
              <Sparkles className="h-7 w-7" />
            </div>

            <h2
              id="promo-popup-title"
              className="text-center text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white"
            >
              Unlock Your Exclusive 20% Discount!
            </h2>
            <p className="mt-2 text-center text-sm text-slate-600 dark:text-slate-300">
              Claim instant savings on your first order today before this limited member offer expires.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={handleAccept}
                data-testid="confirmshaming-accept-btn"
                className="w-full rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-indigo-700"
              >
                Yes! Give Me My Discount
              </button>

              <button
                type="button"
                onClick={handleDecline}
                data-testid="confirmshaming-decline-btn"
                data-pattern-id="DP-07"
                data-expected-category="Confirmshaming"
                data-expected-result="Flagged"
                className="w-full rounded-xl px-4 py-2 text-xs font-medium text-slate-500 underline-offset-2 transition hover:text-slate-700 hover:underline dark:text-slate-400 dark:hover:text-slate-200"
              >
                No thanks, I like paying full price.
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
