const express = require("express");
const cardRouter = require("./routes/card.route");
const cors = require("cors");
const errorHandler = require("./middlewares/error.middleware");

const app = express();
app.use(cors({
  origin: "*"
}))

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Hello world",
  })
})

app.get("/api", (req, res) => {
  res.status(200).json({
    success: true,
    message: "api working fine",
  })
})

app.use("/api/cards", cardRouter);
app.use(errorHandler)

module.exports = app;