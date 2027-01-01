import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(120, 'Name is too long'),
  email: z.string().trim().email('Please enter a valid email address').max(160),
  message: z
    .string()
    .trim()
    .min(5, 'Please include a brief message')
    .max(2500, 'Message is too long'),
});

export const registerSchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required').max(80),
  lastName: z.string().trim().min(1, 'Last name is required').max(80),
  email: z.string().trim().toLowerCase().email('Valid email is required').max(160),
  phone: z.string().trim().max(40).optional(),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password is too long'),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Valid email is required').max(160),
  password: z.string().min(1, 'Password is required').max(128),
});

export const resetPasswordRequestSchema = z.object({
  email: z.string().trim().toLowerCase().email('Valid email is required').max(160),
});

export const cartMutationSchema = z.object({
  productId: z.string().trim().min(1, 'Product ID is required').max(80),
  quantity: z.number().int().min(1).max(25),
});

export const cartUpdateSchema = z.object({
  productId: z.string().trim().min(1, 'Product ID is required').max(80),
  quantity: z.number().int().min(0).max(25),
});

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required').max(120),
  email: z.string().trim().toLowerCase().email('Valid email is required').max(160),
  phone: z.string().trim().max(40).optional(),
  addressLine1: z.string().trim().min(3, 'Street address is required').max(160),
  addressLine2: z.string().trim().max(160).optional(),
  city: z.string().trim().min(2, 'City is required').max(80),
  state: z.string().trim().min(2, 'State / Province is required').max(80),
  postalCode: z.string().trim().min(3, 'Postal code is required').max(20),
  country: z.string().trim().min(2).max(80).default('United States'),
  notes: z.string().trim().max(1000).optional(),
});

export const accountUpdateSchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required').max(80),
  lastName: z.string().trim().min(1, 'Last name is required').max(80),
  phone: z.string().trim().max(40).optional(),
});

export const customPenInquirySchema = z
  .object({
    penStyleId: z.string().trim().min(1, 'Please select a pen style').max(60),
    woodId: z.string().trim().min(1, 'Please select a wood or blank material').max(60),
    finishId: z.enum(['ca-gloss', 'ca-satin', 'pen-oil', 'friction-polish', 'paste-wax']),
    platingId: z.string().trim().min(1, 'Please select hardware plating').max(60),
    tipStyleId: z
      .enum(['tapered-ballpoint', 'threaded-fountain', 'two-tone-fountain', 'bullet-cone', 'stylus-tip'])
      .default('tapered-ballpoint'),
    jewelryAccentId: z
      .enum(['classic-enamel', 'pave-crystals', 'filigree-engraved', 'ruby-cabochon', 'sapphire-cabochon'])
      .default('classic-enamel'),
    giftBoxId: z.enum([
      'velvet-sleeve',
      'single-wood-box',
      'double-wood-box',
      'display-window-box',
    ]),
    engravingEnabled: z.boolean().default(false),
    engravingPlacement: z.enum(['box-lid', 'pen-barrel', 'both']).optional(),
    engravingLine1: z.string().trim().max(28, 'Line 1 must be 28 characters or fewer').optional(),
    engravingLine2: z.string().trim().max(28, 'Line 2 must be 28 characters or fewer').optional(),
    engravingFont: z.enum(['classic-serif', 'modern-sans', 'cursive-script']).optional(),
    engravingFillId: z.enum(['natural-burn', 'gold-fill', 'silver-fill']).default('natural-burn'),
    giftOccasion: z.string().trim().min(1).max(80).default('Personal / Everyday Carry'),
    giftWrap: z.boolean().default(false),
    giftMessage: z.string().trim().max(240, 'Gift message must be 240 characters or fewer').optional(),
    neededByDate: z.string().trim().max(20).optional(),
    rushOrder: z.boolean().default(false),
    quantity: z.number().int().min(1, 'Quantity must be at least 1').max(100, 'Maximum 100 per inquiry'),
    customerName: z.string().trim().min(2, 'Your name is required').max(120),
    customerEmail: z.string().trim().toLowerCase().email('Please enter a valid email address').max(160),
    customerPhone: z.string().trim().max(40).optional(),
    additionalNotes: z.string().trim().max(2000, 'Notes are too long').optional(),
    referenceImages: z
      .array(
        z.object({
          id: z.string().trim().min(1).max(80),
          url: z.string().trim().startsWith('/api/uploads/reference/').max(200),
          originalName: z.string().trim().min(1).max(120),
          sizeBytes: z.number().int().min(1).max(5 * 1024 * 1024),
        }),
      )
      .max(3, 'You can attach up to 3 reference images')
      .optional(),
  })
  .superRefine((data, ctx) => {
    if (data.engravingEnabled && !data.engravingLine1?.trim() && !data.engravingLine2?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['engravingLine1'],
        message: 'Please enter engraving text or turn off engraving.',
      });
    }
  });
