import dotenv from "dotenv";
dotenv.config();

import cors from "cors";
import express from "express";
import payRoutes from "./routes/payRoutes";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use(cors({
	origin: process.env.ALLOWED_ORIGIN,
	credentials: false,
	methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
	allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use("/api", payRoutes);

app.use((req, res) => {
	res.status(404).json({ error: "Route not found" });
});

app.use((error: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
	console.error("Unhandled error:", error);
	res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`);
});