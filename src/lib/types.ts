export interface Category {
  slug: string;
  name: string;
  description: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  priceCents: number;
  compareAtPriceCents?: number;
  sku: string;
  woodType: string;
  plating: string;
  description: string;
  details: string[];
  images: string[];
  inStock: boolean;
  inventoryCount: number;
  featured: boolean;
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  title: string;
  caption: string;
  category: 'Pens' | 'Fountain Pens' | 'Bolt Action' | 'Specialty';
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface HydratedCartItem {
  productId: string;
  quantity: number;
  product: Product;
  lineTotalCents: number;
}

export interface CartSummary {
  items: HydratedCartItem[];
  itemCount: number;
  subtotalCents: number;
  shippingCents: number;
  taxCents: number;
  totalCents: number;
  freeShippingRemainingCents: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  sku: string;
  image: string;
  unitPriceCents: number;
  quantity: number;
  lineTotalCents: number;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone?: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  notes?: string;
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  orderNumber: string;
  userId?: string;
  status: OrderStatus;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  subtotalCents: number;
  shippingCents: number;
  taxCents: number;
  totalCents: number;
  createdAt: string;
}

export interface UserRecord {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  passwordHash: string;
  passwordSalt: string;
  createdAt: string;
}

export type PublicUser = Omit<UserRecord, 'passwordHash' | 'passwordSalt'>;

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

export interface ReferenceImageAttachment {
  id: string;
  url: string;
  originalName: string;
  sizeBytes: number;
}

export interface CustomPenInquiry {
  id: string;
  referenceCode: string;
  userId?: string;
  status: 'new' | 'quoting' | 'approved' | 'crafting' | 'completed';
  penStyleId: string;
  woodId: string;
  finishId: 'ca-gloss' | 'ca-satin' | 'pen-oil' | 'friction-polish' | 'paste-wax';
  platingId: string;
  tipStyleId: string;
  jewelryAccentId: string;
  giftBoxId: 'velvet-sleeve' | 'single-wood-box' | 'double-wood-box' | 'display-window-box';
  engravingEnabled: boolean;
  engravingPlacement?: 'box-lid' | 'pen-barrel' | 'both';
  engravingLine1?: string;
  engravingLine2?: string;
  engravingFont?: 'classic-serif' | 'modern-sans' | 'cursive-script';
  engravingFillId?: 'natural-burn' | 'gold-fill' | 'silver-fill';
  giftOccasion: string;
  giftWrap: boolean;
  giftMessage?: string;
  neededByDate?: string;
  rushOrder: boolean;
  quantity: number;
  isBulkOrder: boolean;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  additionalNotes?: string;
  referenceImages?: ReferenceImageAttachment[];
  estimatedTotalCents: number;
  createdAt: string;
}

export interface PasswordResetRequest {
  id: string;
  email: string;
  tokenHash: string;
  expiresAt: string;
  createdAt: string;
}

export interface DatabaseState {
  users: UserRecord[];
  orders: Order[];
  inquiries: ContactInquiry[];
  customInquiries: CustomPenInquiry[];
  carts: Record<string, CartItem[]>;
  passwordResets: PasswordResetRequest[];
}
