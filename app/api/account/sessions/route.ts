import { requireAuth, verifyMutationOrigin } from "@/server/auth/session";
import { revokeUserSession } from "@/server/data-access/account";
import { handleApiError, jsonError, jsonOk } from "@/server/http";

export async function DELETE(req: Request) {
  try {
    if (!verifyMutationOrigin(req)) return jsonError("Invalid origin.", 403);
    const session = await requireAuth();
    const url = new URL(req.url);
    const sessionId = url.searchParams.get("sessionId");
    if (!sessionId) return jsonError("sessionId is required.", 400);
    const ok = await revokeUserSession(session.userId, sessionId);
    if (!ok) return jsonError("Session not found.", 404);
    return jsonOk({ revoked: true });
  } catch (err) {
    return handleApiError(err);
  }
}
