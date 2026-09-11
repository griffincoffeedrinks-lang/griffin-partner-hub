import { createClient } from "@libsql/client";

export type PartnerEventType = "click" | "scan" | "share";

export type PartnerEvent = {
  id: string;
  partnerId: string;
  referralCode: string;
  type: PartnerEventType;
  timestamp: string;
};

function getDb() {
  const url = process.env.TURSO_DATABASE_URL;
  const authToken = process.env.TURSO_AUTH_TOKEN;

  if (
    !url ||
    !authToken ||
    url === "[SENSITIVE]" ||
    authToken === "[SENSITIVE]"
  ) {
    throw new Error("Turso environment variables are not configured.");
  }

  return createClient({
    url,
    authToken,
  });
}
export async function getPartnerStats(partnerId: string) {
  const db = getDb();

  const result = await db.execute({
    sql: `
      SELECT
        type,
        COUNT(*) as count
      FROM partner_events
      WHERE partner_id = ?
      GROUP BY type
    `,
    args: [partnerId],
  });

  const stats = {
    clicks: 0,
    scans: 0,
    shares: 0,
  };

  for (const row of result.rows) {
    const count = Number(row.count);

    if (row.type === "click") {
      stats.clicks = count;
    }

    if (row.type === "scan") {
      stats.scans = count;
    }

    if (row.type === "share") {
      stats.shares = count;
    }
  }

  return stats;
}

export async function recordPartnerEvent({
  partnerId,
  referralCode,
  type,
}: {
  partnerId: string;
  referralCode: string;
  type: PartnerEventType;
}) {
  const db = getDb();

  const event: PartnerEvent = {
    id: crypto.randomUUID(),
    partnerId,
    referralCode,
    type,
    timestamp: new Date().toISOString(),
  };

  await db.execute({
    sql: `
      INSERT INTO partner_events
      (id, partner_id, referral_code, type, timestamp)
      VALUES (?, ?, ?, ?, ?)
    `,
    args: [
      event.id,
      event.partnerId,
      event.referralCode,
      event.type,
      event.timestamp,
    ],
  });

  console.log("GRIFFIN PARTNER EVENT", event);

  return event;
}

export async function getPartnerEvents(
  partnerId: string
): Promise<PartnerEvent[]> {
  const db = getDb();

  const result = await db.execute({
    sql: `
      SELECT
        id,
        partner_id,
        referral_code,
        type,
        timestamp
      FROM partner_events
      WHERE partner_id = ?
      ORDER BY timestamp DESC
    `,
    args: [partnerId],
  });

  return result.rows.map((row) => ({
    id: String(row.id),
    partnerId: String(row.partner_id),
    referralCode: String(row.referral_code),
    type: row.type as PartnerEventType,
    timestamp: String(row.timestamp),
  }));
}

export async function getAllPartnerStats() {
  const db = getDb();

  const result = await db.execute({
    sql: `
      SELECT
        type,
        COUNT(*) as count
      FROM partner_events
      GROUP BY type
    `,
    args: [],
  }); 

  console.log("GRIFFIN ALL PARTNER STATS ROWS:", result.rows);

  const stats = {
    clicks: 0,
    scans: 0,
    shares: 0,
  };

  for (const row of result.rows) {
    const count = Number(row.count);

    if (row.type === "click") {
      stats.clicks = count;
    }

    if (row.type === "scan") {
      stats.scans = count;
    }

    if (row.type === "share") {
      stats.shares = count;
    }
  }

  return stats;
}