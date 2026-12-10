export async function getUserAccountBundle(_userId: string) { return { profile: null, preferences: null }; }
export async function updateUserProfile(_userId: string, _body: any) { return { profile: null }; }
export async function updateUserPreferences(_userId: string, _body: any) { return {}; }
export async function deleteUserAccount(_userId: string) { return { ok: true }; }
export async function exportUserData(_userId: string) { return {}; }
export async function revokeUserSession(_userId: string, _sessionId: string) { return { ok: true }; }