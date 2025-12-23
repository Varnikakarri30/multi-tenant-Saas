const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Tenant = require("./Tenant");

const User = sequelize.define("User", {
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.STRING,
    defaultValue: "user",
  },
});

Tenant.hasMany(User);
User.belongsTo(Tenant);

module.exports = User;
