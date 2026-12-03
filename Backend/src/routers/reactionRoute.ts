import { createHmac } from "node:crypto";
import express, { type Request, type Response } from "express";
import { recordViewAndGetCounts, recordVoteAndGetCounts } from "../configs/db";

const router = express.Router();

function getClientIp(req: Request): string {
	const forwarded = req.headers["x-forwarded-for"];
	if (forwarded) return forwarded.toString().split(",")[0].trim();
	return req.ip || req.socket.remoteAddress || "unknown";
}

function getVisitorHash(req: Request): string {
	const secret = process.env.IP_HASH_SECRET;
	if (!secret) throw new Error("IP_HASH_SECRET is not configured.");

	return createHmac("sha256", secret).update(getClientIp(req)).digest("hex");
}

function sendDatabaseError(res: Response, error: unknown) {
	console.error("KEDT REACTION DATABASE ERROR:", error);
	const message = error instanceof Error ? error.message : "Unknown database error";
	const isConfigurationError = message.includes("DATABASE_URL") || message.includes("IP_HASH_SECRET");
	return res.status(isConfigurationError ? 503 : 500).json({
		result: "server error",
		code: isConfigurationError ? "DATABASE_NOT_CONFIGURED" : "DATABASE_ERROR",
		statusCode: isConfigurationError ? 503 : 500,
	});
}

router.get("/", async (req: Request, res: Response) => {
	try {
		const visitorHash = getVisitorHash(req);
		const values = await recordViewAndGetCounts(visitorHash);

		return res.json({ result: "success", code: "SUCCESSED", statusCode: 200, values });
	} catch (error) {
		return sendDatabaseError(res, error);
	}
});

async function submitVote(type: "like" | "dislike", req: Request, res: Response) {
	try {
		const visitorHash = getVisitorHash(req);
		const values = await recordVoteAndGetCounts(type, visitorHash);
		const inserted = values.inserted;
		const value = type === "like" ? { likes: values.likes } : { dislikes: values.dislikes };

		if (!inserted) {
			return res.status(200).json({
				result: "liked or disliked before",
				code: "LIKED_OR_DISLIKE_BEFORE",
				statusCode: 200,
				value,
			});
		}

		return res.json({ result: "success", code: "SUCCESSED", statusCode: 200, value });
	} catch (error) {
		return sendDatabaseError(res, error);
	}
}

router.post("/like", (req, res) => submitVote("like", req, res));
router.post("/dislike", (req, res) => submitVote("dislike", req, res));

export default router;
