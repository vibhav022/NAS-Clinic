import { privateJson, requireAdmin } from "@/lib/server/auth";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;
  return privateJson({ success: true, data: auth.admin });
}
