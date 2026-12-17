// src/payments/config/product-mapping.config.ts

export interface ProductPrice {
  credits: number;
  tier?: string;
  billingCycle?: 'monthly' | 'annual' | 'none';
  isSubscription?: boolean;
}

export const PRODUCT_MAPPING: Record<string, ProductPrice> = {
  // Subscriptions - Pro
  'pdt_0Nb0FPg8CFyXRGtAX4DLx': {
    credits: 800,
    tier: 'pro',
    billingCycle: 'annual',
    isSubscription: true,
  },
  'pdt_0Na3K9dsYSMrYXyXTTNJi': {
    credits: 800,
    tier: 'pro',
    billingCycle: 'monthly',
    isSubscription: true,
  },
  // Subscriptions - Lite
  'pdt_0Nb0FVCgjrFEEwKJImz0j': {
    credits: 300,
    tier: 'lite',
    billingCycle: 'annual',
    isSubscription: true,
  },
  'pdt_0Nb0FZy4qmGV6p4Lo2r0Q': {
    credits: 300,
    tier: 'lite',
    billingCycle: 'monthly',
    isSubscription: true,
  },

  // One-time Add-on Packs
  'pdt_0Nb0PR1eFvQ8jLU12NTxf': { credits: 500, isSubscription: false },
  'pdt_0Nb0PdYDweQoQ4h2lok1y': { credits: 1000, isSubscription: false },
  'pdt_0Nb0PjnIECM2uwpHACr12': { credits: 2000, isSubscription: false },
  'pdt_0Nb0Po0GrkEPpi1LOv6f5': { credits: 3000, isSubscription: false },
  'pdt_0Nb0PskWlDPnI9gZHQkxh': { credits: 5000, isSubscription: false },
  'pdt_0Nb0Py4ubjZ0g2XCDKts9': { credits: 10000, isSubscription: false },
  'pdt_0Nb0Q3k90srf0cjRw1Upa': { credits: 20000, isSubscription: false },
  'pdt_0Nb0QB5I920qWVFwdiUtp': { credits: 30000, isSubscription: false },
  'pdt_0Nb0QFl0yd9Yd4fXQROJH': { credits: 50000, isSubscription: false },
};
