import { NextRequest, NextResponse } from "next/server";
import { getPartnerByReferralCode } from "@/data/partners";
import { recordPartnerEvent } from "@/lib/tracking";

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

  /*
   * Find the partner associated with the referral code.
   */
  const partner = getPartnerByReferralCode(referralCode);

  /*
   * If the code is not recognized, still send
   * the visitor to the Griffin Coffee experience.
   *
   * We do NOT expose an error page to the consumer.
   */
  if (!partner) {
    return NextResponse.redirect(
      new URL("/experience", request.url),
      307
    );
  }

  /*
   * Determine how the tracked link was used.
   *
   * /r/GC2501
   *             = click
   *
   * /r/GC2501?source=scan
   *             = scan
   *
   * /r/GC2501?source=share
   *             = share
   *
   * Anything else defaults to click.
   */
  const source = request.nextUrl.searchParams
    .get("source")
    ?.toLowerCase();

  let eventType: "click" | "scan" | "share" = "click";

  if (source === "scan") {
    eventType = "scan";
  } else if (source === "share") {
    eventType = "share";
  }

  /*
   * Record the partner event.
   *
   * IMPORTANT:
   * Tracking must NEVER prevent the consumer
   * from reaching the Griffin Coffee experience.
   */
  try {
    await recordPartnerEvent({
      partnerId: partner.id,
      referralCode: partner.referralCode,
      type: eventType,
    });

    console.log(
      `GRIFFIN TRACKING: ${eventType} | ${partner.referralCode}`
    );
  } catch (error) {
    /*
     * Log the tracking failure for debugging,
     * but DO NOT stop the customer journey.
     */
    console.error(
      "GRIFFIN TRACKING ERROR:",
      error
    );
  }

  /*
   * FINAL DESTINATION
   *
   * The consumer ALWAYS lands here:
   *
   * /experience
   *
   * No referral code is passed to Griffin Coffee.
   */
  return NextResponse.redirect(
    new URL("/experience", request.url),
    307
  );
}