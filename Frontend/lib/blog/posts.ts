import fs from "node:fs";
import path from "node:path";
import type { BlogPost, BlogPostSummary } from "../../types/BlogPost";

const CONTENT_DIRECTORY = path.join(process.cwd(), "content", "blog");
const VALID_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function parseFrontmatter(source: string): { metadata: Record<string, string>; content: string } {
    const normalized = source.replace(/^\uFEFF/, "");
    const match = normalized.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*(?:\r?\n|$)/);
    if (!match) throw new Error("Missing MDX frontmatter.");

    const metadata: Record<string, string> = {};
    for (const line of (match[1] ?? "").split(/\r?\n/)) {
        const separator = line.indexOf(":");
        if (separator < 1) continue;
        const key = line.slice(0, separator).trim();
        const value = line.slice(separator + 1).trim();
        metadata[key] = value.replace(/^["']|["']$/g, "");
    }

    return { metadata, content: normalized.slice(match[0].length).trim() };
}

function parseTags(value?: string): string[] {
    if (!value) return [];
    return value.replace(/^\[/, "").replace(/\]$/, "")
        .split(",")
        .map((tag) => tag.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean);
}

function toPost(slug: string, source: string): BlogPost {
    const { metadata, content } = parseFrontmatter(source);
    for (const key of ["title", "description", "date", "category"]) {
        if (!metadata[key]) throw new Error(`"${slug}" is missing "${key}".`);
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(metadata.date!)) {
        throw new Error(`"${slug}" has an invalid date; expected YYYY-MM-DD.`);
    }
    return {
        slug,
        title: metadata.title!,
        description: metadata.description!,
        date: metadata.date!,
        category: metadata.category!,
        tags: parseTags(metadata.tags),
        cover: metadata.cover || "/blog/covers/default.svg",
        featured: metadata.featured === "true",
        readingTime: Math.max(1, Math.ceil(content.replace(/```[\s\S]*?```/g, " ").trim().split(/\s+/).filter(Boolean).length / 180)),
        content,
    };
}

export function getAllPosts(): BlogPostSummary[] {
    if (!fs.existsSync(CONTENT_DIRECTORY)) return [];
    const posts: BlogPost[] = [];

    for (const file of fs.readdirSync(CONTENT_DIRECTORY).filter((entry) => entry.endsWith(".mdx"))) {
        const slug = file.slice(0, -4);
        if (!VALID_SLUG.test(slug)) continue;

        try {
            const source = fs.readFileSync(path.join(CONTENT_DIRECTORY, file), "utf8");
            const { metadata } = parseFrontmatter(source);
            if (metadata.published !== "true") continue;
            posts.push(toPost(slug, source));
        } catch (error) {
            // One malformed article should not make the entire blog unavailable.
            console.error(`[KEDT Blog] Skipping invalid article "${file}":`, error);
        }
    }

    return posts.sort((a, b) => b.date.localeCompare(a.date)).map((post) => ({
        slug: post.slug,
        title: post.title,
        description: post.description,
        date: post.date,
        category: post.category,
        tags: post.tags,
        cover: post.cover,
        featured: post.featured,
        readingTime: post.readingTime,
    }));
}

export function getPostBySlug(slug: string): BlogPost | null {
    if (!VALID_SLUG.test(slug)) return null;
    const filePath = path.join(CONTENT_DIRECTORY, `${slug}.mdx`);
    if (!fs.existsSync(filePath)) return null;

    try {
        const source = fs.readFileSync(filePath, "utf8");
        const { metadata } = parseFrontmatter(source);
        return metadata.published === "true" ? toPost(slug, source) : null;
    } catch {
        return null;
    }
}

export function getRelatedPosts(current: BlogPost, limit = 3): BlogPostSummary[] {
    return getAllPosts()
        .filter((post) => post.slug !== current.slug)
        .sort((a, b) => Number(b.category === current.category) - Number(a.category === current.category) || b.date.localeCompare(a.date))
        .slice(0, limit);
}
