require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json({ limit: "50mb" }));

app.get("/", (req, res) => {
  res.send("KITAWISE API is running");
});

app.use("/api/auth", require("./routes/auth"));
app.use("/api/data", require("./routes/data"));

const PORT = process.env.PORT || 5000;

db.ready
  .then(() => {
    app.listen(PORT, () => console.log("Server running on port " + PORT));
  })
  .catch((err) => {
    console.log("Database error:", err);
  });