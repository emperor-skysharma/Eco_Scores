import express from "express";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
const router = express.Router();

/**

GET /challenges
*/
router.get("/", async (req, res) => {
  const challenges = await prisma.challenge.findMany();
  res.json(challenges);
});

/**

POST /challenges

body: { title, description, points, scope }
*/
router.post("/", async (req, res) => {
  const { title, description, points = 10, scope = "school" } = req.body;
  const ch = await prisma.challenge.create({ data: { title, description, points, scope } });
  res.json(ch);
});

export default router;