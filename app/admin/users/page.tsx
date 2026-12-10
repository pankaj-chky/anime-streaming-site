import { requireAdmin } from "@/server/auth/session";
import { adminListUsersAndReports } from "@/server/data-access/admin";
import { AdminUsersClient } from "@/features/admin/AdminUsersClient";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const admin = await requireAdmin();
  const data = await adminListUsersAndReports();

  return (
    <AdminUsersClient
      currentUserId={admin.userId}
      users={data.users.map((u) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        role: u.role,
        isBanned: u.isBanned,
        handle: u.handle,
        createdAt: u.createdAt.toISOString(),
      }))}
      contentReports={data.contentReports.map((r) => ({
        id: r.id,
        targetType: r.targetType,
        reason: r.reason,
        details: r.details,
        status: r.status,
        createdAt: r.createdAt.toISOString(),
      }))}
      playReports={data.playReports.map((p) => ({
        id: p.report.id,
        animeTitle: p.animeTitle || p.animeRomaji,
        episodeNumber: p.episodeNumber,
        category: p.report.category,
        description: p.report.description,
        status: p.report.status,
        videoSourceId: p.report.videoSourceId,
      }))}
      audits={data.audits.map((a) => ({
        id: a.id,
        action: a.action,
        targetType: a.targetType,
        targetId: a.targetId,
        actorEmail: a.actorEmail,
        ipAddress: a.ipAddress,
        createdAt: a.createdAt.toISOString(),
      }))}
    />
  );
}
