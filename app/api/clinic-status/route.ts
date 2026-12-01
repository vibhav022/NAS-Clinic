import { publicNoStoreJson } from "@/lib/server/auth";
import { computeClinicStatus } from "@/lib/server/clinicStatus";
import { readDatabase } from "@/lib/server/store";

export async function GET() {
  const db = await readDatabase();
  const status = computeClinicStatus(db.clinicSettings);
  return publicNoStoreJson({ success: true, data: status });
}
