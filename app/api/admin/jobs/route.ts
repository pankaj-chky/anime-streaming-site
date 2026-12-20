import { z } from "zod";
import { getClientIp, requireAdmin, verifyMutationOrigin } from "@/server/auth/session";
import { runJob } from "@/server/jobs";
import { getDevMailboxMessages } from "@/server/integrations/mail";
import { writeAuditLog } from "@/server/services/audit";
import { handleApiError, jsonError, jsonOk } from "@/server/http";

const schema = z.object({
  jobName: z.enum([
    "recompute-catalogue-stats",
    "publish-scheduled-news",
    "check-expiring-rights",
    "prune-rate-limits",
  ]),
});

export async function GET() {
  try {
    await requireAdmin();
    return jsonOk({ mailbox: getDevMailboxMessages() });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: Request) {
  try {
    if (!verifyMutationOrigin(req)) return jsonError("Invalid origin.", 403);
    const admin = await requireAdmin();
    const body = schema.parse(await req.json());
    const run = await runJob(body.jobName);
    await writeAuditLog({
      actorUserId: admin.userId,
      action: "JOB_RUN_MANUAL",
      targetType: "JOB",
      targetId: body.jobName,
      metadata: { jobName: body.jobName, status: run.summary },
      ipAddress: getClientIp(req),
    });
    return jsonOk({ run });
  } catch (err) {
    return handleApiError(err);
  }
}
