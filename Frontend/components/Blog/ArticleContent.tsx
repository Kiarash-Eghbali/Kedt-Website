"use client";

import type { MouseEvent } from "react";
import { useState } from "react";

export default function ArticleContent({ html }: { html: string }) {
    const [copied, setCopied] = useState(false);

    async function handleClick(event: MouseEvent<HTMLDivElement>) {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;
        const button = target.closest<HTMLButtonElement>("[data-copy-code]");
        if (!button) return;
        const code = button.closest(".article-code-block")?.querySelector("pre code")?.textContent;
        if (!code) return;

        try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            button.textContent = "کپی شد";
            window.setTimeout(() => { button.textContent = "کپی کد"; setCopied(false); }, 1500);
        } catch {
            button.textContent = "کپی نشد";
        }
    }

    return (
        <div className="article-content-wrap">
            <div className="blog-article-body" onClick={handleClick} dangerouslySetInnerHTML={{ __html: html }} />
            <span className="sr-only" aria-live="polite">{copied ? "کد کپی شد" : ""}</span>
        </div>
    );
}
