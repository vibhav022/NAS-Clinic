import type { Metadata } from "next";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";

export const metadata: Metadata = {
  title: "Admin Sign In | NAS Homoeopathy & Aesthetic Clinic",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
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
              appointments and patient enquiries.
            </p>
          </div>
          <AdminLoginForm />
        </div>
      </Container>
    </section>
  );
}
