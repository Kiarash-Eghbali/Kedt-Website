import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
	const lastModified = new Date();
	return [
		{ url: "https://kedt.ir", lastModified, changeFrequency: "monthly", priority: 1 },
		{ url: "https://kedt.ir/about-me", lastModified, changeFrequency: "yearly", priority: 0.7 },
		{ url: "https://kedt.ir/contact-me", lastModified, changeFrequency: "yearly", priority: 0.8 },
	];
}
