import type { Metadata } from "next";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { TextLink } from "@/components/ui/TextLink";
import { THEME_CONFIG } from "@/config/theme";
import { BLOG_POSTS } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Clinical Journal & Blogs | NAS Homoeopathy & Aesthetic Clinic",
  description:
    "Educational articles from NAS Clinic on classical homoeopathy, barrier-respecting skin aesthetics, and holistic hair & women's wellness.",
};

export default function BlogsPage() {
  return (
    <>
      <div className="bg-[var(--color-warm-beige)]">
        <Breadcrumb items={[{ label: "Blogs" }]} />
        <PageHero
          variant="beige"
          label="Clinical Journal"
          title={
            <>
              Insights on{" "}
              <span className="italic font-normal">Holistic Care.</span>
            </>
          }
          subtitle="Educational perspectives on constitutional homoeopathy, clinical skin & aesthetics, and mindful self-care."
        />
      </div>

      <section className="w-full bg-white py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {BLOG_POSTS.map((post, idx) => (
              <AnimatedReveal
                key={post.slug}
                delay={idx * THEME_CONFIG.motion.staggerDelay}
              >
                <article className="flex h-full flex-col justify-between rounded-2xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] p-7">
                  <div>
                    <div className="mb-4 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.1em]">
                      <span className="font-[family-name:var(--font-manrope)] text-[var(--color-teal-dark)]">
                        {post.category}
                      </span>
                      <span className="text-[var(--color-outline)]">
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="mb-3 font-[family-name:var(--font-playfair)] text-[22px] font-normal leading-snug text-[var(--color-navy)]">
                      {post.title}
                    </h2>
                    <p className="mb-6 text-[14px] leading-relaxed text-[var(--color-muted)]">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="border-t border-[var(--color-border-hairline)] pt-4">
                    <TextLink href={`/blogs/${post.slug}`}>
                      Read Article
                    </TextLink>
                  </div>
                </article>
              </AnimatedReveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
