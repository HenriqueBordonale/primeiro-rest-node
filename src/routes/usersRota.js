const express = require("express");
const {
  listarUsuarios,
  listarUsuariosWithId,
  listarUsersWithUser,
  listarUsersWithName,
  criarUser,
} = require("../controller/listarUsers");

const router = express.Router();

router.get("/usuarios", listarUsuarios);
router.get("/usuarios/id/:id", listarUsuariosWithId);
router.get("/usuarios/user/:user", listarUsersWithUser);
router.get("/usuarios/name/:name", listarUsersWithName);
router.post("/usuarios", criarUser);

module.exports = router;
