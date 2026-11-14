import { z } from 'zod';

export const checkoutFields = {
  name: 'Full name', email: 'Email', phone: 'Phone', address: 'Delivery address',
  state: 'State or union territory', city: 'City or district', pin: 'PIN code',
  gstBillingRequested: 'GST billing', gstin: 'GSTIN', businessName: 'Registered business',
  billingAddress: 'Registered billing address',
} as const;

export type CheckoutField = keyof typeof checkoutFields;
export const checkoutDraftSchema = z.object({
  name: z.string().trim().max(100),
  email: z.string().trim().max(200),
  phone: z.string().trim().max(18),
  address: z.string().trim().max(250),
  state: z.string().trim().max(100),
  city: z.string().trim().max(100),
  pin: z.string().trim().max(6),
  gstBillingRequested: z.literal('yes'),
  gstin: z.string().trim().max(15),
  businessName: z.string().trim().max(150),
  billingAddress: z.string().trim().max(250),
}).partial();
export type CheckoutDraft = z.infer<typeof checkoutDraftSchema>;
