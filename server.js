const dns = require('dns');

// Set DNS servers
dns.setServers(['8.8.8.8', '1.1.1.1']);

require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/db");

const PORT = process.env.PORT || 8080;

connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
