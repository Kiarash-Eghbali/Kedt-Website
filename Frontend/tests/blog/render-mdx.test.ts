import { renderMdx } from "../../lib/blog/render-mdx";

describe("renderMdx", () => {
    it("renders headings, code blocks and table of contents entries", () => {
        const result = renderMdx("# عنوان\n\n## بخش اول\n\n```tsx\nconst value = 2;\n```");
        expect(result.html).toContain('class="article-heading article-heading-1"');
        expect(result.html).toContain('class="article-code-block"');
        expect(result.html).toContain("data-copy-code");
        expect(result.headings).toHaveLength(2);
    });

    it("escapes raw HTML rather than rendering it", () => {
        const result = renderMdx('<script>alert("x")</script>');
        expect(result.html).toContain("&lt;script&gt;");
        expect(result.html).not.toContain("<script>");
    });

    it("rejects unsafe link protocols", () => {
        const result = renderMdx("[unsafe](javascript:alert(1))");
        expect(result.html).not.toContain('href="javascript:');
    });
});
