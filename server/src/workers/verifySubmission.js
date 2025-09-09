/**

verifySubmission.js

Simple worker that processes pending submissions.

Calls mocked vision & plant id clients

Loads prompts/claude_verification_prompt.txt and sends a verification payload

Updates DB with verification results

In production, run as a separate process or queue worker (Bull/Redis or Cloud Tasks).
*/
import fs from "fs/promises";
import path from "path";
import { PrismaClient } from "@prisma/client";
import { analyzeImage } from "../lib/visionClient.js";
import { identifyPlant } from "../lib/plantIdClient.js";

const prisma = new PrismaClient();
const PROMPT_PATH = path.join(process.cwd(), "prompts", "claude_verification_prompt.txt");

async function callMockClaude(systemPrompt, contextPayload) {
  // Mocked local verifier: simple rules and return JSON matching schema
  const labels = contextPayload.machine_evidence?.labels || [];
  const hasPlant = labels.includes("sapling") || labels.includes("tree");
  const confidence = hasPlant ? 0.88 : 0.45;
  const verdict = confidence > 0.7 ? "APPROVE" : "HUMAN_REVIEW";
  const portfolio =
    verdict === "APPROVE"
      ? {
          title: "Native Sapling Planting",
          date: contextPayload.submission_metadata.datetime.split("T")[0],
          points: 100,
          badge: "Tree Planter",
          blurb: `${contextPayload.user_profile.name} planted a native sapling (verified).`,
          resume_paragraph: `${contextPayload.user_profile.name} organized and planted a native sapling, demonstrating environmental stewardship and project follow-through.`
        }
      : {};
  return {
    verification: {
      verdict,
      confidence,
      reason: hasPlant ? "Photo shows a sapling and outdoor scene." : "Auto checks inconclusive.",
      suggested_action: verdict === "HUMAN_REVIEW" ? "Please provide clearer photo or teacher verification." : "None",
      evidence: {
        labels,
        plant_identification: contextPayload.machine_evidence?.plant_id || null,
        exif: contextPayload.machine_evidence?.exif || null,
        other_checks: []
      }
    },
    portfolio
  };
}

export async function processPendingOnce() {
  const prompt = String(await fs.readFile(PROMPT_PATH, "utf8")).slice(0, 20000);
  const pending = await prisma.submission.findMany({ where: { status: "PENDING" }, take: 10 });
  for (const s of pending) {
    try {
      const filePath = path.join(process.cwd(), "server", s.mediaUrl.replace("/uploads/", "uploads/"));
      const vision = await analyzeImage(filePath); // mocked labels
      const plant = await identifyPlant(filePath); // mocked plant id
      const contextPayload = {
        user_profile: { name: "Student", age: 16, school: "Demo School" },
        submission_metadata: {
          submission_id: s.id,
          datetime: s.submittedAt.toISOString(),
          geotag: null,
          media_type: "photo",
          media_url: s.mediaUrl
        },
        mission_description: "Plant a native sapling; show tree tag and closeup.",
        machine_evidence: { labels: vision.labels, plant_id: plant, exif: null }
      };

      // Try calling real Claude/OpenAI if API key present - otherwise use mock
      let result;
      if (process.env.CLAUDE_API_KEY) {
        // placeholder: real call implementation
        result = await callMockClaude(prompt, contextPayload);
      } else {
        result = await callMockClaude(prompt, contextPayload);
      }

      await prisma.submission.update({
        where: { id: s.id },
        data: {
          status: result.verification.verdict === "APPROVE" ? "APPROVED" : "REVIEW",
          verification: result,
          verifiedAt: new Date()
        }
      });

      if (result.verification.verdict === "APPROVE") {
        // award points & badge minimal logic:
        await prisma.ecoPointsLog.create({
          data: { userId: s.userId, sourceType: "submission", sourceId: String(s.id), points: result.portfolio.points || 0 }
        });
      }
    } catch (err) {
      console.error("Error verifying submission", s.id, err);
    }
  }
}

// If run directly, process once (ESM safe check)
if (import.meta.url === `file://${process.argv[1]}`) {
  processPendingOnce().then(() => {
    console.log("Done processing pending submissions.");
    process.exit(0);
  });
}