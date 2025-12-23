const Project = require("../models/Project");

// Create project (tenant-safe)
exports.createProject = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Project name required" });
    }

    const project = await Project.create({
      name,
      description,
      TenantId: req.tenant_id,
    });

    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all projects for logged-in tenant
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.findAll({
      where: { TenantId: req.tenant_id },
    });

    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
