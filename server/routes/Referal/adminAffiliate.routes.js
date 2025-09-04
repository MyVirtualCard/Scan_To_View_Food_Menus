import express from "express";
import { adminRequired, authRequired } from "../../middleware/auth.js";
import { listAffiliates, approveAffiliate, rejectAffiliate, processPayout } from "../../controllers/Referal/adminAffiliate.controller.js";

const router = express.Router();

// admin-only
router.use(authRequired, adminRequired);

router.get("/", listAffiliates);
router.post("/:id/approve", approveAffiliate);
router.post("/:id/reject", rejectAffiliate);
router.post("/payout/:payoutId/process", processPayout);

export default router;
