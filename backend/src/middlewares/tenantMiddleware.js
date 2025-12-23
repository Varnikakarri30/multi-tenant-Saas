module.exports = (req, res, next) => {
  if (!req.user || !req.user.tenant_id) {
    return res.status(403).json({ message: "Tenant access denied" });
  }

  req.tenant_id = req.user.tenant_id;
  next();
};
