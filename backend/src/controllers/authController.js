const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Tenant = require("../models/Tenant");
const User = require("../models/User");

exports.register = async (req, res) => {
  try {
    const { tenantName, email, password } = req.body;

    if (!tenantName || !email || !password) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const tenant = await Tenant.create({ name: tenantName });

    await User.create({
      email,
      password: hashedPassword,
      role: "admin",
      TenantId: tenant.id,
    });

    res.status(201).json({ message: "Tenant and admin created" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email }, include: Tenant });
    if (!user) return res.status(404).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      {
        user_id: user.id,
        tenant_id: user.Tenant.id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
