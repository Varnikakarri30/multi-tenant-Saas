const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Tenant = require("./Tenant");

const Project = sequelize.define("Project", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
});

Tenant.hasMany(Project);
Project.belongsTo(Tenant);

module.exports = Project;
