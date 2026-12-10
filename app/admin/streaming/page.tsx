import { adminListStreamingData } from "@/server/data-access/admin";
import { AdminStreamingClient } from "@/features/admin/AdminStreamingClient";

export const dynamic = "force-dynamic";

export default async function AdminStreamingPage() {
  const streamData = await adminListStreamingData();

  return (
    <AdminStreamingClient
      rights={streamData.rights.map((r) => ({
        id: r.right.id,
        animeTitle: r.animeTitle || r.animeRomaji,
        licensor: r.right.licensor,
        licenseRef: r.right.licenseRef,
        territoryMode: r.right.territoryMode,
        allowedRegions: r.right.allowedRegions,
        validFrom: r.right.validFrom.toISOString(),
        validUntil: r.right.validUntil.toISOString(),
        isActive: r.right.isActive,
      }))}
      sources={streamData.sources.map((s) => ({
        id: s.source.id,
        animeSlug: s.animeSlug,
        animeTitle: s.animeTitle || s.animeRomaji,
        episodeNumber: s.episodeNumber,
        label: s.source.label,
        adapterType: s.source.adapterType,
        isPublished: s.source.isPublished,
        rightsRecordId: s.source.rightsRecordId,
        licenseRef: s.licenseRef,
        rightsActive: s.rightsActive,
      }))}
      animeOptions={streamData.animeOptions.map((a) => ({
        id: a.id,
        title: a.titleEnglish || a.titleRomaji,
      }))}
    />
  );
}
