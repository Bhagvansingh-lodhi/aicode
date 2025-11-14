// server.js
require("dotenv").config();
const app = require("./src/app");

const PORT = process.env.PORT || 3000; // 🔴 Render yahin apna port set karega

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
