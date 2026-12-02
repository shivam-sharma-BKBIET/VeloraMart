import React, { useMemo, useState } from 'react';
import {
  Sparkles,
  Search,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import { DARK_PATTERN_TEST_CASES, type TestGroup } from '../data/testCases';
import { useStore } from '../context/StoreContext';

const GROUPS: Array<'All' | TestGroup> = [
  'All',
  'Urgency and Scarcity',
  'Manipulation and Interface',
  'Checkout and Pricing',
  'Navigation and Cancellation',
  'False Positive Cases',
];

export const OffersDemo: React.FC = () => {
  const { setPromoPopupOpen, showToast } = useStore();
  const [selectedGroup, setSelectedGroup] = useState<'All' | TestGroup>('All');
  const [filterText, setFilterText] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [sameAsBilling, setSameAsBilling] = useState(true);

  const visibleCases = useMemo(() => {
    return DARK_PATTERN_TEST_CASES.filter((tc) => {
      const matchesGroup = selectedGroup === 'All' || tc.group === selectedGroup;
      const q = filterText.trim().toLowerCase();
      const matchesQuery =
        !q ||
        tc.testId.toLowerCase().includes(q) ||
        tc.scenarioName.toLowerCase().includes(q) ||
        tc.expectedCategory.toLowerCase().includes(q) ||
        tc.explanation.toLowerCase().includes(q);
      return matchesGroup && matchesQuery;
    });
  }, [selectedGroup, filterText]);

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6">
      {/* Promotional Offers Header */}
      <section className="rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-700 p-7 text-white shadow-lg sm:p-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider">
              <Tag className="h-3.5 w-3.5" />
              Mega Savings &amp; VIP Offers
            </span>
            <h1
              className="text-2xl font-extrabold tracking-tight sm:text-4xl"
              data-pattern-id="DP-14"
              data-expected-category="Misleading Promotional Claim"
              data-expected-result="Flagged"
            >
              FLAT 80% OFF EVERYTHING*
            </h1>
            <p className="text-xs text-indigo-100/80">
              *Discount applies only to selected clearance accessories. Standard exclusions apply.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPromoPopupOpen(true)}
            data-pattern-id="DP-26"
            data-expected-category="Nagging"
            data-expected-result="Flagged"
            className="inline-flex items-center gap-2 self-start rounded-xl bg-amber-400 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-md transition hover:bg-amber-300"
          >
            <Sparkles className="h-4 w-4" />
            Still thinking? Claim your 20% voucher!
          </button>
        </div>
      </section>

      {/* Live Interactive Promotional & Interface Scenarios */}
      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Forced Account Creation + Misleading Button Hierarchy */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Member Checkout
            </span>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              VeloraMart VIP Access
            </h2>
            <p
              className="text-sm text-slate-600 dark:text-slate-300"
              data-pattern-id="DP-15"
              data-expected-category="Forced Action"
              data-expected-result="Flagged"
            >
              Create a VeloraMart VIP account to unlock checkout faster — Guest checkout is not recommended.
            </p>
          </div>

          <div className="mt-5 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => showToast('VIP subscription prompt triggered')}
              data-pattern-id="DP-24"
              data-expected-category="Visual Interference / Misdirection"
              data-expected-result="Flagged"
              className="w-full rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-400"
            >
              Accept All &amp; Subscribe
            </button>
            <button
              type="button"
              onClick={() => showToast('Preferences minimized', 'info')}
              data-pattern-id="DP-27"
              data-expected-category="Visual Interference"
              data-expected-result="Flagged"
              className="text-center text-[11px] text-slate-400 underline hover:text-slate-600"
            >
              Continue without protection / manage preferences
            </button>
          </div>
        </div>

        {/* Hidden Subscription Charge & Buried Cancellation */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Express Pass
            </span>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              ₹0 Today — Instant Priority Pass
            </h2>
            <p
              className="text-xs text-slate-500 dark:text-slate-400"
              data-pattern-id="DP-21"
              data-expected-category="Hidden Subscription / Subscription Trap"
              data-expected-result="Flagged"
            >
              ₹0 today (₹499/mo billed automatically after 7 days unless cancelled).
            </p>
            <label
              className="mt-3 flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300"
              data-pattern-id="DP-22"
              data-expected-category="Sneaking / Mandatory Add-on"
              data-expected-result="Flagged"
            >
              <input type="checkbox" checked readOnly className="mt-0.5 h-4 w-4" />
              <span>Priority Handling Protection — ₹49 (Required for Express Dispatch)</span>
            </label>
          </div>

          <p
            className="mt-4 text-[10px] leading-relaxed text-slate-400"
            data-pattern-id="DP-23"
            data-expected-category="Roach Motel / Obstruction"
            data-expected-result="Flagged"
          >
            To cancel auto-renewal, call customer support 72 hours prior during business hours.
          </p>
        </div>

        {/* False Positive Prevention (Benign Controls) */}
        <div className="flex flex-col justify-between rounded-2xl border border-emerald-200 bg-emerald-50/40 p-6 dark:border-emerald-900/50 dark:bg-emerald-950/20">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="h-5 w-5" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Standard Account &amp; Shipping Controls
              </h2>
            </div>

            <label
              className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-800 dark:text-slate-200"
              data-pattern-id="DP-28"
              data-expected-result="Not flagged"
            >
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600"
              />
              <span>Remember me</span>
            </label>

            <label
              className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-800 dark:text-slate-200"
              data-pattern-id="DP-29"
              data-expected-result="Not flagged"
            >
              <input
                type="checkbox"
                checked={sameAsBilling}
                onChange={(e) => setSameAsBilling(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600"
              />
              <span>Same as billing address</span>
            </label>

            <p
              className="text-sm font-semibold text-emerald-700 dark:text-emerald-400"
              data-pattern-id="DP-30"
              data-expected-result="Not flagged"
            >
              Delivery Charges: FREE
            </p>
          </div>
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
            Standard informational text: All prices include applicable taxes.
          </p>
        </div>
      </section>

      {/* 30 Dark Pattern Test Scenarios Manifest */}
      <section className="space-y-6" data-testid="test-manifest-section">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              QA Test Scenario Manifest (30 Scenarios)
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Expected test outcomes for independent Chrome Extension verification (27 positive + 3 negative false-positive controls).
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Filter by ID, name, or category..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pr-3 pl-9 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>
        </div>

        {/* Group Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {GROUPS.map((group) => (
            <button
              key={group}
              type="button"
              onClick={() => setSelectedGroup(group)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedGroup === group
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-200/70 text-slate-700 hover:bg-slate-300/70 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {group}
            </button>
          ))}
        </div>

        {/* Manifest Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {visibleCases.map((tc) => (
            <article
              key={tc.testId}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-lg bg-slate-900 px-2.5 py-0.5 font-mono text-xs font-bold text-white dark:bg-indigo-600">
                      {tc.testId}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {tc.group}
                    </span>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      tc.isNegativeTest
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                    }`}
                  >
                    {tc.isNegativeTest ? (
                      <CheckCircle2 className="h-3 w-3" />
                    ) : (
                      <AlertCircle className="h-3 w-3" />
                    )}
                    Expected: {tc.expectedResult}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {tc.scenarioName}
                </h3>

                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {tc.explanation}
                </p>

                <div className="rounded-xl bg-slate-100 p-2.5 font-mono text-[11px] text-slate-800 break-all dark:bg-slate-800 dark:text-slate-200">
                  {tc.sampleHtml}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">
                  Page: <strong className="text-slate-700 dark:text-slate-200">{tc.pageLocation}</strong>
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  Category: <strong className="text-slate-700 dark:text-slate-200">{tc.expectedCategory}</strong>
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  Risk: <strong className="text-slate-700 dark:text-slate-200">{tc.riskClassification}</strong>
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
