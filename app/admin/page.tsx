import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { Container } from "@/components/ui/Container";
import { LoadingState } from "@/components/ui/LoadingState";
import { getAuthenticatedAdmin } from "@/lib/server/auth";

export const metadata: Metadata = {
  title: "Admin Dashboard | NAS Homoeopathy & Aesthetic Clinic",
  robots: { index: false, follow: false },
};

async function AdminGate() {
  if (!process.env.NEXT_PUBLIC_API_BASE_URL) {
    const admin = await getAuthenticatedAdmin();
    if (!admin) {
      redirect("/admin/login");
    }
  }
  return <AdminDashboard />;
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <section className="w-full bg-[var(--color-surface-low)] py-24">
          <Container>
            <LoadingState label="Loading clinic portal..." />
          </Container>
        </section>
      }
    >
      <AdminGate />
    </Suspense>
  );
}
