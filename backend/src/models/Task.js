const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Project = require("./Project");

const Task = sequelize.define("Task", {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: "todo", // todo | in-progress | done
  },
});

Project.hasMany(Task);
Task.belongsTo(Project);

module.exports = Task;
