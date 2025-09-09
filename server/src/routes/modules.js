import express from "express";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
const router = express.Router();

/**

GET /modules

Returns seeded modules
*/
router.get("/", async (req, res) => {
  const modules = await prisma.module.findMany();
  res.json(modules);
});

export default router;