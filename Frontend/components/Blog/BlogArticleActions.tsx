"use client";

import { useState } from "react";

export default function BlogArticleActions({ title }: { title: string }) {
    const [message, setMessage] = useState("");

    async function shareArticle() {
        try {
            if (navigator.share) {
                await navigator.share({ title, url: window.location.href });
            } else {
                await navigator.clipboard.writeText(window.location.href);
                setMessage("لینک مقاله کپی شد");
            }
        } catch {
            setMessage("اشتراک‌گذاری در دسترس نیست");
        }
    }

    return (
        <div className="blog-article-actions">
            <button type="button" onClick={shareArticle}><span aria-hidden="true">↗</span> اشتراک‌گذاری مقاله</button>
            {message && <span role="status" className="blog-action-status">{message}</span>}
        </div>
    );
}
