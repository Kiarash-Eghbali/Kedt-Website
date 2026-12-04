import type { Metadata } from "next";
import BlogExplorer from "@/components/Blog/BlogExplorer";
import { getAllPosts } from "@/lib/blog/posts";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title: "وبلاگ",
    description: "مقاله‌های کاربردی KEDT درباره Node.js، Express.js، طراحی REST API، React، Next.js، پایگاه داده، WordPress و SEO.",
    alternates: { canonical: "/blog" },
    openGraph: {
        type: "website",
        url: "https://kedt.ir/blog",
        title: "وبلاگ KEDT | یادداشت‌های توسعه وب",
        description: "راهنماهای عملی توسعه وب، بک‌اند، API، پایگاه داده، طراحی رابط و بهینه‌سازی سایت در KEDT.",
    },
};

export default function BlogPage() {
    const posts = getAllPosts();
    return (
        <main className="page-main blog-page">
            <section className="blog-hero">
                <span className="blog-eyebrow">KEDT / BLOG</span>
                <h1>یادداشت‌هایی برای ساختن بهتر در وب</h1>
                <p>از ساخت REST API با Node.js و Express تا طراحی رابط با React، مدیریت دیتابیس، فروشگاه WooCommerce و SEO؛ آموزش‌هایی همراه با مثال و راهکار اجرایی.</p>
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
