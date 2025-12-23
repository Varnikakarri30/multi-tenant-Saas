require("dotenv").config();
const app = require("./src/app");

// Use macOS-safe port
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
