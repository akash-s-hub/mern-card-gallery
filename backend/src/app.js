const express = require("express");
const cardRouter = require("./routes/card.route");
const cors = require("cors");

const app = express();
app.use(cors({
  origin: "*"
}))

app.use(express.json());

app.get("/api", (req, res) => {
  res.status(200).json({
    success: true,
    message: "api working fine",
  })
})

app.use("/api/cards", cardRouter)

module.exports = app;