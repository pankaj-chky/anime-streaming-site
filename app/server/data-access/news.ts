import { MOCK_NEWS } from "@/lib/mock-data";

export async function getAdminNewsArticles() {
  return MOCK_NEWS.map((n) => ({
    id: n.id,
    slug: n.id,
    title: n.title,
    excerpt: n.excerpt,
    body: n.excerpt,
    category: n.category,
    tags: [],
    coverImage: null,
    seoTitle: null,
    seoDescription: null,
    isFeatured: false,
    status: (n as any).status ?? "PUBLISHED",
    publishedAt: n.publishedAt ? new Date(n.publishedAt) : null,
    emoji: (n as any).emoji ?? "📰",
  }));
}

export async function upsertNewsArticle(_input: any) {
  return { id: "stub" };
}

export async function deleteNewsArticle(_id: string) {
  return { ok: true };
}
