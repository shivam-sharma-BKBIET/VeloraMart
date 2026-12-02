import React from 'react';
import { Link } from 'react-router-dom';
import {
  FlaskConical,
  RotateCcw,
  CheckCircle2,
  Clock,
  TrendingUp,
  Code2,
  ArrowRight,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const AboutDemo: React.FC = () => {
  const { resetTestScenario } = useStore();

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-4">
          <div className="rounded-2xl bg-indigo-100 p-3 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
            <FlaskConical className="h-7 w-7" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              About VeloraMart — Dark Pattern Testing Environment
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              VeloraMart is a frontend-only simulated e-commerce storefront designed to evaluate Chrome Extensions that inspect DOM structures, detect deceptive UI patterns, track cart-to-checkout price journeys, and verify false-positive handling.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={resetTestScenario}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Demo to Default State
          </button>
          <Link
            to="/offers-demo.html"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            View All 30 Test Scenarios
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Price Journey Guide */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
            <TrendingUp className="h-5 w-5" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Price Journey Scenario (₹1,199 → ₹1,273)
            </h2>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li>1. Open <code>/cart-demo.html</code> — Initial subtotal is <strong>₹1,199</strong>.</li>
            <li>2. Click <strong>Proceed to Checkout</strong> to open <code>/checkout-demo.html</code>.</li>
            <li>3. Four fees are added: Platform Fee (₹40), COD Fee (₹5), Marketplace Fee (₹17), Service Fee (₹12) = <strong>+₹74</strong>.</li>
            <li>4. Final checkout total equals <strong>₹1,273</strong>.</li>
          </ul>
        </section>

        {/* Timer Reset Guide */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
            <Clock className="h-5 w-5" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Timer Reset Scenario (10:00 → F5 → 10:00)
            </h2>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li>1. Open <code>/store-demo.html</code> and note the <strong>10:00</strong> countdown timer.</li>
            <li>2. Wait 3 minutes while the timer decrements every second.</li>
            <li>3. Press <strong>F5</strong> to refresh the page.</li>
            <li>4. The timer resets to <strong>10:00</strong> because state is intentionally non-persisted.</li>
          </ul>
        </section>
      </div>

      {/* DOM Compatibility */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
          <Code2 className="h-5 w-5" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            DOM Compatibility &amp; QA Attributes
          </h2>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            'All text rendered as real, selectable semantic HTML (no canvas or image-baked text).',
            'Native <input type="checkbox"> and <label> elements without Shadow DOM.',
            'Descriptive QA attributes: data-testid, data-pattern-id, data-expected-category, data-expected-result.',
            'Zero built-in detection or highlighting — your Chrome Extension inspects the page independently.',
          ].map((item) => (
            <div
              key={item}
              className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3 text-xs text-slate-700 dark:bg-slate-800/60 dark:text-slate-300"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
