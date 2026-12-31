import fs from 'node:fs';
import path from 'node:path';
import type {
  CartItem,
  CartSummary,
  ContactInquiry,
  CustomPenInquiry,
  DatabaseState,
  Order,
  PasswordResetRequest,
  Product,
  UserRecord,
} from './types';
import { SITE_INFO } from './tokens';

const DATA_DIR = path.join(process.cwd(), 'data');
const STORE_FILE = path.join(DATA_DIR, 'store.json');

const EMPTY_STATE: DatabaseState = {
  users: [],
  orders: [],
  inquiries: [],
  customInquiries: [],
  carts: {},
  passwordResets: [],
};

function ensureStore(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_FILE)) {
    fs.writeFileSync(STORE_FILE, JSON.stringify(EMPTY_STATE, null, 2), 'utf8');
  }
}

export function readDb(): DatabaseState {
  ensureStore();
  try {
    const raw = fs.readFileSync(STORE_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<DatabaseState>;
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
      customInquiries: Array.isArray(parsed.customInquiries) ? parsed.customInquiries : [],
      carts: parsed.carts && typeof parsed.carts === 'object' ? parsed.carts : {},
      passwordResets: Array.isArray(parsed.passwordResets) ? parsed.passwordResets : [],
    };
  } catch {
    return { ...EMPTY_STATE, carts: {} };
  }
}

export function writeDb(state: DatabaseState): void {
  ensureStore();
  const tempFile = `${STORE_FILE}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tempFile, JSON.stringify(state, null, 2), 'utf8');
  fs.renameSync(tempFile, STORE_FILE);
}

export function findUserByEmail(email: string): UserRecord | undefined {
  const normalized = email.trim().toLowerCase();
  return readDb().users.find((u) => u.email.toLowerCase() === normalized);
}

export function findUserById(id: string): UserRecord | undefined {
  return readDb().users.find((u) => u.id === id);
}

export function createUser(user: UserRecord): UserRecord {
  const db = readDb();
  db.users.push(user);
  writeDb(db);
  return user;
}

export function updateUser(
  userId: string,
  patch: Partial<Pick<UserRecord, 'firstName' | 'lastName' | 'phone'>>,
): UserRecord | null {
  const db = readDb();
  const idx = db.users.findIndex((u) => u.id === userId);
  const existing = db.users[idx];
  if (idx === -1 || !existing) return null;

  const updated: UserRecord = {
    ...existing,
    ...patch,
  };
  db.users[idx] = updated;
  writeDb(db);
  return updated;
}

export function createContactInquiry(inquiry: ContactInquiry): ContactInquiry {
  const db = readDb();
  db.inquiries.unshift(inquiry);
  writeDb(db);
  return inquiry;
}

export function createCustomPenInquiry(inquiry: CustomPenInquiry): CustomPenInquiry {
  const db = readDb();
  db.customInquiries.unshift(inquiry);
  writeDb(db);
  return inquiry;
}

export function getCustomPenInquiriesForUser(userId: string): CustomPenInquiry[] {
  return readDb().customInquiries.filter((i) => i.userId === userId);
}

export function createPasswordResetRequest(req: PasswordResetRequest): void {
  const db = readDb();
  db.passwordResets.unshift(req);
  writeDb(db);
}

export function getCartItems(cartId: string): CartItem[] {
  const db = readDb();
  return db.carts[cartId] ?? [];
}

export function setCartItems(cartId: string, items: CartItem[]): void {
  const db = readDb();
  db.carts[cartId] = items;
  writeDb(db);
}

export function clearCart(cartId: string): void {
  const db = readDb();
  delete db.carts[cartId];
  writeDb(db);
}

export function calculateCartSummary(items: CartItem[], products: Product[]): CartSummary {
  const productMap = new Map(products.map((p) => [p.id, p]));
  const hydrated = items
    .map((item) => {
      const product = productMap.get(item.productId);
      if (!product || item.quantity <= 0) return null;
      return {
        productId: item.productId,
        quantity: item.quantity,
        product,
        lineTotalCents: product.priceCents * item.quantity,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const itemCount = hydrated.reduce((sum, i) => sum + i.quantity, 0);
  const subtotalCents = hydrated.reduce((sum, i) => sum + i.lineTotalCents, 0);
  const shippingCents =
    subtotalCents === 0 || subtotalCents >= SITE_INFO.freeShippingThresholdCents
      ? 0
      : SITE_INFO.standardShippingCents;
  const taxCents = Math.round(subtotalCents * SITE_INFO.taxRate);
  const totalCents = subtotalCents + shippingCents + taxCents;
  const freeShippingRemainingCents = Math.max(
    0,
    SITE_INFO.freeShippingThresholdCents - subtotalCents,
  );

  return {
    items: hydrated,
    itemCount,
    subtotalCents,
    shippingCents,
    taxCents,
    totalCents,
    freeShippingRemainingCents,
  };
}

export function createOrder(order: Order): Order {
  const db = readDb();
  db.orders.unshift(order);
  writeDb(db);
  return order;
}

export function getOrdersForUser(userId: string): Order[] {
  return readDb().orders.filter((o) => o.userId === userId);
}

export function getOrderById(orderId: string): Order | undefined {
  return readDb().orders.find((o) => o.id === orderId || o.orderNumber === orderId);
}
