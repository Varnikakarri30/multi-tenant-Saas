const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const tenantMiddleware = require("../middlewares/tenantMiddleware");
const {
  createProject,
  getProjects,
} = require("../controllers/projectController");

const router = express.Router();

// All routes are protected + tenant-safe
router.use(authMiddleware, tenantMiddleware);

router.post("/", createProject);
router.get("/", getProjects);

module.exports = router;
