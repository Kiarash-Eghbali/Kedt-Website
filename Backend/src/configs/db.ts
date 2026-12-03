import { neon } from "@neondatabase/serverless";

let sqlClient: ReturnType<typeof neon> | undefined;

export function getDatabase() {
	const connectionString = process.env.DATABASE_URL;
	if (!connectionString) {
		throw new Error("DATABASE_URL is not configured. Connect a Neon PostgreSQL database to this Vercel project.");
	}

	sqlClient ??= neon(connectionString);
	return sqlClient;
}

export async function recordViewAndGetCounts(visitorHash: string) {
	const sql = getDatabase();
	const [row] = await sql`
		WITH inserted AS (
			INSERT INTO reactions (type, visitor_hash)
			VALUES ('view', ${visitorHash})
			ON CONFLICT DO NOTHING
			RETURNING type
		)
		SELECT
			((SELECT COUNT(*) FROM reactions WHERE type = 'view') + (SELECT COUNT(*) FROM inserted WHERE type = 'view'))::int AS views,
			((SELECT COUNT(*) FROM reactions WHERE type = 'like') + (SELECT COUNT(*) FROM inserted WHERE type = 'like'))::int AS likes,
			((SELECT COUNT(*) FROM reactions WHERE type = 'dislike') + (SELECT COUNT(*) FROM inserted WHERE type = 'dislike'))::int AS dislikes
	`;

	return {
		views: Number(row?.views ?? 0),
		likes: Number(row?.likes ?? 0),
		dislikes: Number(row?.dislikes ?? 0),
	};
}

export async function recordVoteAndGetCounts(type: "like" | "dislike", visitorHash: string) {
	const sql = getDatabase();
	const [row] = await sql`
		WITH inserted AS (
			INSERT INTO reactions (type, visitor_hash)
			VALUES (${type}, ${visitorHash})
			ON CONFLICT DO NOTHING
			RETURNING type
		)
		SELECT
			EXISTS (SELECT 1 FROM inserted) AS inserted,
			((SELECT COUNT(*) FROM reactions WHERE type = 'like') + (SELECT COUNT(*) FROM inserted WHERE type = 'like'))::int AS likes,
			((SELECT COUNT(*) FROM reactions WHERE type = 'dislike') + (SELECT COUNT(*) FROM inserted WHERE type = 'dislike'))::int AS dislikes
	`;

	return {
		inserted: Boolean(row?.inserted),
		likes: Number(row?.likes ?? 0),
		dislikes: Number(row?.dislikes ?? 0),
	};
}
