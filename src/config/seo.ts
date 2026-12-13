export const SEO_CONFIG = {
  brandName: "Smart Pixel",
  siteUrl: "https://smartpixel.in",
  phoneRaw: "+919886069488",
  phoneDisplay: "+91 98860 69488",
  whatsappNumber: "919886069488",
  // Proposed monthly SEO starting price — hidden until confirmed
  startingMonthlyPriceInr: 14999,
  showPricing: false,
} as const;

export function getMonthlySeoCtaLabel(): string {
  return SEO_CONFIG.showPricing
    ? `Starting at ₹${SEO_CONFIG.startingMonthlyPriceInr.toLocaleString("en-IN")}/month`
    : "Get a custom proposal";
}

export function buildWhatsAppUrl(service: string, pageOrArea?: string): string {
  const context = pageOrArea ? `${service} (${pageOrArea})` : service;
  const text = `Hi Smart Pixel, I'd like to enquire about ${context}.`;
  return `https://wa.me/${SEO_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
