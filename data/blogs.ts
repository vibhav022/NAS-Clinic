export interface BlogPost {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  author: string;
  sections: { heading: string; body: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "understanding-constitutional-homoeopathy",
    category: "Homoeopathy",
    title: "What Constitutional Case-Taking Means in Classical Homoeopathy",
    excerpt:
      "Why an unhurried evaluation of your medical history, stress patterns, and sleep matters when addressing chronic skin and systemic concerns.",
    readTime: "4 min read",
    author: "Dr. Alfia, BHMS, PGDCC, C.Derm.",
    sections: [
      {
        heading: "Looking Beyond Isolated Symptoms",
        body: "In classical homoeopathy, two individuals with the same clinical diagnosis â€” such as eczema or recurrent urticaria â€” may receive entirely different remedies. Rather than suppressing surface flare-ups, constitutional case-taking evaluates how your body responds as an integrated whole.",
      },
      {
        heading: "What Happens During Your First Consultation",
        body: "At NAS Clinic, an initial constitutional consultation explores your medical timeline, triggers, thermal preferences, sleep quality, and emotional stressors. This depth allows Dr. Alfia to select a single, tailored remedy matched to your overall pattern.",
      },
      {
        heading: "Consistency & Follow-Up",
        body: "Chronic conditions develop over time and respond best to steady, guided follow-ups. Periodic reviews ensure your remedy potency and lifestyle guidance evolve alongside your recovery.",
      },
    ],
  },
  {
    slug: "protecting-skin-barrier-in-aesthetic-care",
    category: "Skin & Aesthetics",
    title: "Why Barrier Health Comes First in Clinical Aesthetics",
    excerpt:
      "How dermoscopic assessment and gentle, staged protocols help address pigmentation and acne without compromising your skin barrier.",
    readTime: "4 min read",
    author: "Dr. Alfia, BHMS, PGDCC, C.Derm.",
    sections: [
      {
        heading: "The Role of the Stratum Corneum",
        body: "Aggressive exfoliation and unguided actives often leave skin sensitised, worsening post-inflammatory hyperpigmentation. Respecting the lipid barrier is foundational before introducing clinical peels or resurfacing protocols.",
      },
      {
        heading: "Staged Clinical Protocols",
        body: "Every aesthetic session at NAS Clinic begins with a clinical evaluation of hydration, barrier tolerance, and pigment depth. Procedures such as HydraFacial MD or superficial peels are sequenced gradually with supportive home care.",
      },
    ],
  },
  {
    slug: "holistic-approach-to-hair-thinning",
    category: "Hair & Scalp Care",
    title: "Connecting Internal Balance and Scalp Health in Hair Fall",
    excerpt:
      "Why evaluating thyroid, nutritional, and stress triggers alongside trichoscopy creates a more complete hair restoration plan.",
    readTime: "3 min read",
    author: "Dr. Alfia, BHMS, PGDCC, C.Derm.",
    sections: [
      {
        heading: "More Than Just a Topical Concern",
        body: "Hair follicles are highly sensitive to internal shifts â€” including thyroid fluctuations, iron or micronutrient depletion, post-partum changes, and chronic stress. Topical serums alone rarely resolve shedding if internal drivers remain unaddressed.",
      },
      {
        heading: "Combining Hair & Scalp and Homoeopathy",
        body: "Pairing high-resolution scalp diagnostics with constitutional homoeopathic care and restorative nutrition helps support both the follicle environment and systemic equilibrium.",
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
