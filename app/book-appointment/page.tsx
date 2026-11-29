import { Suspense } from "react";
import type { Metadata } from "next";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { LoadingState } from "@/components/ui/LoadingState";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Book an Appointment | NAS Homoeopathy & Aesthetic Clinic",
  description:
    "Schedule an in-clinic visit in R.S. Puram, Coimbatore or an online video consultation with Dr. Alfia at NAS Homoeopathy & Aesthetic Clinic.",
};

export default function BookAppointmentPage() {
  return (
    <>
      <div className="bg-[var(--color-warm-beige)]">
        <Breadcrumb items={[{ label: "Book Appointment" }]} />
        <PageHero
          variant="beige"
          label="Appointments"
          title={
            <>
              Book Your{" "}
              <span className="italic font-normal">Consultation.</span>
            </>
          }
          subtitle="Select your consultation type, choose in-clinic or online mode, and share your preferred date with Dr. Alfia's team."
        />
      </div>

      <section className="w-full bg-[var(--color-surface-low)] py-16 sm:py-20">
        <Container>
          <Suspense fallback={<LoadingState />}>
            <BookingFlow />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
