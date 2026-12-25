// Accepts the ways people type a Vietnamese mobile number: "0933 458 485", "+84 933.458.485".
export function normalizePhone(input: string): string {
  const digits = input.replace(/[\s.\-()]/g, '');
  return digits.replace(/^(\+840?|84(?=\d{9}$))/, '0');
}

export function isValidPhone(input: string): boolean {
  return /^0[35789]\d{8}$/.test(normalizePhone(input));
}

// "AY" + Vietnam date and time + 3 random digits. The time alone repeats when two people order
// within the same minute, and the code is what a bank transfer is matched by.
export function generateOrderCode(now = new Date()): string {
  const vietnam = new Date(now.getTime() + 7 * 60 * 60 * 1000).toISOString();
  const stamp = vietnam.slice(2, 16).replace(/[-:T]/g, '');
  const random = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
  return `AY${stamp}${random}`;
}

// Finds the code in what people paste, such as the bank transfer note "AYOYA AY2612251030123".
export function extractOrderCode(input: string): string {
  const text = input.replace(/\s/g, '').toUpperCase();
  return text.match(/AY\d{4,24}/)?.[0] ?? text;
}

const PENDING_KEY = 'ayoya-order-code';

// The code is kept until an order goes through (at most an hour), so that pressing "Đặt hàng" again
// after a lost connection is recognised by the sheet instead of becoming a second order.
export function currentOrderCode(now = Date.now()): string {
  try {
    const saved = JSON.parse(localStorage.getItem(PENDING_KEY) ?? 'null');
    if (saved?.code && now - saved.at < 60 * 60 * 1000) return saved.code;
  } catch {
    // Unreadable storage: make a new code below.
  }
  const code = generateOrderCode();
  try {
    localStorage.setItem(PENDING_KEY, JSON.stringify({ code, at: now }));
  } catch {
    // Without storage the code lives only as long as this page.
  }
  return code;
}

export function forgetOrderCode(): void {
  try {
    localStorage.removeItem(PENDING_KEY);
  } catch {
    // Nothing to forget.
  }
}

export interface PlacedOrder {
  code: string;
  total: number;
  bank: boolean;
  phone: string;
  lines: string[];
}

const TRANSFER_KEY = 'ayoya-awaiting-transfer';
const TRANSFER_DAYS = 3;

// Paying by transfer means leaving for the bank app, and phones often reload the page on return.
// The order stays on this device so its QR code can be opened again.
export function rememberTransfer(order: PlacedOrder, now = Date.now()): void {
  try {
    localStorage.setItem(TRANSFER_KEY, JSON.stringify({ order, at: now }));
  } catch {
    // Without storage the QR code is only on the confirmation screen.
  }
}

export function awaitingTransfer(now = Date.now()): PlacedOrder | null {
  try {
    const saved = JSON.parse(localStorage.getItem(TRANSFER_KEY) ?? 'null');
    if (!saved?.order?.code || !Array.isArray(saved.order.lines)) return null;
    if (now - saved.at < TRANSFER_DAYS * 24 * 60 * 60 * 1000) return saved.order;
    forgetTransfer();
  } catch {
    // Unreadable storage: nothing to show.
  }
  return null;
}

export function forgetTransfer(): void {
  try {
    localStorage.removeItem(TRANSFER_KEY);
  } catch {
    // Nothing to forget.
  }
}
