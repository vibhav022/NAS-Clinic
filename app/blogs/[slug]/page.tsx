import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/TextLink";
import { BLOG_POSTS, getBlogBySlug } from "@/data/blogs";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    return { title: "Article Not Found | NAS Clinic" };
  }
  return buildPageMetadata({
    title: `${post.title} — NAS Clinic Journal`,
    description: post.excerpt,
    path: `/blogs/${post.slug}`,
    type: "article",
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <div className="bg-[var(--color-warm-beige)]">
        <Breadcrumb
          items={[{ label: "Blogs", href: "/blogs" }, { label: post.title }]}
        />
      </div>

      <article className="w-full bg-white py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionLabel className="mb-3">
              {post.category}
            </SectionLabel>
            <EditorialHeading as="h1" className="mb-4">
              {post.title}
            </EditorialHeading>
            <p className="mb-10 border-b border-[var(--color-border-hairline)] pb-6 font-[family-name:var(--font-manrope)] text-[13px] font-semibold text-[var(--color-muted)]">
              By {post.author}
            </p>

            <div className="space-y-8">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="mb-3 font-[family-name:var(--font-playfair)] text-[24px] font-normal text-[var(--color-navy)]">
                    {section.heading}
                  </h2>
                  <p className="text-[16px] leading-[1.8] text-[var(--color-charcoal)]">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>

            <div className="mt-12 rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] p-5 text-[13px] text-[var(--color-muted)]">
              <span className="font-semibold text-[var(--color-navy)]">
                Medical Note:
              </span>{" "}
              This article is for general educational awareness and does not
              replace an individual clinical consultation.
            </div>

            <div className="mt-8">
              <TextLink href="/blogs" showArrow={false}>
                ← Back to All Articles
              </TextLink>
            </div>
          </div>
        </Container>
      </article>
    </>
  );
}
