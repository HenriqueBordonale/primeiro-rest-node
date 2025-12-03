const express = require("express");
const {
  listarUsuarios,
  listarUsuariosWithId,
  listarUsersWithUser,
  listarUsersWithName,
} = require("../controller/listarUsers");

const router = express.Router();

router.get("/usuarios", listarUsuarios);
router.get("/usuarios/id/:id", listarUsuariosWithId);
router.get("/usuarios/user/:user", listarUsersWithUser);
router.get("/usuarios/name/:name", listarUsersWithName);

module.exports = router;
