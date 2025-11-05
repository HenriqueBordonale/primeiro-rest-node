const express = require("express");
const {
  listarUsuarios,
  listarUsuariosWithId,
} = require("../controller/listarUsers");

const router = express.Router();

router.get("/usuarios", listarUsuarios);
router.get("/usuarios/:id", listarUsuariosWithId);

module.exports = router;
