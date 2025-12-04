const express = require("express");
const {
  listarUsuarios,
  listarUsuariosWithId,
  listarUsersWithUser,
  listarUsersWithName,
  criarUser,
  excluirUser,
} = require("../controller/listarUsers");

const router = express.Router();

router.get("/usuarios", listarUsuarios);
router.get("/usuarios/id/:id", listarUsuariosWithId);
router.get("/usuarios/user/:user", listarUsersWithUser);
router.get("/usuarios/name/:name", listarUsersWithName);
router.post("/usuarios", criarUser);
router.delete("/usuarios/:id", excluirUser);

module.exports = router;
