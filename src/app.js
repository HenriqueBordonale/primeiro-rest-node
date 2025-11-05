const express = require("express");
const usuarioRoutes = require("./routes/usersRota");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "../src/views")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../src/views/index.html"));
});

app.use("/", usuarioRoutes);

module.exports = app;
