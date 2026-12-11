import "server-only";
/**
 * Shopify Storefront API adapter — hosted checkout handoff.
 * Used only when NEXT_PUBLIC_COMMERCE_MODE=shopify and credentials are set.
 * Products remain managed in /content/products; each variant maps to a Shopify
 * variant via `shopifyVariantId`. Payment, tax, shipping rates and order
 * confirmation are handled by Shopify's hosted checkout.
 * Docs: https://shopify.dev/docs/storefronts/headless/building-with-the-storefront-api/cart
 */

type CartLineInput = { merchandiseId: string; quantity: number };

export function shopifyConfigured() {
  return Boolean(process.env.SHOPIFY_STORE_DOMAIN && process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN);
}

export async function createShopifyCheckout(lines: CartLineInput[], locale: "de" | "en"): Promise<string> {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
  const version = process.env.SHOPIFY_API_VERSION || "2026-10";
  if (!domain || !token) throw new Error("Shopify is not configured");

  const query = /* GraphQL */ `
    mutation CartCreate($input: CartInput!) @inContext(language: ${locale.toUpperCase()}, country: DE) {
      cartCreate(input: $input) {
        cart { checkoutUrl }
        userErrors { field message }
      }
    }`;

  const res = await fetch(`https://${domain}/api/${version}/graphql.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Shopify-Storefront-Access-Token": token },
    body: JSON.stringify({ query, variables: { input: { lines } } }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Shopify responded ${res.status}`);
  const json = await res.json();
  const errors = json?.data?.cartCreate?.userErrors;
  if (errors?.length) throw new Error(errors.map((e: { message: string }) => e.message).join("; "));
  const url = json?.data?.cartCreate?.cart?.checkoutUrl;
  if (!url) throw new Error("No checkout URL returned");
  return url;
}
