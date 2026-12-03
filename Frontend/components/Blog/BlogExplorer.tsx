"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { BlogPostSummary } from "@/types/BlogPost";

interface Props { posts: BlogPostSummary[]; }
const ALL = "همه مطالب";

function formatDate(value: string) {
    return new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" }).format(new Date(`${value}T12:00:00`));
}

function BlogCard({ post, featured = false }: { post: BlogPostSummary; featured?: boolean }) {
    return (
        <article className={`blog-card ${featured ? "blog-card-featured" : ""}`}>
            <Link href={`/blog/${post.slug}`} className="blog-card-link" aria-label={`مطالعه مقاله ${post.title}`}>
                <div className="blog-card-cover" role="img" aria-label={`تصویر مقاله: ${post.title}`} style={{ backgroundImage: `url("${post.cover}")` }}>
                    <span className="blog-category-pill">{post.category}</span>
                    {featured && <span className="blog-featured-pill">مقاله منتخب</span>}
                </div>
                <div className="blog-card-content">
                    <div className="blog-card-meta"><span>{formatDate(post.date)}</span><span>{post.readingTime} دقیقه مطالعه</span></div>
                    <h2>{post.title}</h2>
                    <p>{post.description}</p>
                    <div className="blog-card-tags">{post.tags.slice(0, 3).map((tag) => <span key={tag}>#{tag}</span>)}</div>
                    <span className="blog-read-more">مطالعه مقاله <span aria-hidden="true">←</span></span>
                </div>
            </Link>
        </article>
    );
}

export default function BlogExplorer({ posts }: Props) {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState(ALL);
    const categories = useMemo(() => [ALL, ...Array.from(new Set(posts.map((post) => post.category)))], [posts]);

    const filtered = useMemo(() => {
        const term = query.trim().toLocaleLowerCase("fa");
        return posts.filter((post) => {
            const matchesCategory = category === ALL || post.category === category;
            const haystack = [post.title, post.description, post.category, ...post.tags].join(" ").toLocaleLowerCase("fa");
            return matchesCategory && (!term || haystack.includes(term));
        });
    }, [category, posts, query]);

    const featured = posts.find((post) => post.featured);
    const showFeatured = Boolean(featured && !query.trim() && category === ALL);
    const cards = showFeatured ? filtered.filter((post) => post.slug !== featured?.slug) : filtered;

    return (
        <div className="blog-explorer">
            <section className="blog-toolbar" aria-label="جستجو و دسته‌بندی مقالات">
                <label className="blog-search">
                    <span aria-hidden="true" className="blog-search-icon">⌕</span>
                    <span className="sr-only">جستجو در مقالات</span>
                    <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="دنبال چه موضوعی می‌گردی؟" />
                    {query && <button type="button" onClick={() => setQuery("")} aria-label="پاک کردن جستجو">×</button>}
                </label>
                <div className="blog-category-list" aria-label="فیلتر دسته‌بندی">
                    {categories.map((item) => (
                        <button key={item} type="button" className={`blog-category-button ${category === item ? "is-active" : ""}`} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>
                    ))}
                </div>
            </section>

            {showFeatured && featured && <section className="blog-featured-section" aria-label="مقاله منتخب"><BlogCard post={featured} featured /></section>}

            <div className="blog-results-heading">
                <div><span className="blog-eyebrow">کتابخانه دانش KEDT</span><h2>{query || category !== ALL ? "نتایج جستجو" : "آخرین نوشته‌ها"}</h2></div>
                <span className="blog-result-count">{filtered.length} مقاله</span>
            </div>

            {cards.length ? (
                <div className="blog-card-grid">{cards.map((post) => <BlogCard key={post.slug} post={post} />)}</div>
            ) : (
                <div className="blog-empty-state">
                    <span aria-hidden="true">⌕</span><h3>مقاله‌ای پیدا نشد</h3>
                    <p>عبارت جستجو یا دسته‌بندی را تغییر بده و دوباره امتحان کن.</p>
                    <button type="button" onClick={() => { setQuery(""); setCategory(ALL); }}>پاک کردن فیلترها</button>
                </div>
            )}
        </div>
    );
}
