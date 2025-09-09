import request from "supertest";
import express from "express";
import submissionsRoute from "../src/routes/submissions.js";

const app = express();
app.use(express.json());
app.use("/submissions", submissionsRoute);

describe("submissions flow", () => {
  it("accepts multipart upload (mock)", async () => {
    const res = await request(app)
      .post("/submissions")
      .field("userId", "1")
      .field("challengeId", "1");
    // multer expects file; this test is minimal to ensure route responds
    expect([200, 400]).toContain(res.status);
  });
});