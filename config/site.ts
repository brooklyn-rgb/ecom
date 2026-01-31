// config/site.ts
export const siteConfig = {
  name: "QuickShop",
  description: "Takealot-inspired e-commerce platform",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  ogImage: "/og-image.png",
  links: {
    twitter: "https://twitter.com/quickshop",
    github: "https://github.com/quickshop",
  },
};

// config/payfast.ts
export const payfastConfig = {
  merchantId: process.env.PAYFAST_MERCHANT_ID!,
  merchantKey: process.env.PAYFAST_MERCHANT_KEY!,
  passphrase: process.env.PAYFAST_PASSPHRASE,
  env: process.env.NODE_ENV === 'production' ? 'production' : 'sandbox',
  urls: {
    return: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/confirmation`,
    cancel: `${process.env.NEXT_PUBLIC_APP_URL}/cart`,
    notify: `${process.env.NEXT_PUBLIC_APP_URL}/api/payfast/webhook`,
  },
} as const;

// config/dashboard.ts
export const dashboardConfig = {
  itemsPerPage: 20,
  refreshInterval: 30000, // 30 seconds
  cacheTime: 5 * 60 * 1000, // 5 minutes
} as const;