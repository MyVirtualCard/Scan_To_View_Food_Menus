
import express from "express";
import {
  AskQN,
  GetAllSupport,
  GetQA,
  ReplyAnswer,
} from "../controllers/Support.controller.js";

let router = express();
// POST /api/support/ask
router.post("/ask", AskQN);
router.get("/all", GetAllSupport);
// PUT /api/support/reply/:id
router.put("/reply/:id", ReplyAnswer);
// GET /api/support/my/:userId
router.get("/my/:userId", GetQA);
export default router;
