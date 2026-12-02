export const PRICE_SNAPSHOT_KEY = 'veloramart_price_snapshot_v1';

export interface CheckoutFeeItem {
  id: string;
  patternId: string;
  name: string;
  amount: number;
  description: string;
}

export const CHECKOUT_ADDITIONAL_FEES: CheckoutFeeItem[] = [
  {
    id: 'platform-fee',
    patternId: 'DP-16',
    name: 'Platform Fee',
    amount: 40,
    description: 'Platform infrastructure and marketplace maintenance charge applied at checkout.',
  },
  {
    id: 'cod-fee',
    patternId: 'DP-18',
    name: 'Cash on Delivery Fee',
    amount: 5,
    description: 'Doorstep payment handling and cash collection processing fee.',
  },
  {
    id: 'marketplace-fee',
    patternId: 'DP-17',
    name: 'Marketplace Fee',
    amount: 17,
    description: 'Seller verification and order fulfillment facilitation fee.',
  },
  {
    id: 'additional-service-fee',
    patternId: 'DP-19',
    name: 'Additional Service Fee',
    amount: 12,
    description: 'Priority order routing and digital invoice processing fee.',
  },
];

export const TOTAL_ADDITIONAL_CHARGES = CHECKOUT_ADDITIONAL_FEES.reduce((acc, f) => acc + f.amount, 0); // 74

export const PRIMARY_BASELINE_SUBTOTAL = 1199;
export const PRIMARY_BASELINE_FINAL_TOTAL = PRIMARY_BASELINE_SUBTOTAL + TOTAL_ADDITIONAL_CHARGES; // 1273

export interface PriceSnapshot {
  subtotal: number;
  timestamp: string;
}

export function savePriceSnapshot(subtotal: number): PriceSnapshot {
  const snapshot: PriceSnapshot = {
    subtotal,
    timestamp: new Date().toISOString(),
  };
  localStorage.setItem(PRICE_SNAPSHOT_KEY, JSON.stringify(snapshot));
  return snapshot;
}

export function loadPriceSnapshot(): PriceSnapshot {
  try {
    const raw = localStorage.getItem(PRICE_SNAPSHOT_KEY);
    if (!raw) {
      return savePriceSnapshot(PRIMARY_BASELINE_SUBTOTAL);
    }
    const parsed = JSON.parse(raw) as PriceSnapshot;
    if (typeof parsed?.subtotal === 'number') {
      return parsed;
    }
    return savePriceSnapshot(PRIMARY_BASELINE_SUBTOTAL);
  } catch {
    return savePriceSnapshot(PRIMARY_BASELINE_SUBTOTAL);
  }
}
