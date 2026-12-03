import type { Metadata } from "next";
import BlogExplorer from "@/components/Blog/BlogExplorer";
import { getAllPosts } from "@/lib/blog/posts";

export const metadata: Metadata = {
    title: "وبلاگ",
    description: "مقاله‌ها و یادداشت‌های KEDT درباره توسعه وب، React، Next.js، وردپرس و طراحی رابط کاربری.",
    alternates: { canonical: "/blog" },
    openGraph: {
        type: "website",
        url: "https://kedt.ir/blog",
        title: "وبلاگ KEDT | یادداشت‌های توسعه وب",
        description: "آموزش‌ها، تجربه‌ها و یادداشت‌های تخصصی توسعه وب در KEDT.",
    },
};

export default function BlogPage() {
    const posts = getAllPosts();
    return (
        <main className="page-main blog-page">
            <section className="blog-hero">
                <span className="blog-eyebrow">KEDT / BLOG</span>
                <h1>یادداشت‌هایی برای ساختن بهتر در وب</h1>
                <p>آموزش‌ها، تجربه‌ها و نکته‌های کاربردی درباره طراحی و توسعه وب؛ از اولین کامپوننت تا ساخت محصول‌های واقعی.</p>
                <div className="blog-hero-stats">
                    <span><strong>{posts.length}</strong> مقاله منتشرشده</span>
                    <span><strong>{new Set(posts.map((post) => post.category)).size}</strong> موضوع تخصصی</span>
                    <span><strong>MDX</strong> ساختار محتوا</span>
                </div>
            </section>
            <BlogExplorer posts={posts} />
        </main>
    );
}
