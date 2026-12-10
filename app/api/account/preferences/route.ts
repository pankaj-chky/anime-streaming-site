import { z } from "zod";
import { requireAuth, verifyMutationOrigin } from "@/server/auth/session";
import { updateUserPreferences } from "@/server/data-access/account";
import { handleApiError, jsonError, jsonOk } from "@/server/http";

const schema = z.object({
  theme: z.enum(["DARK", "LIGHT", "SYSTEM"]).optional(),
  titleLanguage: z.enum(["ENGLISH", "ROMAJI", "NATIVE"]).optional(),
  audioLanguage: z.enum(["ja", "hi", "ta", "te", "en"]).optional(),
  subtitleLanguage: z.enum(["en", "hi", "ta", "te", "ja", "off"]).optional(),
  subtitleSize: z.enum(["SM", "MD", "LG", "XL"]).optional(),
  subtitleColor: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/)
    .optional(),
  subtitleBgOpacity: z.number().min(0).max(1).optional(),
  subtitleFont: z.enum(["sans", "serif", "mono"]).optional(),
  autoplayNext: z.boolean().optional(),
  autoSkipIntro: z.boolean().optional(),
  autoSkipRecap: z.boolean().optional(),
  dataSaver: z.boolean().optional(),
  spoilerProtection: z.boolean().optional(),
  reducedMotion: z.boolean().optional(),
  historyPaused: z.boolean().optional(),
  notifyNewEpisodes: z.boolean().optional(),
  notifySequels: z.boolean().optional(),
  notifySecurity: z.boolean().optional(),
  preferredTimezone: z.string().max(80).nullable().optional(),
});

export async function PATCH(req: Request) {
  try {
    if (!verifyMutationOrigin(req)) return jsonError("Invalid origin.", 403);
    const session = await requireAuth();
    const body = schema.parse(await req.json());
    const preferences = await updateUserPreferences(session.userId, body);
    return jsonOk({ preferences });
  } catch (err) {
    return handleApiError(err);
  }
}
