import { NextRequest, NextResponse } from "next/server";
import { getPartnerByReferralCode } from "@/data/partners";
import { recordPartnerEvent } from "@/lib/tracking";

const STOREFRONT_CATALOG_URL =
  "https://griffincoffeedrinks.coffeestore.app/catalog";

export async function GET(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{ code: string }>;
  }
) {
  const { code } = await params;
  const referralCode = code.trim().toUpperCase();
  const partner = getPartnerByReferralCode(referralCode);

  // Unknown codes still send customers to the shop, but are not attributed.
  if (!partner) {
    return NextResponse.redirect(STOREFRONT_CATALOG_URL, 307);
  }

  const source = request.nextUrl.searchParams.get("source")?.toLowerCase();

  let eventType: "click" | "scan" | "share" = "click";
  if (source === "scan") eventType = "scan";
  if (source === "share") eventType = "share";

  // Record the referral event before redirecting. Tracking failures must
  // never block the customer's path to the storefront.
  try {
    await recordPartnerEvent({
      partnerId: partner.id,
      referralCode: partner.referralCode,
      type: eventType,
    });

    console.log(`GRIFFIN TRACKING: ${eventType} | ${partner.referralCode}`);
  } catch (error) {
    console.error("GRIFFIN TRACKING ERROR:", error);
  }

  return NextResponse.redirect(STOREFRONT_CATALOG_URL, 307);
}
