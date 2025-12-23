const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const tenantMiddleware = require("../middlewares/tenantMiddleware");
const {
  createTask,
  getTasksByProject,
} = require("../controllers/taskController");

const router = express.Router();

// All task routes are protected & tenant-safe
router.use(authMiddleware, tenantMiddleware);

router.post("/", createTask);
router.get("/project/:projectId", getTasksByProject);

module.exports = router;
