import { z } from "zod";
import { auth } from "@/server/auth";
import {
  getClientIp,
  requireAuth,
  verifyMutationOrigin,
} from "@/server/auth/session";
import { deleteUserAccount } from "@/server/data-access/account";
import { writeAuditLog } from "@/server/services/audit";
import { handleApiError, jsonError, jsonOk } from "@/server/http";

const schema = z.object({
  password: z.string().min(1, "Current password is required for account deletion."),
  confirmPhrase: z.literal("DELETE MY ACCOUNT"),
});

export async function POST(req: Request) {
  try {
    if (!verifyMutationOrigin(req)) return jsonError("Invalid origin.", 403);
    const session = await requireAuth();
    const body = schema.parse(await req.json());

    // Re-authenticate password via Better Auth before irreversible deletion (Section 13)
    try {
      const check = await auth.api.signInEmail({
        body: {
          email: session.email,
          password: body.password,
        },
      });
      if (!check?.user || check.user.id !== session.userId) {
        return jsonError("Incorrect password. Account was not deleted.", 401);
      }
    } catch {
      return jsonError("Incorrect password. Account was not deleted.", 401);
    }

    await writeAuditLog({
      actorUserId: null,
      action: "USER_SELF_DELETED",
      targetType: "USER",
      targetId: session.userId,
      ipAddress: getClientIp(req),
    });

    await deleteUserAccount(session.userId);

    const res = jsonOk({ deleted: true });
    res.cookies.delete("chaloanime.session_token");
    return res;
  } catch (err) {
    return handleApiError(err);
  }
}
