import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { LoadingState } from "@/components/ui/LoadingState";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getAuthenticatedAdmin } from "@/lib/server/auth";

export const metadata: Metadata = {
  title: "Admin Sign In | NAS Homoeopathy & Aesthetic Clinic",
  robots: { index: false, follow: false },
};

async function LoginContent({
  searchParams,
}: {
  searchParams: Promise<{ expired?: string; next?: string }>;
}) {
  if (!process.env.NEXT_PUBLIC_API_BASE_URL) {
    const admin = await getAuthenticatedAdmin();
    if (admin) {
      redirect("/admin");
    }
  }

  const params = await searchParams;
  const isExpired = params.expired === "1";
  const nextPath =
    params.next && params.next.startsWith("/admin") ? params.next : "/admin";

  return <AdminLoginForm isExpired={isExpired} nextPath={nextPath} />;
}

export default function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ expired?: string; next?: string }>;
}) {
  return (
    <section className="w-full bg-[var(--color-surface-low)] py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-md">
          <div className="mb-8 text-center">
            <SectionLabel className="mb-3 justify-center">
              Staff Access Only
            </SectionLabel>
            <EditorialHeading as="h1" className="mb-2">
              Clinic{" "}
              <span className="italic font-normal">Administration.</span>
            </EditorialHeading>
            <p className="text-[14px] text-[var(--color-muted)]">
              Sign in with your authorised clinic credentials to manage
              appointments, enquiries, gallery, and clinic hours.
            </p>
          </div>
          <Suspense fallback={<LoadingState label="Loading sign-in..." />}>
            <LoginContent searchParams={searchParams} />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
