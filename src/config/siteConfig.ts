/**
 * Central business configuration for ADITYA AI TECH WORLD.
 * Replace placeholder contact details with official production values before launch.
 */
export const SITE_CONFIG = {
  companyName: 'ADITYA AI TECH WORLD',
  aiDivisionName: 'AI & Automation Labs',
  tagline: 'Innovate · Build · Grow',
  email: 'info@yourdomain.com',
  // Replace with official WhatsApp business number in international format, digits only (e.g., '919876543210').
  whatsappNumber: '91XXXXXXXXXX',
  location: 'Chennai, Tamil Nadu, India',
  marketScope: 'India & International Markets',
  commissionRate: 20,
} as const;

export function isWhatsAppConfigured(): boolean {
  const num = SITE_CONFIG.whatsappNumber;
  return Boolean(num) && !num.includes('X') && /^\d{8,15}$/.test(num);
}

export function buildWhatsAppHref(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
