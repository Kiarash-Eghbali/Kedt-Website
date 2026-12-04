import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleContent from "@/components/Blog/ArticleContent";
import BlogArticleActions from "@/components/Blog/BlogArticleActions";
import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/blog/posts";
import { renderMdx } from "@/lib/blog/render-mdx";

export const dynamic = "force-static";

interface Props { params: Promise<{ slug: string }>; }

export const dynamicParams = false;

export function generateStaticParams() {
    return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post) return { title: "مقاله پیدا نشد" };

    return {
        title: post.title,
        description: post.description,
        alternates: { canonical: `/blog/${post.slug}` },
        keywords: post.tags,
        openGraph: {
            type: "article",
            url: `https://kedt.ir/blog/${post.slug}`,
            title: post.title,
            description: post.description,
            publishedTime: new Date(`${post.date}T12:00:00Z`).toISOString(),
            authors: ["کیارش اقبالی"],
            images: [{ url: post.cover, alt: post.title }],
        },
        twitter: { card: "summary_large_image", title: post.title, description: post.description, images: [post.cover] },
    };
}

function formatDate(value: string) {
    return new Intl.DateTimeFormat("fa-IR", { dateStyle: "long" }).format(new Date(`${value}T12:00:00`));
}

export default async function BlogArticlePage({ params }: Props) {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post) notFound();

    const rendered = renderMdx(post.content);
    const related = getRelatedPosts(post);
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.date,
        author: { "@type": "Person", name: "کیارش اقبالی", url: "https://kedt.ir/about-me" },
        publisher: { "@type": "Organization", name: "KEDT", url: "https://kedt.ir" },
        mainEntityOfPage: `https://kedt.ir/blog/${post.slug}`,
        image: `https://kedt.ir${post.cover}`,
        keywords: post.tags.join(", "),
    };

    return (
        <main className="page-main blog-article-page">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
            <nav className="blog-breadcrumb" aria-label="مسیر صفحه">
                <Link href="/">خانه</Link><span>/</span><Link href="/blog">وبلاگ</Link><span>/</span><span aria-current="page">{post.title}</span>
            </nav>

            <header className="blog-article-header">
                <span className="blog-category-pill">{post.category}</span>
                <h1>{post.title}</h1>
                <p>{post.description}</p>
                <div className="blog-article-meta">
                    <span>نویسنده: کیارش اقبالی</span><span>{formatDate(post.date)}</span><span>{post.readingTime} دقیقه مطالعه</span>
                </div>
                <div className="blog-article-cover" style={{ backgroundImage: `url("${post.cover}")` }} role="img" aria-label={post.title} />
            </header>

            <div className="blog-article-layout">
                <aside className="blog-article-aside">
                    <div className="blog-toc">
                        <h2>فهرست مطالب</h2>
                        {rendered.headings.length ? (
                            <nav aria-label="فهرست مطالب مقاله">
                                {rendered.headings.map((heading) => <a key={heading.id} href={`#${heading.id}`} className={`blog-toc-level-${heading.level}`}>{heading.text}</a>)}
                            </nav>
                        ) : <p>فهرست مطالبی برای این مقاله ثبت نشده است.</p>}
                    </div>
                    <div className="blog-author-card">
                        <span className="blog-author-avatar">K</span>
                        <div><strong>کیارش اقبالی</strong><span>طراح و توسعه‌دهنده وب</span></div>
                        <Link href="/about-me">درباره نویسنده</Link>
                    </div>
                </aside>

                <article className="blog-article-main">
                    <ArticleContent html={rendered.html} />
                    <div className="blog-article-tags">{post.tags.map((tag) => <span key={tag}>#{tag}</span>)}</div>
                    <BlogArticleActions title={post.title} />
                </article>
            </div>

            {related.length > 0 && (
                <section className="blog-related-section">
                    <div className="blog-results-heading">
                        <div><span className="blog-eyebrow">ادامه مسیر یادگیری</span><h2>مقاله‌های مرتبط</h2></div>
                        <Link href="/blog">همه مقاله‌ها ←</Link>
                    </div>
                    <div className="blog-card-grid blog-related-grid">
                        {related.map((item) => (
                            <Link key={item.slug} href={`/blog/${item.slug}`} className="blog-related-card">
                                <span>{item.category} · {item.readingTime} دقیقه مطالعه</span>
                                <h3>{item.title}</h3><p>{item.description}</p>
                            </Link>
                        ))}
                    </div>
                </section>
            )}
        </main>
    );
}
