require("dotenv").config();
const dns = require("dns");
const app = require("./src/app");
const connectDB = require("./src/config/db");

dns.setServers(["1.1.1.1", "8.8.8.8"])

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
  })
})