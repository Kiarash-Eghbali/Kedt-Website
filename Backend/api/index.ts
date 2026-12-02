import express, { type Express } from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import connectDB from "../src/configs/db";
import reactionRoute from "../src/routers/reactionRoute";
import cors from "cors";

dotenv.config();

// Start the connection once per server process / serverless cold start.
void connectDB().catch((error) => {
	console.error("KEDT database connection failed:", error);
});

const app: Express = express();
app.use(express.json());
app.use(cookieParser());
app.set("trust proxy", true);
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));

app.use("/reaction", reactionRoute);

// Vercel expects the Express app to be exported as the function handler.
// Keep app.listen for local development only.
if (process.env.VERCEL !== "1") {
	const PORT: number | string = process.env.PORT || 5000;
	app.listen(PORT, () => {
		console.log(`KEDT Server is running on port ${PORT}`);
	});
}

export default app;
