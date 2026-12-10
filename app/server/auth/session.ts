export interface AppSession {
  userId: string;
  email: string;
  role: string;
}

export async function getCurrentSession(): Promise<AppSession | null> {
  // Local dev demo: auto-authenticate as an admin so the whole site is navigable.
  return { userId: "dev-user", email: "admin@chaloanime.dev", role: "ADMIN" };
}

export async function requireAuth(): Promise<AppSession> {
  return { userId: "dev-user", email: "admin@chaloanime.dev", role: "ADMIN" };
}

export function verifyMutationOrigin(_req?: Request): boolean {
  return true;
}

export async function requireAdmin(): Promise<AppSession> {
  return { userId: "dev-user", email: "admin@chaloanime.dev", role: "ADMIN" };
}

export async function requireStaff(): Promise<AppSession> {
  return { userId: "dev-user", email: "admin@chaloanime.dev", role: "ADMIN" };
}

export function getClientIp(_req?: Request): string {
  return "127.0.0.1";
}
