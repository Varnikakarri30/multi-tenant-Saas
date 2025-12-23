const Task = require("../models/Task");
const Project = require("../models/Project");

// Create task under a project (tenant-safe)
exports.createTask = async (req, res) => {
  try {
    const { title, description, projectId } = req.body;

    if (!title || !projectId) {
      return res.status(400).json({ message: "Title and projectId required" });
    }

    // Ensure project belongs to the same tenant
    const project = await Project.findOne({
      where: { id: projectId, TenantId: req.tenant_id },
    });

    if (!project) {
      return res.status(404).json({ message: "Project not found for this tenant" });
    }

    const task = await Task.create({
      title,
      description,
      ProjectId: projectId,
    });

    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get tasks for a project (tenant-safe)
exports.getTasksByProject = async (req, res) => {
  try {
    const { projectId } = req.params;

    // Verify project belongs to tenant
    const project = await Project.findOne({
      where: { id: projectId, TenantId: req.tenant_id },
    });

    if (!project) {
      return res.status(404).json({ message: "Project not found for this tenant" });
    }

    const tasks = await Task.findAll({
      where: { ProjectId: projectId },
    });

    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
