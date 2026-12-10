export type RequestStatus = "OPEN" | "MERGED" | "REJECTED" | "RESOLVED";

const MOCK_REQUESTS = [
  { id: "rq1", title: "One Piece: Egghead Arc", votes: 482, status: "OPEN" as RequestStatus, createdAt: "2025-12-02" },
  { id: "rq2", title: "Frieren: Beyond Journey's End S2", votes: 371, status: "OPEN" as RequestStatus, createdAt: "2025-12-05" },
  { id: "rq3", title: "Dandadan S2", votes: 298, status: "MERGED" as RequestStatus, createdAt: "2025-11-28" },
  { id: "rq4", title: "Solo Leveling S3", votes: 254, status: "OPEN" as RequestStatus, createdAt: "2025-12-09" },
  { id: "rq5", title: "Vinland Saga S3", votes: 189, status: "RESOLVED" as RequestStatus, createdAt: "2025-11-20" },
];

export async function getAdminAnimeRequests(_input?: any) {
  return MOCK_REQUESTS;
}

export async function adminUpdateAnimeRequest(_input: any) {
  return { ok: true };
}

export async function adminMergeAnimeRequests(_input: any) {
  return { ok: true };
}
