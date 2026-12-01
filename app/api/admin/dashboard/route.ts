import { privateJson, requireAdmin } from "@/lib/server/auth";
import { computeClinicStatus } from "@/lib/server/clinicStatus";
import { getTodayIST, readDatabase } from "@/lib/server/store";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  const db = await readDatabase();
  const todayIST = getTodayIST();

  const totalAppointments = db.appointments.length;
  const pendingAppointments = db.appointments.filter(
    (a) => a.status === "pending"
  ).length;
  const confirmedAppointments = db.appointments.filter(
    (a) => a.status === "confirmed"
  ).length;
  const completedAppointments = db.appointments.filter(
    (a) => a.status === "completed"
  ).length;
  const todaysAppointments = db.appointments.filter(
    (a) => a.preferredDate === todayIST
  ).length;
  const newEnquiries = db.enquiries.filter((e) => e.status === "new").length;
  const publishedGalleryCount = db.gallery.filter((g) => g.isPublished).length;
  const clinicStatus = computeClinicStatus(db.clinicSettings);

  return privateJson({
    success: true,
    data: {
      totalAppointments,
      pendingAppointments,
      confirmedAppointments,
      completedAppointments,
      todaysAppointments,
      newEnquiries,
      publishedGalleryCount,
      clinicStatus,
    },
  });
}
