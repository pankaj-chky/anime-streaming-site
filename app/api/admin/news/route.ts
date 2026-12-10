import { z } from "zod";
import { getClientIp, requireAdmin, verifyMutationOrigin } from "@/server/auth/session";
import {
  deleteNewsArticle,
  getAdminNewsArticles,
  upsertNewsArticle,
} from "@/server/data-access/news";
import { writeAuditLog } from "@/server/services/audit";
import { handleApiError, jsonError, jsonOk } from "@/server/http";

export const dynamic = "force-dynamic";

const schema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(3).max(200),
  slug: z.string().max(120).optional(),
  excerpt: z.string().trim().min(5).max(500),
  body: z.string().trim().min(10).max(40000),
  category: z.string().trim().min(2).max(60),
  tags: z.array(z.string().max(40)).max(12).optional(),
  coverImage: z.string().max(500).nullable().optional(),
  seoTitle: z.string().max(120).nullable().optional(),
  seoDescription: z.string().max(300).nullable().optional(),
  isFeatured: z.boolean().optional(),
  status: z.enum(["DRAFT", "SCHEDULED", "PUBLISHED"]),
  publishedAt: z.string().nullable().optional(),
});

export async function GET(req: Request) {
  try {
    await requireAdmin();
    const url = new URL(req.url);
    const status = (url.searchParams.get("status") ?? "ALL") as
      | "ALL"
      | "DRAFT"
      | "SCHEDULED"
      | "PUBLISHED";
    const q = url.searchParams.get("q") ?? undefined;
    const items = await getAdminNewsArticles({ status, q });
    return jsonOk({ items });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: Request) {
  try {
    if (!verifyMutationOrigin(req)) return jsonError("Invalid origin.", 403);
    const admin = await requireAdmin();
    const body = schema.parse(await req.json());
    const article = await upsertNewsArticle(admin.userId, admin.displayName, body);
    if (!article) return jsonError("Article not found.", 404);
    await writeAuditLog({
      actorUserId: admin.userId,
      action: body.id ? "NEWS_UPDATED" : "NEWS_CREATED",
      targetType: "NEWS",
      targetId: article.id,
      metadata: { slug: article.slug, status: article.status },
      ipAddress: getClientIp(req),
    });
    return jsonOk({ article }, body.id ? 200 : 201);
  } catch (err) {
    return handleApiError(err);
  }
}

export async function DELETE(req: Request) {
  try {
    if (!verifyMutationOrigin(req)) return jsonError("Invalid origin.", 403);
    const admin = await requireAdmin();
    const url = new URL(req.url);
    const id = url.searchParams.get("id");
    if (!id) return jsonError("id is required.", 400);
    const deleted = await deleteNewsArticle(id);
    if (!deleted) return jsonError("Article not found.", 404);
    await writeAuditLog({
      actorUserId: admin.userId,
      action: "NEWS_DELETED",
      targetType: "NEWS",
      targetId: id,
      metadata: { slug: deleted.slug },
      ipAddress: getClientIp(req),
    });
    return jsonOk({ deleted: true });
  } catch (err) {
    return handleApiError(err);
  }
}
