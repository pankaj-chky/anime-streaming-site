import { getAdminNewsArticles } from "@/server/data-access/news";
import { AdminNewsClient } from "@/features/admin/AdminNewsClient";

export const dynamic = "force-dynamic";

export default async function AdminNewsPage() {
  const items = await getAdminNewsArticles();
  return (
    <AdminNewsClient
      initialArticles={items.map((a) => ({
        id: a.id,
        slug: a.slug,
        title: a.title,
        excerpt: a.excerpt,
        body: a.body,
        category: a.category,
        tags: a.tags,
        coverImage: a.coverImage,
        seoTitle: a.seoTitle,
        seoDescription: a.seoDescription,
        isFeatured: a.isFeatured,
        status: a.status,
        publishedAt: a.publishedAt ? a.publishedAt.toISOString() : null,
      }))}
    />
  );
}
