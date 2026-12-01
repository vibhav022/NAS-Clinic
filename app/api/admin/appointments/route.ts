import { privateJson, requireAdmin } from "@/lib/server/auth";
import { APPOINTMENT_STATUSES, readDatabase } from "@/lib/server/store";

export async function GET(request: Request) {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status")?.trim() ?? "all";
  const mode = searchParams.get("mode")?.trim() ?? "all";
  const search = searchParams.get("search")?.trim().toLowerCase() ?? "";
  const pageRaw = Number(searchParams.get("page") ?? "1");
  const limitRaw = Number(searchParams.get("limit") ?? "10");

  const page = Number.isFinite(pageRaw) && pageRaw >= 1 ? Math.floor(pageRaw) : 1;
  const limit =
    Number.isFinite(limitRaw) && limitRaw >= 1 && limitRaw <= 100
      ? Math.floor(limitRaw)
      : 10;

  const db = await readDatabase();
  let filtered = [...db.appointments].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );

  if (
    status !== "all" &&
    (APPOINTMENT_STATUSES as readonly string[]).includes(status)
  ) {
    filtered = filtered.filter((a) => a.status === status);
  }

  if (mode === "in-clinic" || mode === "online") {
    filtered = filtered.filter((a) => a.mode === mode);
  }

  if (search) {
    filtered = filtered.filter(
      (a) =>
        a.patientName.toLowerCase().includes(search) ||
        a.phone.toLowerCase().includes(search) ||
        a.email.toLowerCase().includes(search) ||
        a.bookingReference.toLowerCase().includes(search) ||
        a.service.toLowerCase().includes(search)
    );
  }

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * limit;
  const items = filtered.slice(start, start + limit);

  return privateJson({
    success: true,
    data: {
      items,
      pagination: {
        page: safePage,
        limit,
        total,
        totalPages,
      },
    },
  });
}
