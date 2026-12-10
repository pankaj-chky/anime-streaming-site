import { adminGetHomepageConfig, adminListAnime } from "@/server/data-access/admin";
import { AdminHomepageClient } from "@/features/admin/AdminHomepageClient";

export const dynamic = "force-dynamic";

export default async function AdminHomepagePage() {
  const [cfg, anime] = await Promise.all([adminGetHomepageConfig(), adminListAnime()]);
  return (
    <AdminHomepageClient
      sections={cfg.sections}
      collections={cfg.collections}
      animeOptions={anime.map((a) => ({
        id: a.id,
        title: a.titleEnglish || a.titleRomaji,
      }))}
    />
  );
}
