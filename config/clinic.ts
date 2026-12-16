export const CLINIC_CONFIG = {
  brand: {
    name: "NAS Homoeopathy & Aesthetic Clinic",
    shortName: "NAS",
    subtitle: "Homoeopathy & Aesthetic Clinic",
    tagline: "Holistic Healing Meets Modern Aesthetics.",
  },
  doctor: {
    name: "Dr. Alfia N",
    credentials: "BHMS, PGDCC, C.Derm.",
    role: "Homoeopathy Physician & Aesthetic Cosmetologist",
  },
  contact: {
    phoneDisplay: "+91 9361973647",
    phoneHref: "tel:+919361973647",
    whatsappNumber: "919361973647",
    email: "nasclinic.cbe@gmail.com",
    emailHref: "mailto:nasclinic.cbe@gmail.com",
    instagramHandle: "@nas_clinic",
    instagramUrl: "https://instagram.com/nas_clinic",
  },
  location: {
    locality: "R.S. Puram",
    city: "Coimbatore",
    state: "Tamil Nadu",
    country: "India",
    pincode: "641002",
    shortAddress: "R.S. Puram, Coimbatore",
    fullAddress:
      "First Floor, 124-A, Sir Shanmugam Road, R.S. Puram, Coimbatore, Tamil Nadu \u2013 641002",
    landmark: "Opposite Red Cherry",
    consultationModes: "In-Clinic & Online Consultations",
    mapQuery:
      "124-A, Sir Shanmugam Road, R.S. Puram, Coimbatore, Tamil Nadu 641002",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=124-A%2C%20Sir%20Shanmugam%20Road%2C%20R.S.%20Puram%2C%20Coimbatore%2C%20Tamil%20Nadu%20641002&t=&z=16&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=124-A%2C+Sir+Shanmugam+Road%2C+R.S.+Puram%2C+Coimbatore%2C+Tamil+Nadu+641002",
    googleReviewsUrl:
      "https://www.google.com/maps/place/NAS+Homeopathy+%26+aesthetic+clinic+%2F+skin+clinic+%2F+best+homeopathy+clinic/@11.0055353,76.9506715,741m/data=!3m1!1e3!4m8!3m7!1s0x60fe4ac7e83c7043:0x88fb34737298c66a!8m2!3d11.00553!4d76.9532464!9m1!1b1!16s%2Fg%2F11whnz0r1g",
  },
  hours: {
    // ⚠️ PENDING FINAL CLIENT CONFIRMATION
    weekdays: {
      days: "Monday \u2013 Saturday",
      slots: [
        { from: "10:00 AM", to: "2:00 PM" },
        { from: "5:00 PM", to: "9:00 PM" },
      ],
    },
    sunday: {
      days: "Sunday",
      slots: [{ from: "10:30 AM", to: "2:00 PM" }],
    },
    weekdaysDisplay: "Mon\u2013Sat: 10:00 AM \u2013 2:00 PM & 5:00 PM \u2013 9:00 PM",
    sundayDisplay: "Sunday: 10:30 AM \u2013 2:00 PM",
    note: "Timings pending final client confirmation.",
  },
  getWhatsAppUrl: (message?: string) => {
    const base = `https://wa.me/${CLINIC_CONFIG.contact.whatsappNumber}`;
    if (!message) return base;
    return `${base}?text=${encodeURIComponent(message)}`;
  },
} as const;
