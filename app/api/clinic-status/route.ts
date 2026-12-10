import { publicNoStoreJson } from "@/lib/server/auth";
import { computeClinicStatus } from "@/lib/server/clinicStatus";
import { readClinicSettings } from "@/lib/server/store";

export async function GET() {
  const settings = await readClinicSettings();
  const status = computeClinicStatus(settings);
  return publicNoStoreJson({ success: true, data: status });
}
