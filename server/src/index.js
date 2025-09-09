/**

Minimal Express server for GreenEd MVP
*/
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import authRoutes from "./routes/auth.js";
import modulesRoutes from "./routes/modules.js";
import challengesRoutes from "./routes/challenges.js";
import submissionsRoutes from "./routes/submissions.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.use("/auth", authRoutes);
app.use("/modules", modulesRoutes);
app.use("/challenges", challengesRoutes);
app.use("/submissions", submissionsRoutes);

app.get("/", (req, res) => res.json({ status: "GreenEd server running" }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));