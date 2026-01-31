const Issue = require("../models/Issue");

// constants
const SEVERITY_THRESHOLD = 4;
const TIME_THRESHOLD = 5 * 60 * 1000; // 5 minutes in ms

// helper: check and escalate
const checkAndEscalate = async (issue) => {
  const now = new Date();

  // Severity based
  if (issue.severity >= SEVERITY_THRESHOLD) {
    issue.status = "ESCALATED";
    issue.escalated = true;
    await issue.save();
    return;
  }

  // Time based
  const diff = now - issue.createdAt;

  if (
    diff > TIME_THRESHOLD &&
    issue.status !== "RESOLVED" &&
    issue.status !== "ESCALATED"
  ) {
    issue.status = "ESCALATED";
    issue.escalated = true;
    await issue.save();
  }
};

// REPORTER creates issue
exports.createIssue = async (req, res) => {
  try {
    const { title, description, severity } = req.body;

    const issue = await Issue.create({
      title,
      description,
      severity,
      createdBy: req.user.id,
    });

    // immediate escalation check
    await checkAndEscalate(issue);

    res.status(201).json(issue);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// REPORTER views own issues
exports.getMyIssues = async (req, res) => {
  try {
    const issues = await Issue.find({ createdBy: req.user.id });

    // time-based escalation check
    for (let issue of issues) {
      await checkAndEscalate(issue);
    }

    res.json(issues);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// HANDLER views non-escalated
exports.getAllIssues = async (req, res) => {
  try {
    const issues = await Issue.find({ escalated: false });

    for (let issue of issues) {
      await checkAndEscalate(issue);
    }

    res.json(issues);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// HANDLER updates issue
exports.updateIssue = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);

    if (!issue) return res.status(404).json({ message: "Issue not found" });

    if (issue.escalated)
      return res.status(403).json({ message: "Issue already escalated" });

    issue.status = req.body.status;
    issue.assignedTo = req.user.id;

    await issue.save();

    await checkAndEscalate(issue);

    res.json(issue);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ESCALATION MANAGER views escalated
exports.getEscalatedIssues = async (req, res) => {
  try {
    const issues = await Issue.find({ escalated: true });
    res.json(issues);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ESCALATION MANAGER resolves
exports.resolveEscalatedIssue = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);

    if (!issue) return res.status(404).json({ message: "Issue not found" });

    if (!issue.escalated)
      return res.status(400).json({ message: "Issue is not escalated" });

    issue.status = "RESOLVED";
    await issue.save();

    res.json(issue);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
