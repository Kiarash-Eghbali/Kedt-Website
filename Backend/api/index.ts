import express, { type Express } from "express";
import dotenv from "dotenv";
import cors from "cors";
import reactionRoute from "../src/routers/reactionRoute";
import { getDatabase } from "../src/configs/db";

dotenv.config();

const app: Express = express();
app.set("trust proxy", true);
app.use(express.json({ limit: "16kb" }));

const configuredOrigins = [
	"https://kedt.ir",
	"https://www.kedt.ir",
	"http://localhost:3000",
	...(process.env.CORS_ORIGINS ?? "").split(","),
	...(process.env.CLIENT_URL ?? "").split(","),
]
	.map((origin) => origin.trim().replace(/\/$/, ""))
	.filter(Boolean);
const allowedOrigins = new Set(configuredOrigins);

app.use(
	cors({
		origin(origin, callback) {
			// Requests without an Origin header (health checks/server-to-server) are allowed.
			if (!origin || allowedOrigins.has(origin)) return callback(null, true);
			return callback(null, false);
		},
		methods: ["GET", "POST", "OPTIONS"],
		allowedHeaders: ["Content-Type"],
		maxAge: 86400,
	}),
);

app.get("/health", async (_req, res) => {
	try {
		if (!process.env.IP_HASH_SECRET) {
			return res.status(503).json({ status: "error", database: "configuration_missing" });
		}
		const sql = getDatabase();
		await sql`SELECT 1`;
		// Verify the migration exists without running DDL during user requests.
		await sql`SELECT 1 FROM reactions LIMIT 0`;
		return res.status(200).json({ status: "ok", database: "connected", provider: "neon-postgres" });
	} catch (error) {
		console.error("KEDT HEALTH CHECK FAILED:", error);
		return res.status(503).json({ status: "error", database: "unavailable" });
	}
});

app.use("/reaction", reactionRoute);

if (process.env.VERCEL !== "1") {
	const PORT: number | string = process.env.PORT || 5000;
	app.listen(PORT, () => console.log(`KEDT API is running on port ${PORT}`));
}

export default app;
