import { NextResponse } from "next/server";
import { z } from "zod";
import { createShopifyCheckout, shopifyConfigured } from "@/lib/commerce/shopify";

const bodySchema = z.object({
  locale: z.enum(["de", "en"]),
  lines: z.array(z.object({ merchandiseId: z.string().startsWith("gid://shopify/ProductVariant/"), quantity: z.number().int().min(1).max(20) })).min(1).max(50),
});

/** Hands the basket over to Shopify's hosted checkout. Never simulates a payment. */
export async function POST(request: Request) {
  if (process.env.NEXT_PUBLIC_COMMERCE_MODE !== "shopify" || !shopifyConfigured()) {
    return NextResponse.json({ error: "checkout_not_activated" }, { status: 503 });
  }
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid_cart" }, { status: 422 });
  try {
    const url = await createShopifyCheckout(parsed.data.lines, parsed.data.locale);
    return NextResponse.json({ url });
  } catch (err) {
    console.error("[checkout]", err);
    return NextResponse.json({ error: "checkout_failed" }, { status: 502 });
  }
}
