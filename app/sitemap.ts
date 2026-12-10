import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { BLOG_POSTS } from "@/data/blogs";
import { getSiteUrl } from "@/lib/seo";
import { getPublishedProducts } from "@/lib/server/catalog";

const STATIC_PUBLIC_ROUTES: {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}[] = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/doctor", changeFrequency: "monthly", priority: 0.9 },
  { path: "/homoeopathy", changeFrequency: "weekly", priority: 0.9 },
  { path: "/skin-aesthetics", changeFrequency: "weekly", priority: 0.9 },
  { path: "/hair-care", changeFrequency: "weekly", priority: 0.9 },
  { path: "/wellness", changeFrequency: "weekly", priority: 0.9 },
  { path: "/products", changeFrequency: "weekly", priority: 0.9 },
  { path: "/book-appointment", changeFrequency: "monthly", priority: 0.85 },
  { path: "/online-consultation", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", changeFrequency: "monthly", priority: 0.75 },
  { path: "/blogs", changeFrequency: "weekly", priority: 0.75 },
  { path: "/gallery", changeFrequency: "weekly", priority: 0.7 },
  { path: "/reviews", changeFrequency: "weekly", priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.75 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const siteUrl = getSiteUrl();
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_PUBLIC_ROUTES.map(
    (route) => ({
      url: `${siteUrl}${route.path === "/" ? "" : route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })
  );

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${siteUrl}/blogs/${post.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  const publishedProducts = await getPublishedProducts();
  const productEntries: MetadataRoute.Sitemap = publishedProducts.map(
    (product) => ({
      url: `${siteUrl}/products/${product.slug}`,
      lastModified: product.updatedAt ? new Date(product.updatedAt) : now,
      changeFrequency: "weekly",
      priority: 0.8,
    })
  );

  return [...staticEntries, ...productEntries, ...blogEntries];
}

