import express from "express";
import multer from "multer";
import path from "path";
import { PrismaClient } from "@prisma/client";
import fs from "fs";
const prisma = new PrismaClient();
const router = express.Router();

const uploadsDir = path.join(process.cwd(), "server", "uploads");
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: uploadsDir,
  filename: (req, file, cb) => {
    const name = `${Date.now()}_${file.originalname}`;
    cb(null, name);
  }
});
const upload = multer({ storage });

/**

POST /submissions

form-data: userId, challengeId, file
*/
router.post("/", upload.single("file"), async (req, res) => {
  try {
    const { userId, challengeId } = req.body;
    if (!req.file) return res.status(400).json({ error: "file is required" });
    const filePath = `/uploads/${req.file.filename}`;
    const sub = await prisma.submission.create({
      data: {
        userId: Number(userId),
        challengeId: Number(challengeId),
        mediaUrl: filePath,
        status: "PENDING",
        submittedAt: new Date()
      }
    });
    res.json({ submission: sub, message: "Uploaded and queued for verification" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "upload failed" });
  }
});

/**

GET /submissions/pending

For worker / admin to review
*/
router.get("/pending", async (req, res) => {
  const rows = await prisma.submission.findMany({ where: { status: "PENDING" } });
  res.json(rows);
});

export default router;