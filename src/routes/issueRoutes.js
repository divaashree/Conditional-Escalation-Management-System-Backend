const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

const {
  createIssue,
  getMyIssues,
  getAllIssues,
  updateIssue,
  getEscalatedIssues,
  resolveEscalatedIssue,
} = require("../controllers/issueController");

// REPORTER
router.post("/", auth, role(["REPORTER"]), createIssue);
router.get("/my", auth, role(["REPORTER"]), getMyIssues);

// HANDLER
router.get("/", auth, role(["HANDLER"]), getAllIssues);
router.put("/:id", auth, role(["HANDLER"]), updateIssue);

// ESCALATION MANAGER
router.get("/escalated", auth, role(["ESCALATION_MANAGER"]), getEscalatedIssues);
router.put(
  "/:id/resolve",
  auth,
  role(["ESCALATION_MANAGER"]),
  resolveEscalatedIssue
);

module.exports = router;
