import type { BlogHeading, RenderedMdx } from "../../types/BlogPost";

function escapeHtml(value: string): string {
    return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function safeUrl(value: string): string | null {
    const url = value.trim();
    return /^https?:\/\//i.test(url) || /^\/(?!\/)/.test(url) || url.startsWith("#") ? url : null;
}

function headingId(value: string): string {
    return value.normalize("NFKC").toLowerCase().trim()
        .replace(/[^\p{L}\p{N}\s-]/gu, "").replace(/\s+/g, "-").replace(/-+/g, "-") || "section";
}

function renderInline(source: string): string {
    const held: string[] = [];
    const hold = (html: string): string => {
        const token = `KEDTINLINE${held.length}TOKEN`;
        held.push(html);
        return token;
    };

    let value = escapeHtml(source);
    value = value.replace(/`([^`]+)`/g, (_m, code: string) => hold(`<code class="inline-code">${code}</code>`));
    value = value.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_m, alt: string, rawUrl: string) => {
        const url = safeUrl(rawUrl);
        return url ? hold(`<img class="article-inline-image" src="${escapeHtml(url)}" alt="${alt}" loading="lazy" />`) : alt;
    });
    value = value.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label: string, rawUrl: string) => {
        const url = safeUrl(rawUrl);
        return url ? hold(`<a href="${escapeHtml(url)}" ${url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>${label}</a>`) : label;
    });
    value = value.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/~~(.+?)~~/g, "<del>$1</del>")
        .replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>");

    return value.replace(/KEDTINLINE(\d+)TOKEN/g, (_m, index: string) => held[Number(index)] ?? "");
}

function highlightCode(code: string, language: string): string {
    const supported = ["js", "jsx", "ts", "tsx", "javascript", "typescript", "json", "css", "html", "bash", "sh", "python"];
    if (!supported.includes(language.toLowerCase())) return escapeHtml(code);

    const tokenPattern = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:const|let|var|function|return|if|else|for|while|class|new|import|from|export|default|async|await|try|catch|interface|type|true|false|null|undefined|def|print)\b|\b\d+(?:\.\d+)?\b)/g;
    let output = "";
    let lastIndex = 0;
    for (const match of code.matchAll(tokenPattern)) {
        const token = match[0];
        const start = match.index ?? 0;
        output += escapeHtml(code.slice(lastIndex, start));
        const kind = /^(\/\/|\/\*|#)/.test(token) ? "comment" : /^["'`]/.test(token) ? "string" : /^\d/.test(token) ? "number" : "keyword";
        output += `<span class="code-token-${kind}">${escapeHtml(token)}</span>`;
        lastIndex = start + token.length;
    }
    output += escapeHtml(code.slice(lastIndex));
    return output;
}

function renderTable(lines: string[]): string {
    const rows = lines.map((line) => line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim()));
    const headers = rows[0] ?? [];
    const body = rows.slice(2);
    return `<div class="article-table-wrap"><table class="article-table"><thead><tr>${headers.map((cell) => `<th>${renderInline(cell)}</th>`).join("")}</tr></thead><tbody>${body.map((row) => `<tr>${headers.map((_h, i) => `<td>${renderInline(row[i] ?? "")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

export function renderMdx(source: string): RenderedMdx {
    const lines = source.replace(/\r\n/g, "\n").split("\n");
    const html: string[] = [];
    const headings: BlogHeading[] = [];
    const usedIds = new Set<string>();
    let index = 0;

    const blockStart = (line: string) => /^```|^#{1,6}\s|^>\s?|^[-*]\s+|^\d+\.\s+|^---+$|^\|.+\|$/.test(line);

    while (index < lines.length) {
        const line = (lines[index] ?? "").trim();
        if (!line) { index += 1; continue; }

        if (line.startsWith("```")) {
            const language = line.slice(3).trim().split(/\s+/)[0] || "text";
            const codeLines: string[] = [];
            index += 1;
            while (index < lines.length && !(lines[index] ?? "").trim().startsWith("```")) {
                codeLines.push(lines[index] ?? "");
                index += 1;
            }
            if (index < lines.length) index += 1;
            html.push(`<div class="article-code-block"><div class="article-code-toolbar"><span>${escapeHtml(language.toUpperCase())}</span><button type="button" data-copy-code>کپی کد</button></div><pre><code class="language-${escapeHtml(language)}">${highlightCode(codeLines.join("\n"), language)}</code></pre></div>`);
            continue;
        }

        const heading = line.match(/^(#{1,6})\s+(.+)$/);
        if (heading) {
            const level = heading[1]!.length;
            const text = heading[2]!.replace(/\s+#+$/, "").trim();
            const base = headingId(text);
            let id = base;
            let suffix = 2;
            while (usedIds.has(id)) { id = `${base}-${suffix}`; suffix += 1; }
            usedIds.add(id);
            headings.push({ id, text, level });
            html.push(`<h${level} id="${id}" class="article-heading article-heading-${level}">${renderInline(text)}</h${level}>`);
            index += 1;
            continue;
        }

        if (/^---+$/.test(line)) { html.push('<hr class="article-divider" />'); index += 1; continue; }

        if (/^>\s?/.test(line)) {
            const quote: string[] = [];
            while (index < lines.length && /^>\s?/.test((lines[index] ?? "").trim())) {
                quote.push((lines[index] ?? "").trim().replace(/^>\s?/, ""));
                index += 1;
            }
            html.push(`<blockquote class="article-blockquote"><p>${quote.map(renderInline).join("<br />")}</p></blockquote>`);
            continue;
        }

        if (/^[-*]\s+/.test(line) || /^\d+\.\s+/.test(line)) {
            const ordered = /^\d+\.\s+/.test(line);
            const pattern = ordered ? /^\d+\.\s+/ : /^[-*]\s+/;
            const items: string[] = [];
            while (index < lines.length && pattern.test((lines[index] ?? "").trim())) {
                items.push(`<li>${renderInline((lines[index] ?? "").trim().replace(pattern, ""))}</li>`);
                index += 1;
            }
            const tag = ordered ? "ol" : "ul";
            html.push(`<${tag} class="article-list">${items.join("")}</${tag}>`);
            continue;
        }

        if (/^\|.+\|$/.test(line) && index + 1 < lines.length && /^\|?[\s:|-]+\|?$/.test((lines[index + 1] ?? "").trim())) {
            const tableLines = [lines[index] ?? "", lines[index + 1] ?? ""];
            index += 2;
            while (index < lines.length && /^\|.+\|$/.test((lines[index] ?? "").trim())) {
                tableLines.push(lines[index] ?? "");
                index += 1;
            }
            html.push(renderTable(tableLines));
            continue;
        }

        const paragraph = [line];
        index += 1;
        while (index < lines.length && (lines[index] ?? "").trim() && !blockStart((lines[index] ?? "").trim())) {
            paragraph.push((lines[index] ?? "").trim());
            index += 1;
        }
        html.push(`<p>${paragraph.map(renderInline).join("<br />")}</p>`);
    }

    return { html: html.join("\n"), headings };
}
