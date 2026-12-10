import { NextResponse } from "next/server";
import { requireAuth } from "@/server/auth/session";
import { exportUserData } from "@/server/data-access/account";
import { handleApiError } from "@/server/http";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await requireAuth();
    const payload = await exportUserData(session.userId);
    const filename = `chaloanime-export-${session.handle}-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;
    return new NextResponse(JSON.stringify(payload, null, 2), {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    return handleApiError(err);
  }
}
