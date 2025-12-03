const express = require("express");
const usuarioRoutes = require("./routes/usersRota");

const path = require("path");

const app = express(); //Inicializa o Express

app.use(express.json()); //permite receber JSON em Requests
app.use("/", usuarioRoutes);

app.use(express.static(path.join(__dirname, "public")));
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

module.exports = app;
