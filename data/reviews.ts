import { CLINIC_CONFIG } from "@/config/clinic";

export interface ClientGoogleReview {
  id: string;
  reviewerName: string;
  initials: string;
  avatarUrl: string | null;
  reviewerMetadata: string;
  relativeDate: string;
  originalText: string;
  rating?: 5;
  source: "Google Review";
  sourceUrl: string;
}

export const CLIENT_GOOGLE_REVIEWS: ClientGoogleReview[] = [
  {
    id: "review-rajendra-prasath-s",
    reviewerName: "Rajendra Prasath S",
    initials: "RP",
    avatarUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocLjF2yk6Nr3W2N2I28Dd0f-BO8MukQFAAY2PywXSdDrwdF94g=w45-h45-p-rp-mo-br100",
    reviewerMetadata: "2 reviews",
    relativeDate: "6 months ago",
    originalText:
      "Very good clinic. I had hair-fall. I visited for my concern and saw good results within 2-3 weeks. I have been using products given by doctor and have been taking treatment since then. Would definitely recommend for hairfall issue for all age groups.",
    source: "Google Review",
    sourceUrl: CLINIC_CONFIG.location.googleReviewsUrl,
  },
  {
    id: "review-sanjanaa-jeevandass",
    reviewerName: "Sanjanaa Jeevandass",
    initials: "SJ",
    avatarUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocKM_ayfArS46pgIdmstgvzdNOcnW4pxfUzwX_hWjQEcDPLQTQ=w45-h45-p-rp-mo-br100",
    reviewerMetadata: "7 reviews · 2 photos",
    relativeDate: "a year ago",
    originalText:
      "The clinic is very cute and located in the heart of the city! I thoroughly enjoyed the services. Alfia is very knowledgeable clinician, her consultation was excellent. She was warm, friendly and empathetic to all my problems. I got my hydrofacial done here, every step of the way - she explained the procedure and the benefits of each steps. She also took care of my sensitive skin really well! I was very very satisfied with the outcome!",
    source: "Google Review",
    sourceUrl: CLINIC_CONFIG.location.googleReviewsUrl,
  },
  {
    id: "review-neha-patel",
    reviewerName: "Neha Patel",
    initials: "NP",
    avatarUrl: null,
    reviewerMetadata: "7 reviews · 1 photo",
    relativeDate: "6 months ago",
    originalText:
      "Amazing place for hydra facial! Very happy with the work. Must visit!! Alfia was amazingly good and even shaik was very helpful!",
    rating: 5,
    source: "Google Review",
    sourceUrl: CLINIC_CONFIG.location.googleReviewsUrl,
  },
  {
    id: "review-roshenee-murugavel",
    reviewerName: "Roshenee Murugavel",
    initials: "RM",
    avatarUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjVKp_aVK-PcGoHJPOTwpg71rdYK4Gq6KE52kza0AtmokkChof3WOg=w45-h45-p-rp-mo-ba12-br100",
    reviewerMetadata: "Local Guide · 41 reviews · 52 photos",
    relativeDate: "2 years ago",
    originalText:
      "I recently visited NAS homeopathy clinic.... Dr. Alfia is very friendly and considerate. She listened to all my complaints with patience and made sure I got a tailored treatment. I took many facial procedures and now I'm glowing like anything! My migraine is also gone... Thanks to the Homeo medicines!! Never been so satisfied with a doc! I'll definitely recommend this 10/10",
    source: "Google Review",
    sourceUrl: CLINIC_CONFIG.location.googleReviewsUrl,
  },
  {
    id: "review-keerthi-sharma",
    reviewerName: "keerthi sharma",
    initials: "KS",
    avatarUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjVb95F4zDa667RGUuUDRA8jAM0O4q6J02Nkm9obUjjeM87hRVLHpw=w45-h45-p-rp-mo-br100",
    reviewerMetadata: "15 reviews",
    relativeDate: "a year ago",
    originalText:
      "Clinic is right in middle of the city. Dr Alfia is very patient and answers all of your questions. Tell you details about the procedure and gives you step by step guidance. I have been using her serums and its working out really well.",
    source: "Google Review",
    sourceUrl: CLINIC_CONFIG.location.googleReviewsUrl,
  },
];
