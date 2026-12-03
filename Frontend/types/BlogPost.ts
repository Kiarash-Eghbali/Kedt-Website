export interface BlogPostSummary {
    slug: string;
    title: string;
    description: string;
    date: string;
    category: string;
    tags: string[];
    cover: string;
    featured: boolean;
    readingTime: number;
}

export interface BlogPost extends BlogPostSummary {
    content: string;
}

export interface BlogHeading {
    id: string;
    text: string;
    level: number;
}

export interface RenderedMdx {
    html: string;
    headings: BlogHeading[];
}
