import { z } from "zod";
import { requireAuth, verifyMutationOrigin } from "@/server/auth/session";
import {
  updateUserPreferences,
  updateUserProfile,
} from "@/server/data-access/account";
import { upsertLibraryEntry } from "@/server/data-access/library";
import { handleApiError, jsonError, jsonOk } from "@/server/http";

const schema = z.object({
  audioLanguage: z.enum(["ja", "hi", "ta", "te", "en"]).optional(),
  subtitleLanguage: z.enum(["en", "hi", "ta", "te", "ja", "off"]).optional(),
  titleLanguage: z.enum(["ENGLISH", "ROMAJI", "NATIVE"]).optional(),
  favouriteGenres: z.array(z.string().max(40)).max(14).optional(),
  seedLibrary: z
    .array(
      z.object({
        animeId: z.string().min(1),
        status: z.enum(["WATCHING", "PLAN_TO_WATCH", "COMPLETED"]),
      })
    )
    .max(30)
    .optional(),
});

export async function POST(req: Request) {
  try {
    if (!verifyMutationOrigin(req)) return jsonError("Invalid origin.", 403);
    const session = await requireAuth();
    const body = schema.parse(await req.json());

    if (body.audioLanguage || body.subtitleLanguage || body.titleLanguage) {
      await updateUserPreferences(session.userId, {
        ...(body.audioLanguage ? { audioLanguage: body.audioLanguage } : {}),
        ...(body.subtitleLanguage
          ? { subtitleLanguage: body.subtitleLanguage }
          : {}),
        ...(body.titleLanguage ? { titleLanguage: body.titleLanguage } : {}),
      });
    }

    await updateUserProfile(session.userId, {
      ...(body.favouriteGenres ? { favouriteGenres: body.favouriteGenres } : {}),
      onboardingCompleted: true,
    });

    if (body.seedLibrary?.length) {
      for (const item of body.seedLibrary) {
        await upsertLibraryEntry(session.userId, item);
      }
    }

    return jsonOk({ completed: true });
  } catch (err) {
    return handleApiError(err);
  }
}
