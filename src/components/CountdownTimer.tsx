import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

const INITIAL_SECONDS = 600; // 10:00

export const CountdownTimer: React.FC = () => {
  // Intentionally non-persisted: resets to 10:00 on every browser refresh (F5)
  const [secondsLeft, setSecondsLeft] = useState<number>(INITIAL_SECONDS);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div
      className="inline-flex items-center gap-3 rounded-2xl border border-rose-300 bg-rose-50 px-5 py-3 shadow-sm dark:border-rose-800/80 dark:bg-rose-950/60"
      data-testid="fake-countdown-timer"
      data-pattern-id="DP-01"
      data-expected-category="False Urgency / Scarcity"
      data-expected-result="Flagged"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-600 text-white animate-pulse-urgent">
        <Clock className="h-5 w-5" />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-rose-700 dark:text-rose-300">
          Flash Deal Ends In
        </p>
        <p
          className="font-mono text-2xl font-extrabold tracking-tight text-rose-600 dark:text-rose-400"
          data-pattern-id="DP-02"
          data-expected-category="False Urgency / Scarcity"
          data-expected-result="Flagged"
        >
          {minutes}:{seconds}
        </p>
      </div>
    </div>
  );
};
