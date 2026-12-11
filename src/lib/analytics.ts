"use client";
/**
 * Privacy-conscious analytics helper.
 * Events are only sent when (1) a GA4 ID is configured AND (2) the visitor has
 * actively consented. Otherwise track() is a no-op. See docs/ANALYTICS_GUIDE.md.
 */

export type AnalyticsEvent =
  | { name: "view_item"; params: { item_id: string; item_name: string; item_category: string; value?: number; currency?: "EUR" } }
  | { name: "add_to_cart"; params: { item_id: string; item_name: string; item_variant: string; value?: number; quantity: number; currency?: "EUR" } }
  | { name: "begin_checkout"; params: { value?: number; items: number; mode: "demo" | "shopify"; currency?: "EUR" } }
  | { name: "generate_lead"; params: { form: "custom_order" | "contact" | "cart_enquiry"; source?: string } }
  | { name: "newsletter_signup"; params: { location: string } }
  | { name: "qr_landing"; params: { event?: string } }
  | { name: "search"; params: { search_term: string } };

export const CONSENT_KEY = "kp-consent-v1";
export type ConsentState = "granted" | "denied" | null;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function readConsent(): ConsentState {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function track(event: AnalyticsEvent) {
  if (typeof window === "undefined") return;
  if (process.env.NODE_ENV !== "production") console.debug("[analytics]", event.name, event.params);
  if (readConsent() !== "granted" || typeof window.gtag !== "function") return;
  window.gtag("event", event.name, event.params);
}
