import { NextRequest, NextResponse } from "next/server";
import { getPartnerBySlug } from "@/data/partners";
import { getPartnerStats } from "@/lib/tracking";

export async function GET(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{ slug: string }>;
  }
) {
  const { slug } = await params;

  const partner = getPartnerBySlug(slug);

  if (!partner) {
    return NextResponse.json(
      { error: "Partner not found." },
      { status: 404 }
    );
  }

  try {
    const stats = await getPartnerStats(partner.id);

    return NextResponse.json(stats);
  } catch (error) {
    console.error("GRIFFIN PARTNER STATS ERROR:", error);

    return NextResponse.json(
      { error: "Unable to load partner stats." },
      { status: 500 }
    );
  }
}