import fs from "node:fs";
import path from "node:path";
import { getAllPosts, getPostBySlug } from "../../lib/blog/posts";

describe("KEDT blog content", () => {
    it("loads all published articles with existing cover images", () => {
        const posts = getAllPosts();
        expect(posts).toHaveLength(13);
        for (const post of posts) {
            expect(post.title.length).toBeGreaterThan(8);
            expect(post.description.length).toBeGreaterThan(20);
            expect(post.readingTime).toBeGreaterThan(0);
            expect(fs.existsSync(path.join(process.cwd(), "public", post.cover.replace(/^\//, "")))).toBe(true);
        }
    });

    it("finds published articles by safe slug", () => {
        expect(getPostBySlug("build-rest-api-with-node-express")?.category).toBe("Backend");
        expect(getPostBySlug("../package")).toBeNull();
        expect(getPostBySlug("not-published")).toBeNull();
    });
});
