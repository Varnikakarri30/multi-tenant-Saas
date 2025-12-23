require("dotenv").config();
const app = require("./src/app");

const sequelize = require("./src/config/db");
require("./src/models/Tenant");
require("./src/models/User");
require("./src/models/Project");
require("./src/models/Task");

const PORT = process.env.PORT || 5001;

(async () => {
  try {
    await sequelize.sync();
    console.log("Database synced");

    app.listen(PORT, () => {
      console.log(`Backend running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Startup error:", err);
  }
})();

