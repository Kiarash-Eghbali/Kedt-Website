import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog/posts";

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();
    const pages: MetadataRoute.Sitemap = [
        { url: "https://kedt.ir", lastModified, changeFrequency: "monthly", priority: 1 },
        { url: "https://kedt.ir/about-me", lastModified, changeFrequency: "yearly", priority: 0.7 },
        { url: "https://kedt.ir/contact-me", lastModified, changeFrequency: "yearly", priority: 0.8 },
        { url: "https://kedt.ir/blog", lastModified, changeFrequency: "weekly", priority: 0.9 },
    ];
    const articles: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
        url: `https://kedt.ir/blog/${post.slug}`,
        lastModified: new Date(`${post.date}T12:00:00Z`),
        changeFrequency: "monthly",
        priority: post.featured ? 0.85 : 0.75,
    }));
    return [...pages, ...articles];
}
