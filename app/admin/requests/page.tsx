import { getAdminAnimeRequests } from "@/server/data-access/requests";
import { adminListAnime } from "@/server/data-access/admin";
import { AdminRequestsClient } from "@/features/admin/AdminRequestsClient";

export const dynamic = "force-dynamic";

export default async function AdminRequestsPage() {
  const [items, anime] = await Promise.all([
    getAdminAnimeRequests({ status: "ALL", sort: "votes" }),
    adminListAnime(),
  ]);

  return (
    <AdminRequestsClient
      initialItems={items.map((r) => ({
        id: r.id,
        malId: r.malId,
        title: r.title,
        status: r.status,
        voteCount: r.voteCount,
        publicReason: r.publicReason,
        adminNote: r.adminNote,
        linkedAnimeId: r.linkedAnimeId,
        submitterEmail: r.requesterEmail ?? null,
      }))}
      animeOptions={anime.map((a) => ({
        id: a.id,
        title: a.titleEnglish || a.titleRomaji,
      }))}
    />
  );
}
